import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tab: 'Offers',
  isOfferModal: false,
  isSurveyModal: false,
  isLiveSurveyModal: false,
  isAdsModal: false,
  isDemographyModal: false,
  offerModalDetails: {},
  surveyModalDetails: {},
  liveSurveyModalDetails: {},
  adsModalDetails: {},
  deviceType: 'All',
}

export const offerwallSlice = createSlice({
  name: 'offerwall',
  initialState,
  reducers: {
    handleOfferModal: (state) => {
        if(state.isOfferModal){
            state.isOfferModal = false;
        }else{
            state.isOfferModal = true;
        }
    },
    handleAdsModal: (state) => {
        if(state.isAdsModal){
            state.isAdsModal = false;
        }else{
            state.isAdsModal = true;
        }
    },
    handleSurveyModal: (state) => {
        if(state.isSurveyModal){
            state.isSurveyModal = false;
        }else{
            state.isSurveyModal = true;
        }
    },
    handleLiveSurveyModal: (state) => {
        if(state.isLiveSurveyModal){
            state.isLiveSurveyModal = false;
        }else{
            state.isLiveSurveyModal = true;
        }
    },
    handleDemographyModal: (state) => {
        if(state.isDemographyModal){
            state.isDemographyModal = false;
        }else{
            state.isDemographyModal = true;
        }
    },
    setTab: (state, action) => {
      state.tab = action.payload;
    },
    setOfferModalDetails: (state, action) => {
      state.offerModalDetails = action.payload;
    },
    setSurveyModalDetails: (state, action) => {
      state.surveyModalDetails = action.payload;
    },
    setLiveSurveysModalDetails: (state, action) => {
      state.liveSurveyModalDetails = action.payload;
    },
    setAdsModalDetails: (state, action) => {
      state.surveyModalDetails = action.payload;
    },
    setDeviceType: (state, action) => {
      state.deviceType = action.payload;
    }
  },
})

// Action creators are generated for each case reducer function
export const { handleOfferModal, handleDemographyModal, setTab, setOfferModalDetails, setSurveyModalDetails, handleSurveyModal, setAdsModalDetails, handleAdsModal, handleLiveSurveyModal, setLiveSurveysModalDetails, setDeviceType } = offerwallSlice.actions

export default offerwallSlice.reducer










