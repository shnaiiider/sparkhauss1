import React from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";

const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between rounded-lg px-6 md:px-10 lg:px-20 py-10 gap-10 w-full overflow-hidden">
      <div className="flex flex-col gap-6 max-w-2xl">
        <h1 className="text-gray-700 text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px]">
          From{" "}
          <span className="bg-gradient-to-r from-[#3b32bd] to-[#894dea] bg-clip-text text-transparent">
            Spark
          </span>{" "}
          to{" "}
          <span className="bg-gradient-to-r from-[#3b32bd] to-[#894dea] bg-clip-text text-transparent">
            Spotlight
          </span>{" "}
          ⭐
        </h1>

        <p className="text-sm md:text-lg text-gray-500 font-semibold leading-relaxed">
          We are a creative media agency focused on building strong, impactful
          brands in the digital space. Our team helps businesses grow their
          online presence, connect with the right audience, and turn ideas into
          meaningful results through data-driven strategies and compelling
          visuals. At SparkHauss, we combine creativity, strategy, and
          innovation to spark growth and elevate your brand.
        </p>

        <a
          href="#contact"
          className="inline-flex items-center sm:justify-center gap-3 bg-green-200 px-8 py-3 rounded-full text-gray-700 text-lg font-medium w-fit hover:bg-purple-500 hover:text-green-200 transition-all duration-300 md-auto lg:ml-50 "
        >
          Work With Us
          <img className="w-4" src={assets.arrow_icon} alt="arrow" />
        </a>
      </div>

      <div className="w-full md:w-1/2 flex justify-center">
        <motion.img
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          src={assets.img}
          className="w-full max-w-md h-full object-contain hover:scale-110
        transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default Banner;
