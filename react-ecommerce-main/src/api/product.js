import axios from "axios";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    console.log(
      `[REQUEST] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`
    );
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    console.log("[SUCCESS]", response.status);
    return response;
  },
  (error) => {
    if (error.response) {
      console.error({
        status: error.response.status,
        message: error.response.data,
      });
    } else if (error.request) {
      console.error("No response from server.");
    } else {
      console.error(error.message);
    }

    return Promise.reject(error);
  }
);

const request = async (config) => {
  try {
    const response = await api(config);

    return {
      success: true,
      data: response.data,
      status: response.status,
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
    };
  }
};

export const getProducts = async () => {
  return request({
    url: "/products",
    method: "GET",
  });
};

export const getProduct = async (id) => {
  return request({
    url: `/products/${id}`,
    method: "GET",
  });
};

export const createProduct = async (product) => {
  return request({
    url: "/products",
    method: "POST",
    data: product,
  });
};

export const updateProduct = async (id, product) => {
  return request({
    url: `/products/${id}`,
    method: "PUT",
    data: product,
  });
};

export const deleteProduct = async (id) => {
  return request({
    url: `/products/${id}`,
    method: "DELETE",
  });
};