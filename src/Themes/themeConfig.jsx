import { createTheme as createMuiTheme } from '@mui/material';
import { createPalette } from './paletteConfig';
import { createComponents } from './componentsConfig';
import { createShadows } from './shadowsConfig';
import { createTypography } from './typographyConfig';

export function createTheme() {
  const palette = createPalette();
  const components = createComponents({ palette });
  const shadows = createShadows();
  const typography = createTypography();

  const extendedComponents = {
    ...components,
    MuiPopover: {
      styleOverrides: {
        root: {
          "&[class*='MuiPickersPopper-root']": {
            "@media (max-width: 1440px)": {
              maxWidth: '340px',
              maxHeight: '250px',
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          "&[class*='MuiPaper-root'][class*='MuiPickersPopper-paper']": {
            "@media (max-width: 1440px)": {
              maxHeight: '250px',
              overflow: 'auto',
            },
          },
        },
      },
    },
  };

  return createMuiTheme({
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1440,
        xxl: 1920,
        xxxl: 2560,
      },
    },
    components: extendedComponents,
    palette,
    shadows,
    shape: {
      borderRadius: 8,
    },
    typography,
  });
}
