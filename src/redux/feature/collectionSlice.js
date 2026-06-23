import { createSlice } from '@reduxjs/toolkit'

const collectionSlice = createSlice({
  name: 'collection',
  initialState: {
    items: [],
  },
  reducers: {
    setCollection(state, action) {
      state.items = action.payload
    },
    addToCollection(state, action) {
      const exists = state.items.some((item) => item.id === action.payload.id)

      if (!exists) {
        state.items.unshift(action.payload)
      }
    },
    removeFromCollection(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    clearCollection(state) {
      state.items = []
    },
  },
})

export const {
  addToCollection,
  clearCollection,
  removeFromCollection,
  setCollection,
} = collectionSlice.actions

export default collectionSlice.reducer
