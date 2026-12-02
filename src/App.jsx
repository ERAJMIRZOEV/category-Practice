import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import FirstPage from "./components/FirstPage";
import SecondPage from "./components/SecondPage";

const API = "https://to-dos-api.softclub.tj/api/users";

async function addCategory(newCategory) {
  const res = await axios.post(API, newCategory);
  return res.data;
}

export default function App() {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  const handleAddCategory = (name) => {
    addMutation.mutate({ name, age: 18, status: true });
  };

  return (
    <div className="flex flex-col items-center bg-slate-100 min-h-screen text-[#0f172a]">
      <Header
        onAddCategory={handleAddCategory}
        isAdding={addMutation.isPending}
      />

      <div className="bg-slate-100 w-full">
        <main className="bg-slate-100">
          <Routes>
            <Route path="/" element={<FirstPage />} />
            <Route path="/second/:id" element={<SecondPage />} />
            
          </Routes>
        </main>
      </div>
    </div>
  );
}