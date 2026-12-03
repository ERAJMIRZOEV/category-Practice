import React from "react";

export default function DeleteModal({
  category,
  onClose,
  onConfirm,
  isDeleting,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/50 backdrop-blur-xs">
      <div className="w-[440px] h-[275px] gap-5 justify-center items-center rounded-[28px] shadow-[0_24px_60px_#0f172a40] flex flex-col bg-white">
        <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#fee2e2]">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M6 7h12l-.8 12.1a2 2 0 0 1-2 1.9H8.8a2 2 0 0 1-2-1.9L6 7Z"
              fill="#ef4444"
              fillOpacity="0.18"
              stroke="#ef4444"
            />
            <path d="M4 7h16" stroke="#ef4444" />
            <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="#ef4444" />
            <path d="M10 11v6M14 11v6" stroke="#dc2626" />
          </svg>
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="self-center">Удалите категорию</h1>
          <p>
            Вы действительно хотите удалить{" "}
            <span className="font-bold">{category.name}</span>
          </p>
        </div>

        <div className="flex gap-5">
          <button className="w-[182px] h-[48px]  bg-[#f1f5f9] text-[#475569] rounded-[999px] font-bold">
            Отмена
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="w-[182px] h-[48px] bg-[#ef4444] text-[#ffffff] rounded-[999px] font-bold"
          >
            {isDeleting ? "Удаление..." : "Удалить"}
          </button>
        </div>
      </div>
    </div>
  );
}
