"use client";

import { Order } from "@/types";

type InvoiceClientProps = {
    order: Order;
};

export default function InvoiceClient({ order }: InvoiceClientProps) {
    return (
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
    );
}
