import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, TextField, Button, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function EditModal({ category, onClose, onSave, isSaving }) {
  const { t } = useTranslation();
  const [name, setName] = useState(category.name);

  return (
    <Dialog
      open
      onClose={onClose}
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(15, 23, 42, 0.5)",
          backdropFilter: "blur(4px)",
        },
        "& .MuiDialog-paper": {
          width: 440,
          borderRadius: "28px",
          p: "28px",
          m: 0,
        },
      }}
    >
      <div className="flex items-center justify-between">
        <Typography fontWeight="bold">{t("modal.editTitle")}</Typography>
        <IconButton
          onClick={onClose}
          aria-label="Закрыть"
          sx={{
            width: 32,
            height: 32,
            bgcolor: "#f1f5f9",
            color: "#64748b",
            "&:hover": { bgcolor: "#e2e8f0", color: "#0f172a" },
          }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </div>

      <TextField
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t("modal.editTitle")}
        fullWidth
        sx={{
          mt: 3,
          "& .MuiOutlinedInput-root": {
            height: 48,
            borderRadius: "999px",
            bgcolor: "white",
            color: "#616e80",
            "& fieldset": { borderColor: "#cfd7e2", borderWidth: 2 },
            "&:hover fieldset": { borderColor: "#cfd7e2" },
            "&.Mui-focused fieldset": { borderColor: "#4b5767", borderWidth: 2 },
          },
          "& .MuiOutlinedInput-input": { pl: "20px" },
        }}
      />

      <div className="mt-6 flex gap-3">
        <Button
          onClick={onClose}
          fullWidth
          sx={{
            height: 44,
            bgcolor: "#f1f5f9",
            color: "#475569",
            "&:hover": { bgcolor: "#e2e8f0" },
          }}
        >
          {t("modal.cancel")}
        </Button>
        <Button
          onClick={() => onSave(name.trim())}
          disabled={isSaving || name.trim().length < 2}
          fullWidth
          sx={{
            height: 44,
            bgcolor: "#4f46e5",
            color: "white",
            "&:hover": { bgcolor: "#4338ca" },
          }}
        >
          {t("modal.save")}
        </Button>
      </div>
    </Dialog>
  );
}