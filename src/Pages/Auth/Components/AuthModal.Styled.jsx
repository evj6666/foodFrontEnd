import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

export const Overlay = styled(Box)(() => ({
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1300,
}));

export const ModalContainer = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  padding: "32px",
  borderRadius: "16px",
  width: "100%",
  maxWidth: "400px",
  position: "relative",
  boxShadow: theme.shadows[5],

  [theme.breakpoints.down("sm")]: {
    margin: "16px",
    padding: "24px",
  },
}));

export const Title = styled(Typography)(() => ({
  textAlign: "center",
  marginBottom: "20px",
  fontWeight: 600,
}));


export const Button = styled("button")(({ theme }) => ({
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  background: theme.palette.hero.buttonBg,
  color: "#fff",
  fontWeight: 600,
  marginTop: "10px",

  "&:hover": {
    background: theme.palette.hero.buttonHover,
  },
}));

export const FooterText = styled(Typography)(() => ({
  textAlign: "center",
  marginTop: "16px",
  fontSize: "14px",
}));

export const SwitchText = styled("span")(({ theme }) => ({
  color: theme.palette.hero.buttonBg,
  cursor: "pointer",
  fontWeight: 500,
}));

// UPDATE your Input padding
export const Input = styled("input")(({ theme }) => ({
  width: "100%",
  padding: "12px 12px 12px 40px", // 👈 important for icon space
  marginBottom: "4px",
  borderRadius: "8px",
  border: `1px solid ${theme.palette.divider}`,
  outline: "none",

  "&:focus": {
    borderColor: theme.palette.primary.main,
  },
}));

