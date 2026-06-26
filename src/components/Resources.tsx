import React from "react";
import { motion } from "motion/react";

const resources = [
  {
    id: "blog",
    title: "Blog",
    description:
      "Read our latest articles, product updates, and thought leadership on AI automation.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg
        className="w-6 h-6 text-brand-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H14"
        />
      </svg>
    ),
    linkText: "Read Blog",
  },
  {
    id: "documentation",
    title: "Documentation",
    description:
      "Comprehensive guides, API references, and step-by-step tutorials to help you build faster.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg
        className="w-6 h-6 text-brand-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
    linkText: "View Docs",
  },
  {
    id: "community",
    title: "Community",
    description:
      "Join our thriving community of developers and builders on Discord and our support forum.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg
        className="w-6 h-6 text-brand-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
        />
      </svg>
    ),
    linkText: "Join Discord",
  },
];

const Resources = () => {
  return (
    <section
      id="resources"
      className="py-24 relative bg-brand-50 text-brand-950 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="text-brand-600 font-semibold tracking-wider text-sm uppercase mb-4">
            RESOURCES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Learn and Grow
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to get the most out of FlowNex AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              id={resource.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-100 rounded-3xl scroll-mt-32 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col group"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-950/5 group-hover:bg-transparent transition-colors z-10"></div>
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="w-12 h-12 bg-brand-100 rounded-xl mb-6 flex items-center justify-center">
                  {resource.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{resource.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                  {resource.description}
                </p>
                <a
                  href="#"
                  className="text-brand-700 font-semibold flex items-center gap-2 hover:text-brand-600"
                >
                  {resource.linkText}{" "}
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;
