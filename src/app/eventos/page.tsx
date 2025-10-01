'use client';

import { useEffect, useState } from 'react';

interface Evento {
  id: number;
  Titulo: string;
  Fecha: string;
  Ubicacion: string;
  descripcion: string;
}

export default function Eventos() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEventos() {
      try {
        const res = await fetch('https://68dc70597cd1948060aa48cd.mockapi.io/api/Eventos/Eventos');
        const data: Evento[] = await res.json();
        setEventos(data);
      } catch (error) {
        console.error('Error al cargar eventos:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchEventos();
  }, []);

  if (loading) return <p className="text-center mt-10">Cargando eventos...</p>;

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Eventos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {eventos.map((evento) => (
          <div
            key={evento.id}
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-2xl transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold mb-2 c-black">{evento.Titulo}</h2>
            <p className="text-gray-600 mb-1"><strong>Fecha:</strong> {evento.Fecha}</p>
            <p className="text-gray-600 mb-3"><strong>Ubicación:</strong> {evento.Ubicacion}</p>
            <p className="text-gray-700">{evento.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
