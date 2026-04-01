import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';
import { Button } from './Button';
import confetti from 'canvas-confetti';

interface MilestoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakCount: number;
  habitName: string;
}

export const MilestoneModal: React.FC<MilestoneModalProps> = ({ isOpen, onClose, streakCount, habitName }) => {
  React.useEffect(() => {
    if (isOpen) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neo-text/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0, rotate: 10 }}
            className="relative bg-primary neo-border-6 neo-shadow-lg p-12 text-center max-w-lg w-full"
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-warning neo-border-4 flex items-center justify-center">
              <Trophy size={48} />
            </div>

            <h1 className="text-5xl mb-4 mt-8">UNSTOPPABLE!</h1>
            <p className="text-2xl font-black uppercase mb-8">
              You've reached a <span className="bg-white px-2">{streakCount} DAY STREAK</span> on "{habitName}"!
            </p>

            <div className="flex justify-center gap-4 mb-8">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Star size={32} className="text-warning fill-warning" />
                </motion.div>
              ))}
            </div>

            <Button variant="outline" fullWidth size="lg" onClick={onClose}>
              Keep Going!
            </Button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
