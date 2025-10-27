"use client";
import {motion} from 'framer-motion';

export default function Loader() {
  return (
    <div className="flex items-center justify-center h-full">
      <motion.div
        className="w-14 h-14 rounded-2xl flex items-center justify-center border border-[#1E1E22]"
        animate={{rotate: 360}}
        transition={{repeat: Infinity, duration: 2, ease: 'linear'}}
      >
        <LMark />
      </motion.div>
    </div>
  );
}

export function LMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 3h4v12h6v4H7V3z" fill="white"/>
    </svg>
  );
}

