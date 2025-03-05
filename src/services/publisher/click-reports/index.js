import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const clickReportsApi = createApi({
  reducerPath: "clickReportsApi",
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
    getClickReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/clickReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetClickReportsMutation,
} = clickReportsApi;
