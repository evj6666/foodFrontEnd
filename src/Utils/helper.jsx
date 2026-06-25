import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { ItemImage } from "../Common/Common.Styled";

const BASE_URL = "http://localhost:5000";

export const mapFoodData = (foods = []) => {
  if (!Array.isArray(foods)) return [];

  return foods.map((item, index) => ({
    id: item?._id || index + 1,
    image: item?.image
      ? `${BASE_URL}/uploads/${item.image}`
      : "/images/no-image.png",
    name: item?.name || "N/A",
    price: item?.price || 0,
    category: item?.category || "N/A",
    description: item?.description || "",
  }));
};

export const getFoodColumns = (handleRemove) => [
  {
    field: "image",
    headerName: "Items",
    width: 120,
    renderCell: (params) => (
      <ItemImage src={params.value} />
    ),
    sortable: false,
    disableColumnMenu: true,
  },
  {
    field: "name",
    headerName: "Name",
    flex: 1,
    minWidth: 120,
    sortable: false,
    disableColumnMenu: true,
  },
  {
    field: "category",
    headerName: "Category",
    width: 100,
    sortable: false,
    disableColumnMenu: true,
  },
  {
    field: "price",
    headerName: "Price",
    width: 100,
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) => `$${params.value}`,
  },
  {
    field: "remove",
    headerName: "Remove",
    width: 100,
    align: "center",
    headerAlign: "center",
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) => (
      <IconButton
        size="small"
        disableRipple
        onClick={() => handleRemove(params.row.id)}
        sx={{
          color: "#999",
          "&:hover": {
            backgroundColor: "transparent",
          },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    ),
  },
];

export const getCartColumns = (handleRemove) => [
  {
    field: "image",
    headerName: "Items",
    width: 120,
    renderCell: (params) => <ItemImage src={params.value} />,
    sortable: false,
    disableColumnMenu: true,
  },
  {
    field: "title",
    headerName: "Title",
    flex: 1,
    minWidth: 120,
    sortable: false,
    disableColumnMenu: true,
  },
  {
    field: "price",
    headerName: "Price",
    width: 100,
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) => `$${params.value}`,
  },
  {
    field: "quantity",
    headerName: "Quantity",
    width: 100,
    sortable: false,
    disableColumnMenu: true,
  },
  {
    field: "total",
    headerName: "Total",
    width: 120,
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) =>
      `$${params.row.price * params.row.quantity}`,
  },
  {
    field: "remove",
    headerName: "Remove",
    width: 100,
    align: "center",
    headerAlign: "center",
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) => (
      <IconButton
        size="small"
        disableRipple
        onClick={() => handleRemove(params.row.id)}
        sx={{
          color: "#999",
          "&:hover": { backgroundColor: "transparent" },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    ),
  },
];