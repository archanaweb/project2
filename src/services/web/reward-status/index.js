import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const rewardScreenApi = createApi({
  reducerPath: 'rewardScreenApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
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