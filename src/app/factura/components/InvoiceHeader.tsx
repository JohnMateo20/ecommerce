"use client";

import Image from "next/image";

type InvoiceHeaderProps = {
    accessKey: string;
};

export default function InvoiceHeader({ accessKey }: InvoiceHeaderProps) {
    return (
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
    );
}
