import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';

const BOOKING_URL = 'https://ayo.co.id/v/courtline';

const courts = [
  {
    id: 'vibora',
    name: 'Vibora Court',
    image: '/images/fasilitas/sarana/lapanganpadelvibora.jpg',
    description:
      'Lapangan premium berstandar internasional yang dirancang untuk menghadirkan pengalaman bermain padel terbaik. Cocok untuk pertandingan kompetitif, latihan intensif, maupun sesi bermain bersama teman dalam suasana yang nyaman dan profesional.',
    specs: [
      'IPF-Certified Panoramic Court',
      'Dimensi standar padel (20m × 10m)',
      'Rumput sintetis berkualitas tinggi',
      'Desain panoramic untuk visibilitas optimal',
      'Ideal untuk pertandingan dan latihan',
      'Terintegrasi dengan fasilitas premium Courtline',
    ],
  },
  {
    id: 'bandeja',
    name: 'Bandeja Court',
    image: '/images/fasilitas/sarana/lapanganpadelbandeja.jpg',
    description:
      'Lapangan premium kedua kami yang menawarkan kualitas permainan yang sama dengan atmosfer yang modern dan nyaman. Pilihan sempurna untuk coaching session, latihan rutin, maupun permainan santai bersama komunitas.',
    specs: [
      'IPF-Certified Panoramic Court',
      'Dimensi standar padel (20m × 10m)',
      'Rumput sintetis berkualitas tinggi',
      'Desain panoramic untuk visibilitas optimal',
      'Cocok untuk coaching dan recreational play',
      'Terintegrasi dengan fasilitas premium Courtline',
    ],
  },
];

export default function CourtsSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="courts" className="py-24 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            IPF-CERTIFIED
          </span>
          <h2 className="section-title">Lapangan Premium Kami</h2>
          <p className="section-subtitle">
            Dua lapangan berstandar internasional yang dirancang untuk setiap level permainan.
          </p>
        </ScrollReveal>

        {/* Tabs */}
        <div className="mt-10 flex justify-center gap-2">
          {courts.map((court, i) => (
            <button
              key={court.id}
              onClick={() => setActiveTab(i)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                activeTab === i
                  ? 'bg-court-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
              }`}
            >
              {court.name}
            </button>
          ))}
        </div>

        {/* Court Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid items-center gap-10 lg:grid-cols-2"
          >
            <div className="relative overflow-hidden rounded-3xl aspect-[4/3]">
              <img
                src={courts[activeTab].image}
                alt={courts[activeTab].name}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm border border-white/20">
                  IPF-Certified
                </span>
                <span className="rounded-full bg-court-500/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {courts[activeTab].name}
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                {courts[activeTab].name}
              </h3>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
                {courts[activeTab].description}
              </p>
              <ul className="mt-6 space-y-3">
                {courts[activeTab].specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-3">
                    <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-court-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{spec}</span>
                  </li>
                ))}
              </ul>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8"
              >
                Book This Court
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
