import {
  NavbarContainer,
  LogoImage,
  ProfileImage,
  AdminLabel,
  LeftSections,
} from "./Layout.Styled";
import { assets } from "../../../Assets/assets.js";

const AdminNavbar = () => {
  return (
    <NavbarContainer>
      <LeftSections>
            <LogoImage src={assets.logo} alt="Tomato Logo" />
        </LeftSections>

      <AdminLabel>Admin</AdminLabel>

      <ProfileImage
        src={assets.profile_icon}
        alt="Profile"
      />
    </NavbarContainer>
  );
};

export default AdminNavbar;