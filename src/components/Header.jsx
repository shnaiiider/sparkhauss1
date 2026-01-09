import React, { useState } from "react";
import { assets } from "../assets/assets";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* MAIN BAR */}
      <div
        className="bg-white/80 backdrop-blur-md border-b border-gray-200
                   transition-all"
      >
        <div
          className="relative flex items-center justify-between
                        px-4 md:px-10 h-20 md:h-24 max-w-7xl mx-auto"
        >
          {/* LOGO */}
          <img
            src={assets.react}
            alt="logo"
            className="w-28 md:w-36 cursor-pointer"
          />

          {/* DESKTOP NAV */}
          <nav
            className="hidden md:flex absolute left-1/2 -translate-x-1/2
                       items-center gap-10 font-medium text-gray-700"
          >
            {["Home", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="relative hover:text-indigo-600 transition-colors
                           after:absolute after:-bottom-1 after:left-0
                           after:h-[2px] after:w-0 after:bg-indigo-600
                           after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col justify-center gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-6 bg-gray-700 transition-all
                ${open ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-gray-700 transition-all
                ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-gray-700 transition-all
                ${open ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden fixed inset-0 bg-white transition-transform duration-300
          ${open ? "translate-y-0" : "-translate-y-full"}`}
      >
        <nav
          className="flex flex-col items-center justify-center h-full gap-10
                        text-xl font-semibold text-gray-700"
        >
          {["Home", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="hover:text-indigo-600 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
