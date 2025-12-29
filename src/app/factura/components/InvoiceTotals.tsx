"use client";

import { Order } from "@/types";

type InvoiceTotalsProps = {
    order: Order;
    getPaymentMethodText: (method: string) => string;
    IVA_RATE: number;
};

export default function InvoiceTotals({ order, getPaymentMethodText, IVA_RATE }: InvoiceTotalsProps) {
    return (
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
    );
}
