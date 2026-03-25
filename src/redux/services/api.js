import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api", // your backend URL
    credentials: "include", // if using cookies
  }),

  tagTypes: ["categories", "User", "Product", "Order"], // for caching

  endpoints: (builder) => ({
    // Example: Get all products
    getCategories: builder.query({
      query: () => "/categories",
      providesTags: ["categories"],
    }),
    getProducts: builder.query({
      query: () => "/products",
      providesTags: ["Product"],
    }),

    // Example: Get single product
    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: ["Product"],
    }),

    // Example: Create product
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
  useCreateProductMutation,
} = api;
