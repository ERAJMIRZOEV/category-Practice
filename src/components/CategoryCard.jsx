import React from 'react'

const categories = [
  { id: 1, name: "Работа" }
];

export default function CategoryCard({data}) {
    console.log(data)
  return (
    <div>

        {categories.map((el)=> (
            <div className='w-[348px] h-[260px] p-[24px] flex flex-col shadow-[0_10px_28px_#0f172a12] rounded-[28px]  bg-white' key={el.id}>
                <div className='flex justify-center gap-43'>
                <p className='w-[56px] h-[56px] bg-linear-135 from-[#6366f1] to-[#8b5cf6] flex justify-center items-center text-white text-[22px] font-bold rounded-[18px]'>{el.name.charAt(0)}</p>
               <p className='w-[52px] h-[28px] rounded-[28px] bg-[#f1f5f9] text-[12px] font-bold px-3 flex justify-center items-center'>{`№ ${el.id}`}</p>
                </div>

               <h1 className='text-[20px] truncate font-bold text-[#0f172a] mt-3 ml-[8.6px]'>{el.name}</h1>
                <button className='w-[280px] h-[44px] bg-linear-135 from-[#4f46e5] to-[#2563eb] rounded-4xl self-center text-white text-[14px] font-bold mt-3 transition-colors hover:from-[#4338ca] hover:to-[#1d4ed8] cursor-pointer'>Info</button>

                <div className='flex justify-center items-center gap-[12px] mt-3'>
                <button className='w-[134px] h-[40px] bg-[#fffbeb] text-[#b45309] rounded-4xl  text-[14px] font-bold transition-colors hover:bg-[#f59e0b] hover:text-white cursor-pointer'>Изменить</button>
                <button className='w-[134px] h-[40px] bg-[#fff1f2] text-[#e11d48] rounded-4xl  text-[14px] font-bold hover:text-white transition-colors hover:bg-[#e11d48] cursor-pointer'>Удалить</button>

                </div>
            </div>
        ))}

    </div>
  )
}
