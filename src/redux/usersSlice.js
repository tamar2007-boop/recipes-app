import { createSlice } from '@reduxjs/toolkit'
const initialState={
  users: [
    { id: 'u1', userName: 'sara', email: 'sara@gmail.com', password: '1111', favoriteRecipes: ['r1', 'r3'], isAdmin: true },
    { id: 'u2', userName: 'rachel', email: 'rachel@gmail.com', password: '2222', favoriteRecipes: ['r2'], isAdmin: false },
    { id: 'u3', userName: 'lea', email: 'lea@gmail.com', password: '3333', favoriteRecipes: [], isAdmin: false },
    { id: 'u4', userName: 'rivka', email: 'rivka@gmail.com', password: '4444', favoriteRecipes: ['r4', 'r5', 'r6'], isAdmin: false },
    { id: 'u5', userName: 'miriam', email: 'miriam@gmail.com', password: '5555', favoriteRecipes: ['r7'], isAdmin: false },
    { id: 'u6', userName: 'ester', email: 'ester@gmail.com', password: '6666', favoriteRecipes: ['r1', 'r8'], isAdmin: false },
    { id: 'u7', userName: 'chana', email: 'chana@gmail.com', password: '7777', favoriteRecipes: [], isAdmin: false },
    { id: 'u8', userName: 'dvora', email: 'dvora@gmail.com', password: '8888', favoriteRecipes: ['r9'], isAdmin: false },
    { id: 'u9', userName: 'yael', email: 'yael@gmail.com', password: '9999', favoriteRecipes: ['r2', 'r10'], isAdmin: false },
    { id: 'u10', userName: 'naomi', email: 'naomi@gmail.com', password: '1010', favoriteRecipes: ['r5'], isAdmin: true },
  ],
    currentUser: null,
  isLoggedIn: false,
  isAdmin: false,
}


const usersSlice = createSlice({
  name: 'users',       
  initialState,
  reducers: {
    login: (state, action) => {
    state.currentUser = action.payload
    state.isLoggedIn = true
    state.isAdmin = action.payload.isAdmin
  },
  logout: (state) => {
    state.currentUser = null
    state.isLoggedIn = false
    state.isAdmin = false
    },
    addUser: (state, action) => {
      state.users.push(action.payload)
    },
    addFavorite: (state, action) => {
      const recipeId = action.payload
      const user = state.users.find((u) => u.id === state.currentUser.id)
      if (!user.favoriteRecipes.includes(recipeId)) {
        user.favoriteRecipes.push(recipeId)
        state.currentUser.favoriteRecipes.push(recipeId)
       }
      },  
    },
})
export const { login, logout ,addFavorite ,addUser } = usersSlice.actions
export default usersSlice.reducer