"use client";

import { useSearchParams } from "next/navigation";

type InvoiceActionsProps = {
    downloading: string | null;
    handlePrint: () => void;
    downloadPDF: (type: "factura" | "ticket") => void;
    setShowEmailModal: (show: boolean) => void;
};

export default function InvoiceActions({
    downloading,
    handlePrint,
    downloadPDF,
    setShowEmailModal,
}: InvoiceActionsProps) {
    return (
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
    );
}
