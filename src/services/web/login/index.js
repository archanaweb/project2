import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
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