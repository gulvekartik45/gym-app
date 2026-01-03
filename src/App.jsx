import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import BrowseExercises from "./pages/BrowseExercises";
import ExerciseDetail from "./pages/ExerciseDetail";
import Favorites from "./pages/Favorites";
import Routines from "./pages/Routines";

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exercises" element={<BrowseExercises />} />
        <Route path="/exercise/:id" element={<ExerciseDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/routines" element={<Routines />} />
      </Routes>
    </div>
  );
}

export default App;
