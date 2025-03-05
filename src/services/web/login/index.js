import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_URL
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
        query: (formData) => ({
          url: '/auth/login',  
          method: 'POST',
          body: formData,
        }),
      }),
  }),
});

export const { useLoginMutation } = loginApi