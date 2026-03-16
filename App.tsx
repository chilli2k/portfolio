import { Routes, Route } from "react-router-dom";
import { Portfolio } from "./src/PortFolio/Portfolio";
import { IconExtractor } from "./src/IconExtractor/IconExtractor";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/icon-extractor" element={<IconExtractor />} />
    </Routes>
  );
}
