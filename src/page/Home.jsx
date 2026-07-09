import { useState } from "react";

import heroImg from "../assets/hero.png";
import Header from "../component/ui/Header";
import MainLayout from "../component/layout/MainLayout";
import Hero from "../component/ui/Hero";
import SLider from "../component/ui/Slider";
import Latest from "../component/ui/Latest";
import Best from "../component/ui/Best";
import Our from "../component/ui/Our";
import Allprodacts from "../component/ui/Allprodacts";
import Shop from "./Shop";
import ProductDetail from "./ProductDetail";


function Home() {
  const [count, setCount] = useState(0);

  return (
    <MainLayout>
      <Hero />
      <SLider />
      < Allprodacts />
      
      <Latest />
      <Best />
      <Our />
    </MainLayout>
  );
}

export default Home;
