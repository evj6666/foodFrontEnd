import { useEffect } from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useNavigate, useSearchParams } from "react-router-dom";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const verifyPaymentApi = useApi();

  useEffect(() => {
    const verifyPayment = async () => {
      const sessionId = searchParams.get("session_id");

      if (!sessionId) {
        navigate("/");
        return;
      }

      try {
        const response = await verifyPaymentApi.request({
          url: API_PATHS.ORDER.VERIFY_PAYMENT,
          method: "POST",
          body: {
            sessionId,
          },
          showToast: false,
        });

        if (response?.success) {
          setTimeout(() => {
            navigate("/customer/customer-orders");
          }, 2500);
        }
      } catch (error) {
        console.error("Payment verification failed:", error);
        navigate("/order-cancelled");
      }
    };

    verifyPayment();
  }, []);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="80vh"
      flexDirection="column"
      textAlign="center"
    >
      {verifyPaymentApi.loading ? (
        <>
          <CircularProgress />
          <Typography mt={2}>
            Verifying your payment...
          </Typography>
        </>
      ) : (
        <>
          <CheckCircleOutlineIcon
            color="success"
            sx={{ fontSize: 90 }}
          />

          <Typography
            variant="h4"
            fontWeight={600}
            mt={2}
          >
            Payment Successful!
          </Typography>

          <Typography
            color="text.secondary"
            mt={1}
            mb={4}
          >
            Your order has been placed successfully.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/my-orders")}
          >
            View My Orders
          </Button>
        </>
      )}
    </Box>
  );
};

export default OrderSuccess;