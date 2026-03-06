"use client"
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";


interface Personaje {
  id: number;
  name: string;
  race: string;
  ki: string;
  description: string;
  image: string;
}

export default function DetallePersonaje() {
  const params = useParams();
  const [selecPersonaje, setSelectPersonaje] = useState<Personaje | null>(null);

  useEffect(() => {
    async function fetchCharacterDetail() {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${params.id}`);
      const data = await res.json();
      setSelectPersonaje(data);
    }
    fetchCharacterDetail();
  }, [params.id]);

  if (!selecPersonaje) return <p>Cargando datos del guerrero...</p>;

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto", color: "#a8a8b3" }}>
      <Link href="/" style={{ color: "#a8a8b3", fontWeight: "bold", textDecoration: "none", fontSize: "18px", background: "#002f44", padding: "10px 20px", borderRadius: "25px" }}>
        ← Volver
      </Link>

      <div style={{marginTop:"40px", color: "#a8a8b3", fontSize: "20px", }}>
        <h2 style={{color: "#ffffff"}}>{selecPersonaje.name}</h2>
        <img 
          src={selecPersonaje.image} 
          style ={{width:"100%", height:"400px", objectFit:"contain"}}
        />
        <p>Raza: {selecPersonaje.race}</p>
        <p>ki: {selecPersonaje.ki}</p>
        <p>Descripción: {selecPersonaje.description}</p>
      </div>
    </div>
  );
}