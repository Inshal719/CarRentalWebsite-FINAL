import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";  // IMPORT THIS

import Home from "./pages/home/page";
import Services from "./pages/services/page";
import Contact from "./pages/contact/page";
import Login from "./pages/login/page";
import Dashboard from "./pages/dashboard/page";
import Signup from "./pages/signup/page";
import About from "./pages/about/page";
import Cart from "./pages/cart/page";
import Reviews from "./pages/reviews/page";
import Profile from "./pages/profile/page";

function App() {
  return (
    <ThemeProvider>  
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;