export const Home = ({ onStart }) => {
  return (
    <div className="container">
      <h1>App Gatitos</h1>
      <button className="btn" onClick={onStart}>
        Ver gatito
      </button>
    </div>
  );
};