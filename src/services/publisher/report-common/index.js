import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const reportCommomApi = createApi({
  reducerPath: "reportCommomApi",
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
