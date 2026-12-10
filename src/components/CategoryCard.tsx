import { Button, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import { User } from "../types";


interface CategoryCardProps {
  dataPr: User[];
  onInfo: (user: User)=> void;
  onEdit: (user: User)=> void;
  onDelete: (user: User)=> void;

}



export default function CategoryCard({ dataPr, onInfo, onEdit, onDelete }: CategoryCardProps) {
  const { t, i18n } = useTranslation();

  return (
  <Grid container spacing={2.5} sx={{ mt: 3 }}>
      {dataPr.map((el) => (
        <Grid key={el.id} size={{ xs: 12, sm: 6, lg: 4 }}>
          <div className="transition-transform duration-230 hover:-translate-y-[10px] w-full h-full min-h-[260px] p-[24px] flex flex-col shadow-[0_10px_28px_#0f172a12] rounded-[28px] bg-white">
            <div className="flex justify-between items-center">
            <p className="w-[56px] h-[56px] bg-linear-135 from-[#6366f1] to-[#8b5cf6] flex justify-center items-center text-white text-[22px] font-bold rounded-[18px]">
              {el.name.charAt(0)}
            </p>
            <p className="whitespace-nowrap h-[28px] rounded-[28px] bg-[#f1f5f9] text-[12px] font-bold px-3 flex justify-center items-center">{`№ ${el.id}`}</p>
          </div>

          <h1 className="text-[20px] truncate font-bold text-[#0f172a] mt-3 ml-[8.6px]">
            {el.name}
          </h1>

          <Button
            variant="contained"
            onClick={() => onInfo(el)}
            sx={{ height: 44, mt: 1.5, bgcolor: "#4f46e5", "&:hover": { bgcolor: "#4338ca" } }}
          >
            {t("card.details")}
          </Button>

          <div className="flex justify-center items-center gap-[12px] mt-3">
            <Button
              onClick={() => onEdit(el)}
              sx={{ flex: 1, minWidth: 0, height: 40, bgcolor: "#fffbeb", color: "#b45309", "&:hover": { bgcolor: "#f59e0b", color: "#fff" } }}
            >
              {t("card.edit")}
            </Button>

            <Button
              onClick={() => onDelete(el)}
              sx={{
                flex: 1,
                minWidth: 0,
                height: 40,
                bgcolor: "#fff1f2",
                color: "#e11d48",
                "&:hover": { bgcolor: "#e11d48", color: "#fff" },
              }}
            >
              {t("card.delete")}
            </Button>
          </div>
          </div>
        </Grid>
      ))}
    </Grid>
  );
}
