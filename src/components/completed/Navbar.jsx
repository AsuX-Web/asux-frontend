// app/components/Navbar.js
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Menu,
  ArrowRight,
  Shield,
  Server,
  Bot,
  BarChart2,
  Cpu,
  Layers,
  CheckCircle2,
  ChevronRight,
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";
import SubMenu from "./Submenu.jsx";
import { a, s } from "framer-motion/client";

export default function Navbar() {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#0B1120]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-2xl font-bold text-neural-accent"
            >
              <div className="flex items-center gap-2.5 cursor-pointer group">
                <div className="w-9 h-9 bg-gradient-to-br from-[#3B82F6] to-[#0EA5E9] rounded-lg flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.15)] group-hover:scale-105 transition-transform">
                  <Zap className="w-5 h-5 fill-current" />
                </div>
                <span className="font-heading font-bold text-2xl text-white tracking-tight">
                  AsuX<span className="text-[#3B82F6]">AI</span>
                </span>
              </div>
            </motion.div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {[
                "Industries",
                "Build AI",
                "Solutions",
                "Work",
                "Company",
                "Blog",
                "About",
                "Contact",
              ].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                  onMouseEnter={() => {
                    if (item === "Industries") {
                      setIsSubMenuOpen(true);
                      // item = "Industries"+"↓";
                    }
                    if (item === "Solutions") {
                      setIsSubMenuOpen(true);
                      //  item = "Solutions"+"↓";
                    }
                    setActiveMenuItem(item);
                  }}
                  onMouseLeave={() => {
                    if (item === "Industries" || item === "Solutions") {
                      setIsSubMenuOpen(false);
                    }
                    // if (item === "Solutions") setIsSubMenuOpen(false);
                  }}
                >
                  <a
                    href={`#${item}`}
                    className="text-sm font-medium text-[#94A3B8] hover:text-white text-neural-silver hover:text-neural-accent transition-colors duration-200"
                  >
                    {item}
                    {isSubMenuOpen && activeMenuItem === item && (
                      <motion.span layoutId="activeArrow" className="text-xs">
                        ↓
                      </motion.span>
                    )}
                  </a>

                  {/* Indusrties Dropdown */}
                  {isSubMenuOpen && activeMenuItem === item && (
                    <SubMenu
                      isSubMenuOpen={isSubMenuOpen}
                      setIsSubMenuOpen={setIsSubMenuOpen}
                      item={item}
                    />
                  )}

                  {/* Solutions Dropdown */}
                  {/* <AnimatePresence>
                    {isSubMenuOpen && item === "Solutions" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-8 left-0 w-96 text-gray-300 bg-gradient-to-br from-blue-900 to-[#0EA5E9] border border-neural-accent/20 rounded-lg shadow-xl p-6 grid grid-cols-2 gap-6"
                        onMouseEnter={() => setIsSubMenuOpen(true)}
                        onMouseLeave={() => setIsSubMenuOpen(false)}
                      >
                        {[
                          {
                            category: "Manufacturing",
                            items: ["Real Estate AI Solutions"],
                          },
                          {
                            category: "Healthcare",
                            items: [
                              "Lewis Abstraction",
                              "Investor Reporting",
                              "Acquisition Due Diligence",
                            ],
                          },
                          {
                            category: "Insurance",
                            items: [
                              "Predictive Forecasting",
                              "Tenant Automation",
                              "Portfolio Automation",
                            ],
                          },
                          {
                            category: "Construction",
                            items: [
                              "Property Marathon Agents",
                              "Bunt Reconciliation",
                            ],
                          },
                          { category: "Real Estate", items: [] },
                        ].map((sector) => (
                          <div key={sector.category}>
                            <h4 className="text-neural-accent font-semibold mb-2">
                              {sector.category}
                            </h4>
                            <ul className="space-y-1">
                              {sector.items.map((item) => (
                                <li
                                  key={item}
                                  className="text-sm text-neural-silver hover:text-white cursor-pointer"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence> */}
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className="text-brand-muted font-medium text-sm hover:text-white transition-colors"
            >
              Log In
            </a>
            <a
              href="#contact"
              className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all hover:brightness-110 hover:shadow-[0_6px_20px_rgba(37,99,235,0.5)] hover:-translate-y-0.5 shadow-[0_4px_15px_rgba(37,99,235,0.3)]"
            >
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
          <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

       {/* Mobile Menu */}
          <div
              className={`${
                mobileMenuOpen ? "block" : "hidden"
              } md:hidden bg-[#1E293B] border-b border-[#334155] absolute w-full`}
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                <a
                  href="#solutions"
                  className="block px-3 py-3 text-base font-medium text-gray-300 hover:bg-white/5 rounded-md"
                >
                  Solutions
                </a>
                <a
                  href="#platform"
                  className="block px-3 py-3 text-base font-medium text-gray-300 hover:bg-white/5 rounded-md"
                >
                  Platform
                </a>
                <a
                  href="#contact"
                  className="block w-full mt-4 text-center bg-[#3B82F6] text-white px-3 py-3 font-bold rounded-md"
                >
                  Get Started
                </a>
              </div>
            </div>

    </nav>
  );
}
