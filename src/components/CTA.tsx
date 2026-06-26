import React from "react";

const CTA: React.FC = () => {
  return (
    <section
      id="cta"
      className="py-20 md:py-32 relative bg-brand-400 overflow-hidden text-brand-950 scroll-mt-24"
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 90%, transparent 20%, rgba(255,255,255,0.4) 21%, rgba(255,255,255,0.4) 34%, transparent 35%, transparent)",
        }}
      ></div>
      <div
        className="absolute right-0 bottom-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, transparent 20%, rgba(255,255,255,0.5) 21%, rgba(255,255,255,0.5) 34%, transparent 35%, transparent)",
        }}
      ></div>

      <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse-slow"></div>
      <div
        className="absolute bottom-10 right-20 w-32 h-32 bg-brand-200/40 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "1s" }}
      ></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-white/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="flex-1 max-w-2xl text-center lg:text-left">
          <div className="text-brand-800 font-bold tracking-wider text-xs uppercase mb-3">
            READY TO AUTOMATE YOUR GROWTH?
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-brand-950">
            Get started with FlowNex AI today
          </h2>
          <p className="text-lg text-brand-900/80">
            Join thousands of teams automating workflows and achieving more with
            AI.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-brand-950 text-white font-medium hover:bg-black transition-colors shadow-lg shadow-brand-950/10 flex items-center justify-center gap-2"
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
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-brand-950/30 text-brand-950 font-medium hover:bg-brand-500 transition-colors flex items-center justify-center gap-2"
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
        </div>
      </div>
    </section>
  );
};

export default CTA;
