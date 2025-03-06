import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const clickReportsApi = createApi({
  reducerPath: "clickReportsApi",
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
