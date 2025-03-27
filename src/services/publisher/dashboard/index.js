import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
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
    getDashboardData: builder.mutation({
      query: (formData) => ({
        url: "/publisher/dashboard",
        method: "POST",
        body: formData,
      }),
      keepUnusedDataFor: 300
    }),
    todayConversions: builder.mutation({
      query: (formData) => ({
        url: "/publisher/todayConversionStats",
        method: "POST",
        body: formData,
      }),
    }),
    todayAdsConversion: builder.mutation({
      query: (formData) => ({
        url: "/publisher/todayAdsConversionStats",
        method: "POST",
        body: formData,
      }),
    }),
    todayRevenue: builder.mutation({
      query: (formData) => ({
        url: "/publisher/todayRevenueStats",
        method: "POST",
        body: formData,
      }),
    }),
    thisMonthRevenue: builder.mutation({
      query: (formData) => ({
        url: "/publisher/thisMonthRevenueStats",
        method: "POST",
        body: formData,
      }),
    }),
    getAccountBalance: builder.query({
      query: () => ({
        url: "/publisher/accountBalanceStats",
      }),
    }),

    sevenDaysStatsDashboard: builder.mutation({
      query: (formData) => ({
        url: "/publisher/sevenDaysStatsDashboard",
        method: "POST",
        body: formData,
      }),
    }),
    
    revenueStatsDashboard: builder.mutation({
      query: (formData) => ({
        url: "/publisher/revenueStatsDashboard",
        method: "POST",
        body: formData,
      }),
    }),

    worldMapQueryDashboard: builder.mutation({
      query: (formData) => ({
        url: "/publisher/worldMapQueryDashboard",
        method: "POST",
        body: formData,
      }),
    }),

    getTopPerformingOffersDashboard: builder.query({
      query: () => ({
        url: '/publisher/topPerformingOffersDashboard',
      }),
    }),

    latestConversionDashboard: builder.mutation({
      query: (formData) => ({
        url: '/publisher/latestConversionDashboard',
        method: 'POST',
        body: formData
      })
    }),

    latestAdsConversionDashboard: builder.mutation({
      query: (formData) => ({
        url: '/publisher/latestAdsConversionDashboard',
        method: 'POST',
        body: formData
      })
    })

  }),
});

export const {
  useGetDashboardDataMutation,
  useTodayConversionsMutation,
  useTodayAdsConversionMutation,
  useThisMonthRevenueMutation,
  useTodayRevenueMutation,
  useGetAccountBalanceQuery,

  useSevenDaysStatsDashboardMutation,
  useWorldMapQueryDashboardMutation,
  useGetTopPerformingOffersDashboardQuery,
  useLatestConversionDashboardMutation,
  useLatestAdsConversionDashboardMutation,
  useRevenueStatsDashboardMutation
} = dashboardApi;
