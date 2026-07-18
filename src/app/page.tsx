import MovieGallery from "../components/MovieGallery";

export default function Home() {
  return (
    <main
      style={{
        backgroundColor: '#021229ff',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 20px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '960px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1
            style={{
              fontSize: '2.2rem',
              fontWeight: 800,
              color: '#f7f7f7ff',
              margin: '0 0 8px 0',
            }}
          >
            Galería de Películas
          </h1>
          <p
            style={{
              fontSize: '1.05rem',
              color: '#cececeff',
              margin: 0,
            }}
          >
            Ejercicio Complementario 1
          </p>
        </div>

        <MovieGallery />
      </div>
    </main>
  );
}

