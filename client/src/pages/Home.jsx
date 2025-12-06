import React from "react";
import Navber from "../components/Navber";
import Banner from "../components/Banner";
import SpecialOffer from "../components/SpecialOffer";
import AboutHome from "../components/AboutHome";
import OurHomeMenu from "../components/OurHomeMenu";

const Home = () => {
  return (
    <>
      <Navber />
      <Banner/>
      <SpecialOffer/>
      <AboutHome/>
      <OurHomeMenu/>
    </>
  );
};

export default Home;
