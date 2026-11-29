import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    {
      id: 1,
      userName: "sara",
      password: "1234",
      address: "הרצל 10, ירושלים",
      phone: "0521234567",
      isAdmin: true,
      favoriteRecipes: [1, 3]
    },
    {
      id: 2,
      userName: "rivka",
      password: "5678",
      address: "רבי עקיבא 5, בני ברק",
      phone: "0539876543",
      isAdmin: false,
      favoriteRecipes: [2]
    },
    {
      id: 3,
      userName: "leah",
      password: "abcd",
      address: "הנביאים 22, חיפה",
      phone: "0541112233",
      isAdmin: false,
      favoriteRecipes: []
    }
  ],
  currentUser: null
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {}
});

export default userSlice.reducer;