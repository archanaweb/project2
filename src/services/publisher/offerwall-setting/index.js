import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const offerwallSettingApi = createApi({
  reducerPath: 'offerwallSettingApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
    const token = getState().publisherUserData.token;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    
    return headers;
  } }),
  tagTypes: ['OfferwallSetting'],
  endpoints: (builder) => ({
    getOfferwallSetting: builder.query({
      query: () => ({
        url: '/publisher/getOfferwallSetting',
        method: "GET"
      }),
      providesTags: (result, error, id) => [{ type: 'OfferwallSetting', id }],
    }),
    addOfferwall: builder.mutation({
      query: (formData) => ({
        url: '/publisher/offerWall',  
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['OfferwallSetting']
    }),
  }),
});

export const { useAddOfferwallMutation, useGetOfferwallSettingQuery } = offerwallSettingApi