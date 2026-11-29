import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import store from "./redux-toolkit/store";

import Menu from "./components/Menu";
import Home from "./components/Home";
import RecipeDetails from "./components/RecipeDetails";
import Register from "./components/Register";
import Login from "./components/Login";
import AddRecipe from "./components/AddRecipe";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <h1>אתר המתכונים שלי</h1>
        <Menu />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add-recipe" element={<AddRecipe />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;