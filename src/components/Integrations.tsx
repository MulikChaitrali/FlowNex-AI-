import React from "react";
import { motion } from "motion/react";

const icons = [
  {
    name: "Slack",
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
    className: "w-12 h-12",
  },
  {
    name: "Salesforce",
    src: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    className: "w-16 h-16 object-contain",
  },
  {
    name: "HubSpot",
    src: "https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg",
    className: "w-full h-full object-contain",
    parentClass: "p-4",
  },
  {
    name: "Notion",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    className: "w-12 h-12",
  },
  {
    name: "Zendesk",
    src: "https://www.vectorlogo.zone/logos/zendesk/zendesk-icon.svg",
    className: "w-12 h-12",
  },
  {
    name: "Figma",
    src: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    className: "w-12 h-12",
  },
];

const Integrations = () => {
  return (
    <section
      id="integrations"
      className="py-24 relative bg-white text-brand-950 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-brand-600 font-semibold tracking-wider text-sm uppercase mb-4">
            INTEGRATIONS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Works with your stack
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Connect FlowNex AI with the tools you already use. Over 100+ native
            integrations available.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-center opacity-100">
          {icons.map((icon, index) => (
            <motion.div
              key={icon.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`w-24 h-24 bg-white rounded-2xl shadow-md border border-gray-100 flex items-center justify-center font-bold text-gray-500 hover:scale-110 transition-transform cursor-pointer group hover:border-brand-300 ${icon.parentClass || ""}`}
            >
              <img
                src={icon.src}
                alt={icon.name}
                className={`${icon.className} group-hover:scale-110 transition-transform`}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-brand-950 font-medium hover:bg-gray-50 transition-colors"
          >
            View all integrations{" "}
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
        </motion.div>
      </div>
    </section>
  );
};

export default Integrations;
