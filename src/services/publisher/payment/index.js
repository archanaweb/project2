import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
    const token = getState().publisherUserData.token;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    
    return headers;
  } }),
  endpoints: (builder) => ({
    getAllPayments: builder.mutation({
        query: (formData) => ({
          url: '/publisher/getAllPayment',  
          method: 'POST',
          body: formData,
        }),
      }),
      getPdfFile: builder.mutation({
        query: (formData) => ({
          url: '/publisher/getPdfFile',  
          method: 'POST',
          body: formData,
        }),
      }),
  }),
});

export const { useGetAllPaymentsMutation, useGetPdfFileMutation } = paymentApi