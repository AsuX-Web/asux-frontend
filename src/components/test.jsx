"use client";
import { motion } from "framer-motion";

export default function Test() {
  return (
    <section className="flex flex-row items-center justify-center gap-6 h-screen bg-gray-100">

      {/* Box from Left */}
      <motion.div
        initial={{ x: -150, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full bg-blue-500 rounded-xl font-semibold"
      >
        Left Box
      </motion.div>

      {/* Box from Right */}
      <motion.div
        initial={{ x: 150, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full h-1/2 bg-green-500 rounded-xl  font-semibold"
      >
        Right Box
      </motion.div>

    </section>
  );
}
