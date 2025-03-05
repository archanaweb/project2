import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const signupApi = createApi({
  reducerPath: 'signupApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  endpoints: (builder) => ({
    signupStepOne: builder.mutation({
        query: (stepOneData) => ({
          url: '/auth/signup-step-one',  
          method: 'POST',
          body: stepOneData,
        }),
      }),
    signupStepTwo: builder.mutation({
        query: (stepTwoData) => ({
          url: '/auth/signup-step-two',  
          method: 'POST',
          body: stepTwoData,
        }),
      }),
    signupStepThree: builder.mutation({
        query: (stepThreeData) => ({
          url: '/auth/signup-step-three',  
          method: 'POST',
          body: stepThreeData,
        }),
      }),
    signupStepFour: builder.mutation({
        query: (stepFourData) => ({
          url: '/auth/signup-step-four',
          method: 'POST',
          body: stepFourData,
        }),
      }),
    signupStepFive: builder.mutation({
        query: (stepFiveData) => ({
          url: '/auth/signup-step-five',
          method: 'POST',
          body: stepFiveData,
        }),
      }),
  }),
});

export const { useSignupStepOneMutation, useSignupStepTwoMutation, useSignupStepThreeMutation, useSignupStepFourMutation, useSignupStepFiveMutation } = signupApi