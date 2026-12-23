import { Routes, Route } from "react-router-dom";

import Anhat from "./pages/Anhat";
import Biznes from "./pages/Biznes";
import Mermasin from "./pages/Mermasin";
import Akntartayinvcharum from "./pages/Akntartayinvcharum";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Anhat />} />
      <Route path="/biznes" element={<Biznes />} />
      <Route path="/akntartayinvcharum" element={<Akntartayinvcharum />} />
      <Route path="/mermasin" element={<Mermasin />} />
      <Route path="/favorites" element={<Favorites />} />
    </Routes>
  );
}

export default App;