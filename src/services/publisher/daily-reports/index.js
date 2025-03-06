import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const dailyReportsApi = createApi({
  reducerPath: "dailyReportsApi",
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
    getDailyReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/dailyReports",
        method: "POST",
        body: formData,
      }),
    }),
    exportDailyReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/exportDailyReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetDailyReportsMutation,
  useExportDailyReportsMutation,
} = dailyReportsApi;
