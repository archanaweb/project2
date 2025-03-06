import { createSlice } from '@reduxjs/toolkit'
import { docLinks } from '../../constents/get-docs-links'

const initialState = {
  activeSection: docLinks[0].title,
}

export const docsSlice = createSlice({
  name: 'getDocs',
  initialState,
  reducers: {
    setActiveSection(state, action) {
        state.activeSection = action.payload
    }
  },
})

// Action creators are generated for each case reducer function
export const { setActiveSection } = docsSlice.actions

export default docsSlice.reducer
