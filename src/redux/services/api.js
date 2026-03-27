import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { toast } from "react-hot-toast";

// 🔹 Base query
const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/api",
  credentials: "include",
});

// 🔥 Global error handler wrapper
const baseQueryWithGlobalError = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    const { status, data, error } = result.error;

    // 🌐 Network error (no internet / server down)
    if (status === "FETCH_ERROR") {
      toast.error("No internet connection 🌐", {
        id: "network-error",
      });
    }

    // 🔐 Unauthorized (401)
    else if (status === 401) {
      toast.error("Session expired. Please login again", {
        id: "auth-error",
      });

      // 👉 Optional: logout বা redirect
      // api.dispatch(logout());
    }

    // 💥 Server error (500+)
    else if (status >= 500) {
      toast.error(data?.message || "Server error. Try again later", {
        id: "server-error",
      });
    }

    // ⚠️ Other errors (400, 404 etc.)
    else {
      toast.error(
        data?.message || error || "Something went wrong",
        {
          id: "global-error",
        }
      );
    }
  }

  return result;
};

// 🔥 API Slice
export const api = createApi({
  reducerPath: "api",

  baseQuery: baseQueryWithGlobalError, // ✅ IMPORTANT

  tagTypes: ["categories", "User", "Product", "Order", "promotion"],

  endpoints: (builder) => ({
    // ✅ Get categories
    getCategories: builder.query({
      query: () => "/categories",
      providesTags: ["categories"],
    }),

    // Get all products
    getProducts: builder.query({
      query: (params) => `/products?${new URLSearchParams(params).toString()}`,
      providesTags: ["Product"],
    }),

    // Get single product
    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: ["Product"],
    }),
    // Get all promotions
    getPromotions: builder.query({
      query: (params) => `/promotions?${new URLSearchParams(params).toString()}`,
      providesTags: ["promotion"],
    }),

    // Create product
    createProduct: builder.mutation({
      query: (data) => ({
        url: "/products",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

// Export hooks
export const {
  useGetCategoriesQuery,
  useGetProductsQuery,
  useGetProductQuery,
  useGetPromotionsQuery,
  useCreateProductMutation,
} = api;