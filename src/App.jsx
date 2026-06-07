import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import LoadingScreen from './components/animations/LoadingScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    const criticalImages = [
      '/images/fasilitas/sarana/lapanganpadelvibora.jpg',
      '/images/fasilitas/sarana/lapanganpadelbandeja.jpg',
      '/images/fasilitas/sarana/indoor-padel-court-facility.jpg',
      '/images/fasilitas/sarana/hero-poster.jpg',
      '/images/fasilitas/sarana/halaman%20belakang.png',
      '/images/courtline-transparan.png',
    ];

    const preloadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });

    const preloadVideoMeta = (src) =>
      new Promise((resolve) => {
        const vid = document.createElement('video');
        vid.preload = 'metadata';
        vid.onloadedmetadata = resolve;
        vid.onerror = resolve;
        // fallback — resolve after 4s max so loading never hangs
        const timeout = setTimeout(resolve, 4000);
        vid.onloadedmetadata = () => { clearTimeout(timeout); resolve(); };
        vid.src = src;
      });

    const preloadAssets = async () => {
      await Promise.all([
        preloadVideoMeta('/videos/halaman-utama.mp4'),
        preloadVideoMeta('/videos/foto-per-foto.mp4'),
        ...criticalImages.map(preloadImage),
      ]);
      setContentReady(true);
    };

    preloadAssets();
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <>
      {loading && (
        <LoadingScreen
          contentReady={contentReady}
          onComplete={handleLoadingComplete}
        />
      )}
      <div
        className={`transition-opacity duration-700 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}
