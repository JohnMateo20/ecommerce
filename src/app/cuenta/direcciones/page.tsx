"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

interface Address {
  id: number;
  name: string;
  recipient: string;
  phone: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  reference: string;
  isDefault: boolean;
  type: "casa" | "trabajo" | "otro";
}

export default function DireccionesPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      name: "Casa",
      recipient: "Juan Pérez",
      phone: "+593 99 123 4567",
      street: "Av. Francisco de Orellana 234, Edificio Blue Towers, Piso 5",
      city: "Guayaquil",
      province: "Guayas",
      postalCode: "090150",
      reference: "Frente al centro comercial Mall del Sol",
      isDefault: true,
      type: "casa"
    },
    {
      id: 2,
      name: "Oficina",
      recipient: "Juan Pérez",
      phone: "+593 99 123 4567",
      street: "Av. 9 de Octubre 456, Oficina 302",
      city: "Guayaquil",
      province: "Guayas",
      postalCode: "090101",
      reference: "Edificio Gran Pasaje, tercer piso",
      isDefault: false,
      type: "trabajo"
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    recipient: "",
    phone: "",
    street: "",
    city: "",
    province: "",
    postalCode: "",
    reference: "",
    type: "casa" as "casa" | "trabajo" | "otro"
  });

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/ecommerce/cuenta/login/");
    }
  }, [user, isLoading, router]);

  const handleOpenModal = (address?: Address) => {
    if (address) {
      setEditingAddress(address);
      setFormData({
        name: address.name,
        recipient: address.recipient,
        phone: address.phone,
        street: address.street,
        city: address.city,
        province: address.province,
        postalCode: address.postalCode,
        reference: address.reference,
        type: address.type
      });
    } else {
      setEditingAddress(null);
      setFormData({
        name: "",
        recipient: user?.firstName + " " + user?.lastName || "",
        phone: "",
        street: "",
        city: "",
        province: "",
        postalCode: "",
        reference: "",
        type: "casa"
      });
    }
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingAddress) {
      setAddresses(addresses.map(addr => 
        addr.id === editingAddress.id 
          ? { ...addr, ...formData }
          : addr
      ));
    } else {
      const newAddress: Address = {
        id: Date.now(),
        ...formData,
        isDefault: addresses.length === 0
      };
      setAddresses([...addresses, newAddress]);
    }
    
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    const addr = addresses.find(a => a.id === id);
    if (addr?.isDefault && addresses.length > 1) {
      const remaining = addresses.filter(a => a.id !== id);
      remaining[0].isDefault = true;
      setAddresses(remaining);
    } else {
      setAddresses(addresses.filter(a => a.id !== id));
    }
  };

  const handleSetDefault = (id: number) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "casa":
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
        );
      case "trabajo":
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-nikols py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/ecommerce/" className="hover:text-blue-600">Inicio</Link>
            <span>/</span>
            <Link href="/ecommerce/cuenta/perfil/" className="hover:text-blue-600">Mi Cuenta</Link>
            <span>/</span>
            <span className="text-gray-800 dark:text-white">Direcciones</span>
          </nav>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            Mis Direcciones
          </h1>
          
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
            Agregar dirección
          </button>
        </div>

        {addresses.length === 0 ? (
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              No tienes direcciones guardadas
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Agrega una dirección para recibir tus pedidos
            </p>
            <button
              onClick={() => handleOpenModal()}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Agregar mi primera dirección
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
              <div
                key={address.id}
                className={`bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-6 relative ${
                  address.isDefault ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {address.isDefault && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Predeterminada
                    </span>
                  </div>
                )}

                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    address.type === 'casa' ? 'bg-green-100 dark:bg-green-900 text-green-600' :
                    address.type === 'trabajo' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600' :
                    'bg-gray-100 dark:bg-gray-800 text-gray-600'
                  }`}>
                    {getTypeIcon(address.type)}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                      {address.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {address.recipient}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                      {address.street}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      {address.city}, {address.province} {address.postalCode}
                    </p>
                    {address.reference && (
                      <p className="text-gray-400 dark:text-gray-500 text-sm mt-1 italic">
                        Ref: {address.reference}
                      </p>
                    )}
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                      {address.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4 pt-4 border-t dark:border-gray-700">
                  <button
                    onClick={() => handleOpenModal(address)}
                    className="flex items-center gap-1 px-3 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition text-sm font-medium"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                    Editar
                  </button>
                  
                  {!address.isDefault && (
                    <button
                      onClick={() => handleSetDefault(address.id)}
                      className="flex items-center gap-1 px-3 py-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition text-sm font-medium"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                      Establecer como predeterminada
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleDelete(address.id)}
                    className="flex items-center gap-1 px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition text-sm font-medium ml-auto"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Volver */}
        <div className="text-center mt-8">
          <Link 
            href="/ecommerce/cuenta/perfil/"
            className="text-blue-600 hover:underline font-medium"
          >
            ← Volver a Mi Perfil
          </Link>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-2xl w-full max-w-lg my-8">
            <div className="p-6 border-b dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                {editingAddress ? "Editar dirección" : "Nueva dirección"}
              </h2>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nombre de la dirección *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Ej: Casa, Oficina"
                    required
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Tipo
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as "casa" | "trabajo" | "otro"})}
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                  >
                    <option value="casa">🏠 Casa</option>
                    <option value="trabajo">🏢 Trabajo</option>
                    <option value="otro">📍 Otro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Nombre del destinatario *
                </label>
                <input
                  type="text"
                  value={formData.recipient}
                  onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                  required
                  className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Teléfono de contacto *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+593 99 123 4567"
                  required
                  className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Dirección completa *
                </label>
                <input
                  type="text"
                  value={formData.street}
                  onChange={(e) => setFormData({...formData, street: e.target.value})}
                  placeholder="Calle, número, edificio, piso..."
                  required
                  className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Ciudad *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    required
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Provincia *
                  </label>
                  <select
                    value={formData.province}
                    onChange={(e) => setFormData({...formData, province: e.target.value})}
                    required
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Azuay">Azuay</option>
                    <option value="Bolívar">Bolívar</option>
                    <option value="Cañar">Cañar</option>
                    <option value="Carchi">Carchi</option>
                    <option value="Chimborazo">Chimborazo</option>
                    <option value="Cotopaxi">Cotopaxi</option>
                    <option value="El Oro">El Oro</option>
                    <option value="Esmeraldas">Esmeraldas</option>
                    <option value="Galápagos">Galápagos</option>
                    <option value="Guayas">Guayas</option>
                    <option value="Imbabura">Imbabura</option>
                    <option value="Loja">Loja</option>
                    <option value="Los Ríos">Los Ríos</option>
                    <option value="Manabí">Manabí</option>
                    <option value="Morona Santiago">Morona Santiago</option>
                    <option value="Napo">Napo</option>
                    <option value="Orellana">Orellana</option>
                    <option value="Pastaza">Pastaza</option>
                    <option value="Pichincha">Pichincha</option>
                    <option value="Santa Elena">Santa Elena</option>
                    <option value="Santo Domingo">Santo Domingo</option>
                    <option value="Sucumbíos">Sucumbíos</option>
                    <option value="Tungurahua">Tungurahua</option>
                    <option value="Zamora Chinchipe">Zamora Chinchipe</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Código postal
                </label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  placeholder="090150"
                  className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Referencia (opcional)
                </label>
                <textarea
                  value={formData.reference}
                  onChange={(e) => setFormData({...formData, reference: e.target.value})}
                  placeholder="Ej: Frente al parque, casa color azul..."
                  rows={2}
                  className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white resize-none"
                />
              </div>
            </form>

            <div className="p-6 border-t dark:border-gray-700 flex gap-3">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border dark:border-gray-700 rounded-lg font-bold text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
              >
                {editingAddress ? "Guardar cambios" : "Agregar dirección"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
