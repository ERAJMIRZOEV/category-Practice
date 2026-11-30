import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import FirstPage from "./components/FirstPage";
import SecondPage from "./components/SecondPage";

export default function App() {
  return (
    
    <div className="flex flex-col items-center bg-slate-100 text-[#0f172a]">
      <Header />

<div className="bg-slate-100">

      <main>
        <Routes>
          <Route path="/" element={<FirstPage />} />
          <Route path="/second/:id" element={<SecondPage />} />
        </Routes>
      </main>
</div>
    </div>
  );
}