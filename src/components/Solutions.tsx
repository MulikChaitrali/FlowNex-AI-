import React from "react";
import { motion } from "motion/react";

const solutions = [
  {
    id: "marketing",
    title: "For Marketing",
    description:
      "Automate campaigns, generate content at scale, and analyze performance metrics in real-time.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg
        className="w-6 h-6 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
        />
      </svg>
    ),
    features: ["Campaign Automation", "SEO Optimization", "Content Generation"],
  },
  {
    id: "sales",
    title: "For Sales",
    description:
      "Close deals faster with predictive lead scoring, automated follow-ups, and seamless CRM integration.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg
        className="w-6 h-6 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
    features: [
      "Predictive Lead Scoring",
      "Automated Outreach",
      "Pipeline Management",
    ],
  },
  {
    id: "operations",
    title: "For Operations",
    description:
      "Streamline workflows, manage resources efficiently, and reduce manual data entry across departments.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg
        className="w-6 h-6 text-brand-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    features: ["Workflow Automation", "Resource Planning", "Expense Tracking"],
  },
];

const Solutions = () => {
  return (
    <section
      id="solutions"
      className="py-24 relative bg-brand-950 text-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="text-brand-400 font-semibold tracking-wider text-sm uppercase mb-4">
            SOLUTIONS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Tailored for your team
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover how FlowNex AI empowers different departments to achieve
            peak efficiency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              id={solution.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-900 border border-white/5 rounded-3xl scroll-mt-32 hover:border-brand-400/30 transition-colors overflow-hidden flex flex-col group"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-950/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex-1">
                <div className="w-12 h-12 bg-brand-400/10 rounded-xl mb-6 flex items-center justify-center">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {solution.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {solution.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-gray-300 text-sm items-center"
                    >
                      <span className="text-brand-400 font-bold">✓</span>{" "}
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
