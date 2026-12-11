import axios from 'axios'
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
const API = 'https://to-dos-api.softclub.tj/api/users';
import { Card, Box, Typography, Avatar, Button, Divider, Grid } from "@mui/material";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import type { User } from "../types";

export default function SecondPage() {

    const { t, i18n } = useTranslation();

  const getById = async (id: string, signal: AbortSignal): Promise<User> => {
    const { data } = await axios.get<User>(`${API}/${id}`, { signal });
    return data ?? null;
  };

  const { id } = useParams<{id: string}>();

  const navigate = useNavigate()

  const { data: category, isPending, isError, error } = useQuery<User>({
    queryKey: ['category', id],
    queryFn: ({ signal }) => getById(id!, signal),
  });

  if (isPending) return <p className='text-center font-bold text-2xl mt-30'>{t("secondPage.loading")}</p>;
  if (isError) return <p className='text-center font-bold text-2xl mt-30'>{t("secondPage.error", { message: error.message })}</p>;
  if (!category) return <p className='text-center font-bold text-2xl mt-30'>{t("secondPage.notFound")}</p>;

  return (
  <Card
    className="animate-rise"
    sx={{ width: "90%", maxWidth: 880, mx: "auto", mt: 6, borderRadius: "32px", overflow: "hidden",}}
  >
    <Grid container>
      {/* Левый блок */}
      <Grid
        size={{ xs: 12, md: 4 }}
        sx={{
          bgcolor: "#4f46e5",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
        }}
      >
        <Avatar sx={{ width: 96, height: 96, fontSize: 44, bgcolor: "rgba(255,255,255,0.2)" }}>
          {category.name.charAt(0)}
        </Avatar>
        <Typography variant="h6" sx={{ mt: 2, textAlign: "center" }}>
          {category.name}
        </Typography>
      </Grid>

      {/* Правый блок */}
      <Grid size={{ xs: 12, md: 8 }} sx={{ p: { xs: 3, md: 5 } }}>
        <Typography variant="h5" sx={{fontWeight: "bold",}}>
          {t("secondPage.info")}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", py: 1.5 }}>
          <Typography color="text.secondary">{t("secondPage.id")}</Typography>
          <Typography sx={{fontWeight: "bold"}}>{category.id}</Typography>
        </Box>
        <Divider />

        <Box sx={{ display: "flex", justifyContent: "space-between", py: 1.5 }}>
          <Typography color="text.secondary">{t("secondPage.name")}</Typography>
          <Typography sx={{fontWeight: "bold"}}>{category.name}</Typography>
        </Box>
        <Divider />

        <Button
          variant="contained"
          onClick={() => navigate(-1)}
          sx={{ mt: 3, width: 160, height: 48, textTransform: "none" }}
        >
         <ArrowBackIosIcon fontSize='small'/>  {t("secondPage.back")}
        </Button>
      </Grid>
    </Grid>
  </Card>
);
}



    {/* <h1>{category.name}</h1> */}
    {/* <p>{category.id}</p> */}
  