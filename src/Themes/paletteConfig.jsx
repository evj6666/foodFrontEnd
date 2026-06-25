import { common } from "@mui/material/colors";
import { alpha } from "@mui/material/styles";
import { error, indigo, info, neutral, primary, success, warning } from "./colorsConfig";

export function createPalette() {
  return {
    action: {
      active: neutral[500],
      disabled: alpha(neutral[900], 0.38),
      disabledBackground: alpha(neutral[900], 0.12),
      focus: alpha(neutral[900], 0.16),
      hover: alpha(neutral[900], 0.04),
      selected: alpha(neutral[900], 0.12),
    },
    background: {
      default: "#F0F3F8",
      paper: common.white,
    },
    spacing: [4, 8],
    divider: "#F2F4F7",
    error,
    info,
    mode: "light",
    neutral,
    primary: indigo,
    success,
    text: {
      primary: neutral[900],
      secondary: neutral[500],
      Tertiory: neutral[1000],
      disabled: alpha(neutral[900], 0.38),
    },
    hero: {
      text: "#ffffff",
      buttonBg: "#ff4a22",
      buttonText: "#ffffff",
      buttonHover: primary.dark,
    },
    warning,
  };
}
