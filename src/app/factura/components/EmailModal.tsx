"use client";

import { useRef } from "react";

type EmailModalProps = {
    emailTo: string;
    setEmailTo: (email: string) => void;
    emailBody: string;
    setEmailBody: (body: string) => void;
    additionalFiles: File[];
    removeFile: (index: number) => void;
    handleSendEmail: () => void;
    setShowEmailModal: (show: boolean) => void;
    downloading: string | null;
    handleFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function EmailModal({
    emailTo,
    setEmailTo,
    emailBody,
    setEmailBody,
    additionalFiles,
    removeFile,
    handleSendEmail,
    setShowEmailModal,
    downloading,
    handleFileSelect,
}: EmailModalProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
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
    );
}
