import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Menu from "./components/Menu";
import {BrowserRouter, Routes, Route } from "react-router";
import Category from "./pages/Category";
import Ingredient from "./pages/Ingredient";
import Recipe from "./pages/Recipe";
import User from "./pages/User";


function App() {

  return (
    <>
      <div className="App-Content">
        <BrowserRouter>
        <Menu />
        <Routes>
        <Route path="/category" element={<Category />}/> 
        <Route path="/ingredient" element={< Ingredient />}/>
        <Route path="/recipe" element={<Recipe />}/>
        <Route path="/user" element={<User />}/> 
        </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App