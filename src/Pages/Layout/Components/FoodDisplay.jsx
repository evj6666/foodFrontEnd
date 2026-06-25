import React, { useCallback, useEffect } from "react";
import { Grid, Typography, Box } from "@mui/material";
import { assets } from "../../../Assets/assets";

import {
  FoodCard,
  FoodImage,
  FoodInfo,
  FoodName,
  FoodDescription,
  FoodPrice,
  FoodImageWrapper,
  QuantityWrapper,
  AddIcon,
  CounterBox,
  CounterIcon,
  CountText,
  RatingImage,
  Title,
  FoodHeader,
} from "./Layout.Styled";
import FoodSkeleton from "../../../Common/FoodSkeleton";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";

const FoodDisplay = ({ category, cart, setCart }) => {
  const getAllFood = useApi();
  const addCartApi = useApi();
  const removeCartApi = useApi();

  const fetchDashboard = useCallback(async () => {
    await getAllFood.request({
      url: API_PATHS.FOOD.GET_ALL_FOOD,
      showToast: false,
    });
  }, [getAllFood]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const addItem = async (id) => {
    console.log("Adding item with ID:", id);
    await addCartApi.request({
      url: API_PATHS.CART.ADD_CART,
      method: "POST",
      body: {
        itemId: id,
      },
      showToast: false,
    });

    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const removeItem = async (id) => {
    await removeCartApi.request({
      url: API_PATHS.CART.REMOVE_CART,
      method: "POST",
      data: {
        itemId: id,
      },
      showToast: false,
    });

    setCart((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 0,
    }));
  };

  const filteredFood =
    category === "All"
      ? getAllFood.data?.data || []
      : getAllFood.data?.data?.filter((item) => item.category === category);

  return (
    <Box sx={{ px: 2 }}>
      {/* TITLE */}
      <Title>Top dishes near you</Title>
      {getAllFood?.loading ? (
        <FoodSkeleton />
      ) : (
        <Grid container spacing={3}>
          {filteredFood?.map((item) => {
            const count = cart[item._id] || 0;

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={item._id}>
                <FoodCard>
                  <FoodImageWrapper>
                    <FoodImage
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt={item.name}
                    />

                    <QuantityWrapper>
                      {count === 0 ? (
                        <AddIcon
                          src={assets.add_icon_white}
                          onClick={() => addItem(item._id)}
                        />
                      ) : (
                        <CounterBox>
                          <CounterIcon
                            src={assets.remove_icon_red}
                            onClick={() => removeItem(item._id)}
                          />

                          <CountText>{count}</CountText>

                          <CounterIcon
                            src={assets.add_icon_green}
                            onClick={() => addItem(item._id)}
                          />
                        </CounterBox>
                      )}
                    </QuantityWrapper>
                  </FoodImageWrapper>

                  <FoodInfo>
                    <FoodHeader>
                      <FoodName>{item.name}</FoodName>
                      <RatingImage src={assets.rating_starts} />
                    </FoodHeader>

                    <FoodDescription>{item.description}</FoodDescription>

                    <FoodPrice>${item.price}</FoodPrice>
                  </FoodInfo>
                </FoodCard>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
};

export default FoodDisplay;
