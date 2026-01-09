import React from "react";
import { assets } from "../assets/assets";

const Service = () => {
  return (
    <div className="py-16">
      <p
        id="about"
        className="text-3xl d:text-4xl lg:text-5xl flex justify-center text-gray-700 font-bold mb-4 px-6"
      >
        What We Do?
      </p>
      <p className="font-semibold text-[#894dea] text-xl mb-12 mt-4">
        Digital solutions crafted to grow, scale, and elevate your brand
      </p>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        <div className="text-center p-6 rounded-xl hover:scale-105 hover:bg-purple-100  shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
          <p className="text-2xl font-bold text-[#894dea] mb-4">
            Social Media Management
          </p>
          <img className="mx-auto h-40 mb-5" src={assets.img1} alt="no img" />
          <p className="text-gray-700 leading-relaxed font-medium text-md">
            We manage and grow your social presence with consistent content,
            strategic planning, and audience engagement that builds visibility
            and trust.
          </p>
        </div>

        <div className="text-center p-6 rounded-xl hover:scale-105 hover:bg-purple-100 transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden">
          <p className="text-2xl font-bold text-[#894dea] mb-4">Marketing</p>
          <img className="mx-auto h-40 mb-5" src={assets.img5} alt="no img" />
          <p className="text-gray-700 leading-relaxed font-medium text-md">
            We design result-focused marketing strategies that align with your
            goals and help you reach the right audience effectively.
          </p>
        </div>

        <div className="text-center p-6 rounded-xl hover:scale-105 hover:bg-purple-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
          <p className="text-2xl  font-bold text-[#894dea] mb-4">Branding</p>
          <img className="mx-auto h-40 mb-5" src={assets.img2} alt="no img" />
          <p className="text-gray-700 leading-relaxed font-medium text-md">
            We create strong brand identities—from logos to brand voice—that
            help your business stand out and stay memorable.
          </p>
        </div>

        <div className="text-center p-6 rounded-xl hover:scale-105 shadow-sm hover:bg-purple-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
          <p className="text-2xl  font-bold text-[#894dea] mb-4">PR</p>
          <img className="mx-auto h-40 mb-5" src={assets.img3} alt="no img" />
          <p className="text-gray-700 leading-relaxed font-medium text-md">
            We shape and protect your brand image through strategic
            communication, media outreach, and reputation management.
          </p>
        </div>

        <div className="text-center p-6 rounded-xl hover:scale-105 hover:bg-purple-100 transition-all shadow-sm hover:shadow-xl  duration-300 overflow-hidden">
          <p className="text-2xl  font-bold text-[#894dea] mb-4">Designing</p>
          <img className="mx-auto h-40 mb-5" src={assets.img4} alt="no img" />
          <p className="text-gray-700 leading-relaxed font-medium text-md">
            We deliver visually compelling designs that communicate your brand
            story clearly across digital and print platforms.
          </p>
        </div>
        <div className="text-center p-6 rounded-xl hover:scale-105  hover:bg-purple-100 transition-all shadow-sm hover:shadow-xl  duration-300 overflow-hidden">
          <p className="text-2xl font-bold text-[#894dea] mb-4">
            Performance Marketing
          </p>
          <img className="mx-auto h-40 mb-5" src={assets.img6} alt="no img" />
          <p className="text-gray-700 leading-relaxed font-medium text-md">
            We run data-driven ad campaigns optimized for reach, leads, and
            conversions—ensuring measurable growth and ROI.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Service;
