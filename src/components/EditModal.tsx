import { useState } from "react";
import { useTranslation } from "react-i18next";

import type { User } from "../types";


interface EditModalProps {
  category : User;
  onClose: () => void;
  onSave: (name: string) => void;
  isSaving: boolean;
}



export default function EditModal({ category, onClose, onSave, isSaving }: EditModalProps) {

  const [name, setName] = useState(category.name);

    const { t } = useTranslation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/50 backdrop-blur-xs">
      <div className="flex w-[440px] flex-col rounded-[28px] bg-white p-[28px]">
        <div className="flex items-center justify-between">
          <p className="font-bold">{t("modal.editTitle")}</p>
          <button
            type="button"
            aria-label="Закрыть"
            onClick={()=> onClose()}
            className="grid size-8 cursor-pointer place-items-center rounded-full bg-[#f1f5f9] text-[#64748b] transition hover:bg-[#e2e8f0] hover:text-[#0f172a]"
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <input
          value={name}
          onChange={(e)=> setName(e.target.value)}
          className="mt-6 h-[48px] w-full rounded-full border-2 border-[#cfd7e2] bg-white pl-6 text-[#616e80] transition-colors duration-200 focus:border-[#4b5767] focus:outline-none"
          placeholder={t("modal.editTitle")}
          type="text"
        />

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={()=> onClose()}
            className="h-[44px] flex-1 cursor-pointer rounded-full bg-[#f1f5f9] text-[14px] font-bold text-[#475569] transition-colors hover:bg-[#e2e8f0]"
          >
            {t("modal.cancel")}
          </button>
          <button
            onClick={() => onSave(name.trim())}
            type="button"
            className="h-[44px] flex-1 cursor-pointer rounded-full bg-[#4f46e5] text-[14px] font-bold text-white transition-colors duration-150 hover:bg-[#4338ca]"
          >
            {t("modal.save")}
          </button>
        </div>
      </div>
    </div>
  );
}