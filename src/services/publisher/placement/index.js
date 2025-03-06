import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const placementApi = createApi({
  reducerPath: "placementApi",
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
  tagTypes: ['Placements'],
  endpoints: (builder) => ({
    getPlacements: builder.query({
      query: () => ({
        url: "/publisher/getApp",
        method: "GET",
      }),
      providesTags: ['Placements']
    }),

    createPlacement: builder.mutation({
      query: (formData) => ({
        url: "/publisher/createApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),

    editPlacement: builder.mutation({
      query: (formData) => ({
        url: "/publisher/updateApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),
    
    placementGeneralSetting: builder.mutation({
      query: (formData) => ({
        url: "/publisher/generalSettingApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),

    placementCurrenrySetting: builder.mutation({
      query: (formData) => ({
        url: "/publisher/currencySettingApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),

    placementDesignPlacement: builder.mutation({
      query: (formData) => ({
        url: "/publisher/designSettingApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),

    placementApikeySetting: builder.mutation({
      query: (formData) => ({
        url: "/publisher/apiKeySettingApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),

    placementPostbackSetting: builder.mutation({
      query: (formData) => ({
        url: "/publisher/postBackSettingApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),

    deletePlacement: builder.mutation({
      query: (formData) => ({
        url: "/publisher/deleteApp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ['Placements']
    }),
  }),
});

export const {
  useGetPlacementsQuery,
  useCreatePlacementMutation,
  useEditPlacementMutation,
  useDeletePlacementMutation,
  usePlacementGeneralSettingMutation,
  usePlacementCurrenrySettingMutation,
  usePlacementDesignPlacementMutation,
  usePlacementApikeySettingMutation,
  usePlacementPostbackSettingMutation,
} = placementApi;
