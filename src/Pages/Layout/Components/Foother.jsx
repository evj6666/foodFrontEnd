import { assets } from "../../../Assets/assets";

import {
  FooterContainer,
  FooterContent,
  Logo,
  Description,
  SocialWrapper,
  SocialIcon,
  ColumnTitle,
  FooterLink,
  BottomText,
  FooterCenter,
  FooterLeft,
  FooterRight,
} from "./Layout.Styled";
import { Box } from "@mui/material";

const Footer = () => {
  return (
    <div id="contact-us">
      <FooterContainer>
        <FooterContent>
          {/* LEFT */}
          <FooterLeft>
            <Logo src={assets.logo} />
            <Description>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat officia fuga quis similique voluptates reprehenderit sapiente minima culpa autem at pariatur, doloribus quia molestiae reiciendis quas necessitatibus aperiam nemo laboriosam.</Description>

            <SocialWrapper>
              <SocialIcon
                src={assets.facebook_icon}
                whileHover={{ scale: 1.2 }}
              />
              <SocialIcon src={assets.twitter_icon} whileHover={{ scale: 1.2 }} />
              <SocialIcon
                src={assets.linkedin_icon}
                whileHover={{ scale: 1.2 }}
              />
            </SocialWrapper>
          </FooterLeft>

          {/* CENTER */}
          <FooterCenter>
            <ColumnTitle>COMPANY</ColumnTitle>

            <FooterLink whileHover={{ x: 5 }}>Home</FooterLink>
            <FooterLink whileHover={{ x: 5 }}>About us</FooterLink>
            <FooterLink whileHover={{ x: 5 }}>Delivery</FooterLink>
            <FooterLink whileHover={{ x: 5 }}>Privacy policy</FooterLink>
          </FooterCenter>

          {/* RIGHT */}
          <FooterRight>
            <ColumnTitle>GET IN TOUCH</ColumnTitle>

            <FooterLink>+1-212-456-7890</FooterLink>
            <FooterLink>contact@tomato.com</FooterLink>
          </FooterRight>
        </FooterContent>

        {/* BOTTOM */}
        <BottomText>Copyright 2024 © Tomato.com - All Right Reserved.</BottomText>
      </FooterContainer>
    </div>
  );
};

export default Footer;
