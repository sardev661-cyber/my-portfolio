import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skills = [
    'JavaScript/TypeScript',
    'React & Next.js',
    'Node.js & Express',
    'PostgreSQL & MongoDB',
    'Tailwind CSS',
    'Git & GitHub',
    'Docker',
    'AWS',
  ];

  const timeline = [
    { year: '2024', text: 'Escribí mi primera línea de código en serio. No volví a dormir igual.' },
    { year: '2025', text: 'Construí mi primer proyecto full stack y entendí por qué existe el café.' },
  ];

  const funFacts = [
    { emoji: '⚡', text: 'Puedo debuggear un error en producción más rápido que pidiendo un café' },
    { emoji: '🌙', text: 'Mis mejores ideas llegan después de las 11pm (lo siento, equipo)' },
    { emoji: '🧩', text: 'Me obsesiona resolver problemas de UX tanto como los de backend' },
    { emoji: '📚', text: 'Siempre tengo una pestaña abierta con documentación que "voy a leer después"' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Sobre Mí</h1>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ¡Hola! Soy {personalInfo.name} 👋
            </h2>
            <div className="prose text-gray-700 space-y-4">
              <p>
                No empecé programando por vocación: empecé porque quería entender
                cómo funcionaban las cosas que usaba todos los días. Esa curiosidad
                nunca se fue, y hoy se traduce en aplicaciones web rápidas,
                accesibles y bien pensadas de principio a fin.
              </p>
              <p>
                Me gusta tratar cada proyecto como un problema de diseño tanto
                como uno técnico: no basta con que el código funcione, tiene que
                sentirse bien usarlo. Por eso le doy tanta importancia al
                rendimiento, la experiencia de usuario y los detalles que casi
                nadie nota — pero todos sienten.
              </p>
              <p>
                Fuera del código, soy de los que abre 30 pestañas para resolver
                un solo bug, colecciona ideas de proyectos que &quot;algún día&quot;
                hará, y cree firmemente que un buen README dice mucho de un
                desarrollador.
              </p>
            </div>
          </div>
        </div>

        {/* Fun Facts */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Datos Curiosos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {funFacts.map((fact) => (
              <div
                key={fact.text}
                className="bg-white p-4 rounded-lg shadow-md flex items-start gap-3 hover:shadow-lg transition-shadow"
              >
                <span className="text-2xl">{fact.emoji}</span>
                <p className="text-gray-700">{fact.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Mi Camino
          </h2>
          <div className="space-y-6 border-l-2 border-blue-600 pl-6">
            {timeline.map((item) => (
              <div key={item.year} className="relative">
                <span className="absolute -left-[34px] top-0 w-4 h-4 bg-blue-600 rounded-full" />
                <p className="text-sm font-bold text-blue-600">{item.year}</p>
                <p className="text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section con lazy loading implícito */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <p className="font-semibold text-gray-800">{skill}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}