import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const adConversionReportsApi = createApi({
  reducerPath: "adConversionReportsApi",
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
    getAdConversionReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/adConversionReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetAdConversionReportsMutation,
} = adConversionReportsApi;
