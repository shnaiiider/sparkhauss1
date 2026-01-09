import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div id="contact" className="py-16">
      <p className="text-3xl md:text-4xl lg:text-5xl text-center text-gray-700 font-bold mb-4 px-4 mt-10">
        🚀 Grow With Us
      </p>
      <p className="font-semibold text-[#894dea] text-xl mb-12 mt-4">
        Come fuel your brand with SparkHauss
      </p>

      <div className="flex items-center justify-center gap-4 sm:gap-10 md:gap-16 flex-wrap py-8 px-4">
        {/* WhatsApp */}
        <a
          href="https://wa.me/7073305709"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center
          gap-3 sm:gap-4
          px-4 py-3 sm:px-5 sm:py-4
          rounded-xl bg-white text-green-700 font-semibold shadow-lg
          transition-transform active:scale-95 md:hover:scale-105 "
        >
          <img src={assets.whatsapp2} className="w-8 sm:w-10 md:w-12" alt="" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm opacity-90">Chat with us</span>
            <span className="text-sm sm:text-base">WhatsApp</span>
          </div>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/sparkhauss.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center
          gap-3 sm:gap-4
          px-4 py-3 sm:px-5 sm:py-4
          rounded-xl bg-white text-red-700 font-semibold shadow-lg
          transition-transform active:scale-95 md:hover:scale-105"
        >
          <img src={assets.ig} className="w-7 sm:w-9 md:w-10" alt="" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm opacity-90">DM us on</span>
            <span className="text-sm sm:text-base">Instagram</span>
          </div>
        </a>

        {/* Phone */}
        <a
          href="tel:+917073305709"
          className="flex items-center justify-center
          gap-3 sm:gap-4
          px-4 py-3 sm:px-5 sm:py-4
          rounded-xl bg-white text-black font-semibold shadow-lg
          transition-transform active:scale-95 md:hover:scale-105"
        >
          <img src={assets.phone} className="w-4 sm:w-5 md:w-6" alt="" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm opacity-90">Call us at</span>
            <span className="text-sm sm:text-base">+91-7073305709</span>
          </div>
        </a>
        <a
          href="tel:+919166332487"
          className="flex items-center justify-center
          gap-3 sm:gap-4
          px-4 py-3 sm:px-5 sm:py-4
          rounded-xl bg-white text-black font-semibold shadow-lg
          transition-transform active:scale-95 md:hover:scale-105"
        >
          <img src={assets.phone} className="w-4 sm:w-5 md:w-6" alt="" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm opacity-90">Call us at</span>
            <span className="text-sm sm:text-base">+91-9166332487</span>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/devansh-verma-5b0a14212?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          className="flex items-center justify-center
          gap-3 sm:gap-4
          px-4 py-3 sm:px-5 sm:py-4
          rounded-xl bg-white text-blue-800 font-semibold shadow-lg
          transition-transform active:scale-95 md:hover:scale-105"
        >
          <img src={assets.linkedin} className="w-8 sm:w-10 md:w-12" alt="" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm opacity-90">
              Connect with us
            </span>
            <span className="text-sm sm:text-base">LinkedIn</span>
          </div>
        </a>
      </div>

      <a href="https://www.google.co.in/search?q=SparkHauss+media+agency">
        <div className="flex justify-center mt-6 px-4">
          <img src={assets.google} className="max-w-full" alt="" />
        </div>
      </a>
    </div>
  );
};

export default Contact;
