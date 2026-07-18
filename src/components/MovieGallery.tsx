
"use client";

import { useState } from "react";
import { JSX } from "react/jsx-runtime";


export interface Movie {
  id: number;
  titulo: string;
  anio: number;
  director: string;
  sinopsis: string;
  calificacion: number;
  imagen: string;
}

export interface ModalProps {
  movie: Movie;
  onClose: () => void;
}


const moviesList: Movie[] = [
  {
    id: 1,
    titulo: "Scarface",
    anio: 1983,
    director: "Brian De Palma",
    sinopsis: "En 1980, el refugiado cubano Tony Montana llega a Miami con las manos vacías pero lleno de ambición. Con astucia y una violencia despiadada, Montana asciende rápidamente hasta apoderarse de un imperio multimillonario del narcotráfico. Sin embargo, su extrema paranoia, adicciones y obsesión por el poder terminarán por consumir su imperio y desencadenar una legendaria y trágica caída.",
    calificacion: 8.3,
    imagen: "https://m.media-amazon.com/images/M/MV5BNjdjNGQ4NDEtNTEwYS00MTgxLTliYzQtYzE2ZDRiZjFhZmNlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX500.jpg"
  },
  {
    id: 2,
    titulo: "Pulp Fiction",
    anio: 1994,
    director: "Quentin Tarantino",
    sinopsis: "Una obra maestra no lineal cargada de humor negro y diálogos memorables. La trama entrelaza los destinos de dos asesinos a sueldo con crisis filosóficas, la carismática esposa de un peligroso jefe mafioso, un boxeador acorralado que se niega a perder una pelea amañada y una pareja de atracadores novatos que decide asaltar una cafetería en Los Ángeles.",
    calificacion: 8.9,
    imagen: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX500.jpg"
  },
  {
    id: 3,
    titulo: "The Godfather",
    anio: 1972,
    director: "Francis Ford Coppola",
    sinopsis: "La majestuosa crónica familiar de la dinastía de los Corleone y su lucha por mantener el control en el crimen ganado de Nueva York. La historia sigue la transición de poder del anciano Don Vito Corleone a su reacio hijo Michael, un héroe de guerra que se verá arrastrado inevitablemente al despiadado mundo de la mafia para salvaguardar el honor de su familia.",
    calificacion: 9.2,
    imagen: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX500.jpg"
  },
  {
    id: 4,
    titulo: "The Dark Knight",
    anio: 2008,
    director: "Christopher Nolan",
    sinopsis: "Con la ayuda del teniente Jim Gordon y el fiscal de distrito Harvey Dent, Batman se propone desmantelar de forma definitiva las organizaciones criminales de Gotham. Sin embargo, su cruzada se ve amenazada por la aparición del Joker, un genio criminal psicópata y anarquista que sumerge a la ciudad en el caos absoluto y empuja al Caballero de la Noche al límite entre el heroísmo y el vigilantismo.",
    calificacion: 9.0,
    imagen: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX500.jpg"
  },
  {
    id: 5,
    titulo: "Léon: The Professional",
    anio: 1994,
    director: "Luc Besson",
    sinopsis: "Léon, un asesino a sueldo solitario e implacable en Nueva York, se convierte inesperadamente en el protector de Mathilda, una niña de doce años cuya familia ha sido asesinada por agentes antidrogas corruptos. Entre ellos surge una inusual y emotiva relación mientras ella aprende su oficio para vengarse.",
    calificacion: 8.5,
    imagen: "https://m.media-amazon.com/images/M/MV5BZDAwYTlhMDEtNTg0OS00NDY2LWJjOWItNWY3YTZkM2UxYzUzXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX500.jpg"
  },
  {
    id: 6,
    titulo: "El Quinto Elemento",
    anio: 1997,
    director: "Luc Besson",
    sinopsis: "En el colorido siglo XXIII, un taxista de Nueva York y ex-comandante de las fuerzas especiales, Korben Dallas, se encuentra involuntariamente con la clave para salvar al planeta Tierra de una fuerza cósmica destructiva: una enigmática mujer de cabello naranja que resulta ser el Quinto Elemento.",
    calificacion: 7.6,
    imagen: "https://upload.wikimedia.org/wikipedia/en/3/35/The_Fifth_Element_%281997%29_poster.jpg"
  },
  {
    id: 7,
    titulo: "Cobra",
    anio: 1986,
    director: "George P. Cosmatos",
    sinopsis: "El rudo teniente de policía Marion 'Cobra' Cobretti, miembro de la división de crímenes extremos de Los Ángeles, se enfrenta a una sanguinaria secta criminal que aterroriza la ciudad. Cobretti deberá proteger a la única testigo superviviente de un letal ataque nocturno.",
    calificacion: 5.8,
    imagen: "https://upload.wikimedia.org/wikipedia/en/b/bf/Cobra_movie_poster.jpg"
  }
];


const MovieModal = ({ movie, onClose }: ModalProps): JSX.Element => {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 31, 63, 0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          overflow: 'hidden',
          maxWidth: '650px',
          width: '100%',
          boxShadow: '0 12px 36px rgba(0, 31, 95, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          border: '1px solid rgba(0, 63, 127, 0.15)',
          maxHeight: '90vh',
        }}
      >
        { }
        <button
          onClick={onClose}
          aria-label="Cerrar modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 2px 10px rgba(0, 31, 63, 0.2)',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '1.2rem',
            color: '#001f3f',
            fontWeight: 'bold',
            zIndex: 10,
            transition: 'background-color 0.2s',
          }}
        >
          ✕
        </button>

        { }
        <div style={{ display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          { }
          <div style={{ position: 'relative', height: '260px', width: '100%' }}>
            <img
              src={movie.imagen}
              alt={movie.titulo}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            { }
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, rgba(0, 31, 63, 0.1), rgba(0, 31, 63, 0.85))',
              }}
            />
            { }
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '20px',
                right: '20px',
              }}
            >
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                {movie.titulo}
              </h2>
              <p style={{ color: '#e6f1fb', margin: '4px 0 0 0', fontSize: '1rem', fontWeight: 600 }}>
                Año: {movie.anio}
              </p>
            </div>
          </div>

          { }
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              { }
              <div>
                <span style={{ fontSize: '0.85rem', color: '#5a6a7e', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                  Director
                </span>
                <p style={{ fontSize: '1.1rem', color: '#001f3f', margin: 0, fontWeight: 700 }}>
                  {movie.director}
                </p>
              </div>

              { }
              <div
                style={{
                  background: 'linear-gradient(135deg, #003f7f, #001f3f)',
                  color: '#ffffff',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 2px 6px rgba(0, 63, 127, 0.2)',
                }}
              >
                ★ {movie.calificacion.toFixed(1)} / 10
              </div>
            </div>

            <hr style={{ border: 0, borderTop: '1px solid #e2e8f0' }} />

            {/* Sinopsis */}
            <div>
              <h4 style={{ color: '#001f3f', fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>
                Sinopsis
              </h4>
              <p style={{ color: '#334155', fontSize: '0.98rem', lineHeight: '1.6', margin: 0 }}>
                {movie.sinopsis}
              </p>
            </div>

            {/* Botón Cerrar en el pie */}
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={onClose}
                style={{
                  padding: '10px 24px',
                  background: '#003f7f',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(0, 63, 127, 0.25)',
                  transition: 'background-color 0.2s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#002f5f')}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#003f7f')}
              >
                Cerrar Detalles
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default function MovieGallery(): JSX.Element {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);

  return (
    <div style={{ width: '100%', margin: '0 auto', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Título de la Sección */}
      <div style={{ borderBottom: '3px solid #003f7f', paddingBottom: '12px', marginBottom: '28px' }}>
        <h2 style={{ color: '#ffffffff', fontSize: '1.75rem', fontWeight: 800, margin: 0 }}>
          Galería de Películas
        </h2>
        <p style={{ color: '#5a6a7e', fontSize: '0.95rem', margin: '4px 0 0 0' }}>
          Selecciona una película clásica para ver su información y sinopsis completa.
        </p>
      </div>

      { }
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '24px',
        }}
      >
        {moviesList.map((movie: Movie) => {
          const isHovered = hoveredCardId === movie.id;
          return (
            <div
              key={movie.id}
              onClick={() => setSelectedMovie(movie)}
              onMouseEnter={() => setHoveredCardId(movie.id)}
              onMouseLeave={() => setHoveredCardId(null)}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isHovered
                  ? '0 10px 22px rgba(0, 31, 63, 0.16)'
                  : '0 4px 10px rgba(0, 31, 63, 0.06)',
                transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                transition: 'transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
              }}
            >
              {/* Imagen del Poster */}
              <div style={{ height: '300px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={movie.imagen}
                  alt={movie.titulo}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                    transition: 'transform 0.4s ease',
                  }}
                />
              </div>

              {/* Información Básica */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#001f3f', fontWeight: 700 }}>
                    {movie.titulo}
                  </h3>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.88rem', color: '#5a6a7e', fontWeight: 500 }}>
                    Año: {movie.anio}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMovie(movie);
                  }}
                  style={{
                    width: '100%',
                    marginTop: '12px',
                    padding: '8px',
                    background: isHovered ? '#001f3f' : '#003f7f',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    transition: 'background-color 0.2s',
                  }}
                >
                  Ver Detalles
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Renderizado Condicional del Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
