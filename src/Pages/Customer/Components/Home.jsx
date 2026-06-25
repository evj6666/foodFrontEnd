import React, { useEffect, useState } from "react";
import { AppWrapper, MainContent } from "../../Layout/Components/Layout.Styled";
import Navbar from "../../Layout/Components/NavBar";
import { PageContainer } from "../../../Common/Common.Styled";
import Hero from "../../Layout/Components/Hero";
import MenuCategories from "../../Layout/Components/MenuCategories";
import FoodDisplay from "../../Layout/Components/FoodDisplay";
import AppDownload from "../../Layout/Components/AppDownload";

const Home = () => {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState({});
  console.log("Selected Category:", category);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate API delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);
   return (
    <>
      <AppWrapper>
        <Navbar cart={cart} />
        <MainContent>
          <PageContainer>
            <div id="home" style={{ scrollMarginTop: "100px" }} ><Hero /></div>
            <div id="menu" style={{ scrollMarginTop: "100px" }} >
              <MenuCategories active={category}  setActive={setCategory} loading={loading} />
              <FoodDisplay category={category} cart={cart} setCart={setCart} />
            </div>
            <div id="mobile-app" style={{ scrollMarginTop: "100px" }} ><AppDownload /></div>
          </PageContainer>
        </MainContent>
      </AppWrapper>
    </>
  );
};

export default Home;
