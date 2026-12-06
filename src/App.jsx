import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Impact from "./pages/Impact";
import ScrollToTop from "./components/ScrollToTop";



function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Navbar />

      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/technology" element={<h1>Our Technology</h1>} /> */}
        <Route path="/impact" element={<Impact />} />
        <Route path="/partnerships" element={<h1>Partnerships Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;