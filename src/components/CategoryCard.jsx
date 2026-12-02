import { useTranslation } from "react-i18next";

export default function CategoryCard({ dataPr, onInfo, onEdit, onDelete, isDeleting }) {

    const { t, i18n } = useTranslation();

  return (
    <div className='flex flex-wrap gap-5 mt-6'>

      {dataPr.map((el) => (
        <div className='transition-transform duration-230 hover:-translate-y-[10px] w-[328px] h-[260px] p-[24px] flex flex-col shadow-[0_10px_28px_#0f172a12] rounded-[28px] bg-white' key={el.id}>

          <div className='flex justify-between items-center'>
            <p className='w-[56px] h-[56px] bg-linear-135 from-[#6366f1] to-[#8b5cf6] flex justify-center items-center text-white text-[22px] font-bold rounded-[18px]'>{el.name.charAt(0)}</p>
            <p className='whitespace-nowrap h-[28px] rounded-[28px] bg-[#f1f5f9] text-[12px] font-bold px-3 flex justify-center items-center'>{`№ ${el.id}`}</p>
          </div>

          <h1 className='text-[20px] truncate font-bold text-[#0f172a] mt-3 ml-[8.6px]'>{el.name}</h1>

          <button
            onClick={() => onInfo(el)}
            className='w-[280px] h-[44px] bg-linear-135 from-[#4f46e5] to-[#2563eb] rounded-4xl self-center text-white text-[14px] font-bold mt-3 transition-colors hover:from-[#4338ca] hover:to-[#1d4ed8] cursor-pointer'
          >
            {t("card.details")}
          </button>

          <div className='flex justify-center items-center gap-[12px] mt-3'>
            <button
              onClick={() => onEdit(el)}
              className='w-[134px] h-[40px] bg-[#fffbeb] text-[#b45309] rounded-4xl text-[14px] font-bold transition-colors hover:bg-[#f59e0b] hover:text-white cursor-pointer'
            >
              {t("card.edit")}
            </button>
            <button
              onClick={() => onDelete(el.id)}
              disabled={isDeleting}
              className='w-[134px] h-[40px] bg-[#fff1f2] text-[#e11d48] rounded-4xl text-[14px] font-bold transition-colors hover:bg-[#e11d48] hover:text-white cursor-pointer disabled:opacity-50'
            >
              {isDeleting ? t("card.deleting"): t("card.delete")}
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}