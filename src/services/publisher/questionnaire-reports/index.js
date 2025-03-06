import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../../env";

export const questionnaireReportsApi = createApi({
  reducerPath: "questionnaireReportsApi",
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
