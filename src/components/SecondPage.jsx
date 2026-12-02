import axios from 'axios'
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
const API = 'https://to-dos-api.softclub.tj/api/users';


export default function SecondPage() {

    const { t, i18n } = useTranslation();

  const getById = async (id, signal) => {
    const { data } = await axios.get(`${API}/${id}`, { signal });
    return data ?? null;
  };

  const { id } = useParams();

  const navigate = useNavigate()

  const { data: category, isPending, isError, error } = useQuery({
    queryKey: ['category', id],
    queryFn: ({ signal }) => getById(id, signal),
  });

  if (isPending) return <p className='text-center font-bold text-2xl mt-30'>{t("secondPage.loading")}</p>;
  if (isError) return <p className='text-center font-bold text-2xl mt-30'>{t("secondPage.error", { message: error.message })}</p>;
  if (!category) return <p className='text-center font-bold text-2xl mt-30'>{t("secondPage.notFound")}</p>;

  return (
    <div className='animate-rise absolute z-500 top-30 left-84 w-[880px] overflow-hidden h-[360px] flex shadow-[0_20px_50px_#0f172a1f] rounded-[32px] mx-auto bg-white items-center'>

      <div className='w-[320px] h-[360px] shrink-0 flex items-center justify-center bg-linear-135 from-[#6366f1] to-[#8b5cf6]'>
        <p className='text-[120px] font-bold text-white text-center'>{category.name.charAt(0)}</p>
      </div>

      <div className='flex flex-col flex-1 p-[40px] gap-[23px]'>
        <p className='text-[#4f46e5] font-bold'>{t("secondPage.info")}</p>
        <h1 className='text-[36px] font-bold text-[#0f172a]'>{category.name}</h1>

        <div className='flex justify-between w-full border-t border-[#e2e8f0] pt-3'>
          <p className='text-[#8f959e]'>{t("secondPage.id")}</p>
          <p className='font-bold'>{category.name}</p>
        </div>

        <div className='flex justify-between w-full border-t border-[#e2e8f0] pt-3'>
          <p className='text-[#90949b]'>{t("secondPage.name")}</p>
          <p className='font-bold'>{category.id}</p>
        </div>

        <button onClick={() => navigate(-1)} className='w-[160px] h-[48px] ml-[-330px]  bg-linear-135 from-[#4f46e5] to-[#2563eb] rounded-4xl self-center text-white text-[14px] font-bold transition-colors hover:from-[#4338ca] hover:to-[#1d4ed8] cursor-pointer'>{t("secondPage.back")}</button>
      </div>

    </div>
  );
}



    {/* <h1>{category.name}</h1> */}
    {/* <p>{category.id}</p> */}
  