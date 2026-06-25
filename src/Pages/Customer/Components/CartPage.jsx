import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CommonTable from "../../../Common/CommonTable";
import { ItemImage } from "../../../Common/Common.Styled";
import { SectionSummaryWrapper, SectionWrapper } from "./Customer.Styled";
import { useEffect, useState } from "react";
import CartSummary from "./CartSummary";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";
import { getCartColumns } from "../../../Utils/helper";
import { setCartItems } from "../Store/customerSlice";
import { useDispatch } from "react-redux";

const CartPage = () => {
  const [rows, setRows] = useState([]);

  const getAllFoodApi = useApi();
  const getCartApi = useApi();
  const getAllFoodRequest = getAllFoodApi.request;
  const getCartRequest = getCartApi.request;
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchDashboard = async () => {
      const [foodResponse, cartResponse] = await Promise.all([
        getAllFoodRequest({
          url: API_PATHS.FOOD.GET_ALL_FOOD,
          showToast: false,
        }),
        getCartRequest({
          url: API_PATHS.CART.GET_CART,
          showToast: false,
        }),
      ]);

      const foods = foodResponse?.data || [];
      const cartData = cartResponse?.data || {};

      if (!foods.length || !Object.keys(cartData).length) {
        setRows([]);
        dispatch(setCartItems([]));
        return;
      }

      const cartRows = foods
        .filter((food) => cartData?.[food._id])
        .map((food) => ({
          id: food._id,
          image: `http://localhost:5000/uploads/${food.image}`,
          title: food.name,
          price: food.price || 0,
          quantity: cartData?.[food._id] || 0,
        }));

      setRows(cartRows);
      console.log("Cart Rows:", cartRows); // Log the cartRows to verify they are being set correctly
      dispatch(setCartItems(cartRows));
    };

    fetchDashboard();
  }, [getAllFoodRequest, getCartRequest, dispatch]);

  const handleRemove = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <>
      <SectionWrapper>
        <CommonTable rows={rows} columns={getCartColumns(handleRemove)} />
      </SectionWrapper>
      <SectionSummaryWrapper>
        <CartSummary rows={rows} />
      </SectionSummaryWrapper>
    </>
  );
};

export default CartPage;
