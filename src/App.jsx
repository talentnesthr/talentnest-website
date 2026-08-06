import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Industries from "./pages/Industries";
import Contact from "./pages/Contact";

import "./App.css";
import logo from "./assets/01.jpg";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">

        <img
          src={logo}
          alt="TalentNest HR Solutions"
          className="logo"
        />

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/contact">Contact</Link>
        </div>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
        <h3>TalentNest HR Solutions</h3>
        <p>Where Talent Meets Opportunity</p>
        <p>© 2026 TalentNest HR Solutions. All Rights Reserved.</p>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/918488070777"
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>

    </BrowserRouter>
  );
}

export default App;