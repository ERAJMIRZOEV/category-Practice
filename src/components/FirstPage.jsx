import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Container from "./container";
import CategoryCard from "./CategoryCard";

const API = "https://to-dos-api.softclub.tj/api/categories";

const getData = async () => {
  const { data } = await axios.get(API);
  return Array.isArray(data.data) ? data.data : [];
};

export default function FirstPage() {

  const navigate = useNavigate()

  const {
    data: categories = [],
    isPending,
    isError,
    error,
  } = useQuery({ queryKey: ["categories"], queryFn: getData});
  

  if (isPending) {
    return <p>...Загрузка</p>;
  }

  if (isError) {
    return <p>Ошибка: {error.message}</p>;
  }

  return (
    <Container>


      <input className="w-[1024px] h-[48px] rounded-[999px] mt-6 pl-6 bg-[white] text-[#616e80]" placeholder="Поиск по названию" type="text" name="" id="" />

      <CategoryCard dataPr={categories} />
      

           
    </Container>
    
  );
}
