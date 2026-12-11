import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Container from "./container";
import CategoryCard from "./CategoryCard";
import EditModal from "./EditModal";
import DeleteModal from "./DeleteModal";
import {
  CircularProgress,
  Alert,
  Box,
  Snackbar,
  TextField,
  type AlertColor,
} from "@mui/material";
import useDebounce from "../hooks/useDebounce";
import type { User } from "../types";

const API = "https://to-dos-api.softclub.tj/api/users";

//get
const getData = async (): Promise<User[]> => {
  const { data } = await axios.get<{ data: User[] }>(API);
  return Array.isArray(data.data) ? data.data : [];
};

//edit
async function updateCategory({
  id,
  name,
  age,
  status,
}: Pick<User, "id" | "name" | "age" | "status">) {
  await axios.put(`${API}/${id}`, { name, age, status });
}

export default function FirstPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState<User | null>(null);
  const [deleting, setDeleting] = useState<User | null>(null);

  const [snack, setSnack] = useState<{
    open: boolean;
    message: string;
    severity: AlertColor;
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const debouncedQuery = useDebounce(searchQuery, 600);

  //Get cache
  const {
    data: categories = [],
    isPending,
    isError,
    error,
  } = useQuery<User[]>({ queryKey: ["categories"], queryFn: getData });

  const showSnack = (message: string, severity: AlertColor = "success") =>
    setSnack({ open: true, message, severity });

  //Edit
  const updateMutation = useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      setEditing(null);
      showSnack(t("snackbar.changesSaved"));
    },
    onError: () => showSnack(t("snackbar.saveFailed"), "error"),
  });

  //Удаление
  async function removeCategory(id: number) {
    await axios.delete(`${API}/${id}`);
  }

  const deleteMutation = useMutation({
    mutationFn: removeCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      showSnack(t("snackbar.categoryDeleted"));
    },
    onError: () => showSnack(t("snackbar.deleteFailed"), "error"),
  });

  if (isPending) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return (
      <Alert severity="error" sx={{ mt: 4 }}>
        {t("status.error", { message: error.message })}
      </Alert>
    );
  }

  //Search
  const normalizedQuery = debouncedQuery.trim().toLowerCase();
  const filteredCategories = categories.filter((category) =>
    (category?.name ?? "").toLowerCase().includes(normalizedQuery),
  );

  return (
    <Container>
      <TextField
        fullWidth
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={t("search.placeholder")}
        sx={{
          maxWidth: 1024,
          mt: 3,
          "& .MuiOutlinedInput-root": {
            height: 48,
            borderRadius: "999px",
            bgcolor: "white",
            color: "#616e80",
            "& fieldset": { borderColor: "transparent" },
            "&:hover fieldset": { borderColor: "#ced6e1" },
            "&.Mui-focused fieldset": { borderColor: "#ced6e1", borderWidth: 2 },
          },
          "& .MuiOutlinedInput-input": { pl: "24px" },
        }}
      />

      <div>
        {filteredCategories.length > 0 ? (
          <CategoryCard
            dataPr={filteredCategories}
            onInfo={(category) =>
              navigate(`/second/${category.id}`, {
                state: { id: category.id, name: category.name },
              })
            }
            onDelete={(category) => setDeleting(category)}
            onEdit={(category) => setEditing(category)}
          />
        ) : (
          <p className="mt-6 text-[#616e80]">{t("search.empty")}</p>
        )}
      </div>

      {editing && (
        <EditModal
          category={editing}
          isSaving={updateMutation.isPending}
          onClose={() => setEditing(null)}
          onSave={(name) => updateMutation.mutate({ ...editing, name })}
        />
      )}

      {deleting && (
        <DeleteModal
          category={deleting}
          isDeleting={deleteMutation.isPending}
          onClose={() => setDeleting(null)}
          onConfirm={() =>
            deleteMutation.mutate(deleting.id, {
              onSuccess: () => setDeleting(null),
            })
          }
        />
      )}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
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
    </Container>
  );
}