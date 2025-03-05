import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const campaignApi = createApi({
  reducerPath: "campaignApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState().publisherUserData.token;

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  endpoints: (builder) => ({
    getCampaigns: builder.query({
      query: () => ({
        url: "/publisher/getCampaign",
        method: "GET",
      }),
    }),

    createCampaign: builder.mutation({
      query: (formData) => ({
        url: "/publisher/addCampaign",
        method: "POST",
        body: formData,
      }),
    }),

    editCampaign: builder.mutation({
      query: (formData) => ({
        url: "/publisher/updateCampaign",
        method: "POST",
        body: formData,
      }),
    }),
    createPayment: builder.mutation({
      query: (formData) => ({
        url: "/publisher/createPayment",
        method: "POST",
        body: formData,
      }),
    }),

    deleteCampaign: builder.mutation({
      query: (formData) => ({
        url: "/publisher/deleteCampaign",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetCampaignsQuery,
  useCreateCampaignMutation,
  useEditCampaignMutation,
  useDeleteCampaignMutation,
  useCreatePaymentMutation
} = campaignApi;
