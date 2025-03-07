import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const offerwallApi = createApi({
  reducerPath: 'offerwallApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Offers'],
  endpoints: (builder) => ({
    getOffers: builder.mutation({
        query: (params) => ({
          url: '/offerwall/getAllOfferOfferwall',  
          method: 'POST',
          body: params,
        }),
        invalidatesTags: ['Offers']
    }),
    getSurveys: builder.mutation({
        query: (params) => ({
          url: '/offerwall/getSurveyOfferwall',  
          method: 'POST',
          body: params,
        }),
        invalidatesTags: ['Offers']
    }),
    getLiveSurveys: builder.mutation({
        query: (params) => ({
          url: '/offerwall/getAllLiveOfferOfferWall',  
          method: 'POST',
          body: params,
        }),
        invalidatesTags: ['Offers']
    }),
    getAds: builder.mutation({
        query: (params) => ({
          url: '/offerwall/getAdsOfferwall',  
          method: 'POST',
          body: params,
        }),
        invalidatesTags: ['Offers']
    }),
    getOfferwallStats: builder.mutation({
        query: (params) => ({
          url: '/offerwall/offerWallStats',  
          method: 'POST',
          body: params,
        }),
    }),
    getDemographyQuestions: builder.mutation({
        query: (params) => ({
          url: '/offerwall/getDemographyQuestions',  
          method: 'POST',
          body: params,
        }),
    }),
    userDemography: builder.mutation({
        query: (params) => ({
          url: '/offerwall/userDemography',  
          method: 'POST',
          body: params,
        }),
    }),
    clickOffer: builder.mutation({
        query: (params) => ({
          url: '/offerwall/clickOffer',  
          method: 'POST',
          body: params,
        }),
    }),
    sendOfferLinkOnEmail: builder.mutation({
        query: (params) => ({
          url: '/offerwall/sendEmailOfferWall',  
          method: 'POST',
          body: params,
        }),
    }),
    sendComplaint: builder.mutation({
        query: (params) => ({
          url: '/offerwall/sendComplaint',  
          method: 'POST',
          body: params,
        }),
    }),
  }),
});

export const { useGetOffersMutation, useGetSurveysMutation, useSendOfferLinkOnEmailMutation, useGetAdsMutation, useGetOfferwallStatsMutation, useGetDemographyQuestionsMutation, useUserDemographyMutation, useClickOfferMutation, useGetLiveSurveysMutation, useSendComplaintMutation } = offerwallApi