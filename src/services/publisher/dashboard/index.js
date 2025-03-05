import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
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
    getDashboardData: builder.mutation({
      query: (formData) => ({
        url: "/publisher/dashboard",
        method: "POST",
        body: formData,
      }),
      keepUnusedDataFor: 300
    }),
  }),
});

export const {
  useGetDashboardDataMutation
} = dashboardApi;
