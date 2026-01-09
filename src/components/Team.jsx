import React from "react";
import { assets } from "../assets/assets";

const teamData = [
  {
    name: "Devansh Verma",
    role: "Co-Founder",
    desc: "A 20-year-old entrepreneur and B.Tech student at BIT Mesra, driven by media, branding, and digital growth.",
    img: assets.devansh,
    ig: "https://www.instagram.com/devansh_verma45",
    ld: "https://www.linkedin.com/in/devansh-verma-5b0a14212?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
  },
  {
    name: "Himanshu Dhirwani",
    role: "Co-Founder",
    desc: "Founder of a growing social media agency helping brands build powerful online presence.",
    img: assets.himanshu,
    ig: "https://www.instagram.com/_.himanshuzzz._",
    ld: "https://www.linkedin.com/in/himanshu-dhirwani-9622a5294"
  },
  {
    name: "Hunar Rathi",
    role: "Photography & Video Lead",
    desc: "Filmmaker and visual creator passionate about turning ideas into compelling stories.",
    img: assets.hunar,
    ig: "https://www.instagram.com/hunar_rathi",
    ld: ""
  },
  {
    name: "Sajal Chandhoke",
    role: "Technology Lead",
    desc: "Engineer focused on building scalable tech solutions for modern businesses.",
    img: assets.sajal,
    ig: "https://www.instagram.com/sajalchandhoke/",
    ld: "https://www.linkedin.com/in/sajal-chandhok-1086b4302/"
  }
];

const Team = () => {
  return (
    <section className="w-full px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-700 mb-4">
          Meet Our Team
        </h2>
        <p className="text-lg text-[#894dea] font-medium mt-4 mb-12 ">
          Passionate creators & strategists driving your brand forward
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {teamData.map((member, index) => (
          <div
            key={index}
            className="group relative rounded-3xl bg-white shadow-md hover:shadow-2xl
                       transition-all duration-500 hover:-translate-y-3"
          >
            {/* IMAGE */}
            <div className="relative h-[280px] overflow-hidden rounded-t-3xl">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-700
                           group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-xl font-semibold text-gray-800">
                {member.name}
              </h3>

              <span className="inline-block px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-700 font-semibold">
                {member.role}
              </span>

              <p className="text-sm text-gray-500 leading-relaxed">
                {member.desc}
              </p>

              <a
                href={member.ig}
                target="_blank"
                rel="noopener noreferrer"
                className=" mt-4 flex items-center gap-3 text-sm font-semibold text-purple-600 no-underline
    transition-all duration-500
    opacity-100 translate-y-0
    md:opacity-0 md:translate-y-2
    md:group-hover:opacity-100 md:group-hover:translate-y-0
  "
              >
                <img src={assets.ig} alt="Instagram" className="w-6" />
                View Instagram
              </a>

              <a
                href={member.ld}
                target="_blank"
                rel="noopener noreferrer"
                className=" mt-4 flex items-center gap-3 text-sm font-semibold text-purple-600 no-underline
    transition-all duration-500
    opacity-100 translate-y-0
    md:opacity-0 md:translate-y-2
    md:group-hover:opacity-100 md:group-hover:translate-y-0
  "
              >
                <img src={assets.linkedin} alt="Instagram" className="w-8" />
                View LinkedIn
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
