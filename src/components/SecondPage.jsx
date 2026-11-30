import axios from 'axios'
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
const API = 'https://to-dos-api.softclub.tj/api/categories';




export default function SecondPage() {
  
 const getById = async (id, signal) => {

  const { data } = await axios.get(`${API}/${id}`, { signal });
  return data?.data ?? null;
};


const { id } = useParams();

const navigate = useNavigate()

const { data: category, isPending, isError, error } = useQuery({
  queryKey: ['category', id],
  queryFn: ({ signal }) => getById(id, signal),
});

  if (isPending) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка: {error.message}</p>;
  if (!category) return <p>Категория не найдена</p>;
  
  return (
    <div>

  <button onClick={() => navigate(-1)}>Назад</button>
      <h1>{category.name}</h1>
      <p>{category.id}</p>
    
    </div>
  );
}



