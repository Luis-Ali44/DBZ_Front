"use client"

import { useState , useEffect } from "react";
import Link from "next/link";


export default function Home() {

type Character = {
  id: number,
  name: string,
  race: string,
  ki: string,
  description: string,
  image:string;
}


  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const totalpage = 6



//Todos los Z
  async function getCharacters(pageNumber: number) {
    try {
      setLoading(true);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}?page=${pageNumber}`);
      
      if (!res.ok) throw new Error("Error al cargar la API");
      await delay(1000) // un segundo para que carguen los personajes
      const data = await res.json();
      setCharacters(data.items || data);
    } catch (error) {
      setError("Error al conectar con el servidor Z");
    } finally {
      setLoading(false);
    }
  }
  //delay para que se vea el: cargando...
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


  return (

    
    <div style={{
      display: "flex",
      minHeight: "90vh",
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center",
      padding: "20px",
      color: "#ffffff",
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)"

      }}>
      <h1>Personajes de Dragon Ball</h1>

      <button onClick ={ () =>getCharacters(page)} style={{
        color: "#ffffff", 
        background: "#083655",
        border: "1px solid #29292e", 
        width: "170px", height: "50px", 
        borderRadius: "25px", 
        fontSize: "20px",
        }} >Ver Personajes</button>

      {loading && <p style={{color: "#ffffff", fontSize: "30px"}}>Vienen volando...</p>}
      {error && <p>{error}</p>}

<div style={{ display: "flex", flexWrap: "wrap", gap: "15px",justifyContent: "center", padding: "20px"}}>
        {characters.map((char: Character) => ( 
          <Link 
            href={`/character/${char.id}`} 
            key={char.id} 
            style={{ textDecoration: 'none', color: 'inherit', width: "calc(20% - 15px)" }}
          >
            {/*cards*/}
            <div
              style={{
                border: "1px solid #29292e",
                backgroundColor: "#002f44",
                borderRadius: "9px",
                padding: "40px",
                textAlign: "center",
                height: "280px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center", 
                alignItems: "center",
                gap: "10px"
              }}
            >
              <h2>{char.name}</h2>
              <img 
                src={char.image}
                style={{ width: "100%", height: "150px", objectFit: "contain" }} 
              />
            </div>
          </Link>
        ))}
      </div>


{/*Paginación*/}
    <div style= {{display: "flex", 
    gap: "50px",
    position: "fixed",
    bottom: "20px",          
    left: 0,                
    right: 0,
    justifyContent: "center", 
    alignItems: "center"
    }}>
      
      <button
      style={{
        color: "#ffffff", 
        background: "#083655",
        border: "1px solid #29292e", 
        width: "170px", height: "50px", 
        borderRadius: "25px", 
        fontSize: "20px",
        }}
      disabled ={page === 1}
      onClick={()=>{
         const NewPage = page - 1

         if(NewPage >= 1){
          setPage(NewPage)
          getCharacters(NewPage)
         }
        }}

      > Anterior </button>

        <span style={{fontSize: "20px"}}> Pagina {page}    de   {totalpage} </span>

        <button
        style={{
        color: "#ffffff", 
        background: "#083655",
        border: "1px solid #29292e", 
        width: "170px", height: "50px", 
        borderRadius: "25px", 
        fontSize: "20px",
        }}
        disabled ={page === 6}
        onClick={()=>
        {
          const NewPage = page + 1
          if (NewPage <= 6 )
          setPage(NewPage)
          getCharacters(NewPage)
        }}>Siguiente</button>
    </div>



</div>
  );
}
