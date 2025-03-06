import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const adminLoginApi = createApi({
  reducerPath: 'adminLoginApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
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