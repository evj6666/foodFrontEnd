import { Box, Typography, Button } from "@mui/material";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import { useNavigate } from "react-router-dom";

const OrderCancelled = () => {
  const navigate = useNavigate();

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="80vh"
      flexDirection="column"
      textAlign="center"
    >
      <CancelOutlinedIcon
        color="error"
        sx={{ fontSize: 90 }}
      />

      <Typography
        variant="h4"
        fontWeight={600}
        mt={2}
      >
        Payment Cancelled
      </Typography>

      <Typography
        color="text.secondary"
        mt={1}
        mb={4}
      >
        Your payment was cancelled. You can try again anytime.
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/customer/cart")}
      >
        Back to Cart
      </Button>
    </Box>
  );
};

export default OrderCancelled;