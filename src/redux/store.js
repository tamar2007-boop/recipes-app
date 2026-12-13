import { configureStore } from '@reduxjs/toolkit'
import usersReducer from './usersSlice'
import recipesReducer from './recipesSlice'

const store = configureStore({
  reducer: {
    users: usersReducer,
    recipes: recipesReducer,
  },
})

export default store