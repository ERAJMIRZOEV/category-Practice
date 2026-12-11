import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import FirstPage from "./components/FirstPage";
import SecondPage from "./components/SecondPage";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { NewUser } from "./types";
import { Alert, Snackbar, type AlertColor } from "@mui/material";




const API = "https://to-dos-api.softclub.tj/api/users";

async function addCategory(newCategory: NewUser) {
  const res = await axios.post(API, newCategory);
  return res.data;
}

export default function App() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();




  //Snack
  const [snack, setSnack] = useState<{
    open: boolean;
    message: string;
    severity: AlertColor;
  }>({
    open: false,
    message: "",
    severity: "success",
  });
  const showSnack = (message: string, severity: AlertColor = "success") =>
    setSnack({ open: true, message, severity });





  
  //Add
  const addMutation = useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      showSnack(t("snackbar.categoryAdded"));
    },
    onError: ()=> showSnack(t("snackbar.addCategoryFailed"), "error")
  });

  //Add
  const handleAddCategory = (name: string) => {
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
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack.severity}
          variant="filled"
          onClose={() => setSnack({ ...snack, open: false })}
          sx={{ borderRadius: "999px" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
