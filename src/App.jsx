import { Routes, Route } from "react-router-dom";

import Anhat from "./pages/Anhat";
import Biznes from "./pages/Biznes";
import Mermasin from "./pages/Mermasin";
import Akntartayinvcharum from "./pages/Akntartayinvcharum";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Anhat />} />
      <Route path="/biznes" element={<Biznes />} />
      <Route path="/akntartayinvcharum" element={<Akntartayinvcharum />} />
      <Route path="/mermasin" element={<Mermasin />} />
    </Routes>
  );
}

export default App;