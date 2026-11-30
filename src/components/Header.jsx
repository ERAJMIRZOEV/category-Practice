import React from "react";
import Container from "./container";

export default function Header() {
  return (
    <div className="bg-linear-to-r from-[#4f46e5] to-[#2563eb] text-white  w-full h-[200px]">
      <Container className="flex flex-col gap-12">
        <div className="flex justify-between pt-8">
          <h1 className="font-bold text-[20px]">Каталог</h1>

          <div className="flex gap-4">
            <h1 className="bg-white/15  text-[14px] inline-flex items-center justify-center font-bold text-center rounded-[999px] w-[120px] h-[40px] ">
              Категории
            </h1>
            <h1 className="bg-white/15  text-[14px] inline-flex items-center justify-center font-bold text-center rounded-[999px] w-[100px] h-[40px]">
              SELECT
            </h1>
          </div>
        </div>

        <div className=" w-[1024px] h-[80px] bg-white rounded-3xl flex items-center justify-center gap-3">
            <input className="w-[840px] h-[48px] bg-[#f1f5f9] text-[#616e80] pl-5 rounded-[999px]" placeholder="Название категории" type="text" name="" id="" />
            <button className="w-[140px] h-[48px] bg-linear-to-r from-[#4f46e5] to-[#2563eb] rounded-[999px] cursor-pointer">Добавить</button>
        </div>
      </Container>
    </div>
  );
}
