import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const adminLoginApi = createApi({
  reducerPath: 'adminLoginApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  endpoints: (builder) => ({
    login: builder.mutation({
        query: (formData) => ({
          url: '/admin/login',  
          method: 'POST',
          body: formData,
        }),
      }),
  }),
});

export const { useLoginMutation } = adminLoginApi