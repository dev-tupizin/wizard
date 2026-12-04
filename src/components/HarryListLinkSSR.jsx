import axios from "axios";
import Link from "next/link";
export default async function Harry() {
  let harry = [];
  try {
    const response = await axios.get(`${process.env.API_URL_HARRY}?limit=50`, {
    });
    harry = Array.isArray(response.data?.data) ? response.data.data : [];
  } catch (error) {
    console.error("Erro ao buscar bruxos", error);
  }
  return (
    <ul>
      {harry.map((item) => (
        <li key={item.id}>
          <Link href={`/read/${item.id}`}>{item.title}</Link>
        </li>
      ))}
    </ul>
  );
}
