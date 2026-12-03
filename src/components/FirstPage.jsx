import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Container from "./container";
import CategoryCard from "./CategoryCard";
import EditModal from "./EditModal";
import DeleteModal from "./DeleteModal";

const API = "https://to-dos-api.softclub.tj/api/users";

const getData = async () => {
  const { data } = await axios.get(API);
  return Array.isArray(data.data) ? data.data : [];
};

async function updateCategory({id, name, age, status}) {
  await axios.put(`${API}/${id}`, {name, age, status});
}

export default function FirstPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const {
    data: categories = [],
    isPending,
    isError,
    error,
  } = useQuery({ queryKey: ["categories"], queryFn: getData });

  const updateMutation = useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      setEditing(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: removeCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  async function removeCategory(id) {
    await axios.delete(`${API}/${id}`);
  }

  if (isPending) {
    return <p>{t("status.loading")}</p>;
  }

  if (isError) {
    return <p>{t("status.error", { message: error.message })}</p>;
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCategories = categories.filter((category) =>
    (category?.name ?? "").toLowerCase().includes(normalizedQuery),
  );

  return (
    <Container>
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-[1024px] h-[48px] rounded-[999px] mt-6 pl-6 bg-[white] transition-colors focus:outline-[#ced6e1] text-[#616e80]"
        placeholder={t("search.placeholder")}
        type="text"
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
    </Container>
  );
}
{
  /* <h1>{category.name}</h1> */
}
{
  /* <p>{category.id}</p> */
}
