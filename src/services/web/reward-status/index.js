import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const rewardScreenApi = createApi({
  reducerPath: 'rewardScreenApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ['ContinuesOffers'],
  endpoints: (builder) => ({
    getRewardStatusOffers: builder.mutation({
        query: (params) => ({
          url: '/offerwall/rewardStatus',  
          method: 'POST',
          body: params,
        }),
    }),
  }),
});

export const { useGetRewardStatusOffersMutation } = rewardScreenApi