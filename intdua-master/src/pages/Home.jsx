import React from "react";
import HomeLayouts from "../layouts/HomeLayouts";
import Hero from "../components/molecules/Hero";
import Collection from "../components/organisems/Collection";

export default function Home() {
  return (
    <>
      <HomeLayouts>
        <Hero />
        <Collection />
      </HomeLayouts>
    </>
  );
}
