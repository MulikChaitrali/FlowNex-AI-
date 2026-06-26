import React from "react";
import { motion } from "motion/react";

const Product = () => {
  return (
    <section
      id="product"
      className="py-24 relative bg-white text-brand-950 scroll-mt-24"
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
            PRODUCT OVERVIEW
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Everything you need to automate
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            FlowNex AI provides a complete suite of tools to help you build,
            deploy, and manage automated workflows at scale.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <h3 className="text-3xl font-bold mb-4">Visual Workflow Builder</h3>
            <p className="text-gray-600 mb-6 text-lg">
              Create complex automation logic without writing a single line of
              code. Our intuitive drag-and-drop interface makes it easy for
              anyone on your team to build powerful workflows.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-3 text-brand-950 font-medium items-center">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm">
                  ✓
                </div>{" "}
                Drag-and-drop interface
              </li>
              <li className="flex gap-3 text-brand-950 font-medium items-center">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm">
                  ✓
                </div>{" "}
                100+ pre-built templates
              </li>
              <li className="flex gap-3 text-brand-950 font-medium items-center">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm">
                  ✓
                </div>{" "}
                Real-time collaboration
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-2xl relative group"
          >
            <div className="absolute inset-0 bg-brand-950/5 group-hover:bg-transparent transition-colors z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
              alt="Workflow Builder"
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative group"
          >
            <div className="absolute inset-0 bg-brand-950/5 group-hover:bg-transparent transition-colors z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
              alt="Analytics Dashboard"
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold mb-4">Advanced AI Analytics</h3>
            <p className="text-gray-600 mb-6 text-lg">
              Gain deep insights into your automated processes with our advanced
              AI analytics engine. Identify bottlenecks, optimize performance,
              and measure ROI effortlessly.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-3 text-brand-950 font-medium items-center">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm">
                  ✓
                </div>{" "}
                Predictive modeling
              </li>
              <li className="flex gap-3 text-brand-950 font-medium items-center">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm">
                  ✓
                </div>{" "}
                Custom reporting dashboards
              </li>
              <li className="flex gap-3 text-brand-950 font-medium items-center">
                <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm">
                  ✓
                </div>{" "}
                Automated anomaly detection
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Product;
