import { styled } from "@mui/material/styles";
import { Box, Button, Typography } from "@mui/material";

export const AddItemContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "700px",

  [theme.breakpoints.down("md")]: {
    maxWidth: "100%",
  },
}));

export const UploadWrapper = styled(Box)({
  marginBottom: "24px",
});

export const UploadLabel = styled(Typography)({
  fontSize: "18px",
  fontWeight: 500,
  color: "#555",
  marginBottom: "8px",
});

export const UploadBox = styled(Box)({
  display: "inline-block",
});

export const UploadImage = styled("img")(({ theme }) => ({
  width: "120px",
  height: "120px",
  border: "1px dashed #d9d9d9",
  objectFit: "cover",
  cursor: "pointer",

  [theme.breakpoints.down("sm")]: {
    width: "90px",
    height: "90px",
  },
}));

export const HiddenInput = styled("input")({
  display: "none",
});

export const FormRow = styled(Box)({
  width: "100%",
  marginBottom: "24px",
});

export const CategoryPriceWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  width: "100%",
  gap: "24px",
  alignItems: "flex-start",
  marginBottom: "24px",

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: "16px",
  },
}));

export const SelectWrapper = styled(Box)(({ theme }) => ({
  flex: 1,
  width: "100%",

  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

export const CategorySelect = styled("select")({
  width: "100%",
  height: "42px",
  border: "1px solid #d9d9d9",
  borderRadius: "8px",
  padding: "0 12px",
  outline: "none",
  fontSize: "14px",
  backgroundColor: "#fff",

  "&:focus": {
    borderColor: "#ff6b4a",
  },
});

export const SubmitButton = styled(Button)(({ theme }) => ({
  width: "160px",
  height: "50px",
  backgroundColor: "#000",
  color: "#fff",

  "&:hover": {
    backgroundColor: "#222",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

export const OrdersContainer = styled(Box)(
  ({ theme }) => ({
    width: "100%",
    padding: "20px",

    [theme.breakpoints.down("sm")]: {
      padding: "12px",
    },
  })
);

export const OrdersTitle = styled(
  Typography
)({
  fontSize: "20px",
  fontWeight: 600,
  color: "#444",
  marginBottom: "20px",
});

export const OrderCard = styled(Box)(
  ({ theme }) => ({
    display: "flex",
    gap: "20px",
    padding: "20px",
    border: "1px solid #e5d5d0",
    backgroundColor: "#fff",
    marginBottom: "16px",
    borderRadius: "6px",

    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      gap: "16px",
    },

    [theme.breakpoints.down("sm")]: {
      padding: "16px",
    },
  })
);

export const OrderIcon = styled("img")({
  width: "50px",
  height: "50px",
  flexShrink: 0,
});

export const OrderInfo = styled(Box)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: "16px",
});

export const OrderItems = styled(
  Typography
)({
  fontSize: "15px",
  fontWeight: 600,
  color: "#444",
  lineHeight: 1.5,
  wordBreak: "break-word",
});

export const CustomerDetails = styled(
  Box
)({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  color: "#666",
  fontSize: "14px",
  lineHeight: 1.6,
  wordBreak: "break-word",
});

export const OrderFooter = styled(Box)(
  ({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",

    [theme.breakpoints.down("sm")]: {
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "12px",
    },
  })
);

export const ItemCount = styled(
  Typography
)({
  fontSize: "15px",
  color: "#555",
  fontWeight: 500,
});

export const OrderAmount = styled(
  Typography
)({
  fontSize: "16px",
  fontWeight: 600,
  color: "#555",
});

export const StatusSelect = styled(
  "select"
)(({ theme }) => ({
  width: "180px",
  height: "40px",
  border: "1px solid #d6b8aa",
  backgroundColor: "#fff3ee",
  borderRadius: "4px",
  padding: "0 12px",
  outline: "none",
  cursor: "pointer",
  color: "#555",

  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));