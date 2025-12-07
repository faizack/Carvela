import Home from "./Pages/Home";
import Rooms from "./Pages/Rooms";
import Dining from "./Pages/Dining";
import Experiences from "./Pages/Experiences";
import Weddings from "./Pages/Weddings";
import Events from "./Pages/Events";
import About from "./Pages/About";
import Gallery from "./Pages/Gallery";
import Offers from "./Pages/Offers";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/weddings" element={<Weddings />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/offers" element={<Offers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
