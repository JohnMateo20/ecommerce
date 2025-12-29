"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Order } from "@/types";
import InvoiceActions from "./components/InvoiceActions";
import InvoiceHeader from "./components/InvoiceHeader";
import InvoiceClient from "./components/InvoiceClient";
import InvoiceItems from "./components/InvoiceItems";
import InvoiceTotals from "./components/InvoiceTotals";
import EmailModal from "./components/EmailModal";
import Ticket from "./components/Ticket";

// Color sanitization logic for modern CSS colors (oklch/lab)
// Función para convertir colores modernos (oklch/lab) a RGB compatible
const sanitizeColors = (el: HTMLElement) => {
  const style = window.getComputedStyle(el);

  // Detectar y reemplazar colores no soportados (lab/oklch)
  const isUnsupported = (s: string | null | undefined) =>
    !!s && (s.includes("lab(") || s.includes("oklch(") || s.includes("color("));

  // Helper para mapear clases comunes a colores hex seguros
  const mapClassToColor = (cls: string, type: "bg" | "text" | "border") => {
    if (type === "bg") {
      if (cls.includes("bg-blue-600")) return "#2563eb";
      if (cls.includes("bg-gray-50")) return "#f9fafb";
      if (cls.includes("bg-gray-100")) return "#f3f4f6";
      if (cls.includes("bg-red-600")) return "#dc2626";
      if (cls.includes("bg-yellow-500")) return "#eab308";
      if (cls.includes("bg-green-600")) return "#16a34a";
      return "#ffffff";
    }
    if (type === "text") {
      if (cls.includes("text-white")) return "#ffffff";
      if (cls.includes("text-blue-600")) return "#2563eb";
      if (cls.includes("text-red-600")) return "#dc2626";
      return "#000000";
    }
    // border
    if (cls.includes("border-blue-600")) return "#2563eb";
    return "#e5e7eb";
  };

  // Background
  if (
    isUnsupported(style.backgroundColor) ||
    isUnsupported(style.backgroundImage)
  ) {
    // intentar inferir por clases
    const cls = el.className || "";
    const fallback = mapClassToColor(cls, "bg");
    el.style.backgroundColor = fallback;
    // eliminar fondos complejos que puedan contener lab() (gradientes)
    el.style.backgroundImage = "none";
  } else {
    el.style.backgroundColor = style.backgroundColor;
  }

  // Texto
  if (isUnsupported(style.color)) {
    el.style.color = mapClassToColor(el.className || "", "text");
  } else {
    el.style.color = style.color;
  }

  // Bordes
  if (isUnsupported(style.borderColor)) {
    el.style.borderColor = mapClassToColor(el.className || "", "border");
  } else {
    el.style.borderColor = style.borderColor;
  }

  // Box shadow / outlines / svg fill/stroke sanitization
  try {
    if (isUnsupported(style.boxShadow)) el.style.boxShadow = "none";
    if (isUnsupported(style.outlineColor)) el.style.outlineColor = "";
    if (isUnsupported((el.style as CSSStyleDeclaration).fill))
      (el.style as any).fill = "";
    if (isUnsupported((el.style as CSSStyleDeclaration).stroke))
      (el.style as any).stroke = "";
    if (isUnsupported(style.textDecorationColor))
      el.style.textDecorationColor = "";
  } catch {
    // ignore any read-only style properties
  }

  // Si el cssText completo contiene funciones no soportadas, limpiarlo y aplicar colores básicos
  try {
    const cssText = (el.style && el.style.cssText) || "";
    if (isUnsupported(cssText)) {
      const cls = el.className || "";
      el.style.cssText = "";
      el.style.backgroundColor = mapClassToColor(cls, "bg");
      el.style.color = mapClassToColor(cls, "text");
      el.style.borderColor = mapClassToColor(cls, "border");
    }
  } catch {
    // ignore
  }

  Array.from(el.children).forEach((child) =>
    sanitizeColors(child as HTMLElement)
  );
};

const getPaymentMethodText = (method: string) => {
  const methodMap: Record<string, string> = {
    card: "TARJETA DE CRÉDITO",
    transfer: "TRANSFERENCIA",
    cash: "EFECTIVO",
  };
  return methodMap[method] || method.toUpperCase();
};

// Helpers de seguridad: backup/restore de orders en localStorage
const backupOrdersToLocal = () => {
  try {
    const existing = localStorage.getItem("orders");
    if (existing) {
      localStorage.setItem("orders_backup", existing);
    }
  } catch (e) {
    console.warn("No se pudo crear backup de orders:", e);
  }
};

const restoreOrdersFromBackup = () => {
  try {
    const backup = localStorage.getItem("orders_backup");
    if (backup) {
      localStorage.setItem("orders", backup);
      // opcional: eliminar backup después de restaurar
      // localStorage.removeItem('orders_backup');
      return true;
    }
  } catch (e) {
    console.warn("No se pudo restaurar backup de orders:", e);
  }
  return false;
};


// Helper para opciones de PDF
const getPdfOptions = (
  type: "factura" | "ticket",
  invoiceNum: string,
  logging = false
) => ({
  margin: type === "ticket" ? 2 : 5,
  filename: `${type}-${invoiceNum}.pdf`,
  image: { type: "jpeg" as const, quality: 0.98 },
  html2canvas: {
    scale: 2,
    useCORS: true,
    logging,
    backgroundColor: "#ffffff",
    scrollY: 0,
    scrollX: 0,
    windowWidth: document.documentElement.scrollWidth,
    windowHeight: document.documentElement.scrollHeight,
  },
  jsPDF: {
    unit: "mm" as const,
    format:
      type === "ticket" ? ([80, 297] as [number, number]) : ("a4" as const),
    orientation: "portrait" as const,
  },
});

const IVA_RATE = 0.15;

export default function InvoicePage() {
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailTo, setEmailTo] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [additionalFiles, setAdditionalFiles] = useState<File[]>([]);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const facturaRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const html2pdfRef = useRef<any>(null);

  useEffect(() => {
    const orderId = searchParams.get("id");
    if (orderId) {
      fetch(`/ecommerce/api/get_order.php?id=${orderId}`)
        .then((res) => res.json())
        .then((data) => {
          setOrder(data);
          setEmailTo(data.shippingAddress.email || "");
        })
        .catch((error) => {
          console.error("Error fetching order:", error);
        });
    }
    setLoading(false);
  }, [searchParams]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    const loadScript = async () => {
      const html2pdfModule = await import("html2pdf.js");
      html2pdfRef.current = html2pdfModule.default || html2pdfModule;
    };
    loadScript();
  }, []);

  const accessKey = useMemo(() => {
    if (!order) return "";
    const date = new Date(order.createdAt);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `F-${year}${month}${day}-${order.id.slice(-4).toUpperCase()}`;
  }, [order]);

  const invoiceNum = useMemo(() => {
    if (!order) return "";
    return order.invoiceNumber || `INV-${order.id.slice(-8).toUpperCase()}`;
  }, [order]);

  const generatePDFBlob = async (
    element: HTMLElement,
    type: "factura" | "ticket",
    invoiceNum: string
  ) => {
    const html2pdf = html2pdfRef.current;
    if (!html2pdf) {
      throw new Error("html2pdf.js is not loaded yet.");
    }
    const tempContainer = document.createElement("div");
    try {
      tempContainer.style.position = "fixed";
      tempContainer.style.left = "-9999px";
      tempContainer.style.top = "0";
      document.body.appendChild(tempContainer);

      const clonedElement = element.cloneNode(true) as HTMLElement;
      clonedElement.style.position = "relative";
      clonedElement.style.background = "white";
      clonedElement.style.color = "black";
      clonedElement.style.width = type === "ticket" ? "300px" : "1000px";
      clonedElement.style.maxWidth = "none";
      clonedElement.style.height = "auto";
      clonedElement.style.overflow = "visible";

      tempContainer.appendChild(clonedElement);

      await new Promise((resolve) => setTimeout(resolve, 100));
      sanitizeColors(clonedElement);

      const options = getPdfOptions(type, invoiceNum, false);

      return await html2pdf().set(options).from(clonedElement).output("blob");
    } finally {
      if (document.body.contains(tempContainer)) {
        document.body.removeChild(tempContainer);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setAdditionalFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setAdditionalFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSendEmail = async () => {
    if (!emailTo || !order) return;
    setDownloading("email");
    setShowEmailModal(false);

    // Crear backup de orders antes de operaciones que puedan fallar
    backupOrdersToLocal();

    try {
      const [facturaBlob, ticketBlob] = await Promise.all([
        generatePDFBlob(facturaRef.current!, "factura", invoiceNum),
        generatePDFBlob(ticketRef.current!, "ticket", invoiceNum),
      ]);

      const formData = new FormData();
      formData.append("email", emailTo);
      formData.append("subject", `Documentos de Compra NIKOLS - ${accessKey}`);
      formData.append(
        "body",
        emailBody ||
          `Estimado cliente,\n\nAdjunto encontrará su Factura y Ticket de compra ${accessKey}.\n\nGracias por su preferencia.\nNIKOLS`
      );
      formData.append(
        "attachments[]",
        facturaBlob,
        `Factura-${invoiceNum}.pdf`
      );
      formData.append("attachments[]", ticketBlob, `Ticket-${invoiceNum}.pdf`);

      additionalFiles.forEach((file) => {
        formData.append("attachments[]", file);
      });

      const response = await fetch("/ecommerce/api/send_email.php", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setToast({
          message: `Documentos enviados correctamente a ${emailTo}`,
          type: "success",
        });
        setEmailBody("");
        setAdditionalFiles([]);
      } else {
        throw new Error(result.message);
      }
    } catch (error: unknown) {
      const err = error as Error;
      console.error("Error al enviar email:", err);
      // intentar restaurar backup para evitar pérdida de órdenes
      const restored = restoreOrdersFromBackup();
      if (restored) {
        setToast({
          message: `Error al enviar el correo, las órdenes fueron restauradas automáticamente.`,
          type: "error",
        });
      } else {
        setToast({
          message: `Error al enviar el correo: ${err.message || String(error)}`,
          type: "error",
        });
      }
    } finally {
      setDownloading(null);
    }
  };

  const downloadPDF = async (type: "factura" | "ticket") => {
    const element = type === "factura" ? facturaRef.current : ticketRef.current;
    if (!element || !order) return;

    setDownloading(type);
    const loaderOverlay = document.createElement("div");

    try {
      // Crear backup de orders antes de generar PDF
      backupOrdersToLocal();
      const html2pdf = html2pdfRef.current;
      if (!html2pdf) {
        throw new Error("html2pdf.js is not loaded yet.");
      }

      loaderOverlay.style.position = "fixed";
      loaderOverlay.style.inset = "0";
      loaderOverlay.style.backgroundColor = "#f3f4f6";
      loaderOverlay.style.zIndex = "10000";
      loaderOverlay.style.display = "flex";
      loaderOverlay.style.flexDirection = "column";
      loaderOverlay.style.alignItems = "center";
      loaderOverlay.style.justifyContent = "flex-start";
      loaderOverlay.style.overflowY = "auto";
      loaderOverlay.style.padding = "2rem";

      const statusMsg = document.createElement("div");
      statusMsg.style.marginBottom = "2rem";
      statusMsg.style.textAlign = "center";
      statusMsg.innerHTML = `
        <div style="color: #eab308; margin-bottom: 0.5rem;">
          <svg class="animate-spin" style="width: 32px; height: 32px; display: inline-block;" fill="none" viewBox="0 0 24 24">
            <circle style="opacity: 0.25;" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path style="opacity: 0.75;" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
        <div style="font-size: 1.1rem; font-weight: 600; color: #1f2937;">Generando su documento...</div>
      `;
      loaderOverlay.appendChild(statusMsg);

      const clonedElement = element.cloneNode(true) as HTMLElement;
      clonedElement.style.position = "relative";
      clonedElement.style.left = "auto";
      clonedElement.style.top = "auto";
      clonedElement.style.zIndex = "auto";
      clonedElement.style.background = "white";
      clonedElement.style.color = "black";
      clonedElement.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
      clonedElement.style.margin = "0 auto";

      clonedElement.style.width = type === "ticket" ? "300px" : "1000px";
      clonedElement.style.maxWidth = "100%";
      clonedElement.style.height = "auto";
      clonedElement.style.overflow = "visible";

      loaderOverlay.appendChild(clonedElement);
      document.body.appendChild(loaderOverlay);

      loaderOverlay.scrollTop = 0;

      await new Promise((resolve) => setTimeout(resolve, 100));
      sanitizeColors(clonedElement);

      const options = getPdfOptions(type, invoiceNum, true);

      await html2pdf().set(options).from(clonedElement).save();
    } catch (error: unknown) {
      const err = error as Error;
      console.error("Error al generar PDF:", err);
      // restaurar órdenes si el backup existe
      const restored = restoreOrdersFromBackup();
      setToast({
        message: restored
          ? `Error al generar el PDF. Las órdenes fueron restauradas.`
          : `Error al generar el PDF: ${err.message || String(error)}`,
        type: "error",
      });
    } finally {
      if (document.body.contains(loaderOverlay)) {
        document.body.removeChild(loaderOverlay);
      }
      setDownloading(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1a2e]">
        <div className="text-xl text-white flex items-center gap-3">
          <svg
            className="animate-spin h-6 w-6 text-yellow-500"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Cargando documentos...
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1a2e]">
        <div className="text-center bg-[#16213e] p-8 rounded-xl shadow-lg border border-gray-700">
          <svg
            className="w-20 h-20 mx-auto text-gray-500 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h1 className="text-2xl font-bold mb-4 text-white">
            Factura no encontrada
          </h1>
          <p className="text-gray-400 mb-6">
            No se pudo encontrar la factura solicitada
          </p>
          <a
            href="/ecommerce/"
            className="bg-yellow-500 text-black px-6 py-3 rounded-lg hover:bg-yellow-400 transition font-bold"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] py-12 px-4 sm:px-6 lg:px-8 text-slate-200 font-sans selection:bg-blue-500/30 print:bg-white print:py-0 print:px-0 print:text-black print:min-h-0 print:h-auto">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none print:hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-[10001] px-6 py-4 rounded-lg shadow-lg text-white transform transition-all duration-300 ease-in-out flex items-center gap-3 ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.type === "success" ? (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          )}
          <div>
            <h4 className="font-bold">
              {toast.type === "success" ? "¡Éxito!" : "Error"}
            </h4>
            <p className="text-sm">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Modal de Email */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Enviar Documentos
              </h3>
              <button
                onClick={() => setShowEmailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Para:
                </label>
                <input
                  type="email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black transition-shadow"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mensaje:
                </label>
                <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-shadow">
                  <textarea
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder="Escribe un mensaje..."
                    className="w-full px-4 py-3 focus:outline-none text-black min-h-[100px] resize-none block"
                  />

                  {additionalFiles.length > 0 && (
                    <div className="px-4 pb-2 flex flex-wrap gap-2">
                      {additionalFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-1 bg-gray-100 text-xs text-gray-700 px-2 py-1 rounded-full border border-gray-200"
                        >
                          <span className="truncate max-w-[100px]">
                            {file.name}
                          </span>
                          <button
                            onClick={() => removeFile(index)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="bg-gray-50 px-2 py-2 flex items-center gap-1 border-t border-gray-200">
                    <button
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition"
                      title="Formato"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h7"
                        />
                      </svg>
                    </button>
                    <button
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition"
                      title="Emojis"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </button>
                    <button
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition"
                      title="GIFs/Stickers"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </button>
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                    />
                    <button
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition"
                      title="Subir archivos"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                        />
                      </svg>
                    </button>
                    <div className="flex-1"></div>
                    <button
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition"
                      title="Grabar audio"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setShowEmailModal(false)}
                className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleSendEmail}
                disabled={!emailTo || downloading === "email"}
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-lg shadow-blue-500/30 flex items-center gap-2"
              >
                {downloading === "email" ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      ></path>
                    </svg>
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <span>Enviar</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botones de acción superiores */}
      <div className="max-w-5xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden relative z-10">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handlePrint}
            className="group flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-semibold transition-all border border-white/10 hover:border-white/20 backdrop-blur-sm shadow-xl"
          >
            <svg
              className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 00-2 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Imprimir
          </button>
          <button
            onClick={() => downloadPDF("factura")}
            disabled={downloading === "factura"}
            className="group flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50"
          >
            <svg
              className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            {downloading === "factura" ? "Generando..." : "Descargar PDF"}
          </button>
          <button
            onClick={() => downloadPDF("ticket")}
            disabled={downloading === "ticket"}
            className="group flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black rounded-xl font-semibold transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            <svg
              className="w-5 h-5 group-hover:rotate-12 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 012-2h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5z"
              />
            </svg>
            {downloading === "ticket" ? "Generando..." : "Ticket"}
          </button>
          <button
            onClick={() => setShowEmailModal(true)}
            disabled={downloading === "email"}
            className="group flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-emerald-600/20 disabled:opacity-50"
          >
            <svg
              className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            {downloading === "email" ? "Enviando..." : "Enviar Email"}
          </button>
        </div>

        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors font-medium"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Volver
        </button>
      </div>

      {/* Contenedor de la Factura */}
      <div
        id="factura-main-container"
        className="max-w-4xl mx-auto relative z-10 print:max-w-none print:m-0 print:bg-white print:min-h-0 print:block"
      >
        <div
          ref={facturaRef}
          className="relative overflow-hidden rounded-[2rem] bg-white border-2 border-blue-500 print:shadow-none print:border-2 print:border-blue-500 print:rounded-[2rem] shadow-2xl"
        >
          <div className="p-3 print:p-12">
            {/* Header Redesign */}
            <div className="flex justify-between items-start mb-6">
              {/* Logo y Datos Empresa */}
              <div className="flex gap-4 items-start">
                <div className="relative w-24 h-24">
                  <Image
                    src="/ecommerce/logo-oscuro.png"
                    alt="Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="pt-2">
                  <h1 className="text-sm font-bold text-blue-700 uppercase tracking-tighter">
                    CORPORACIÓN EL ROSADO
                  </h1>
                  <p className="text-[10px] font-bold text-blue-600 mb-1">
                    Sistema de Facturación e Inventario
                  </p>
                  <div className="text-[9px] text-gray-500 leading-tight space-y-0.5 mt-2">
                    <p>Av. 9 de Octubre y Boyacá 729, Guayaquil</p>
                    <p>CDLA. KENNEDY NORTE AV. FRANCISCO DE ORELLANA S/N</p>
                    <p>CONTRIBUYENTE ESPECIAL: SI</p>
                    <p>OBLIGADO A LLEVAR CONTABILIDAD: SI</p>
                  </div>
                </div>
              </div>

              {/* RUC / FACTURA / CLAVE */}
              <div className="text-right pt-2">
                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-800">
                    RUC: <span className="font-bold">20123456789</span>
                  </p>
                  <h2 className="text-sm font-bold text-gray-800">
                    FACTURA: <span className="text-blue-600">{accessKey}</span>
                  </h2>
                </div>

                <div className="flex flex-col items-end">
                  <p className="text-[8px] font-bold text-gray-500 uppercase mb-1">
                    CLAVE DE ACCESO
                  </p>
                  <div className="bg-white border border-gray-200 p-1 rounded">
                    <div
                      className="h-8 w-48 bg-black"
                      style={{
                        background:
                          "repeating-linear-gradient(to right, #000 0, #000 1px, #fff 1px, #fff 2px)",
                      }}
                    ></div>
                    <p className="text-[7px] font-mono text-gray-600 mt-0.5 text-center">
                      {accessKey.replace(/-/g, "")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Datos Cliente - Single Row Compact */}
            <div className="grid grid-cols-4 gap-4 mb-4 p-4 border-y border-gray-100 bg-white">
              <div className="flex gap-2 items-baseline">
                <span className="text-[10px] font-bold text-gray-800 uppercase">
                  CLIENTE:
                </span>
                <span className="text-[10px] text-gray-700 uppercase">
                  {order.shippingAddress.firstName}{" "}
                  {order.shippingAddress.lastName}
                </span>
              </div>
              <div className="flex gap-2 items-baseline">
                <span className="text-[10px] font-bold text-gray-800 uppercase">
                  ID:
                </span>
                <span className="text-[10px] text-gray-700">0955567938</span>
              </div>
              <div className="flex gap-2 items-baseline justify-end col-span-2">
                <span className="text-[10px] font-bold text-gray-800 uppercase">
                  FECHA:
                </span>
                <span className="text-[10px] text-gray-700">
                  {new Date(order.createdAt).toLocaleDateString("es-EC")}
                </span>
              </div>
              <div className="flex gap-2 items-baseline">
                <span className="text-[10px] font-bold text-gray-800 uppercase">
                  CONTACTO:
                </span>
                <span className="text-[10px] text-gray-700">
                  {order.shippingAddress.phone}
                </span>
              </div>
              <div className="flex gap-2 items-baseline col-span-3">
                <span className="text-[10px] font-bold text-gray-800 uppercase">
                  DIRECCIÓN:
                </span>
                <span className="text-[10px] text-gray-700 uppercase truncate">
                  {order.shippingAddress.address}
                </span>
              </div>
            </div>

            {/* Tabla de productos compacta */}
            <div className="mb-2 print:mb-8 border border-gray-200 rounded overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white border-b border-gray-300">
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase border-r border-gray-200 text-center w-16">
                      CÓDIGO
                    </th>
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase border-r border-gray-200 text-center w-24">
                      CÓDIGO AUX.
                    </th>
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase border-r border-gray-200">
                      DESCRIPCIÓN
                    </th>
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase border-r border-gray-200 text-center w-20">
                      CANTIDAD
                    </th>
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase border-r border-gray-200 text-right w-24">
                      P.V.P
                    </th>
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase border-r border-gray-200 text-right w-20">
                      DSCTO
                    </th>
                    <th className="py-2 px-3 text-[10px] font-bold text-gray-800 uppercase text-right w-24">
                      TOTAL
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {order.items.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-1.5 px-3 text-[10px] text-gray-600 border-r border-gray-200 text-center font-mono">
                        {String(index + 1).padStart(4, "0")}
                      </td>
                      <td className="py-1.5 px-3 text-[10px] text-gray-600 border-r border-gray-200 text-center font-mono">
                        0000
                      </td>
                      <td className="py-1.5 px-3 text-[11px] text-gray-900 border-r border-gray-200">
                        {item.name}
                      </td>
                      <td className="py-1.5 px-3 text-[10px] text-gray-800 border-r border-gray-200 text-center font-bold">
                        {item.quantity}
                      </td>
                      <td className="py-1.5 px-3 text-[10px] text-gray-600 border-r border-gray-200 text-right font-mono">
                        ${" "}
                        {item.price.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td className="py-1.5 px-3 text-[10px] text-gray-500 border-r border-gray-200 text-right">
                        0%
                      </td>
                      <td className="py-1.5 px-3 text-[11px] text-gray-900 font-bold text-right font-mono">
                        ${" "}
                        {(item.price * item.quantity).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  ))}
                  {/* Filas vacías para relleno si es necesario */}
                  {order.items.length < 3 &&
                    Array.from({ length: 3 - order.items.length }).map(
                      (_, i) => (
                        <tr key={`empty-${i}`}>
                          <td className="py-1 border-r border-gray-100"></td>
                          <td className="py-1 border-r border-gray-100"></td>
                          <td className="py-1 border-r border-gray-100"></td>
                          <td className="py-1 border-r border-gray-100"></td>
                          <td className="py-1 border-r border-gray-100"></td>
                          <td className="py-1 border-r border-gray-100"></td>
                          <td className="py-1"></td>
                        </tr>
                      )
                    )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-start gap-4">
              {/* Información Adicional y Forma de Pago */}
              <div className="flex-1 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-[11px] font-bold text-blue-700 uppercase">
                    INFORMACIÓN ADICIONAL
                  </h3>
                  <div className="p-2 border border-blue-200 bg-white rounded">
                    <p className="text-[10px] font-bold text-gray-800">
                      Observación:{" "}
                      <span className="font-normal text-gray-600">N/A</span>
                    </p>
                  </div>
                </div>

                <div className="border border-gray-300 rounded overflow-hidden">
                  <table className="w-full text-[10px] border-collapse">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-1 px-3 text-left font-bold text-gray-600 border-r border-gray-300">
                          FORMA DE PAGO
                        </th>
                        <th className="py-1 px-3 text-right font-bold text-gray-600 border-r border-gray-300">
                          VALOR
                        </th>
                        <th className="py-1 px-3 text-center font-bold text-gray-600 border-r border-gray-300">
                          PLAZO
                        </th>
                        <th className="py-1 px-3 text-center font-bold text-gray-600">
                          TIEMPO
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300">
                      <tr>
                        <td className="py-1 px-3 text-gray-700 border-r border-gray-300">
                          {getPaymentMethodText(order.paymentMethod)}
                        </td>
                        <td className="py-1 px-3 text-right font-bold text-gray-800 border-r border-gray-300">
                          $
                          {order.total.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td className="py-1 px-3 text-center text-gray-700 border-r border-gray-300">
                          -
                        </td>
                        <td className="py-1 px-3 text-center text-gray-700">
                          -
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Totales */}
              <div className="w-56 border border-gray-300 rounded overflow-hidden shadow-none bg-white">
                <table className="w-full text-[10px]">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="py-1 px-3 text-gray-600 font-medium border-r border-gray-200 w-3/5">
                        SUBTOTAL 12%
                      </td>
                      <td className="py-1 px-3 text-right text-gray-800 font-bold">
                        ${" "}
                        {(order.total / (1 + IVA_RATE)).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1 px-3 text-gray-600 font-medium border-r border-gray-200">
                        SUBTOTAL 0%
                      </td>
                      <td className="py-1 px-3 text-right text-gray-800 font-bold">
                        $ 0.00
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1 px-3 text-gray-600 font-medium border-r border-gray-200">
                        DESCUENTO
                      </td>
                      <td className="py-1 px-3 text-right text-gray-800 font-bold">
                        $ 0.00
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1 px-3 text-gray-600 font-medium border-r border-gray-200">
                        IVA 15%
                      </td>
                      <td className="py-1 px-3 text-right text-gray-800 font-bold">
                        ${" "}
                        {(order.total - (order.total / (1 + IVA_RATE))).toLocaleString(
                          "en-US",
                          { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                        )}
                      </td>
                    </tr>
                    <tr className="bg-blue-600">
                      <td className="py-1.5 px-3 text-white font-bold border-r border-blue-500">
                        TOTAL
                      </td>
                      <td className="py-1.5 px-3 text-right text-white font-black">
                        ${" "}
                        {order.total.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer / Firmas */}
            <div className="mt-12 flex flex-col items-center">
              <div className="w-64 border-t-2 border-dashed border-gray-400 pt-3 text-center">
                <p className="text-[12px] font-bold text-gray-800 uppercase tracking-widest leading-tight">
                  RECIBÍ CONFORME
                </p>
              </div>
              <p className="text-center text-[8px] text-gray-400 mt-6 italic leading-tight">
                Este documento es una representación impresa de un comprobante
                electrónico generado por NIKOLS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket oculto para generar PDF */}
      <div className="fixed -left-[9999px]">
        <div
          ref={ticketRef}
          className="w-[300px] bg-white p-4 text-black text-xs"
          style={{ fontFamily: "'Courier New', Courier, monospace" }}
        >
          <div className="text-center mb-4">
            {/* Mostrar logo en blanco y negro para el ticket */}
            <Image
              src="/ecommerce/logo-bw.svg"
              alt="NIKOLS"
              width={160}
              height={160}
              className="block mx-auto object-contain"
            />
            <p className="text-[10px] mt-2">RUC: 20123456789</p>
          </div>
          <div className="text-center font-bold text-sm mb-2 uppercase">
            Documento de Venta
          </div>
          <div className="flex justify-center mb-1">
            <div
              className="h-8 w-48 bg-black opacity-80"
              style={{
                background:
                  "repeating-linear-gradient(to right, black 0, black 1px, white 1px, white 2px)",
              }}
            ></div>
          </div>
          <div className="text-center text-[10px] mb-4">{accessKey}</div>
          <div className="mb-4 text-[10px]">
            <div className="flex justify-between">
              <span>
                Fecha: {new Date(order.createdAt).toLocaleDateString()}
              </span>
              <span>
                Hora: {new Date(order.createdAt).toLocaleTimeString()}
              </span>
            </div>
            <p>
              Cliente: {order.shippingAddress.firstName}{" "}
              {order.shippingAddress.lastName}
            </p>
          </div>
          <div className="border-b border-black mb-2"></div>
          {order.items.map((item, index) => (
            <div key={index} className="mb-2 text-[10px]">
              <div className="font-bold">{item.name.toUpperCase()}</div>
              <div className="flex">
                <span className="flex-1 text-gray-600">
                  {item.price.toFixed(2)}
                </span>
                <span className="w-8 text-center">{item.quantity}</span>
                <span className="w-16 text-right">
                  {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
          <div className="border-b border-black my-4"></div>
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>TOTAL COMPRA</span>
            <span>$ {order.total.toFixed(2)}</span>
          </div>
          <div className="text-center text-[10px]">GRACIAS POR SU COMPRA</div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            margin: 0 !important;
            size: auto !important;
          }
          html,
          body {
            background: white !important;
            background-color: white !important;
            height: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          /* Targeted ID and class hiding for Christmas effects */
          #christmas-lights,
          #christmas-snow,
          .fixed,
          [class*="Lights"],
          [class*="Snow"],
          [class*="Christmas"],
          .pointer-events-none,
          .print\\:hidden,
          header,
          footer,
          nav {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            height: 0 !important;
            width: 0 !important;
            overflow: hidden !important;
            position: absolute !important;
            top: -9999px !important;
          }
          /* Ensure the invoice container is the ONLY thing shown */
          #factura-main-container {
            display: block !important;
            position: relative !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            min-height: 0 !important;
            height: auto !important;
            page-break-after: avoid !important;
            page-break-before: avoid !important;
          }
          /* Increase spacing for print */
          #factura-main-container > div > div {
            padding: 3rem !important;
          }
          /* Add space between sections */
          #factura-main-container [class*="mb-"] {
            margin-bottom: 1.5rem !important;
          }
          /* Reset ANY potential height constraint on parents */
          #__next,
          main,
          section,
          div:not(#factura-main-container) {
            min-height: 0 !important;
            height: auto !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
}
