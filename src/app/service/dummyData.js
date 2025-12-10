import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    // Get All Products
    getAllProducts: builder.query({
      query: () => "/products",
    }),
    // Get Product By ID
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
    }),
    // Add New Product
    addNewProduct: builder.mutation({
      query: (newProduct) => ({
        url: "/products/add",
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: newProduct,
      })
    }),
    // Update Product
    updateProduct: builder.mutation({
      query: ({id, updateProduct}) => ({
        url: `/products/${id}`,
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: updateProduct,
      })
    }),
    // Delete Product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      })
    })

  })
})

export const { useGetAllProductsQuery, useGetProductByIdQuery, useAddNewProductMutation, useUpdateProductMutation, useDeleteProductMutation } = productApi;
