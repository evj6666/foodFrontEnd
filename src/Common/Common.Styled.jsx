import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Skeleton from "@mui/material/Skeleton";
import  Box  from "@mui/material/Box";
import  TextField  from "@mui/material/TextField";
import { DataGrid } from "@mui/x-data-grid";


export const MobileSignInButton = styled(Button)(({ theme }) => ({
  borderRadius: "16px",
  textTransform: "none",
  padding: "4px 10px",
  fontSize: "12px",
  borderColor: theme.palette.hero.buttonBg,
  color: theme.palette.hero.buttonBg,

  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

export const SignInButton = styled(Button)(({ theme }) => ({
  borderRadius: "20px",
  textTransform: "none",
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  borderColor: theme.palette.hero.buttonBg,
  color: theme.palette.hero.buttonBg,

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));


// ---------- Category Skeleton ----------
export const CategorySkeletonWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",   // ✅ same as CategoriesWrapper
  alignItems: "center",
  gap: "24px",
  width: "100%",
  overflowX: "auto",
  padding: "10px 0",

  "&::-webkit-scrollbar": {
    display: "none",
  },

  [theme.breakpoints.down("md")]: {
    justifyContent: "flex-start",
    gap: "16px",
  },
}));

export const CategorySkeletonItem = styled("div")(() => ({
  minWidth: "100px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between", // ✅ same behavior
  textAlign: "center",
}));

export const CategorySkeletonCircle = styled(Skeleton)(({ theme }) => ({
  width: "140px",
  height: "140px",
  borderRadius: "50%",
  padding: "6px",

  [theme.breakpoints.down("lg")]: {
    width: "100px",
    height: "100px",
  },
}));

export const CategorySkeletonText = styled(Skeleton)(() => ({
  width: "60px",
  height: "14px",
  marginTop: "8px",   // ✅ same as CategoryLabel
  borderRadius: "6px",
}));


export const FoodImageSkeleton = styled(Skeleton)(() => ({
  width: "100%",
  height: "180px",
}));

export const FoodTitleSkeleton = styled(Skeleton)(() => ({
  width: "120px",
  height: "20px",
}));

export const FoodDescSkeleton = styled(Skeleton)(() => ({
  width: "100%",
  height: "14px",
  marginTop: "6px",
}));

export const FoodPriceSkeleton = styled(Skeleton)(({ theme }) => ({
  width: "60px",
  height: "20px",
  marginTop: theme.spacing(1),
}));

export const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4), // default (md+)

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2), // tablet (optional)
  },

  [theme.breakpoints.down("sm")]: {
    padding: 0, // 🔥 mobile = no padding
  },
}));


export const GridItem = styled(Box)`
  grid-column: ${({ span }) => (span === 2 ? "span 2" : "span 1")};
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-column: span 1; /* mobile always full */
  }
`;

export const StyledInput = styled(TextField, {
  shouldForwardProp: (prop) =>
    ![
      "showToggle",
      "showPassword",
      "setShowPassword",
      "loading",
      "inputSize",
    ].includes(prop),
})(({ theme, inputSize = "medium" }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "transparent",

    minHeight:
      inputSize === "xsmall"
        ? "40px"
        : inputSize === "small"
        ? "48px"
        : inputSize === "large"
        ? "64px"
        : "56px",

    "& fieldset": {
      borderColor: "#D9D9D9",
    },

    "&:hover fieldset": {
      borderColor: "#BDBDBD",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#FF6B4A",
      borderWidth: "1px",
    },
  },

  "& .MuiInputLabel-root": {
    color: theme.palette.text.secondary,
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: theme.palette.text.secondary,
  },

  "& input": {
    color: theme.palette.text.primary,
    caretColor: theme.palette.text.primary,
    backgroundColor: "transparent",

    padding:
      inputSize === "xsmall"
        ? "8px 12px"
        : inputSize === "small"
        ? "12px 14px"
        : inputSize === "large"
        ? "20px 16px"
        : "16px 14px",
  },

  "& input:-webkit-autofill": {
    WebkitBoxShadow: "0 0 0 1000px transparent inset",
    WebkitTextFillColor: theme.palette.text.primary,
    caretColor: theme.palette.text.primary,
    transition: "background-color 9999s ease-in-out 0s",
  },

  "& textarea:-webkit-autofill": {
    WebkitBoxShadow: "0 0 0 1000px transparent inset",
  },
}));

export const TableContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  // padding: "32px",

  [theme.breakpoints.down("md")]: {
    padding: "16px",
  },

  [theme.breakpoints.down("sm")]: {
    padding: "8px",
  },
}));

export const StyledDataGrid = styled(DataGrid)(() => ({
  border: "none",
  fontSize: "14px",
  color: "#333",

  "& .MuiDataGrid-columnHeaders": {
    backgroundColor: "#fafafa",
    color: "#777",
    fontWeight: 500,
    fontSize: "16px",
    borderBottom: "1px solid #eaeaea",
  },

  "& .MuiDataGrid-row": {
    alignItems: "center",
    borderBottom: "1px solid #f2f2f2",
  },

  "& .MuiDataGrid-cell": {
    display: "flex",
    alignItems: "center",  
    borderBottom: "1px solid #f5f5f5",
    padding: "8px 12px",
  },

  "& .MuiDataGrid-row:hover": {
    backgroundColor: "transparent",
  },

  "& .MuiDataGrid-row.Mui-selected": {
    backgroundColor: "transparent !important",
  },

  "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
    outline: "none",
  },

  "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within":
    {
      outline: "none",
    },

  "& .MuiDataGrid-row:focus": {
    outline: "none",
  },

  "& .MuiDataGrid-columnSeparator": {
    display: "none",
  },

  "& .MuiDataGrid-footerContainer": {
    display: "none",
  },

  "& .MuiDataGrid-virtualScroller": {
    overflowX: "auto",
  },
}));

export const ItemImage = styled("img")({
  width: 50,
  height: 50,
  borderRadius: 8,
  objectFit: "cover",
});
