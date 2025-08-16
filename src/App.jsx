import { Routes, Route } from "react-router-dom";
import { Login } from "./layout/Login/Login";
import { Home } from "./modules/Home/Home";
import { Favorite } from "./modules/Favorite/Favorite";
import { Single } from "./modules/Home/Single";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/:id" element={<Single />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
    </>
  );
}
