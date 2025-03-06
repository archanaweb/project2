import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const offersApi = createApi({
  reducerPath: 'offersApi',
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
    getAllOffers: builder.mutation({
        query: (formData) => ({
          url: '/publisher/getAllOffers',  
          method: 'POST',
          body: formData,
        }),
      }),
    searchOffers: builder.mutation({
        query: (formData) => ({
          url: '/publisher/searchOffers',  
          method: 'POST',
          body: formData,
        }),
      }),
  }),
});

export const { useGetAllOffersMutation, useSearchOffersMutation } = offersApi