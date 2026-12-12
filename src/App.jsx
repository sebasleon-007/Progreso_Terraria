import React, { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";
import ArmorDetail from "./pages/ArmorDetail.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";
import { character } from "./data/character.js";
import "./styles/global.css";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const updateRoute = () => setHash(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  if (hash === "#progreso") return <ProgressPage />;

  const armorSlug = hash.match(/^#armadura\/(.+)$/)?.[1];
  const armor = character.classes.find((item) => item.slug === armorSlug);

  return armor ? <ArmorDetail armor={armor} /> : <Home />;
}