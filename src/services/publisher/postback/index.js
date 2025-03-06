import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const postbackApi = createApi({
  reducerPath: "postbackApi",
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

    createPostback: builder.mutation({
      query: (formData) => ({
        url: "/publisher/postback",
        method: "POST",
        body: formData,
      }),
    }),

    testPostback: builder.mutation({
      query: (formData) => ({
        url: "/publisher/testPostback",
        method: "POST",
        body: formData,
      }),
    }),

  }),
});

export const {
  useCreatePostbackMutation,
  useTestPostbackMutation
} = postbackApi;
