"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/global/Button";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white px-6">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-100 rounded-full blur-[120px] opacity-60" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-50" />

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Large Gradient 404 */}
          <h1 className="text-[120px] md:text-[200px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-[#8000ED] to-[#AA47FF]/20 select-none">
            404
          </h1>

          <h2 className="mt-8 text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Lost in the Digital Shadows?
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg mx-auto">
            The page you&apos;re looking for has vanished from the encrypted network.
            Don&apos;t worry, your connection home is still secure.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/"
              variant="primary"
              size="lg"
              withArrow


            >
              Back to Safety
            </Button>

            <Link
              href="/support"
              className="text-gray-500 hover:text-[#8000ED] font-medium transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </motion.div>

        {/* Animated Security Elements (Optional decorative flair) */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-12 -right-8 opacity-20 pointer-events-none hidden md:block"
        >
          <div className="w-24 h-24 border-2 border-purple-500 rounded-2xl rotate-12" />
        </motion.div>
      </div>

      {/* Floating Bottom Element */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400 text-sm font-medium">
        © {new Date().getFullYear()} DodgeVPN. All rights secured.
      </div>
    </div>
  );
}
