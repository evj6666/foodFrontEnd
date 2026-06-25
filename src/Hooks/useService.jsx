import { useState, useCallback } from "react";
import axiousInstance from "../Service/axiousInstance";
import { HTTP_METHODS } from "../Constants/RouteConstants";
import toast from "react-hot-toast";

const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const request = useCallback(async ({ url, method = HTTP_METHODS.GET, body, params , successMessage , errorMessage , showToast = true }) => {
    setLoading(true);
    console.log("API Request:", { url, method, body, params });
    try {
      const response = await axiousInstance({
        url,
        method,
        data: body,
        params,
        ...(body instanceof FormData && {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      });

      if (showToast) toast.success( successMessage || response.data?.message || "Success" );
      setData(response.data);

      return response.data;
    } catch (err) {
      const message = errorMessage || err.response?.data?.message ||  "Something went wrong";
      if (showToast) toast.error(message);
      throw err;

    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, data, request };
};

export default useApi;
