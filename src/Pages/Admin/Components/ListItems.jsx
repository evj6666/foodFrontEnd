import React, { useCallback, useEffect } from "react";
import { ItemImage } from "../../../Common/Common.Styled";
import { SectionWrapper } from "../../Customer/Components/Customer.Styled";
import CommonTable from "../../../Common/CommonTable";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import useApi from "../../../Hooks/useService";
import { API_PATHS } from "../../../Service/apiPath";
import { getFoodColumns, mapFoodData } from "../../../Utils/helper";

const ListItems = () => {
  const getAllFood = useApi();
  const deleteFoodApi = useApi();

  const fetchDashboard = useCallback(async () => {
    await getAllFood.request({ url: API_PATHS.FOOD.GET_ALL_FOOD , showToast: false });
  }, [getAllFood]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  console.log("ListItems rendered with food data:", getAllFood?.data);

  const handleRemove = async (id) => {
    await deleteFoodApi.request({
      url: API_PATHS.FOOD.DELETE_FOODS,
      method: "DELETE",
      body: {
        ids: [id],
      },
      successMessage: "Food deleted successfully",
      showSuccessToast: true,
    });

    fetchDashboard();
  };

  return (
    <>
      <CommonTable
        rows={mapFoodData(getAllFood.data?.data || [])}
        columns={getFoodColumns(handleRemove)}
      />
    </>
  );
};

export default ListItems;
