import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const campaignApi = createApi({
  reducerPath: "campaignApi",
  tagTypes: ['Campaigns'],
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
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
      providesTags: ['Campaigns'],
    }),

    createCampaign: builder.mutation({
      query: (formData) => ({
        url: "/publisher/addCampaign",
        method: "POST",
        body: formData,
      }),

      invalidatesTags: ['Campaigns']
    }),

    editCampaign: builder.mutation({
      query: (formData) => ({
        url: "/publisher/updateCampaign",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Campaigns']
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
