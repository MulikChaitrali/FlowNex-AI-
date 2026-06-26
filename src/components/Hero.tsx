import React from "react";
import { motion } from "motion/react";

const bentoCards = [
  {
    id: 1,
    title: "Smart Automation",
    description: "Automate repetitive tasks and workflows with AI precision.",
    icon: (
      <svg
        className="w-6 h-6 text-brand-950"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Real-time Insights",
    description: "Get real-time analytics and actionable intelligence.",
    icon: (
      <svg
        className="w-6 h-6 text-brand-950"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Secure & Reliable",
    description: "Enterprise-grade security you can trust.",
    icon: (
      <svg
        className="w-6 h-6 text-brand-950"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Seamless Integration",
    description: "Connect with 100+ tools and platforms effortlessly.",
    icon: (
      <svg
        className="w-6 h-6 text-brand-950"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
];

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative pt-40 pb-32 md:pt-48 md:pb-44 overflow-hidden bg-gradient-to-br from-brand-50 via-[#f0fbe1] to-brand-100"
    >
      <div className="absolute top-20 right-[10%] w-[400px] h-[400px] bg-brand-200/50 rounded-full blur-[100px] pointer-events-none opacity-60"></div>
      <div className="absolute bottom-10 left-[5%] w-[300px] h-[300px] bg-brand-300/40 rounded-full blur-[80px] pointer-events-none opacity-50"></div>

      <div
        className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 50%, transparent 20%, rgba(196, 240, 66, 0.2) 21%, rgba(196, 240, 66, 0.2) 34%, transparent 35%, transparent)",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-300/50 bg-white/50 backdrop-blur-sm mb-8 shadow-sm"
          >
            <span className="text-[11px] font-bold tracking-wider text-brand-700 uppercase">
              ✦ AI Automation Platform ✦
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-[72px] font-bold tracking-tight mb-6 leading-[1.1] text-brand-950"
          >
            Automate Smarter.
            <br />
            <span className="text-brand-700">Scale Faster.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl mx-auto lg:mx-0 text-lg md:text-xl text-brand-900/70 mb-10 leading-relaxed"
          >
            FlowNex AI helps teams automate complex workflows, eliminate
            repetitive tasks and unlock real growth with the power of artificial
            intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
          >
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-brand-950 text-white font-medium hover:bg-black transition-colors flex items-center justify-center gap-2 hover:-translate-y-0.5 duration-300"
            >
              Start Free Trial{" "}
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
            <a
              href="#solutions"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-brand-950/20 bg-white text-brand-950 font-medium hover:bg-brand-50 transition-colors flex items-center justify-center gap-2 hover:-translate-y-0.5 duration-300"
            >
              Book a Demo{" "}
              <svg
                className="w-5 h-5 text-brand-950"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4 text-sm font-medium text-brand-900/60"
          >
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-brand-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-brand-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-brand-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Cancel anytime
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 w-full max-w-2xl lg:max-w-none"
        >
          <div className="bg-brand-950 p-4 md:p-6 rounded-[32px] md:rounded-[40px] shadow-2xl relative animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[32px] md:rounded-[40px] pointer-events-none"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bentoCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="bg-brand-900 p-6 rounded-3xl border border-white/5 hover:bg-[#1a2315] transition-colors group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-400 flex items-center justify-center mb-6">
                    {card.icon}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>
                  <div className="flex items-center text-brand-400 text-sm font-medium group-hover:gap-2 transition-all">
                    Learn more{" "}
                    <svg
                      className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
