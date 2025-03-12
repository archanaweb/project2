import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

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
  os: 'All',
  ip: '',
  notSupportedOffer: {},
}

export const fetchIP = createAsyncThunk("ip/fetchIP", async () => {
  const response = await fetch("https://api64.ipify.org?format=json");
  const data = await response.json();
  return data.ip; // Return IP address
});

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
    setOS: (state, action) => {
      state.os = action.payload;
    },
    setNotSupportedOffer: (state, action) => {
      state.notSupportedOffer = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIP.pending, (state) => {
        // state.loading = true;
      })
      .addCase(fetchIP.fulfilled, (state, action) => {
        // state.loading = false;
        state.ip = action.payload;
      })
      .addCase(fetchIP.rejected, (state, action) => {
        // state.loading = false;
        state.error = action.error.message;
      });
  },
})

// Action creators are generated for each case reducer function
export const { handleOfferModal, handleDemographyModal, setTab, setOfferModalDetails, setSurveyModalDetails, handleSurveyModal, setAdsModalDetails, handleAdsModal, handleLiveSurveyModal, setLiveSurveysModalDetails, setOS, setNotSupportedOffer } = offerwallSlice.actions

export default offerwallSlice.reducer










