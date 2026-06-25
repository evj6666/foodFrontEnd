import { amber, blue, green , indigo as muiIndigo, red , orange } from '@mui/material/colors';

export const neutral = {
  50: '#F9FAFB',
  100: '#F4F6F8',
  200: '#E7EBF0',
  300: '#E0E5EE',
  400: '#C6D0E5',
  500: '#AAB7C9',
  600: '#7B8FAD',
  650: '#6B7280',
  700: '#525F85',
  800: '#2F3B5A',
  850: '#111827',
  900: '#0E1A35',
  1000: '#02091D',
};

export const primary = {
  light: orange[300],
  main: orange[500],
  dark: orange[700],
  contrastText: "#fff",
};

export const indigo = {
  light: muiIndigo[300],
  main: muiIndigo[500],
  dark: muiIndigo[700],
  contrastText: '#fff',
};

export const error = {
  light: red[300],
  main: red[500],
  dark: red[700],
  contrastText: '#fff',
};

export const info = {
  light: blue[300],
  main: blue[500],
  dark: blue[700],
  contrastText: '#fff',
};

export const success = {
  light: green[300],
  main: green[500],
  dark: green[700],
  contrastText: '#fff',
};

export const warning = {
  light: amber[300],
  main: amber[500],
  dark: amber[700],
  contrastText: '#000',
};
