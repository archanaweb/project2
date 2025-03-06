import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const postbackReportsApi = createApi({
  reducerPath: "postbackReportsApi",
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
    getPostbackReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/postbackReports",
        method: "POST",
        body: formData,
      }),
    }),
    exportPostbackReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/exportPostbackReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetPostbackReportsMutation,
  useExportPostbackReportsMutation
} = postbackReportsApi;
