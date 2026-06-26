import React, { useState, useEffect } from "react";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4 transition-all duration-300 ${
        isScrolled ? "translate-y-0 opacity-100" : "translate-y-0 opacity-100"
      }`}
    >
      <div
        className={`bg-brand-950 rounded-full px-6 py-3 md:py-4 flex items-center justify-between shadow-2xl border border-white/5 transition-all duration-300 ${isScrolled ? "bg-brand-950/90 backdrop-blur-md" : ""}`}
      >
        <a
          href="#"
          className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-400 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-brand-950"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
          </div>
          FlowNex <span className="text-brand-400">AI</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <div className="relative group">
            <a
              href="#product"
              className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors flex items-center gap-1 py-2"
            >
              Product{" "}
              <svg
                className="w-3 h-3 transition-transform group-hover:rotate-180"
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
            </a>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 min-w-[240px]">
              <div className="bg-brand-950 border border-white/10 rounded-2xl p-2 shadow-2xl relative">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-b-brand-950"></div>
                <a
                  href="#product"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    Overview
                  </div>
                  <div className="text-xs text-gray-500">
                    Platform capabilities
                  </div>
                </a>
                <a
                  href="#features"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    Features
                  </div>
                  <div className="text-xs text-gray-500">Automation and AI</div>
                </a>
                <a
                  href="#integrations"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    Integrations
                  </div>
                  <div className="text-xs text-gray-500">
                    Connect your tools
                  </div>
                </a>
              </div>
            </div>
          </div>

          <a
            href="#features"
            className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors py-2"
          >
            Features
          </a>

          <div className="relative group">
            <a
              href="#solutions"
              className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors flex items-center gap-1 py-2"
            >
              Solutions{" "}
              <svg
                className="w-3 h-3 transition-transform group-hover:rotate-180"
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
            </a>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 min-w-[240px]">
              <div className="bg-brand-950 border border-white/10 rounded-2xl p-2 shadow-2xl relative">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-b-brand-950"></div>
                <a
                  href="#marketing"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    For Marketing
                  </div>
                  <div className="text-xs text-gray-500">
                    Automate campaigns
                  </div>
                </a>
                <a
                  href="#sales"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    For Sales
                  </div>
                  <div className="text-xs text-gray-500">
                    Close deals faster
                  </div>
                </a>
                <a
                  href="#operations"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    For Operations
                  </div>
                  <div className="text-xs text-gray-500">
                    Streamline workflows
                  </div>
                </a>
              </div>
            </div>
          </div>

          <a
            href="#pricing"
            className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors py-2"
          >
            Pricing
          </a>

          <div className="relative group">
            <a
              href="#resources"
              className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors flex items-center gap-1 py-2"
            >
              Resources{" "}
              <svg
                className="w-3 h-3 transition-transform group-hover:rotate-180"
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
            </a>
            <div className="absolute top-full right-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 min-w-[240px]">
              <div className="bg-brand-950 border border-white/10 rounded-2xl p-2 shadow-2xl relative">
                <div className="absolute -top-2 right-[20%] border-8 border-transparent border-b-brand-950"></div>
                <a
                  href="#blog"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">Blog</div>
                  <div className="text-xs text-gray-500">
                    Latest news and articles
                  </div>
                </a>
                <a
                  href="#documentation"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    Documentation
                  </div>
                  <div className="text-xs text-gray-500">
                    Learn how to use FlowNex
                  </div>
                </a>
                <a
                  href="#community"
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-900 hover:text-brand-400 rounded-xl transition-colors"
                >
                  <div className="font-semibold text-white mb-0.5">
                    Community
                  </div>
                  <div className="text-xs text-gray-500">
                    Join our Discord server
                  </div>
                </a>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#pricing"
            className="hidden md:block text-sm font-medium text-white hover:text-brand-400 transition-colors"
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="px-5 py-2 md:py-2.5 rounded-full bg-brand-400 text-brand-950 text-sm font-semibold hover:bg-brand-300 transition-colors flex items-center gap-2"
          >
            Get Started{" "}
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
      </div>
    </header>
  );
};

export default Navbar;
