import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const reportCommomApi = createApi({
  reducerPath: "reportCommomApi",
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
    searchReport: builder.mutation({
      query: (formData) => ({
        url: "/publisher/searchReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useSearchReportMutation,
} = reportCommomApi;
