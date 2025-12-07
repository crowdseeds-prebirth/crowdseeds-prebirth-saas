'use client';

import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Underground gold + teal particle field */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 via-yellow-400 to-transparent animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-tl from-teal-600 via-teal-400 to-transparent animate-pulse delay-700" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 text-center px-6"
      >
        {/* Main Title */}
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-teal-400 mb-4 tracking-tighter"
        >
          CrowdSeeds™
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-2xl md:text-4xl text-teal-300 mb-6 font-light"
        >
          Startup Venture Cloud™
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1.2 }}
          className="text-4xl md:text-6xl font-bold text-yellow-400 mb-16 drop-shadow-2xl"
        >
          Every Revolution Starts Underground.
        </motion.p>

        {/* Role Buttons */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-teal-500 to-teal-600 text-white text-2xl font-bold rounded-full shadow-2xl hover:shadow-teal-500/50 transition-all"
          >
            I'm a Founder
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-2xl font-bold rounded-full shadow-2xl hover:shadow-yellow-500/50 transition-all"
          >
            I'm a Seed Planter
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-teal-600 to-teal-700 text-white text-2xl font-bold rounded-full shadow-2xl hover:shadow-teal-600/50 transition-all"
          >
            I'm a Builder (DevOps)
          </motion.button>
        </div>
      </motion.div>

      {/* Hamburger Menu */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute top-8 right-8 text-white text-5xl cursor-pointer z-20"
      >
        ☰
      </motion.div>
    </div>
  );
}
