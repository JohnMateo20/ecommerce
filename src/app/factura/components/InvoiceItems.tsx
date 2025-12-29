"use client";

import { Order } from "@/types";

type InvoiceItemsProps = {
    order: Order;
};

export default function InvoiceItems({ order }: InvoiceItemsProps) {
    return (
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
    );
}
