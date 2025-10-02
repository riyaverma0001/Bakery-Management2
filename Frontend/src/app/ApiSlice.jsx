import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import config from "../config";

export const bakeryApi = createApi({
  reducerPath: "bakeryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${config.API_URL}`,  //config
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("userToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: [
    "Cart",
    "Products",
    "Footer",
    "ProductSection",
    "Header",
    "Welcome",
    "Special Recipe",
    "Client",
    "Chef",
    "Blog",
    "Hero",
    "Service",
    "Menu",
    "Contact",
  ], // ✅ add tag types
  endpoints: (builder) => ({
    // sections //
    getHeader: builder.query({
      query: () => "/headerData",
      providesTags: ["Header"],
    }),
    getHero: builder.query({
      query: () => "/heroData",
      providesTags: ["Hero"],
    }),
    getWelcome: builder.query({
      query: () => "/welcomeData",
      providesTags: ["Welcome"],
    }),
    getProductData: builder.query({
      query: () => "/product",
      providesTags: ["Products"],
    }),
    getProducts: builder.query({
      query: () => "/productData",
      providesTags: ["ProductSection"],
    }),
    getSpecialRecipe: builder.query({
      query: () => "/specialRecipeData",
      providesTags: ["Special Recipe"],
    }),
    getServices: builder.query({
      query: () => "/serviceData",
      providesTags: ["Service"],
    }),
    getMenu: builder.query({
      query: () => "/menuData",
      providesTags: ["Menu"],
    }),
    getClients: builder.query({
      query: () => "/clientData",
      providesTags: ["Client"],
    }),
    getChefs: builder.query({
      query: () => "/chefData",
      providesTags: ["Chef"],
    }),
    getBlogs: builder.query({
      query: () => "/blogData",
      providesTags: ["Blog"],
    }),
    getContacts: builder.query({
      query: () => "/contactData",
      providesTags: ["Contact"],
    }),
    getFooter: builder.query({
      query: () => "/footerData",
      providesTags: ["Footer"],
    }),
    //post
    addFooterData: builder.mutation({
      query: (footerData) => ({
        url: "/footerData",
        method: "POST",
        body: footerData,
        headers: { "Content-Type": "application/json" },
      }),
      invalidatesTags: ["Footer"],
    }),
    addMenuData: builder.mutation({
      query: (menuData) => ({
        url: "/menuData", // backend POST route
        method: "POST",
        body: menuData, // JSON body
      }),
      invalidatesTags: ["Menu"], // refresh menu query if needed
    }),
    addService: builder.mutation({
      query: (formData) => ({
        url: "/serviceData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Service"],
    }),

    //pending
    addContact: builder.mutation({
      query: (contactData) => ({
        url: "/contactData",
        method: "POST",
        body: contactData, // FormData object
      }),
      invalidatesTags: ["Contact"],
    }),

    addProduct: builder.mutation({
      query: (formData) => ({
        url: "/addProduct",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Products"],
    }),
    addProductSection: builder.mutation({
      query: (formData) => ({
        url: "/addProductSectionData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["ProductSection"],
    }),
    addHeader: builder.mutation({
      query: (formData) => ({
        url: "/addHeaderData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Header"],
    }),
    addHero: builder.mutation({
      query: (formData) => ({
        url: "/addHeroData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Hero"],
    }),
    addWelcome: builder.mutation({
      query: (formData) => ({
        url: "/addWelcomeData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Welcome"],
    }),
    addSpecialRecipeData: builder.mutation({
      query: (formData) => ({
        url: "/addSpecialRecipeData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Special Recipe"],
    }),
    addClientData: builder.mutation({
      query: (formData) => ({
        url: "/addClientData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Client"],
    }),
    addChefData: builder.mutation({
      query: (formData) => ({
        url: "/addChefData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Chef"],
    }),
    addBlogData: builder.mutation({
      query: (formData) => ({
        url: "/addBlogData",
        method: "POST",
        body: formData, // FormData object
      }),
      invalidatesTags: ["Blog"],
    }),

    //delete
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: "/deleteProduct",
        method: "POST",
        body: { id },
      }),
      invalidatesTags: ["Products"],
    }),

    deleteHeaderData: builder.mutation({
      query: ({ headerId, type, itemId }) => ({
        url: `/deleteHeaderData`,
        method: "POST",
        body: { headerId, type, itemId },
      }),
      invalidatesTags: ["Header"], // ensure refetch after delete
    }),
    deleteHeroData: builder.mutation({
      query: (id) => ({
        url: "/deleteHeroData",
        method: "POST",
        body: { id },
      }),
      invalidatesTags: ["Hero"], // ensure refetch after delete
    }),
    deleteWelcomeData: builder.mutation({
      query: (id) => ({
        url: "/deleteWelcomeData",
        method: "POST",
        body: { id },
      }),
      invalidatesTags: ["Welcome"], // ensure refetch after delete
    }),
    // deleteProductSectionData: builder.mutation({
    //   query: (id) => ({
    //     url: "/deleteProductSectionData",
    //     method: "POST",
    //     body: { id },
    //   }),
    //   invalidatesTags: ["Product Section"], // ensure refetch after delete
    // }),
    deleteProductSection: builder.mutation({
      query: ({ sectionId, productId }) => ({
        url: "/deleteProductSectionData",
        method: "POST",
        body: { sectionId, productId }, // send as JSON body
      }),
      invalidatesTags: ["ProductSection"],
    }),
    deleteSpecialRecipeData: builder.mutation({
      query: (id) => ({
        url: "/deleteSpecialRecipeData",
        method: "POST",
        body: { id },
      }),
      invalidatesTags: ["Special Recipe"], // ensure refetch after delete
    }),
    deleteServiceData: builder.mutation({
      query: (id) => ({
        url: "/deleteServiceData",
        method: "POST",
        body: { id },
      }),
      invalidatesTags: ["Services"], // ensure refetch after delete
    }),
    deleteMenuData: builder.mutation({
      query: ({ sectionId, menuId }) => ({
        url: "/deleteMenuData",
        method: "POST",
        body: { sectionId, menuId },
      }),
      invalidatesTags: ["Menu"], // ensure refetch after delete
    }),
    deleteClient: builder.mutation({
      query: ({ sectionId, clientId }) => ({
        url: "/deleteClientData",
        method: "POST",
        body: { sectionId, clientId }, // send as JSON body
      }),
      invalidatesTags: ["Client"],
    }),
    deleteChefData: builder.mutation({
      query: ({ sectionId, chefId }) => ({
        url: "/deleteChefData",
        method: "POST",
        body: { sectionId, chefId },
      }),
      invalidatesTags: ["Chef"], // ensure refetch after delete
    }),
    // deleteBlogData: builder.mutation({
    //   query: (id) => ({
    //     url: "/deleteBlogData",
    //     method: "POST",
    //     body: { id },
    //   }),
    //   invalidatesTags: ["Blog"], // ensure refetch after delete
    // }),
    deleteBlogData: builder.mutation({
      query: ({ sectionId, blogId }) => ({
        url: "/deleteBlogData",
        method: "POST",
        body: { sectionId, blogId }, // send as JSON body
      }),
      invalidatesTags: ["Blog"],
    }),
    deleteContactData: builder.mutation({
      query: ({ contactId, type, itemId }) => ({
        url: "/deleteContactData",
        method: "POST",
        body: { contactId, type, itemId },
      }),
      invalidatesTags: ["Contact"],
    }),
    // deleteHeaderData: builder.mutation({
    //   query: ({ headerId, type, itemId }) => ({
    //     url: `/deleteHeaderData`,
    //     method: "POST",
    //     body: { headerId, type, itemId },
    //   }),
    //   invalidatesTags: ["Header"], // ensure refetch after delete
    // }),
    deleteFooterData: builder.mutation({
      query: (id) => ({
        url: "/deleteFooterData",
        method: "POST",
        body: { id },
      }),
      invalidatesTags: ["Footer"], // ensure refetch after delete
    }),
    //update
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/updateProduct/${id}`,
        method: "POST",
        body: formData, // FormData works correctly
      }),
      invalidatesTags: ["ProductSection"], // triggers refetch
    }),
    updateHeader: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/updateHeader/${id}`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Header"],
    }),
    updateHero: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/updateHero/${id}`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Hero"],
    }),
    updateWelcome: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/updateWelcome/${id}`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Welcome"],
    }),
    updateProductSection: builder.mutation({
      query: ({ id, sectionHeading, sectionSubheading, products }) => ({
        url: `/updateProductSection/${id}`,
        method: "POST",
        body: { sectionHeading, sectionSubheading, products },
      }),
      invalidatesTags: ["ProductSection"],
    }),

    updateClientData: builder.mutation({
      query: (formData) => ({
        url: "/updateClientData",
        method: "POST",
        body: formData, // send FormData with image
      }),
      invalidatesTags: ["Client"],
    }),
    updateFooterData: builder.mutation({
      query: (formData) => ({
        url: "/updateFooterData",
        method: "POST",
        body: formData, // send FormData with image
      }),
      invalidatesTags: ["Footer"],
    }),
    updateBlogData: builder.mutation({
      query: (formData) => ({
        url: "/updateBlogData",
        method: "POST",
        body: formData, // send FormData with image
      }),
      invalidatesTags: ["Blog"],
    }),
    updateChefData: builder.mutation({
      query: (formData) => ({
        url: "/updateChefData",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Chef"],
    }),
    updateMenuData: builder.mutation({
      query: ({ sectionId, items }) => ({
        url: "/updateMenuData",
        method: "POST",
        body: { sectionId, items },
      }),
      invalidatesTags: ["Menu"],
    }),
    updateService: builder.mutation({
  query: (formData) => ({
    url: "/updateService",
    method: "POST",
    body: formData, // send FormData object
  }),
  invalidatesTags: ["Service"],
}),
updateSpecialRecipeData: builder.mutation({
  query: (formData) => ({
    url: "/updateSpecialRecipeData",
    method: "POST",
    body: formData,
  }),
  invalidatesTags: ["Special Recipe"],
}),
updateContactData: builder.mutation({
  query: (formData) => ({
    url: "/updateContactData",
    method: "POST",
    body: formData,
  }),
  invalidatesTags: ["Contact"],
}),
updateHeaderData: builder.mutation({
  query: (formData) => ({
    url: "/updateHeaderData",
    method: "POST",
    body: formData,
  }),
  invalidatesTags: ["Header"],
}),

    // user
    SignupUser: builder.mutation({
      query: (user) => ({
        url: "/api/signup",
        method: "POST",
        body: user,
      }),
    }),
    LoginUser: builder.mutation({
      query: (credentials) => ({
        url: "/api/login",
        method: "POST",
        body: credentials,
        headers: { "Content-Type": "application/json" },
      }),
    }),
    LogoutUser: builder.mutation({
      query: (user) => ({
        url: "/api/logout",
        method: "POST",
        body: user,
      }),
    }),

    // cart
    getCart: builder.query({
      query: (userId) => `/api/cart/${userId}`,
      providesTags: ["Cart"], // ✅ so mutations can refresh this
    }),
    addToCart: builder.mutation({
  query: ({ userId, sectionId, productId, quantity }) => ({
    url: `/api/addToCart/${userId}`,
    method: "POST",
    body: { sectionId, productId, quantity }, // send sectionId
  }),
  invalidatesTags: ["Cart"], // refresh cart after add
}),

    deleteItemFromCart: builder.mutation({
      query: ({ userId, productId }) => ({
        url: `/api/cart/${userId}/delete/${productId}`,
        method: "DELETE",
        body: { userId, productId },
      }),
      invalidatesTags: ["Cart"], // ✅ refresh cart after delete
    }),
    updateCartItem: builder.mutation({
      query: ({ userId, productId, quantity }) => ({
        url: `/api/cart/${userId}/update/${productId}`,
        method: "PUT",
        body: { userId, productId, quantity },
      }),
      invalidatesTags: ["Cart"], // ✅ refresh cart after update
    }),

    //admin sections
    getAdminDashboardData: builder.query({
      query: () => "/api/adminDashboardData",
    }),
    addHeaderData: builder.mutation({
      query: (formData) => ({
        url: "/addHeaderData",
        method: "POST",
        body: formData, // ⚡ FormData
      }),
      invalidatesTags: ["Header"],
    }),

    //admin
    SignupAdmin: builder.mutation({
      query: (admin) => ({
        url: "/api/admin/signup",
        method: "POST",
        body: admin,
      }),
    }),
    LoginAdmin: builder.mutation({
      query: (credentials) => ({
        url: "/api/admin/login",
        method: "POST",
        body: credentials,
        headers: { "Content-Type": "application/json" },
      }),
    }),
    LogoutAdmin: builder.mutation({
      query: (admin) => ({
        url: "/api/admin/logout",
        method: "POST",
        body: admin,
      }),
    }),
  }),
});

export const {
  useGetHeaderQuery,
  useGetHeroQuery,
  useGetWelcomeQuery,
  useGetProductDataQuery, //product
  useGetProductsQuery, //product section
  useGetSpecialRecipeQuery,
  useGetServicesQuery,
  useGetMenuQuery,
  useGetClientsQuery,
  useGetChefsQuery,
  useGetBlogsQuery,
  useGetContactsQuery,
  useGetFooterQuery,
  //post sections
  useAddFooterDataMutation,
  useAddMenuDataMutation,
  useAddServiceMutation,
  useAddContactMutation,
  useAddProductMutation,
  useAddProductSectionMutation,
  useAddHeaderMutation,
  useAddHeroMutation,
  useAddWelcomeMutation,
  useAddSpecialRecipeDataMutation,
  useAddClientDataMutation,
  useAddChefDataMutation,
  useAddBlogDataMutation,
  // user
  useSignupUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  // cart
  useGetCartQuery,
  useAddToCartMutation,
  useDeleteItemFromCartMutation,
  useUpdateCartItemMutation,
  //admin
  useGetAdminDashboardDataQuery,
  useAddHeaderDataMutation,
  useSignupAdminMutation,
  useLoginAdminMutation,
  useLogoutAdminMutation,
  //delete
  useDeleteProductMutation,
  useDeleteHeaderDataMutation,
  useDeleteHeroDataMutation,
  useDeleteWelcomeDataMutation,

  useDeleteProductSectionMutation,
  useDeleteProductSectionDataMutation,
  useDeleteSpecialRecipeDataMutation,
  useDeleteServiceDataMutation,
  useDeleteMenuDataMutation,
  useDeleteClientMutation,
  useDeleteChefDataMutation,
  useDeleteBlogDataMutation,
  useDeleteContactDataMutation,
  useDeleteFooterDataMutation,
  useUpdateProductMutation,
  useUpdateHeaderMutation,
  useUpdateHeroMutation,
  useUpdateWelcomeMutation,
  useUpdateProductSectionMutation,
  useUpdateClientDataMutation,
  useUpdateFooterDataMutation,
  useUpdateBlogDataMutation,
  useUpdateChefDataMutation,
  useUpdateMenuDataMutation,
  useUpdateServiceMutation,
  useUpdateSpecialRecipeDataMutation,
  useUpdateContactDataMutation,
  useUpdateHeaderDataMutation,
} = bakeryApi;
