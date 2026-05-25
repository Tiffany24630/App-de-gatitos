import { useFetch } from "../hooks/useFetch";

export const CatView = ({ onBack, reload }) => {
  const { data: catImg, loading: loadingImg } = useFetch(
    "https://api.thecatapi.com/v1/images/search?order=RAND",
    reload
  );

  const { data: factData, loading: loadingFact } = useFetch(
    "https://catfact.ninja/fact",
    reload
  );

  if (loadingImg || loadingFact) return <p>Cargando...</p>;

  return (
    <div className="container">
      <h2>Nuevo Gato Random</h2>

      {catImg && (
        <img
          src={catImg[0]?.url}
          alt="Gato"
          className="cat-img"
        />
      )}

      {factData && <p className="fact">{factData.fact}</p>}

      <button className="btn" onClick={onBack}>Otro gato</button>
    </div>
  );
};