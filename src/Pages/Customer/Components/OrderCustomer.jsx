import { useEffect } from "react";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CircularProgress from "@mui/material/CircularProgress";

import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

import {
  OrdersContainer,
  OrdersTitle,
  OrderCard,
  IconWrapper,
  OrderInfo,
  OrderText,
  AmountText,
  ItemText,
  StatusWrapper,
  StatusDot,
  StatusText,
  TrackButton,
  EmptyOrders,
} from "./Customer.Styled";

const OrderCustomer = () => {
  const getOrdersApi = useApi();

  useEffect(() => {
    getOrdersApi.request({
      url: API_PATHS.ORDER.GET_ORDERS,
      showToast: false,
    });
  }, []);

  const orders = getOrdersApi.data?.data || [];

  if (getOrdersApi.loading) {
    return (
      <OrdersContainer
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 10,
        }}
      >
        <CircularProgress />
      </OrdersContainer>
    );
  }

  return (
    <OrdersContainer>
      <OrdersTitle>
        My Orders
      </OrdersTitle>

      {!orders.length ? (
        <EmptyOrders>
          No Orders Found
        </EmptyOrders>
      ) : (
        orders.map((order) => (
          <OrderCard key={order._id}>
            <IconWrapper>
              <Inventory2OutlinedIcon
                sx={{
                  fontSize: 55,
                  color: "#ff9800",
                }}
              />
            </IconWrapper>

            <OrderInfo>
              <OrderText>
                {order.items
                  ?.map(
                    (item) =>
                      `${item.name} x ${item.quantity}`
                  )
                  .join(", ")}
              </OrderText>
            </OrderInfo>

            <AmountText>
              ${order.amount.toFixed(2)}
            </AmountText>

            <ItemText>
              Items: {order.items.length}
            </ItemText>

            <StatusWrapper>
              <StatusDot />

              <StatusText>
                {order.status}
              </StatusText>
            </StatusWrapper>

            <TrackButton variant="contained">
              Track Order
            </TrackButton>
          </OrderCard>
        ))
      )}
    </OrdersContainer>
  );
};

export default OrderCustomer;