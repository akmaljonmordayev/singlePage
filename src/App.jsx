import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/home";
import Login from "./pages/login/login";
import NotFound from "./componenets/notFound";
import ProductSingle from "./pages/productSingle";
import Protect from "./componenets/protectedRoute/protect";
function App() {
  return (
    <>
      <Routes>
        <Route
          path="/home"
          element={
            <Protect>
              <Home />
            </Protect>
          }
        />
        <Route path="/" element={<Login />} />
        <Route path="*" element={<NotFound />} />
        <Route
          path="/home/:id"
          element={
            <Protect>
              <ProductSingle />
            </Protect>
          }
        />
      </Routes>
    </>
  );
}

export default App;
