import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  recipes: [
    {
      id: 1,
      name: "פיצה ביתית",
      description: "פיצה עם בצק פריך, רוטב עגבניות וגבינה מותכת",
      image: "/images/pizza.svg",
      level: "בינוני",
      duration: 60,
      ingredients: ["קמח", "שמרים", "מים", "רוטב עגבניות", "גבינה צהובה"]
    },
    {
      id: 2,
      name: "סלט ירקות",
      description: "סלט טרי וצבעוני עם שמן זית ולימון",
      image: "/images/salad.svg",
      level: "קל",
      duration: 15,
      ingredients: ["עגבנייה", "מלפפון", "פלפל", "שמן זית", "לימון"]
    },
    {
      id: 3,
      name: "עוגת שוקולד",
      description: "עוגה עשירה ורכה עם ציפוי שוקולד",
      image: "/images/cake.svg",
      level: "קשה",
      duration: 90,
      ingredients: ["קמח", "ביצים", "סוכר", "קקאו", "חמאה"]
    }
  ]
};

const recipySlice = createSlice({
  name: "recipy",
  initialState,
  reducers: {}
});

export default recipySlice.reducer;