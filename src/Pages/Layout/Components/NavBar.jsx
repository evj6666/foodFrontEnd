import { useEffect, useState } from "react";
import {
  IconButton,
  Drawer,
  List,
  ListItemText,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import {
  StyledAppBar,
  MotionAppBar,
  DesktopLogo,
  CenterLogo,
  NavMenu,
  MotionNavItem,
  NavText,
  Underline,
  RightSection,
  CartBadge,
  MobileMenuButton,
  DesktopOnly,
  StyledToolbar,
  DrawerContainer,
  DrawerItem,
  LeftSection,
} from "./Layout.Styled";
import { NAVBAR_ANIMATION } from "../../../Constants/MotionConstant";
import { MobileSignInButton, SignInButton } from "../../../Common/Common.Styled";
import AuthModal from "../../Auth/Components/AuthModal";
import { navItems } from "../../../Constants/RouteConstants";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar({ cart = {}}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);
  const [authOpen, setAuthOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const totalCartItems = Object.values(cart).reduce(
    (sum, count) => sum + count,
    0
  );

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const scrollToSection = (id, index) => {
    setActiveIndex(index);

    const doScroll = () => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // If we're not on the customer home page, navigate there first
    if (!location.pathname.includes("/customer/home")) {
      navigate("/customer/home");
      // delay scroll to allow route/component to mount
      setTimeout(doScroll, 200);
    } else {
      doScroll();
    }

    setMobileOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      navItems.forEach((item, index) => {
        const section = document.getElementById(item.id);

        if (
          section &&
          scrollPosition >= section.offsetTop &&
          scrollPosition < section.offsetTop + section.offsetHeight
        ) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const drawer = (
    <DrawerContainer>
      <List>
        {navItems.map((item, index) => (
          <DrawerItem
            key={item.id}
            onClick={() => scrollToSection(item.id, index)}
          >
            <ListItemText primary={item.label} />
          </DrawerItem>
        ))}
      </List>
    </DrawerContainer>
  );

  return (
    <>
      <MotionAppBar {...NAVBAR_ANIMATION}>
        <StyledAppBar position="static" elevation={1}>
          <StyledToolbar>

            {/* LEFT */}
            <LeftSection>
              <MobileMenuButton onClick={handleDrawerToggle}>
                <MenuIcon />
              </MobileMenuButton>

              <DesktopLogo variant="h5">
                Tomato.
              </DesktopLogo>
            </LeftSection>

            {/* CENTER (MOBILE) */}
            <CenterLogo variant="h6">
              Tomato.
            </CenterLogo>

            {/* DESKTOP MENU */}
            <NavMenu>
              {navItems.map((item, index) => (
                <MotionNavItem
                  key={item.id}
                  onClick={() => scrollToSection(item.id, index)}
                  whileHover={{ y: -2 }}
                >
                  <NavText active={activeIndex === index}>
                    {item.label}
                  </NavText>

                  {activeIndex === index && (
                    <Underline layoutId="nav-underline" />
                  )}
                </MotionNavItem>
              ))}
            </NavMenu>

            {/* RIGHT */}
            <RightSection>
              <DesktopOnly>
                <IconButton>
                  <SearchIcon />
                </IconButton>
              </DesktopOnly>

              <IconButton onClick={() => navigate("/customer/cart")}>
                <CartBadge variant="dot" invisible={totalCartItems === 0} >
                  <ShoppingCartIcon />
                </CartBadge>
              </IconButton>

              <DesktopOnly>
                <SignInButton variant="outlined"  onClick={() => setAuthOpen(true)}>
                  Sign in
                </SignInButton>
              </DesktopOnly>

              <MobileSignInButton variant="outlined"  onClick={() => setAuthOpen(true)}>
                Sign in
              </MobileSignInButton>
            </RightSection>

          </StyledToolbar>
        </StyledAppBar>
      </MotionAppBar>

      {/* DRAWER */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
      >
        {drawer}
      </Drawer>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
      />
    </>
  );
}