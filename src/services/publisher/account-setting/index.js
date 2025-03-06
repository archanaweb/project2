import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from '../../../env';

export const accountSettingApi = createApi({
  reducerPath: 'accountSettingApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
    const token = getState().publisherUserData.token;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    
    return headers;
  } }),
  tagTypes: ['AccountSetting'],
  endpoints: (builder) => ({
    accountDetails: builder.query({
        query: () => ({
          url: '/publisher/account-detail',  
          method: 'GET',
        }),
        providesTags: (result, error, id) => [{ type: 'AccountSetting', id }],
      }),
    updateCompanyDetail: builder.mutation({
      query: (formData) => ({
        url: '/publisher/company-detail',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['AccountSetting']
    }),
    updatePaymentDetail: builder.mutation({
      query: (formData) => ({
        url: '/publisher/payment-detail',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['AccountSetting']
    }),
    updatePassword: builder.mutation({
      query: (formData) => ({
        url: '/publisher/update-password',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['AccountSetting']
    }),
    getProfile: builder.query({
      query: () => ({
        url: '/auth/profile',
        method: 'GET',
      })
    }),
  }),
});

export const { useAccountDetailsQuery, useUpdateCompanyDetailMutation, useUpdatePaymentDetailMutation, useUpdatePasswordMutation, useGetProfileQuery } = accountSettingApi