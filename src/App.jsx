import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HeavyChartTest from "./pages/HeavyChartTest";
import Parent from "./pages/ChildParent";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/parent" element={<Parent />} />

        <Route path="/chart" element={<HeavyChartTest />} />
      </Routes>
    </BrowserRouter>
  );
}
