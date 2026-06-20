import type { Metadata } from 'next';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: `Contacto | ${personalInfo.name}`,
  description: 'Ponte en contacto conmigo para colaborar en proyectos de desarrollo web.',
  openGraph: {
    title: `Contacto | ${personalInfo.name}`,
    description: 'Ponte en contacto conmigo para colaborar en proyectos de desarrollo web.',
    url: `${personalInfo.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-4">Contáctame</h1>
      <p className="text-gray-600 mb-8">
        ¿Tienes un proyecto en mente o quieres conversar sobre desarrollo web?
        Escríbeme por cualquiera de estos canales.
      </p>

      <div className="space-y-4 mb-10">
        <a href={`mailto:${personalInfo.email}`} className="block text-blue-600 hover:underline">
          ✉️ {personalInfo.email}
        </a>
        <a href={personalInfo.github} target="_blank" className="block text-blue-600 hover:underline">
          🐙 GitHub
        </a>
        <a href={personalInfo.linkedin} target="_blank" className="block text-blue-600 hover:underline">
          💼 LinkedIn
        </a>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input type="text" name="name" required
            className="w-full border rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Correo</label>
          <input type="email" name="email" required
            className="w-full border rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Mensaje</label>
          <textarea name="message" rows={5} required
            className="w-full border rounded-md px-3 py-2" />
        </div>
        <button type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
          Enviar mensaje
        </button>
      </form>
    </main>
  );
}