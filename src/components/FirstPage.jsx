import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Container from "./container";
import CategoryCard from "./CategoryCard";

const API = "https://to-dos-api.softclub.tj/api/categories";

const getData = async () => {
  const { data } = await axios.get(API);
  return Array.isArray(data.data) ? data.data : [];
};

export default function FirstPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: categories = [],
    isPending,
    isError,
    error,
  } = useQuery({ queryKey: ["categories"], queryFn: getData });

  const deleteMutation = useMutation({
    mutationFn: removeCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  async function removeCategory(id) {
    await axios.delete(API, { params: { id } });
  }

  if (isPending) {
    return <p>{t("status.loading")}</p>;
  }

  if (isError) {
    return <p>{t("status.error", { message: error.message })}</p>;
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCategories = categories.filter((category) =>
    (category?.name ?? "").toLowerCase().includes(normalizedQuery)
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
            onDelete={(id) => deleteMutation.mutate(id)}
            isDeleting={deleteMutation.isPending}
          />
        ) : (
          <p className="mt-6 text-[#616e80]">{t("search.empty")}</p>
        )}
      </div>
    </Container>
  );
}