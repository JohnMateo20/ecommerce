"use client";

import Image from "next/image";
import { Order } from "@/types";

type TicketProps = {
    order: Order;
    accessKey: string;
    ticketRef: React.RefObject<HTMLDivElement>;
};

export default function Ticket({ order, accessKey, ticketRef }: TicketProps) {
    return (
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
    );
}
