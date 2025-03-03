import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  step: 1,
}

export const stepperSlice = createSlice({
  name: 'stepper',
  initialState,
  reducers: {
    nextStep: (state) => {
        if(state.step > 5){
            state.step = 5;
        }else{
            state.step += 1;
        }
    },
    prevStep: (state) => {
        if(state.step < 1){
            state.step = 1;
        }else{
            state.step -= 1;
        }
    }
  },
})

// Action creators are generated for each case reducer function
export const { nextStep, prevStep } = stepperSlice.actions

export default stepperSlice.reducer










