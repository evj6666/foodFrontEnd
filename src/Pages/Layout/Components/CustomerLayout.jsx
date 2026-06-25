import { Outlet } from "react-router-dom";

import Navbar from "./NavBar";
import { AppWrapper, MainContent } from "./Layout.Styled";
import Footer from "./Foother";

const CustomerLayout = () => {
  return (
    <AppWrapper>
      <Navbar />

      <MainContent>
        <Outlet />
      </MainContent>

      <Footer />
    </AppWrapper>
  );
};

export default CustomerLayout;