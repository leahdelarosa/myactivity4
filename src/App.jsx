import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import HomePage from "./HomePage";
import PriceChecker from "./PriceChecker";
import ApiPractice from "./ApiPractice";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;