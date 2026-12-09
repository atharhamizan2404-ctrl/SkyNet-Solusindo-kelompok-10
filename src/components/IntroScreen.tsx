import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import skynetLogo from '../assets/skynet-solusindo-logo.jpeg';

interface IntroScreenProps {
  onComplete: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if intro was already shown in this browser session
    const hasSeenIntro = sessionStorage.getItem('skynet_intro_seen');
    if (hasSeenIntro) {
      setIsVisible(false);
      onComplete();
      return;
    }

    // Target duration: ~1300ms for a refined, deliberate entrance without feeling slow
    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('skynet_intro_seen', 'true');
      // Allow exit transition to progress smoothly before triggering hero
      setTimeout(() => {
        onComplete();
      }, 380);
    }, 1300);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101010] text-[#F4F0E8] select-none px-4"
        >
          {/* Subtle warm copper ambient background aura */}
          <div
            className="absolute w-96 h-96 rounded-full pointer-events-none opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(196,119,69,0.3) 0%, transparent 70%)',
            }}
          />

          {/* Logo Container with Smooth Scale & Fade */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Prominent, crisp, beautifully framed Logo Card */}
            <div className="p-4 sm:p-5 md:p-6 rounded-3xl bg-[#171717] border border-[#2A2A2A] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] flex items-center justify-center">
              <img
                src={skynetLogo}
                alt="SkyNet Solusindo"
                className="h-16 sm:h-24 md:h-28 w-auto max-w-[220px] sm:max-w-[320px] md:max-w-[360px] object-contain drop-shadow-md"
                loading="eager"
              />
            </div>

            {/* Editorial Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.25em] text-[#D8CBB8] text-center"
            >
              Computer & Laptop Solutions
            </motion.div>

            {/* Subtle Copper Line Accent */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 56, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="h-[2px] bg-[#C47745] mt-3 rounded-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroScreen;
