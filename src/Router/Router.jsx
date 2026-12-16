import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home/Home";
import MentionsLegales from "../Pages/MentionsLegales/MentionsLegales";
import PolitiqueConfidentialite from "../Pages/PolitiqueConfidentialite/PolitiqueConfidentialite";

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mentions-legales" element={<MentionsLegales />} />
      <Route
        path="/politique-de-confidentialite"
        element={<PolitiqueConfidentialite />}
      />
    </Routes>
  );
}

export default Router;
