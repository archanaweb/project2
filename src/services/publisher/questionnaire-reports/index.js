import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const questionnaireReportsApi = createApi({
  reducerPath: "questionnaireReportsApi",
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
    getQuestionnaireReports: builder.mutation({
      query: (formData) => ({
        url: "/publisher/reversalReports",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetQuestionnaireReportsMutation,
} = questionnaireReportsApi;
