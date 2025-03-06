import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const apikeyApi = createApi({
  reducerPath: "apikeyApi",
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
    getApikey: builder.query({
      query: () => ({
        url: "/publisher/getApiKey",
        method: "GET",
      }),
    }),

    generateApikey: builder.mutation({
      query: (formData) => ({
        url: "/publisher/generateApiKey",
        method: "POST",
        body: formData,
      }),
    }),

  }),
});

export const {
    useGetApikeyQuery,
    useGenerateApikeyMutation
} = apikeyApi;
