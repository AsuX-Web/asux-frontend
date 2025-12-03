// app/components/Footer.js
export default function Footer() {
  return (
    <footer className="bg-neural-chrome border-t border-neural-metallic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-neural-accent mb-4">ASUX AI</div>
            <p className="text-neural-silver/80 mb-6 max-w-md">
              Building the future of intelligent automation and enterprise grade AI solutions.
            </p>
            <p className="text-neural-silver/60">
              © 2025 AsUX AI Corporation. All rights reserved.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-neural-silver font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {['Tools', 'Workflow', 'Pricing', 'Case Studies'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-neural-silver/70 hover:text-neural-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-neural-silver font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Careers', 'Contact', 'Blog'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-neural-silver/70 hover:text-neural-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal */}
          <div>
            <h4 className="text-neural-silver font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 mb-6">
              {['FAQ', 'Documentation', 'Support', 'All Status'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-neural-silver/70 hover:text-neural-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            
            <h4 className="text-neural-silver font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-neural-silver/70 hover:text-neural-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}