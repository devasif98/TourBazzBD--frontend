"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();

  // Soft damped spring creates the signature slow-motion trailing glide on scroll
  const slowProgress = useSpring(scrollYProgress, {
    stiffness: 18,
    damping: 22,
    mass: 1.8,
  });

  // Independent parallax trajectories across depth layers
  const orbEmeraldY = useTransform(slowProgress, [0, 1], [-40, 260]);
  const orbEmeraldX = useTransform(slowProgress, [0, 1], [-30, 110]);

  const orbCoralY = useTransform(slowProgress, [0, 1], [120, -240]);
  const orbCoralX = useTransform(slowProgress, [0, 1], [40, -120]);

  const orbAmberY = useTransform(slowProgress, [0, 1], [220, -180]);
  const orbAmberX = useTransform(slowProgress, [0, 1], [-20, 90]);

  const compassY = useTransform(slowProgress, [0, 1], [-20, 220]);
  const compassRotate = useTransform(slowProgress, [0, 1], [0, 165]);

  const planeX = useTransform(slowProgress, [0, 1], [-60, 140]);
  const planeY = useTransform(slowProgress, [0, 1], [60, -200]);
  const planeRotate = useTransform(slowProgress, [0, 1], [-8, 14]);

  const hillWaveX = useTransform(slowProgress, [0, 1], [-55, 75]);
  const hillWaveY = useTransform(slowProgress, [0, 1], [45, -135]);

  const diamondRotate = useTransform(slowProgress, [0, 1], [12, 130]);
  const diamondY = useTransform(slowProgress, [0, 1], [0, -190]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      {/* Layer 1: Slow-Motion Translucent Ambient Watercolor Orbs */}
      <motion.div
        style={{ x: orbEmeraldX, y: orbEmeraldY }}
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        className="absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-[#115E3B]/[0.12] via-emerald-400/[0.08] to-transparent blur-3xl"
      />

      <motion.div
        style={{ x: orbCoralX, y: orbCoralY }}
        animate={{ scale: [1.04, 0.96, 1.04] }}
        transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
        className="absolute -right-28 top-[22%] h-[30rem] w-[30rem] rounded-full bg-gradient-to-bl from-[#E04F26]/[0.10] via-orange-300/[0.07] to-transparent blur-3xl"
      />

      <motion.div
        style={{ x: orbAmberX, y: orbAmberY }}
        animate={{ scale: [0.98, 1.06, 0.98] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        className="absolute -bottom-24 left-[18%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-amber-400/[0.11] via-[#115E3B]/[0.07] to-transparent blur-3xl"
      />

      {/* Layer 2: Rotating Translucent Compass Rose Rings (Top-Right) */}
      <motion.div
        style={{ y: compassY, rotate: compassRotate }}
        className="absolute right-[4%] top-[10%] text-[#115E3B]/[0.13]"
      >
        <svg
          width="320"
          height="320"
          viewBox="0 0 320 320"
          fill="none"
          className="h-56 w-56 sm:h-72 sm:w-72"
        >
          <circle
            cx="160"
            cy="160"
            r="142"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="6 10"
          />
          <circle
            cx="160"
            cy="160"
            r="102"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <circle
            cx="160"
            cy="160"
            r="46"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path
            d="M160 28L172 148L292 160L172 172L160 292L148 172L28 160L148 148L160 28Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </motion.div>

      {/* Layer 3: Translucent Dotted Route Curve & Paper Glider Trail */}
      <motion.div
        style={{ x: planeX, y: planeY, rotate: planeRotate }}
        className="absolute left-[4%] top-[44%] text-[#E04F26]/[0.14]"
      >
        <svg
          width="420"
          height="200"
          viewBox="0 0 420 200"
          fill="none"
          className="h-36 w-72 sm:h-48 sm:w-96"
        >
          <path
            d="M16 164C92 168 124 72 204 88C276 102 312 34 388 30"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeDasharray="7 9"
            strokeLinecap="round"
          />
          <path
            d="M398 26L364 40L376 47L374 60L398 26Z"
            fill="currentColor"
            opacity="0.75"
          />
          <circle cx="16" cy="164" r="5" fill="#115E3B" opacity="0.45" />
          <circle cx="204" cy="88" r="4.5" fill="currentColor" opacity="0.55" />
        </svg>
      </motion.div>

      {/* Layer 4: Slow-Motion Translucent Mountain Contour Waves */}
      <motion.div
        style={{ x: hillWaveX, y: hillWaveY }}
        className="absolute -bottom-10 inset-x-[-10%] text-[#115E3B]/[0.09]"
      >
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
          className="h-52 w-full sm:h-72"
        >
          <path
            d="M0 190C210 110 380 230 620 155C850 85 1080 210 1440 120V260H0V190Z"
            fill="currentColor"
            opacity="0.35"
          />
          <path
            d="M0 220C280 145 480 245 780 175C1050 112 1240 225 1440 165"
            stroke="#115E3B"
            strokeWidth="1.5"
            opacity="0.55"
          />
          <path
            d="M0 155C240 90 460 190 730 125C990 62 1210 170 1440 95"
            stroke="#E04F26"
            strokeWidth="1.25"
            strokeDasharray="8 10"
            opacity="0.45"
          />
        </svg>
      </motion.div>

      {/* Layer 5: Floating Frosted Translucent Glass Accent Shapes */}
      <motion.div
        style={{ y: diamondY, rotate: diamondRotate }}
        className="absolute left-[10%] top-[20%] hidden h-16 w-16 rounded-2xl border border-[#115E3B]/[0.12] bg-white/30 backdrop-blur-[2px] md:block"
      />
      <motion.div
        style={{ y: compassY, rotate: diamondRotate }}
        className="absolute right-[12%] bottom-[24%] hidden h-20 w-20 rounded-3xl border border-[#E04F26]/[0.12] bg-white/25 backdrop-blur-[2px] md:block"
      />
    </div>
  );
}
