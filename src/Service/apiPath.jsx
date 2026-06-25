export const BASE_URL = "http://localhost:5000";

export const API_PATHS = {
  AUTH: {
    REGISTER: `${BASE_URL}/api/users/register`, // Signup
    LOGIN: `${BASE_URL}/api/users/login`, // Authenticate user & return JWT token
  },

  FOOD: {
    GET_ALL_FOOD: `/api/foods/getAllFoods`,
    ADD_FOOD: `/api/foods/addFood`,
    DELETE_FOODS: `/api/foods/deleteFoods`,
  },
  CART: {
    ADD_CART: `/api/cart/addCart`,
    REMOVE_CART: `/api/cart/remove`,
    GET_CART: `/api/cart/getCart`,
  },
  ORDER:{
    PLACE_ORDER: `/api/orders/placeOrder`,
    VERIFY_PAYMENT: `/api/orders/verifyPayment`,
    GET_ORDERS: "/api/orders/lists",
    UPDATE_ORDER_STATUS: "/api/orders/status",
  },

  IMAGE: {
    UPLOAD_IMAGE: `${BASE_URL}/api/auth/upload-image`, // Upload profile picture
  },
};
