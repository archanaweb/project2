import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const reversalReportsApi = createApi({
  reducerPath: "reversalReportsApi",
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
    getReversalReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/reversalReports",
        method: "POST",
        body: formData,
      }),
    }),
    exportReversalReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/exportReversalReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetReversalReportsMutation,
  useExportReversalReportsMutation
} = reversalReportsApi;
