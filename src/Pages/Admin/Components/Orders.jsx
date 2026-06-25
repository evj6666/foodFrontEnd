import { useEffect } from "react";
import parcelIcon from "../../../assets/frontEnd_assets/parcel_icon.png";

import {
  OrdersContainer,
  OrdersTitle,
  OrderCard,
  OrderIcon,
  OrderInfo,
  OrderItems,
  CustomerDetails,
  OrderFooter,
  ItemCount,
  OrderAmount,
  StatusSelect,
} from "./Admin.Styled";

import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

const Orders = () => {
  const getOrdersApi = useApi();
  const updateOrderApi = useApi();

  const fetchOrders = async () => {
    await getOrdersApi.request({
      url: API_PATHS.ORDER.GET_ORDERS,
      showToast: false,
    });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    await updateOrderApi.request({
      url: API_PATHS.ORDER.UPDATE_ORDER_STATUS,
      method: "POST",
      body: {
        orderId,
        status,
      },
      successMessage: "Order status updated successfully",
    });

    fetchOrders();
  };

  const orders = getOrdersApi.data?.data || [];

  return (
    <OrdersContainer>
      <OrdersTitle>Orders</OrdersTitle>

      {!orders.length ? (
        <h3 style={{ textAlign: "center", marginTop: 50 }}>
          No Orders Found
        </h3>
      ) : (
        orders.map((order) => (
          <OrderCard key={order._id}>
            <OrderIcon src={parcelIcon} alt="Parcel" />

            <OrderInfo>
              <OrderItems>
                {order.items
                  ?.map(
                    (item) =>
                      `${item.name} x ${item.quantity}`
                  )
                  .join(", ")}
              </OrderItems>

              <CustomerDetails>
                <strong>
                  {order.address.firstName}{" "}
                  {order.address.lastName}
                </strong>

                <span>
                  {order.address.street},{" "}
                  {order.address.city},{" "}
                  {order.address.state},{" "}
                  {order.address.country} -{" "}
                  {order.address.zipcode}
                </span>

                <span>{order.address.phone}</span>

                <span>{order.address.email}</span>
              </CustomerDetails>

              <OrderFooter>
                <ItemCount>
                  Items : {order.items.length}
                </ItemCount>

                <OrderAmount>
                  ₹{order.amount}
                </OrderAmount>

                <StatusSelect
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(
                      order._id,
                      e.target.value
                    )
                  }
                >
                  <option value="Food Processing">
                    Food Processing
                  </option>

                  <option value="Out For Delivery">
                    Out For Delivery
                  </option>

                  <option value="Delivered">
                    Delivered
                  </option>

                  <option value="Paid">
                    Paid
                  </option>
                </StatusSelect>
              </OrderFooter>
            </OrderInfo>
          </OrderCard>
        ))
      )}
    </OrdersContainer>
  );
};

export default Orders;