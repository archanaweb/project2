import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const conversionReportsApi = createApi({
  reducerPath: "conversionReportsApi",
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
    getConversionReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/conversionReports",
        method: "POST",
        body: formData,
      }),
    }),
    exportConversionReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/exportConversionReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetConversionReportsMutation,
  useExportConversionReportsMutation
} = conversionReportsApi;
