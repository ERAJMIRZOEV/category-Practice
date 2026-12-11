import { Dialog, Button, Typography } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";
import type { User } from "../types";

interface DeleteModalProps {
  category: User;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export default function DeleteModal({
  category,
  onClose,
  onConfirm,
  isDeleting,
}: DeleteModalProps) {
  const { t } = useTranslation();

  return (
    <Dialog
      open
      onClose={isDeleting ? undefined : onClose}
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(15, 23, 42, 0.5)",
          backdropFilter: "blur(4px)",
        },
        "& .MuiDialog-paper": {
          width: "100%",
          maxWidth: 440,
          m: 2,
          borderRadius: "28px",
          p: "28px",
          boxShadow: "0 24px 60px #0f172a40",
          alignItems: "center",
          textAlign: "center",
        },
      }}
    >
      {/* Иконка корзины */}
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

      <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
        {t("deleteModal.title")}
      </Typography>

      <Typography sx={{ mt: 1, color: "#64748b" }}>
        <Trans
          i18nKey="deleteModal.confirmation"
          values={{ name: category.name }}
          components={{ strong: <b style={{ color: "#0f172a" }} /> }}
        />
      </Typography>

      <div className="mt-6 flex w-full gap-3">
        <Button
          onClick={onClose}
          disabled={isDeleting}
          fullWidth
          sx={{
            height: 48,
            bgcolor: "#f1f5f9",
            color: "#475569",
            "&:hover": { bgcolor: "#e2e8f0" },
          }}
        >
          {t("modal.cancel")}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isDeleting}
          fullWidth
          sx={{
            height: 48,
            bgcolor: "#ef4444",
            color: "white",
            "&:hover": { bgcolor: "#dc2626" },
          }}
        >
          {isDeleting ? t("deleteModal.deleting") : t("deleteModal.delete")}
        </Button>
      </div>
    </Dialog>
  );
}