import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 1. Define data outside the component or useMemo inside
const solutionCategories = [
  {
    category: "Manufacturing",
    items: ["Real Estate AI Solutions"],
  },
  {
    category: "Healthcare",
    items: ["Lewis Abstraction", "Investor Reporting", "Acquisition Due Diligence"],
  },
  {
    category: "Insurance",
    items: ["Predictive Forecasting", "Tenant Automation", "Portfolio Automation"],
  },
  {
    category: "Construction",
    items: ["Property Marathon Agents", "Bunt Reconciliation"],
  },
  {
    category: "Real Estate",
    items: ["Market Analysis", "Virtual Tours"], // Added dummy items for demo
  },
];

const SubMenu = ({isSubMenuOpen, setIsSubMenuOpen, item}) => {
  // 2. State to track which category is currently hovered
  // Default to the first category so the right side isn't empty on load
  const [activeCategory, setActiveCategory] = useState(solutionCategories[0].category);

  // Helper to get items for the active category
  const activeItems = solutionCategories.find((c) => c.category === activeCategory)?.items || [];

  return (
    <AnimatePresence>
     {isSubMenuOpen && item && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          // 3. Changed layout: increased width (w-[600px]) and used 'flex' instead of 'grid'
          className="absolute top-8 left-0 w-[600px] min-h-[300px] text-gray-300 bg-gradient-to-br from-blue-900 to-[#0EA5E9] border border-neural-accent/20 rounded-lg shadow-xl overflow-hidden flex"
        //   onMouseEnter={() => setIsSubMenuOpen(true)}
        //   onMouseLeave={() => setIsSubMenuOpen(false)}
        >
          {/* LEFT SIDE: Categories */}
          <div className="w-1/3 bg-black/20 py-6 border-r border-white/10 flex flex-col">
            {solutionCategories.map((sector) => (
              <div
                key={sector.category}
                onMouseEnter={() => setActiveCategory(sector.category)}
                className={`px-6 py-3 cursor-pointer transition-colors duration-200 text-sm font-medium flex items-center justify-between ${
                  activeCategory === sector.category
                    ? "text-white bg-white/10 border-l-4 border-neural-accent"
                    : "text-neural-silver hover:text-white hover:bg-white/5 border-l-4 border-transparent"
                }`}
              >
                {sector.category}
                {/* Optional: Arrow icon indicating selection */}
                {activeCategory === sector.category && (
                  <motion.span layoutId="activeArrow" className="text-xs">
                    →
                  </motion.span>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT SIDE: Options (Dependent on Active Category) */}
          <div className="w-2/3 p-6 bg-transparent">
            <h4 className="text-neural-accent font-semibold mb-4 text-lg border-b border-white/10 pb-2">
              {activeCategory} Solutions
            </h4>
            
            <ul className="space-y-3">
              {/* We use a key here to trigger a small re-animation when category changes */}
              <AnimatePresence mode="wait">
                {activeItems.map((option, index) => (
                  <motion.li
                    key={option}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center group cursor-pointer"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-neural-silver mr-3 group-hover:bg-neural-accent transition-colors" />
                    <span className="text-sm text-neural-silver group-hover:text-white transition-colors">
                      {option}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            
            {activeItems.length === 0 && (
              <p className="text-sm text-gray-500 italic mt-4">No options available.</p>
            )}
          </div>
        </motion.div>
        )}
    </AnimatePresence>
  );
};

export default SubMenu;