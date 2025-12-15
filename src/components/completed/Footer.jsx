import { Zap, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0f1623] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-[#3B82F6]" />
              <span className="font-heading font-bold text-xl text-white">AsuX AI</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Gazipur, Dhaka, Bangladesh.
              <br />
              Empowering businesses with next-generation software and AI.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  AI Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  SaaS Engineering
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  Data Analytics
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-sm text-gray-600">
          <p>© 2025 AsuX Tech Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}




// import React from 'react';
// // import Footer_2 from './EmailModal';
// import { 
//   FaGithub, 
//   FaLinkedin, 
//   FaWhatsapp, 
//   FaFacebook, 
//   FaTwitter,
//   FaEnvelope,
//   FaPhone,
//   FaMapMarkerAlt,
//   FaHeart
// } from 'react-icons/fa';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   // Social media links (replace with your actual links)
//   const socialLinks = {
//     github: 'https://github.com/Naim9868',
//     linkedin: 'https://linkedin.com/in/md-naimul-islam',
//     whatsapp: 'https://wa.me/+8801521529868',
//     facebook: 'https://facebook.com/naim-islam',
//     twitter: 'https://twitter.com/yourusername'
//   };

//   const handleEmailClick = () => {
//     const email = 'naimislam9868@gmail.com';
//   };

//   const handlePhoneClick = () => {
//     window.location.href = 'tel:+88801521529868';
//   };

//   return (
//     <footer className="bg-transparent">
//       {/* Main Footer Content */}
// <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//     <div className="grid grid-cols-1 md:grid-cols-4  gap-12">
          
//           {/* Company/Personal Info */}
//           <div className="md:col-span-">
//             <h3 className="text-xl font-bold text-blue-400 mb-4 relative pb-2">
//                Md. Naimul Islam
//               <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-400"></span>
//             </h3>
//             <p className="text-[#c0cef3] font-['courgette'] mb-6 leading-relaxed">
//               Building amazing web experiences with React and modern technologies. 
//               Let's create something extraordinary together.
//             </p>
//             <div className="space-y-3">
//               <div 
//                 className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors duration-300"
//                 onClick={handleEmailClick}
//               >
//                   {/* <Footer_2 /> */}
//               </div>
//               <div 
//                 className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors duration-300"
//                 onClick={handlePhoneClick}
//                >
//                    <FaPhone className="text-blue-400 text-lg" />
//                    <span>+880 1521-529868</span>
//                 </div>
//               <div className="flex items-center space-x-3 text-gray-300">
//                 <FaMapMarkerAlt className="text-blue-400 text-lg" />
//                 <span>Dhaka, Bangladesh</span>
//               </div>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-xl font-bold text-blue-400 mb-4 relative pb-2">
//               Quick Links
//               <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-400"></span>
//             </h3>
//             <ul className="space-y-2">
//               {['About', 'Projects', 'Services', 'Blog', 'Contact'].map((link) => (
//                 <li key={link}>
//                   <a 
//                     href={`/${link.toLowerCase()}`}
//                     className="text-gray-300 hover:text-blue-400 transition-colors duration-300 hover:pl-2 block"
//                   >
//                     {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Social Media */}
//         <div className='md:col-span-2'>
//             <h3 className="text-xl font-bold text-blue-400 mb-4 relative pb-2">
//               Connect With Me
//               <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-400"></span>
//             </h3>
//             <p className="text-[#c0cef3] font-['courgette'] mb-6 leading-relaxed">
//               Follow me on social media for updates and networking.
//             </p>
//             <div className="flex flex-wrap justify-center gap-3">
//               {/* GitHub */}
//               <a 
//                 href={socialLinks.github}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="GitHub"
//                 className="group relative w-12 h-12 flex items-center justify-center bg-blue-400/10 border-2 border-blue-400 rounded-full text-blue-400 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-400/25"
//               >
//                 <FaGithub className="text-xl relative z-10 group-hover:text-white transition-colors duration-300" />
//                 <div className="absolute inset-0 bg-blue-400 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
//               </a>

//               {/* LinkedIn */}
//               <a 
//                 href={socialLinks.linkedin}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="LinkedIn"
//                 className="group relative w-12 h-12 flex items-center justify-center bg-blue-400/10 border-2 border-blue-400 rounded-full text-blue-400 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0077b5]/25"
//               >
//                 <FaLinkedin className="text-xl relative z-10 group-hover:text-white transition-colors duration-300" />
//                 <div className="absolute inset-0 bg-[#0077b5] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
//               </a>

//               {/* WhatsApp */}
//               <a 
//                 href={socialLinks.whatsapp}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="WhatsApp"
//                 className="group relative w-12 h-12 flex items-center justify-center bg-blue-400/10 border-2 border-blue-400 rounded-full text-blue-400 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#25D366]/25"
//               >
//                 <FaWhatsapp className="text-xl relative z-10 group-hover:text-white transition-colors duration-300" />
//                 <div className="absolute inset-0 bg-[#25D366] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
//               </a>

//               {/* Facebook */}
//               <a 
//                 href={socialLinks.facebook}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="Facebook"
//                 className="group relative w-12 h-12 flex items-center justify-center bg-blue-400/10 border-2 border-blue-400 rounded-full text-blue-400 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#4267B2]/25"
//               >
//                 <FaFacebook className="text-xl relative z-10 group-hover:text-white transition-colors duration-300" />
//                 <div className="absolute inset-0 bg-[#4267B2] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
//               </a>

//               {/* Twitter */}
//               <a 
//                 href={socialLinks.twitter}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="Twitter"
//                 className="group relative w-12 h-12 flex items-center justify-center bg-blue-400/10 border-2 border-blue-400 rounded-full text-blue-400 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1DA1F2]/25"
//               >
//                 <FaTwitter className="text-xl relative z-10 group-hover:text-white transition-colors duration-300" />
//                 <div className="absolute inset-0 bg-[#1DA1F2] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
//               </a>
//             </div>
//         </div>
//     </div>
// </div>

//       {/* Bottom Section */}
//       <div className="border-t border-gray-700 bg-black/20 py-6">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0">
//             <div className="flex items-center space-x-1 text-[#c0cef3] font-['courgette']">
//               <span>&copy; {currentYear} Designed & Build by N@im</span>
//               <FaHeart className="text-red-500 animate-pulse" />
//               {/* <span>using React & Tailwind CSS</span> */}
//             </div>
//             {/* <div className="flex space-x-6">
//               {['Privacy Policy', 'Terms of Service', 'Cookies'].map((link) => (
//                 <a 
//                   key={link}
//                   href={`/${link.toLowerCase().replace(' ', '-')}`}
//                   className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-sm"
//                 >
//                   {link}
//                 </a>
//               ))}
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;