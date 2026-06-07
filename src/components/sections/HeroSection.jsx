import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import CountUp from '../animations/CountUp';

const BOOKING_URL = 'https://ayo.co.id/v/courtline';

const stats = [
  { value: 2, suffix: '', label: 'Premium Courts (IPF-Certified)' },
  { value: 5.0, suffix: '', label: 'Rating · 197 Reviews' },
  { value: 95, suffix: 'K', label: 'Mulai per sesi' },
];

export default function HeroSection() {
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleCanPlay = () => setVideoLoaded(true);
    video.addEventListener('canplay', handleCanPlay);
    if (video.readyState >= 3) setVideoLoaded(true);
    return () => video.removeEventListener('canplay', handleCanPlay);
  }, []);

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster="/videos/halaman-utama.mp4?poster"
          preload="auto"
        >
          <source src="/videos/halaman-utama.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-court-900/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-court relative z-10 py-32 pt-24 sm:pt-32">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-4 inline-block rounded-full border border-court-400/40 bg-court-500/10 px-4 py-1.5 text-sm font-medium text-court-300 backdrop-blur-sm"
          >
            Premium Indoor Padel · Cimahi
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl"
          >
            Premium Indoor
            <br />
            <span className="text-gradient">Padel Experience</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300"
          >
            Courtline menghadirkan pengalaman bermain padel premium dengan fasilitas kelas dunia. Nikmati 2 lapangan IPF-Certified yang dirancang untuk kenyamanan dan performa terbaik Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary px-8 py-4 text-base">
              Book Now
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <a href="#about" className="btn-secondary border-white/30 px-8 py-4 text-base text-white hover:bg-white/10">
              Lihat Lapangan
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="mt-16 grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:grid-cols-3"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-xs text-gray-400"
        >
          <span>Scroll</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
}
