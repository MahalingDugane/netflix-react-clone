import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import TVShows from "./pages/TVShows";
import Movies from "./pages/Movies";
import MyList from "./pages/MyList";
import Login from "./pages/Login";
import Register from "./pages/Register";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* MOVIES */}
        <Route path="/movies" element={<Movies />} />

        {/* TV SHOWS */}
        <Route path="/tv-shows" element={<TVShows />} />

        {/* MY LIST */}
        <Route path="/my-list" element={<MyList />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
     <Footer /> 
    </div>
  );
}

export default App;