import React, { useState } from "react";
import Container from "./container";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { Button, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import type { SubmitEvent } from "react";



interface HeaderProps {
  onAddCategory?: (name: string) => void;
  isAdding?: boolean;
}






export default function Header({ onAddCategory, isAdding }: HeaderProps) {
  //hooks
  const { t, i18n } = useTranslation();
  const [categoryName, setCategoryName] = useState("");

  //i18n
  const currentLang = (i18n.language || "ru").slice(0, 2);

  const handleLangChange = (e: SelectChangeEvent  ) => {
    const nextLang = e.target.value;
    i18n.changeLanguage(nextLang);
    localStorage.setItem("lang", nextLang);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = categoryName.trim();
    if (!trimmed) return;

    onAddCategory?.(trimmed);
    setCategoryName("");
  };

  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="bg-linear-to-r from-[#4f46e5] to-[#2563eb] text-white w-full min-h-[200px]  rounded-b-3xl">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-center justify-between gap-3 pt-8">
          <h1 className="font-bold text-[20px]">{t("header.catalog")}</h1>

          <div className="flex flex-wrap gap-4">
            <h1 className="bg-white/15 text-[14px] inline-flex items-center justify-center font-bold text-center rounded-[999px] w-[120px] h-[40px]">
              {t("header.categories")}
            </h1>
            <Select
  value={currentLang}
  onChange={handleLangChange}
  sx={{
    height: 40,
    borderRadius: "999px",
    bgcolor: "rgba(255,255,255,0.15)",
    color: "white",
    fontSize: 14,
    fontWeight: 700,
    "& fieldset": { border: "none" },
    "&:hover": { bgcolor: "rgba(255,255,255,0.45)", color: "black" },
    "& .MuiSelect-icon": { color: "inherit" },
  }}
>
  <MenuItem value="ru">RU</MenuItem>
  <MenuItem value="en">EN</MenuItem>
  <MenuItem value="tj">TJ</MenuItem>
</Select>
          </div>
        </div>

        {isHome && (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[1024px] bg-white rounded-3xl p-4 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              onChange={(e) => setCategoryName(e.target.value)}
              value={categoryName}
              className="w-full m-auto min-w-0 h-[48px] bg-[#f1f5f9] text-[#616e80] pl-5 rounded-[999px] border border-transparent focus:outline-none focus:border-[#6366f1] transition-colors duration-200"
              placeholder={t("header.categoryNamePlaceholder")}
              type="text"
            />
            <Button
              type="submit"
              variant="contained"
              disabled={isAdding}
              sx={{
               minWidth: 145, height: 48, bgcolor: "#4f46e5", "&:hover": { bgcolor: "#4338ca" }
              }}
            >
              {isAdding ? t("header.adding") : t("header.add")}
            </Button>
          </form>
        )}
      </Container>
    </div>
  );
}
