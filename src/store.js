import { configureStore } from "@reduxjs/toolkit";
import stepperReducer from "./features/web/stepperSlice";
import commonReducer from "./features/commonSlice";
import docsSliceReducer from "./features/getdocs/docsSlice";
import offerwallSliceReducer from "./features/web/offerwallSlice";
import rewardScreenSliceReducer from "./features/web/rewardScreenSlice.js";
import publisherCommonReducer from "./features/publisher/commonSlice";
import publisherSignupReducer from "./features/publisher/signup/signup-details";
import publisherUserDataReducer from "./features/publisher/user-detail/index.js";
import publisherOffersReducer from "./features/publisher/offers/index.js";
import publisherPlacementsReducer from "./features/publisher/placements/index.js";
import publisherDeleteAlertReducer from "./features/publisher/DeleteAlert/index.js";
import publisherDailyReportsReducer from "./features/publisher/daily-reports/index.js";
import publisherConversionReportsReducer from "./features/publisher/conversion-reports/index.js";
import publisherAdConversionReportsReducer from "./features/publisher/ad-conversion-reports/index.js";
import publisherReversalReportsReducer from "./features/publisher/reversal-reports/index.js";
import publisherClickReportsReducer from "./features/publisher/click-reports/index.js";
import publisherPostbackReportsReducer from "./features/publisher/postback-reports/index.js";
import publisherQuestionnaireReportsReducer from "./features/publisher/questionnaire-reports/index.js";
import publisherReportCommonReducer from "./features/publisher/report-common/index.js";
import publisherCampaignReducer from "./features/publisher/campaign/index.js";
import publisherAppChangerReducer from "./features/publisher/app-changer/index.js";

// admin slice import 
import adminCommonReducer from './features/admin/common/index.js';
import adminUserDataReducer from './features/admin/user/index.js';

// web apis
import { offerwallApi } from "./services/web/offerwall";
import { rewardScreenApi } from "./services/web/reward-status";
import { signupApi } from "./services/publisher/signup";
import { loginApi } from "./services/web/login";

// publisher apis
import { offersApi } from "./services/publisher/offers/index.js";
import { accountSettingApi } from "./services/publisher/account-setting/index.js";
import { placementApi } from "./services/publisher/placement/index.js";
import { campaignApi } from "./services/publisher/campaign/index.js";
import { apikeyApi } from "./services/publisher/api-key/index.js";
import { postbackApi } from "./services/publisher/postback/index.js";
import { paymentApi } from "./services/publisher/payment/index.js";
import { dailyReportsApi } from "./services/publisher/daily-reports/index.js";
import { conversionReportsApi } from "./services/publisher/conversion-reports/index.js";
import { adConversionReportsApi } from "./services/publisher/ad-conversion-reports/index.js";
import { reversalReportsApi } from "./services/publisher/reversal-reports/index.js";
import { clickReportsApi } from "./services/publisher/click-reports/index.js";
import { postbackReportsApi } from "./services/publisher/postback-reports/index.js";
import { offerwallSettingApi } from "./services/publisher/offerwall-setting/index.js";
import { reportCommomApi } from "./services/publisher/report-common/index.js";
import { dashboardApi } from "./services/publisher/dashboard/index.js";

// admin apis
import { adminLoginApi } from './services/admin/login/index.js';

export const store = configureStore({
  reducer: {
    common: commonReducer,

    // webslices
    webCommon: commonReducer,
    offerwall: offerwallSliceReducer,
    rewardScreen: rewardScreenSliceReducer,
    stepper: stepperReducer,
    getDocs: docsSliceReducer,

    // Publisherslices
    publisherCommon: publisherCommonReducer,
    publisherSignup: publisherSignupReducer,
    publisherUserData: publisherUserDataReducer,
    publisherOffers: publisherOffersReducer,
    publisherPlacements: publisherPlacementsReducer,
    publisherDeleteAlert: publisherDeleteAlertReducer,
    publisherDailyReports: publisherDailyReportsReducer,
    publisherConversionReports: publisherConversionReportsReducer,
    publisherAdConversionReports: publisherAdConversionReportsReducer,
    publisherReversalReports: publisherReversalReportsReducer,
    publisherClickReports: publisherClickReportsReducer,
    publisherPostbackReports: publisherPostbackReportsReducer,
    publisherQuestionnaireReports: publisherQuestionnaireReportsReducer,
    publisherReportCommon: publisherReportCommonReducer,
    publisherCampaign: publisherCampaignReducer,
    publisherAppChanger: publisherAppChangerReducer,

    // adminslices
    adminCommon: adminCommonReducer,
    adminUserData: adminUserDataReducer,

    // web api reducers
    [signupApi.reducerPath]: signupApi.reducer,
    [offerwallApi.reducerPath]: offerwallApi.reducer,
    [rewardScreenApi.reducerPath]: rewardScreenApi.reducer,
    [loginApi.reducerPath]: loginApi.reducer,

    // publisher api reducers
    [offersApi.reducerPath]: offersApi.reducer,
    [accountSettingApi.reducerPath]: accountSettingApi.reducer,
    [placementApi.reducerPath]: placementApi.reducer,
    [campaignApi.reducerPath]: campaignApi.reducer,
    [apikeyApi.reducerPath]: apikeyApi.reducer,
    [postbackApi.reducerPath]: postbackApi.reducer,
    [paymentApi.reducerPath]: paymentApi.reducer,
    [dailyReportsApi.reducerPath]: dailyReportsApi.reducer,
    [conversionReportsApi.reducerPath]: conversionReportsApi.reducer,
    [adConversionReportsApi.reducerPath]: adConversionReportsApi.reducer,
    [reversalReportsApi.reducerPath]: reversalReportsApi.reducer,
    [clickReportsApi.reducerPath]: clickReportsApi.reducer,
    [postbackReportsApi.reducerPath]: postbackReportsApi.reducer,
    [offerwallSettingApi.reducerPath]: offerwallSettingApi.reducer,
    [reportCommomApi.reducerPath]: reportCommomApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,

    // admin api reducer 
    [adminLoginApi.reducerPath]: adminLoginApi.reducer,
  },

  // middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      offerwallApi.middleware,
      rewardScreenApi.middleware,
      signupApi.middleware,
      loginApi.middleware,
      offersApi.middleware,
      accountSettingApi.middleware,
      placementApi.middleware,
      campaignApi.middleware,
      apikeyApi.middleware,
      postbackApi.middleware,
      paymentApi.middleware,
      dailyReportsApi.middleware,
      conversionReportsApi.middleware,
      adConversionReportsApi.middleware,
      reversalReportsApi.middleware,
      clickReportsApi.middleware,
      postbackReportsApi.middleware,
      offerwallSettingApi.middleware,
      reportCommomApi.middleware,
      dashboardApi.middleware,
      // admin api middlewares
      adminLoginApi.middleware,
    ),
});
