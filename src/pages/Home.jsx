import React from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import Contact from "../components/Contact";
import Service from "../components/Service";
import Team from "../components/Team";

const Home = () => {
  return (
    <div>
      <Header />
      <Banner />
      <Service />

      <Team />
      <Contact />
    </div>
  );
};

export default Home;
