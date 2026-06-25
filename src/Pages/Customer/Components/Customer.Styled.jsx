import { styled } from "@mui/material/styles";
import { Box, Typography, Button, TextField } from "@mui/material";

export const SectionWrapper = styled(Box)(({ theme }) => ({
  margin: "90px 60px 60px 60px",

  [theme.breakpoints.down("md")]: {
    margin: "60px 40px 0px 40px",
  },

  [theme.breakpoints.down("sm")]: {
    margin: "32px 24px 0px 24px",
  },
}));

export const SectionSummaryWrapper = styled(Box)(({ theme }) => ({
  margin: "0px 100px 12px 100px",

  [theme.breakpoints.down("md")]: {
    margin: "0px 40px 12px 40px",
  },

  [theme.breakpoints.down("sm")]: {
    margin: "0px 24px 12px 24px",
  },
}));

export const Wrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "40px",
  marginBottom: "28px",

  [theme.breakpoints.down("md")]: {
    flexDirection: "column", // 👈 stack
    alignItems: "center",
  },
}));

export const TotalsBox = styled(Box)(({ theme }) => ({
  flex: 1,
  maxWidth: "500px",
  width: "100%",
  order: 1, // 👈 left side by default

  [theme.breakpoints.down("md")]: {
    order: 2, // 👈 move below promo
  },
}));

export const PromoBox = styled(Box)(({ theme }) => ({
  flex: 1,
  maxWidth: "500px",
  width: "100%",
  order: 2, // 👈 right side by default
  marginTop: "20px",

  [theme.breakpoints.down("md")]: {
    order: 1, // 👈 move to top
  },
}));

export const Title = styled(Typography)({
  fontSize: "22px",
  fontWeight: 600,
  marginBottom: "20px",
});

export const Row = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 0",
  borderBottom: "1px solid #eee",
  color: "#555",
});

export const TotalRow = styled(Row)({
  fontWeight: 600,
  color: "#000",
  borderBottom: "none",
});

export const CheckoutButton = styled(Button)({
  marginTop: "20px",
  backgroundColor: "#f45d48",
  color: "#fff",
  padding: "12px",
  borderRadius: "6px",
  fontWeight: 500,
  "&:hover": {
    backgroundColor: "#e14c3a",
  },
});

export const PromoText = styled(Typography)({
  fontSize: "14px",
  marginBottom: "10px",
  color: "#666",
});

export const PromoInputWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: "10px",

  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
  },
}));

export const PromoInput = styled(TextField)({
  flex: 1,
  backgroundColor: "#f5f5f5",
  borderRadius: "4px",

  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      border: "none",
    },
  },
});

export const PromoButton = styled(Button)({
  backgroundColor: "#000",
  color: "#fff",
  padding: "10px 20px",
  borderRadius: "4px",
  "&:hover": {
    backgroundColor: "#222",
  },
});

export const CheckoutContainer = styled(Box)`
  width: 100%;
  max-width: 1200px;
  margin: 100px auto 40px;
  padding: 0 24px;
`;

export const SectionTitle = styled(Typography)`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 12px;
  color: #262626;
`;

export const CartWrapper = styled(Box)`
  width: 100%;
`;

export const CartRow = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
`;

export const CartLabel = styled(Typography)`
  color: #555;
  font-size: 16px;
`;

export const CartValue = styled(Typography)`
  color: #555;
  font-size: 16px;
  font-weight: 600;
`;

export const DividerLine = styled(Box)`
  width: 100%;
  height: 1px;
  background-color: #e5e5e5;
`;

export const TotalLabel = styled(Typography)`
  font-size: 18px;
  font-weight: 700;
  color: #262626;
`;

export const TotalValue = styled(Typography)`
  font-size: 18px;
  font-weight: 700;
  color: #262626;
`;

export const PaymentButton = styled(Button)`
  margin-top: 40px !important;
  width: 240px;
  height: 50px;
  background: #ff6b4a !important;
  color: white !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  border-radius: 4px !important;

  &:hover {
    background: #f55a37 !important;
  }

  @media (max-width: 900px) {
    width: 100%;
  }
`;

export const OrdersContainer = styled(Box)(({ theme }) => ({
  maxWidth: "1200px",
  margin: "90px auto 40px",
  padding: "0 20px",

  [theme.breakpoints.down("md")]: {
    padding: "0 15px",
  },
}));

export const OrdersTitle = styled(Typography)({
  fontSize: "32px",
  fontWeight: 700,
  marginBottom: "30px",
});

export const OrderCard = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "25px",
  padding: "18px 25px",
  border: "1px solid #e5c8bb",
  borderRadius: "6px",
  marginBottom: "18px",
  flexWrap: "wrap",

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
}));

export const IconWrapper = styled(Box)({
  width: 60,
});

export const OrderInfo = styled(Box)({
  flex: 2,
  minWidth: 220,
});

export const OrderText = styled(Typography)({
  fontSize: "15px",
  color: "#444",
});

export const AmountText = styled(Typography)({
  minWidth: 100,
  fontWeight: 500,
});

export const ItemText = styled(Typography)({
  minWidth: 100,
  fontWeight: 500,
});

export const StatusWrapper = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 8,
  minWidth: 180,
});

export const StatusDot = styled(Box)({
  width: 10,
  height: 10,
  borderRadius: "50%",
  background: "#ff7b54",
});

export const StatusText = styled(Typography)({
  fontWeight: 500,
});

export const TrackButton = styled(Button)({
  background: "#ffe7df",
  color: "#444",
  textTransform: "none",
  padding: "10px 30px",

  "&:hover": {
    background: "#ffd6ca",
  },
});

export const EmptyOrders = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "250px",
  fontSize: "20px",
  fontWeight: 600,
});

