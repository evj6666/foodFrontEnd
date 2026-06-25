import AppBar from "@mui/material/AppBar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import ListItem from "@mui/material/ListItem";
import { styled } from "@mui/material/styles";
import { motion } from "framer-motion";
import { assets } from "../../../Assets/assets";
import { NavLink } from "react-router-dom";

// ---------- Motion Wrapper ----------
export const MotionAppBar = styled(motion.div)({
  width: "100%",
});

// ---------- AppBar ----------
export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  position: "fixed",              // ✅ key change
  top: 0,
  left: 0,
  right: 0,
  zIndex: theme.zIndex.appBar,    // ✅ ensures it stays above everything

  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
}));

// ---------- Toolbar ----------
export const StyledToolbar = styled("div")({
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  minHeight: 64,
});

// ---------- Sections ----------
export const LeftSection = styled(Box)({
  display: "flex",
  alignItems: "center",
});

// ---------- Logos ----------
export const DesktopLogo = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: theme.palette.hero.buttonBg,

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

export const CenterLogo = styled(Typography)(({ theme }) => ({
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  fontWeight: 600,
  color: theme.palette.hero.buttonBg,

  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

// ---------- Menu ----------
export const NavMenu = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(4),
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

export const MotionNavItem = styled(motion.div)({
  position: "relative",
  cursor: "pointer",
});

export const NavText = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  textTransform: "capitalize",
  color: active
    ? theme.palette.hero.buttonBg
    : "#777",

  "&:hover": {
    color: theme.palette.hero.buttonBg,
  },
}));

export const Underline = styled(motion.div)(({ theme }) => ({
  position: "absolute",
  bottom: -4,
  left: 0,
  height: "2px",
  width: "100%",
  backgroundColor: theme.palette.hero.buttonBg,
}));

// ---------- Right Section ----------
export const RightSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: theme.spacing(2),
}));

export const CartBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: theme.palette.error.main,
  },
}));

export const MobileMenuButton = styled(IconButton)(({ theme }) => ({
  display: "none",

  [theme.breakpoints.down("md")]: {
    display: "inline-flex",
  },
}));

export const DesktopOnly = styled(Box)(({ theme }) => ({
  display: "flex",

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

// ---------- Drawer ----------
export const DrawerContainer = styled(Box)(({ theme }) => ({
  width: 260,
  padding: theme.spacing(2),
}));

export const DrawerItem = styled(ListItem)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  cursor: "pointer",

  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

// ---------- Container ----------
export const HeroContainer = styled(Box)(() => ({
  width: "100%",
  height: "80vh",
  overflow: "hidden",
  position: "relative",   // ✅ already there (good)

  backgroundImage: `url(${assets.hero})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  borderRadius: "20px",

  display: "flex",
  alignItems: "center",
}));

// ---------- Content ----------
export const HeroContent = styled(Box)(({ theme }) => ({
  maxWidth: "600px",
  paddingLeft: theme.spacing(6),
  color: theme.palette.hero.text,

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3),
    maxWidth: "100%",
  },
}));

// ---------- Title ----------
export const HeroTitle = styled(Typography)(({ theme }) => ({
  ...theme.typography.heroTitle,
  marginBottom: theme.spacing(2),
}));

// ---------- Description ----------
export const HeroDescription = styled(Typography)(({ theme }) => ({
  ...theme.typography.heroDescription,
  marginBottom: theme.spacing(3),
}));

// ---------- Button ----------
export const HeroButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.hero.buttonHover,
  color: theme.palette.hero.buttonText,
  borderRadius: theme.shape.pillRadius,
  textTransform: "none",
  padding: theme.spacing(1.25, 3),
  fontWeight: 500,

  "&:hover": {
    backgroundColor: theme.palette.hero.buttonHover,
  },
}));

// ---------- Motion Hero ----------
export const MotionHeroContainer = styled(motion.div)({
  width: "100%",
  marginTop: "80px",  
  padding: "0 20px",
});

export const MotionHeroContent = styled(motion.div)({
  width: "100%",
});


export const Section = styled("section")(({ theme }) => ({
  padding: "0px 20px 0px 20px",
  background: theme.palette.background.default,
}));

export const Title = styled("h2")(({ theme }) => ({
  fontSize: "32px",
  fontWeight: 700,
  color: theme.palette.text.primary,
  marginBottom: "10px",
}));

export const Subtitle = styled("p")(({ theme }) => ({
  fontSize: "16px",
  color: theme.palette.text.primary,
  maxWidth: "85%",
  marginBottom: "30px",
}));

export const CategoriesWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "space-between", // ✅ spreads items
  alignItems: "center",
  gap: "24px",
  width: "100%",

  overflowX: "auto",
  padding: "10px 0",
  scrollBehavior: "smooth",

  "&::-webkit-scrollbar": {
    display: "none",
  },

  "@media (max-width:768px)": {
    justifyContent: "flex-start", // mobile → scroll behavior
    gap: "16px",
  },
}));

export const CategoryItem = styled("div")(() => ({
  minWidth: "100px",
  display: "flex",
  flexDirection: "column",   // 👈 stack image + text
  alignItems: "center",      // 👈 center horizontally
  justifyContent: "space-between",
  textAlign: "center",
  cursor: "pointer",
  transition: "transform 0.2s ease",
}));

export const CategoryImage = styled("img", {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  width: "140px",
  height: "140px",
  borderRadius: "50%",
  objectFit: "cover",
  padding: "6px",
  transition: "all 0.3s ease",

  border: active
    ? `5px solid ${theme.palette.hero.buttonHover}`
    : "5px solid transparent",

  "&:hover": {
    transform: "scale(1.08)",
  },

  // 📱 Tablet & Mobile
  [theme.breakpoints.down("lg")]: {
    width: "100px",
    height: "100px",
  },
}));

export const CategoryLabel = styled("p", {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  marginTop: "8px",
  fontSize: "14px",
  fontWeight: 700,
  color: active
    ? theme.palette.hero.buttonHover
    : theme.palette.text.primary,
}));

// ---------- Card ----------
export const FoodCard = styled(Box)(({ theme }) => ({
  borderRadius: 16,
  overflow: "hidden",
  background: theme.palette.background.paper,
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "0.3s",

  "&:hover": {
    transform: "translateY(-4px)",
  },
}));

// ---------- Image ----------
export const FoodImage = styled("img")({
  width: "100%",
  height: "180px",
  objectFit: "cover",
});

// ---------- Content ----------
export const FoodInfo = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// ---------- Name ----------
export const FoodName = styled(Typography)(({ theme }) => ({
  ...theme.typography.h6,
}));

export const FoodHeader = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

// ---------- Description ----------
export const FoodDescription = styled(Typography)(({ theme }) => ({
  ...theme.typography.body2,
  marginTop: theme.spacing(0.5),
}));

// ---------- Price ----------
export const FoodPrice = styled(Typography)(({ theme }) => ({
  ...theme.typography.subtitle1,
  color: theme.palette.hero.buttonBg,
  marginTop: theme.spacing(1),
}));


// ---------- Image Wrapper ----------
export const FoodImageWrapper = styled(Box)({
  position: "relative",
});

// ---------- Quantity ----------
export const QuantityWrapper = styled(Box)({
  position: "absolute",
  bottom: 10,
  right: 10,
});

export const AddIcon = styled("img")({
  width: 40,
  cursor: "pointer",
});

export const CounterBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  background: "#fff",
  padding: "4px 8px",
  borderRadius: "20px",
}));

export const CounterIcon = styled("img")({
  width: 30,
  cursor: "pointer",
});

export const CountText = styled("span")({
  fontWeight: 600,
});

// ---------- Rating ----------
export const RatingImage = styled("img")({
  width: 80,
});

// ---------- Container ----------
export const AppSection = styled(Box)(({ theme }) => ({
  width: "100%",
  padding: "80px 20px",
  textAlign: "center",
  background: theme.palette.background.default,
}));

// ---------- Title ----------
export const AppTitle = styled(Typography)(({ theme }) => ({
  fontSize: "36px",
  fontWeight: 600,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(4),

  [theme.breakpoints.down("md")]: {
    fontSize: "26px",
  },
}));

// ---------- Buttons Wrapper ----------
export const StoreButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  gap: theme.spacing(3),
  flexWrap: "wrap",
}));

// ---------- Store Image ----------
export const StoreImage = styled("img")(() => ({
  width: 180,
  cursor: "pointer",
  transition: "all 0.3s ease",

  "&:hover": {
    transform: "scale(1.08)",
  },
}));

// ---------- Container ----------
export const FooterContainer = styled(Box)(() => ({
  background: "#2c2c2c",
  color: "#fff",
  padding: "30px 20px 20px",  
}));

// ---------- Grid ----------
export const FooterContent = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(5),

  // ✅ Desktop
  gridTemplateColumns: "2fr 1fr 1fr",

  // ✅ Tablet (md)
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr 1fr",

    // LEFT takes full row
    "& > :nth-of-type(1)": {
      gridColumn: "1 / -1",
      textAlign: "center",
    },
  },

  // ✅ Mobile
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
    textAlign: "center",
  },
}));

// ---------- Logo ----------
export const Logo = styled("img")({
  width: 140,
  marginBottom: "16px",
});

// ---------- Text ----------
export const Description = styled(Typography)({
  fontSize: "14px",
  lineHeight: 1.6,
  marginBottom: "20px",
  color: "#ccc",
});

// ---------- Social Icons ----------
export const SocialWrapper = styled(Box)({
  display: "flex",
  gap: "12px",
});

export const SocialIcon = styled(motion.img)({
  width: 36,
  height: 36,
  cursor: "pointer",
});

// ---------- Column Title ----------
export const ColumnTitle = styled(Typography)(({ theme }) => ({
  ...theme.typography.h6,
  fontWeight: 600,
  marginBottom: theme.spacing(1.5),
  color: "#ccc",
  fontSize: "20px"
}));

// ---------- Links ----------
export const FooterLink = styled(motion.p)({
  fontSize: "14px",
  marginBottom: "8px",
  cursor: "pointer",
  color: "#ccc",
});

// ---------- Bottom ----------
export const BottomText = styled(Typography)({
  textAlign: "center",
  marginTop: "2 0px",
  fontSize: "14px",
  color: "#aaa",
});

// LEFT
export const FooterLeft = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",

  [theme.breakpoints.down("md")]: {
    alignItems: "center",
    textAlign: "center",
  },
}));

export const FooterCenter = styled(Box)({
  textAlign: "center",
});

export const FooterRight = styled(Box)(({ theme }) => ({
  textAlign: "right",

  [theme.breakpoints.down("md")]: {
    textAlign: "center",
  },
}));

export const AppWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh", // full screen height
}));

export const MainContent = styled(Box)(() => ({
  flex: 1, // pushes footer down
  display: "flex",
  flexDirection: "column",
}));

export const LayoutContainer = styled(Box)(() => ({
  display: "flex",
  minHeight: "calc(100vh - 80px)", // navbar height

  // keep row layout so sidebar remains at left on small screens
}));

export const ContentContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: "32px",
  backgroundColor: "#fafafa",
  overflowY: "auto",

  [theme.breakpoints.down("md")]: {
    padding: "20px",
    marginLeft: "80px", // leave space for collapsed sidebar
  },

  [theme.breakpoints.down("sm")]: {
    padding: "16px",
  },
}));

export const SidebarContainer = styled(Box)(({ theme }) => ({
  width: "250px",
  minHeight: "calc(100vh - 80px)",
  borderRight: "1px solid #e5e5e5",
  paddingTop: "40px",
  background: "#fff",

  [theme.breakpoints.down("md")]: {
    width: "80px", // collapsed sidebar width
    minHeight: "calc(100vh - 80px)",
    paddingTop: "12px",
    position: "sticky",
    top: "80px",
  },
}));

export const SidebarLink = styled(NavLink)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "16px",
  padding: "14px 20px",
  marginLeft: "30px",
  marginBottom: "20px",

  textDecoration: "none",
  color: "#555",

  border: "1px solid #d9d9d9",
  borderRight: "none",
  borderRadius: "4px 0 0 4px",

  "& svg": {
    fontSize: "24px",
  },

  "&.active": {
    backgroundColor: "#fff2ed",
    color: "#ff6b4a",
  },

  [theme.breakpoints.down("md")]: {
    marginLeft: 0,
    justifyContent: "center",
    padding: "10px 12px",
  },
}));

export const MenuText = styled(Typography)(({ theme }) => ({
  fontSize: "16px",
  fontWeight: 500,

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));


export const NavbarContainer = styled(Box)(({ theme }) => ({
  height: "80px",
  padding: "0 40px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid #e5e5e5",
  backgroundColor: "#fff",

  [theme.breakpoints.down("sm")]: {
    padding: "0 16px",
  },
}));

export const LeftSections = styled(Box)({
  display: "flex",
  alignItems: "center",
});

export const LogoImage = styled("img")(({ theme }) => ({
  width: "150px",
  objectFit: "contain",

  [theme.breakpoints.down("sm")]: {
    width: "120px",
  },
}));

export const AdminLabel = styled(Typography)(({ theme }) => ({
  fontSize: "18px",
  fontWeight: 600,
  color: "#555",

  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
  },
}));

export const ProfileImage = styled("img")(({ theme }) => ({
  width: "30px",
  height: "30px",
  borderRadius: "50%",
  objectFit: "cover",
  cursor: "pointer",

  [theme.breakpoints.down("sm")]: {
    width: "40px",  
    height: "40px",
  },
}));