import React, { useState } from "react";
import { motion } from "motion/react";

const features = [
  {
    id: 1,
    title: "Smart Automation",
    description:
      "Automate repetitive tasks and workflows with AI precision. FlowNex learns your patterns and executes them flawlessly.",
    icon: (
      <svg
        className="w-8 h-8 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Real-time Insights",
    description:
      "Get real-time analytics and actionable intelligence to make data-driven decisions faster.",
    icon: (
      <svg
        className="w-8 h-8 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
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
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2564&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security you can trust with your most sensitive data.",
    icon: (
      <svg
        className="w-8 h-8 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    image:
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?q=80&w=2564&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Seamless Integration",
    description:
      "Connect with 100+ tools and platforms effortlessly. No complex setup required.",
    icon: (
      <svg
        className="w-8 h-8 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2564&auto=format&fit=crop",
  },
];

const Features: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(1);

  return (
    <section
      id="features"
      className="py-24 relative bg-brand-950 text-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:flex justify-between items-end gap-8"
        >
          <div className="max-w-2xl">
            <div className="text-brand-400 font-semibold tracking-wider text-sm uppercase mb-4">
              POWERFUL FEATURES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Why teams choose{" "}
              <span className="text-brand-400">FlowNex AI</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Built for modern teams who want to move fast, automate more and
              achieve extraordinary results.
            </p>
          </div>
          <div className="mt-8 md:mt-0">
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand-400/30 text-brand-400 font-medium hover:bg-brand-400/10 transition-colors"
            >
              Explore all features{" "}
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
          </div>
        </motion.div>

        <div className="hidden md:grid grid-cols-3 gap-4 auto-rows-[220px]">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setActiveIndex(feature.id)}
              className={`bg-brand-900 rounded-3xl p-8 relative overflow-hidden transition-all duration-500 cursor-pointer border ${feature.colSpan} ${feature.rowSpan} ${activeIndex === feature.id ? "border-brand-400/50 shadow-[0_0_30px_rgba(196,240,66,0.1)]" : "border-white/5 hover:border-white/20"}`}
            >
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="mb-6">{feature.icon}</div>
                  <h3
                    className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${activeIndex === feature.id ? "text-white" : "text-gray-200"}`}
                  >
                    {feature.title}
                  </h3>
                </div>
                <p
                  className={`text-gray-400 transition-opacity duration-300 ${activeIndex === feature.id ? "opacity-100" : "opacity-70"}`}
                >
                  {feature.description}
                </p>
              </div>

              {feature.image && (
                <div
                  className={`absolute inset-0 z-0 transition-all duration-700 ease-in-out ${activeIndex === feature.id ? "opacity-20 scale-100" : "opacity-0 scale-110"}`}
                  style={{
                    backgroundImage: `url(${feature.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              )}
              <div className="absolute inset-0 z-0 bg-gradient-to-t from-brand-950 via-brand-950/80 to-transparent pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden flex flex-col gap-4">
          {features.map((feature, index) => {
            const isActive = activeIndex === feature.id;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setActiveIndex(isActive ? null : feature.id)}
                className={`bg-brand-900 rounded-2xl overflow-hidden transition-all duration-300 border ${isActive ? "border-brand-400/50 shadow-[0_0_20px_rgba(196,240,66,0.1)]" : "border-white/5"}`}
              >
                <div className="p-6 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="scale-75 origin-left">{feature.icon}</div>
                    <h3 className="text-lg font-medium">{feature.title}</h3>
                  </div>
                  <svg
                    className={`w-5 h-5 transform transition-transform duration-300 ${isActive ? "rotate-180 text-brand-400" : "text-gray-500"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>

                <div
                  className="transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isActive ? "200px" : "0",
                    opacity: isActive ? 1 : 0,
                    overflow: "hidden",
                  }}
                >
                  <div className="px-6 pb-6 pt-0 text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
