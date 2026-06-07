import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LoadingScreen({ contentReady, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  const loadingText = 'Loading Courtline Experience...';

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = contentReady ? 15 : 3;
        return Math.min(prev + increment, contentReady ? 100 : 89);
      });
    }, 80);
    return () => clearInterval(interval);
  }, [contentReady]);

  useEffect(() => {
    if (progress >= 100 && contentReady) {
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onComplete, 600);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [progress, contentReady, onComplete]);

  useEffect(() => {
    if (textIndex < loadingText.length) {
      const timer = setTimeout(() => setTextIndex((i) => i + 1), 60);
      return () => clearTimeout(timer);
    }
  }, [textIndex]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-court-900 via-gray-900 to-court-950" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

          <div className="relative z-10 flex flex-col items-center gap-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/images/courtline-transparan.png"
                alt="Courtline"
                className="h-14 w-auto drop-shadow-lg sm:h-20"
              />
            </motion.div>

            <motion.p
              className="h-6 font-mono text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {loadingText.slice(0, textIndex)}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="ml-0.5 inline-block h-4 w-0.5 bg-court-400 align-middle"
              />
            </motion.p>

            <motion.div
              className="w-64 sm:w-80"
              initial={{ opacity: 0, scaleX: 0.8 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="mb-2 flex justify-between text-xs text-gray-500">
                <span>Preparing experience</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-court-600 to-court-400"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeInOut' }}
                />
              </div>
            </motion.div>

            <motion.p
              className="text-xs text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Premium Indoor Padel · Cimahi
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
