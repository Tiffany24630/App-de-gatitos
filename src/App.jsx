import { useState } from "react";
import { Home } from "./components/Home";
import { CatView } from "./components/CatView";

function App() {
  const [view, setView] = useState("home");
  const [reload, setReload] = useState(0);

  const start = () => {
    setView("cat");
    setReload(prev => prev + 1);
  };

  const back = () => {
    setReload(prev => prev + 1);
    setView("cat");
  };

  return (
    <>
      {view === "home" && <Home onStart={start} />}
      {view === "cat" && <CatView onBack={back} reload={reload} />}
    </>
  );
}

export default App;