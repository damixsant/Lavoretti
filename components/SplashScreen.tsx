"use client";
import {motion, AnimatePresence} from 'framer-motion';
import {useEffect, useState} from 'react';

export default function SplashScreen({onDone}:{onDone: () => void}) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => { setShow(false); onDone(); }, 1800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          initial={{opacity: 1}} exit={{opacity: 0}} transition={{duration: 0.4}}
        >
          <div className="relative flex items-center overflow-hidden">
            <motion.div
              initial={{rotate: 0}}
              animate={{rotate: 360}}
              transition={{duration: 1.2, ease: 'easeInOut'}}
              className="w-20 h-20 flex items-center justify-center"
            >
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 3h4v12h6v4H7V3z" fill="white"/>
              </svg>
            </motion.div>
            <motion.span
              initial={{x: 40, opacity: 0}}
              animate={{x: 0, opacity: 1}}
              transition={{delay: 1.0, duration: 0.6, ease: 'easeOut'}}
              className="text-4xl font-semibold tracking-tight"
            >avoretti</motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

