import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';

const BOOKING_URL = 'https://ayo.co.id/v/courtline';

const galleryPhotos = [
  {
    src: '/images/fasilitas/sarana/lapanganpadelvibora.jpg',
    title: 'Vibora Court',
    description:
      'Lapangan Vibora, IPF-Certified Panoramic Court berstandar internasional dengan rumput sintetis premium. Ideal untuk pertandingan kompetitif dan latihan intensif.',
    rotate: -2,
  },
  {
    src: '/images/fasilitas/sarana/lapanganpadelbandeja.jpg',
    title: 'Bandeja Court',
    description:
      'Lapangan Bandeja, menawarkan kualitas permainan setara dengan suasana modern dan nyaman. Pilihan tepat untuk coaching session dan recreational play.',
    rotate: 2,
  },
  {
    src: '/images/fasilitas/sarana/indoor-padel-court-facility.jpg',
    title: 'Panoramik Venue',
    description:
      'Dua lapangan padel standar internasional dengan dinding kaca panoramik dan tribun penonton yang nyaman di sisinya.',
    rotate: -1,
  },
  {
    src: '/images/fasilitas/sarana/hero-poster.jpg',
    title: 'Certified Padel Player',
    description:
      'Tempa dirimu menjadi pemain padel bersertifikat di lapangan terbaik Cimuli bergabunglah bersama komunitas kami.',
    rotate: 1.5,
  },
  {
    src: '/images/fasilitas/sarana/tempatnonton-otherside.jpg',
    title: 'Tribun Penonton',
    description:
      'Area tribun bertingkat yang nyaman, dirancang agar penonton dapat menikmati setiap aksi permainan dari sudut terbaik.',
    rotate: -1,
  },
  {
    src: '/images/fasilitas/toilet/fasilitastoilet.jpg',
    title: 'Toilet Premium',
    description:
      'Fasilitas toilet mewah dengan countertop marmer, panel kayu, dan pencahayaan artistik setara hotel bintang lima.',
    rotate: 2,
  },
  {
    src: '/images/fasilitas/toilet/showerroom.jpg',
    title: 'Shower Room',
    description:
      'Kamar mandi premium dengan shower berkualitas tinggi. Bersihkan diri dan pulih sempurna setelah sesi bermain.',
    rotate: -1.5,
  },
  {
    src: '/images/fasilitas/sarana/saranamenjualmakanan.jpg',
    title: 'Cafe & Resto',
    description:
      'Isi ulang energi di area cafe kami. Tersedia berbagai pilihan makanan ringan dan minuman segar setelah bermain.',
    rotate: 1,
  },
  {
    src: '/images/fasilitas/sarana/halaman%20belakang.png',
    title: 'Halaman Belakang',
    description:
      'Area outdoor asri dengan meja santai, kursi, dan taman hijau alami, spot sempurna untuk bersantai sebelum atau setelah bermain.',
    rotate: -1.5,
  },
  {
    src: '/images/fasilitas/sarana/fasilitassholat.jpg',
    title: 'Musholla',
    description:
      'Ruang sholat yang bersih, tenang, dan nyaman tersedia untuk para pemain dan pengunjung yang ingin beribadah.',
    rotate: -2.5,
  },
  {
    src: '/images/fasilitas/toilet/tempatsantaiditoilet.jpg',
    title: 'Ruang Ganti',
    description:
      'Ruang ganti ber-AC dengan bangku berlapis kain empuk dan dinding kayu slatted. Nyaman untuk persiapan sebelum bermain.',
    rotate: 2.5,
  },
  {
    src: '/images/fasilitas/sarana/showcase-poster.jpg',
    title: 'Area Resepsionis',
    description:
      'Staf profesional kami siap menyambut dan membantu segala keperluan Anda sejak pertama kali memasuki venue.',
    rotate: -1,
  },
  {
    src: '/images/fasilitas/sarana/courtline.jpg',
    title: 'Identitas Courtline',
    description:
      'Signage ikonik courtline. tepat di dalam venue, simbol dari venue padel premium yang hadir untuk komunitas Cimuli.',
    rotate: 1.5,
  },
  {
    src: '/images/fasilitas/toilet/tempatuntuk.jpg',
    title: 'Area Vanity',
    description:
      'Area wastafel premium dengan countertop marmer, cermin LED, dan hair dryer tersedia, tampil prima setelah bermain.',
    rotate: -2,
  },
];

export default function GallerySection() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <section id="gallery" className="py-24 sm:py-32 overflow-hidden">
      {/* ── Photo Gallery ── */}
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            GALERI
          </span>
          <h2 className="section-title">Gallery Courtline</h2>
          <p className="section-subtitle">
            Setiap sudut Courtline dirancang untuk memberikan pengalaman terbaik.
            Jelajahi venue kami melalui foto-foto berikut.
          </p>
        </ScrollReveal>

        {/* Stacked Polaroid Grid */}
        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {galleryPhotos.map((photo, i) => (
            <motion.div
              key={i}
              className="mb-6 break-inside-avoid"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
            >
              {/* Polaroid card */}
              <motion.div
                className="group relative cursor-default"
                animate={{ rotate: photo.rotate }}
                whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
                transition={{ type: 'spring', stiffness: 160, damping: 22 }}
              >
                {/* Frame */}
                <div className="rounded-sm bg-white p-2 shadow-[4px_6px_24px_rgba(0,0,0,0.18)] transition-shadow duration-500 group-hover:shadow-[8px_12px_40px_rgba(0,0,0,0.28)] dark:bg-neutral-900 dark:shadow-[4px_6px_24px_rgba(0,0,0,0.5)] dark:group-hover:shadow-[8px_12px_40px_rgba(0,0,0,0.7)]">
                  {/* Photo + overlay container */}
                  <div className="relative overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Description overlay — slides up on hover */}
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="translate-y-3 p-3 transition-transform duration-300 group-hover:translate-y-0">
                        <p className="text-[11px] leading-relaxed text-gray-200">
                          {photo.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Polaroid caption — always visible */}
                  <div className="flex h-10 items-center justify-center px-2">
                    <p className="text-center text-[13px] font-medium tracking-wide text-gray-700 dark:text-gray-300">
                      {photo.title}
                    </p>
                  </div>
                </div>

                {/* Tape / pin decoration */}
                <div className="absolute -top-2.5 left-1/2 h-5 w-10 -translate-x-1/2 rounded-sm bg-yellow-200/70 shadow-sm backdrop-blur-sm dark:bg-yellow-400/30" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Courtline in Motion — Video as Background ── */}
      <div className="relative mt-32 overflow-hidden">
        {/* Autoplay video background — no controls */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full min-h-[520px] w-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/foto-per-foto.mp4" type="video/mp4" />
        </video>

        {/* Layered gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-court-900/30" />

        {/* Content on top of video */}
        <div className="relative z-10 flex min-h-[520px] flex-col items-center justify-center px-4 py-28 text-center">
          <ScrollReveal>
            <motion.span
              className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-1.5 text-xs font-semibold tracking-widest text-white backdrop-blur-sm"
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              COURTLINE IN MOTION
            </motion.span>

            <motion.h2
              className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Rasakan Atmosfer Courtline
            </motion.h2>

            <motion.p
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Setiap momen di Courtline adalah pengalaman tak terlupakan.
              Venue premium, komunitas hangat, dan lapangan IPF-Certified, semua ada di sini.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-court-500 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-court-900/40 transition-all hover:bg-court-400 hover:scale-105 hover:shadow-xl"
              >
                Book and Experience It Yourself
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
