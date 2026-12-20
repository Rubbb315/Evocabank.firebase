import { Routes, Route } from "react-router-dom";

import Anhat from "./pages/Anhat";
import Biznes from "./pages/Biznes";
import Mermasin from "./pages/Mermasin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Anhat />} />
      <Route path="/biznes" element={<Biznes />} />
      <Route path="/mermasin" element={<Mermasin />} />
    </Routes>
  );
}

export default App;