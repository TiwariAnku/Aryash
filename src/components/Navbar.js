import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import NavHii from "../assets/navHi.gif";
import Logo from "../assets/logo.jpg";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    { name: "Services", isDropdown: true },
    { name: "Contact", path: "/contact" },
  ];

  // Professional service menu
  const serviceColumns = [
    { title: "Mobile App Development", link: "/services/mobile-app-development" },
    { title: "AI / ML Solutions", link: "/services/ai-ml-solutions" },
    { title: "Custom Website Development", link: "/services/web-services" },
    { title: "Data Science Solutions", link: "/services/data-science" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-full flex justify-center px-4 z-[999]">
      <div className="max-w-6xl w-[90%] sm:w-[80%] md:w-[75%] 
        bg-[#001233] bg-opacity-90 backdrop-blur-xl text-white shadow-xl 
        rounded-full px-8 py-4 flex justify-between items-center border border-white/10">

        {/* LOGO */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center shadow-lg border border-blue-400/40 overflow-hidden">
            <img src={Logo} alt="Logo" className="w-12 h-12 object-contain" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight">
            Aryahs<span className="text-blue-400">World</span>
          </span>
        </NavLink>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center space-x-6 font-medium tracking-wide relative">

          {navLinks.map((link, i) =>
            !link.isDropdown ? (
              <motion.li key={i} whileHover={{ scale: 1.05 }}>
                <NavLink
                  to={link.path}
                  className="px-3 py-1 rounded-full hover:text-blue-400 transition"
                >
                  {link.name}
                </NavLink>
              </motion.li>
            ) : (
              /* SERVICES DROPDOWN */
              <li key={i} className="relative group cursor-pointer select-none">
                <div className="px-3 py-1 hover:text-blue-400 transition flex items-center">
                  Services ▾
                </div>

                {/* Dropdown Box */}
                <div
                  className="
                    absolute left-1/2 -translate-x-1/2 top-12
                    w-[900px] bg-white/95 backdrop-blur-xl text-black
                    rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.1)]
                    px-10 py-12
                    opacity-0 invisible
                    group-hover:opacity-100 group-hover:visible
                    group-hover:translate-y-2
                    transition-all duration-300
                    border border-gray-200 z-[9999]
                  "
                >
                  <div className="grid grid-cols-4 gap-10 w-full">

                    {serviceColumns.map((col, idx) => (
                      <NavLink
                        key={idx}
                        to={col.link}
                        className="flex flex-col items-center text-center px-4 hover:text-blue-700 transition"
                      >
                        {/* Professional Icon Placeholder */}
                        <div className="w-8 h-1 bg-blue-500 rounded-full mb-4 opacity-70"></div>

                        <div className="font-semibold text-lg text-[#0b7a3b] leading-tight">
                          {col.title}
                        </div>
                      </NavLink>
                    ))}

                  </div>
                </div>
              </li>
            )
          )}
        </ul>

        {/* RIGHT GIF */}
        <div className="hidden md:flex items-center">
          <img src={NavHii} alt="Hi" className="w-12 h-12 hover:scale-110 transition" />
        </div>

        {/* MOBILE MENU ICON */}
        <div
          className="md:hidden flex flex-col space-y-1 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <span className={`h-[2px] w-6 bg-white transition ${open && "rotate-45 translate-y-2"}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open && "opacity-0"}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open && "-rotate-45 -translate-y-2"}`} />
        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            absolute top-[90px] left-0 w-full 
            bg-[#001233] bg-opacity-95 backdrop-blur-xl text-white
            flex flex-col items-center py-10 space-y-6 font-semibold md:hidden rounded-3xl z-[9999]
          "
        >
          <NavLink to="/home" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>

          <div className="text-center">
            <div className="text-blue-300 mb-4 text-lg">Services</div>

            {serviceColumns.map((item, i) => (
              <NavLink
                key={i}
                to={item.link}
                className="block text-gray-300 hover:text-blue-300 py-2"
                onClick={() => setOpen(false)}
              >
                {item.title}
              </NavLink>
            ))}
          </div>

          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
        </motion.ul>
      )}

    </nav>
  );
}

export default Navbar;
