import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';

const BOOKING_URL = 'https://ayo.co.id/v/courtline';
const API = '/api';

const defaultReviews = [
  {
    id: 'seed-1',
    name: 'Arasy',
    message: 'lapang terbaik di cimahi sejauh ini sih. cuman req kak buat promosi/diskon/dll juga biar ga kalah sama sebelah 😁',
    court: 'Vibora Court',
    rating: 5,
    date: '2026-05-12',
  },
  {
    id: 'seed-2',
    name: 'Batin Permaisuri',
    message: 'venuenya keren bangett.. de best pokoknya 🏆',
    court: 'Vibora Court',
    rating: 5,
    date: '2026-01-21',
  },
  {
    id: 'seed-3',
    name: 'Rilo Puji Adicondro',
    message: 'terbaik courtline',
    court: 'Bandeja Court',
    rating: 5,
    date: '2026-02-11',
  },
  {
    id: 'seed-4',
    name: 'Armanda Chandra',
    message: 'keren',
    court: 'Bandeja Court',
    rating: 5,
    date: '2026-04-02',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const loadComments = async () => {
    try {
      const res = await fetch(`${API}/comments`);
      if (res.ok) {
        const data = await res.json();
        setComments(data);
      }
    } catch {}
  };

  useEffect(() => {
    loadComments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (res.ok) {
        setName('');
        setMessage('');
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
        loadComments();
      } else {
        setError('Gagal mengirim komentar. Silakan coba lagi.');
      }
    } catch {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    }
    setSubmitting(false);
  };

  const allReviews = [
    ...defaultReviews.map((r) => ({ ...r, isSeed: true })),
    ...comments
      .filter((c) => !defaultReviews.some((s) => s.message === c.message))
      .map((c) => ({ ...c, isSeed: false })),
  ];

  return (
    <section id="reviews" className="bg-gray-50 py-24 dark:bg-gray-900/50 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            REVIEWS
          </span>
          <h2 className="section-title">What Players Say</h2>
          <p className="section-subtitle">
            Pengalaman nyata dari pengunjung dan pemain yang telah menghabiskan waktu di Courtline.
          </p>
          {/* Aggregate Rating */}
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:flex-wrap">
            {/* Main score */}
            <div className="inline-flex items-center gap-3 rounded-full border border-yellow-200 bg-yellow-50 px-5 py-2 dark:border-yellow-800 dark:bg-yellow-950/30">
              <StarRating rating={5} />
              <span className="font-display text-lg font-bold text-yellow-700 dark:text-yellow-400">5.0</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">· 197 Rating · 30 Ulasan</span>
            </div>
            {/* Sub-scores */}
            <div className="flex items-center gap-2 flex-wrap rounded-full border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <span className="text-gray-500 dark:text-gray-400">Kebersihan</span>
              <span className="font-semibold text-court-600 dark:text-court-400">4.98</span>
              <span className="text-gray-300 dark:text-gray-600">·</span>
              <span className="text-gray-500 dark:text-gray-400">Kondisi Lapangan</span>
              <span className="font-semibold text-court-600 dark:text-court-400">4.96</span>
              <span className="text-gray-300 dark:text-gray-600">·</span>
              <span className="text-gray-500 dark:text-gray-400">Komunikasi</span>
              <span className="font-semibold text-court-600 dark:text-court-400">4.96</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Reviews List */}
        <div className="mt-12 space-y-6">
          {allReviews.map((c) => (
            <ScrollReveal key={c.id}>
              <div className="card-court">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-court-100 font-semibold text-court-700 dark:bg-court-900/50 dark:text-court-400">
                      {c.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{c.name}</p>
                        {c.rating && <StarRating rating={c.rating} />}
                      </div>
                      {c.court && (
                        <p className="text-xs font-medium text-court-600 dark:text-court-400">{c.court}</p>
                      )}
                      <p className="text-xs text-gray-500">
                        {c.date
                          ? new Date(c.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                          : c.created_at
                          ? new Date(c.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                          : ''}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{c.message}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comment Form */}
        <ScrollReveal className="mt-12">
          <div className="mx-auto max-w-xl">
            <h3 className="mb-6 text-center font-display text-xl font-semibold">Tinggalkan Komentar</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>
              <div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis komentar Anda..."
                  rows={4}
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>
              {success && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-court-600"
                >
                  Comment submitted successfully.
                </motion.p>
              )}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-red-500"
                >
                  {error}
                </motion.p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full justify-center"
              >
                {submitting ? 'Submitting...' : 'Post Comment'}
              </button>
            </form>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-14 text-center">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book Your Next Match
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
