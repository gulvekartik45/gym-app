import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ExerciseCard from "../components/ExerciseCard";

import chest from "../assets/chest.jpg";
import back from "../assets/back.jpg";
import legs from "../assets/legs.jpg";
import shoulders from "../assets/shoulders.jpg";
import arms from "../assets/arms.jpg";
import core from "../assets/core.jpg";

const Home = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const featuredExercises = [
    {
      id: "0001",
      name: "Push Up",
      bodyPart: "chest",
      equipment: "body weight",
    },
    {
      id: "0002",
      name: "Pull Up",
      bodyPart: "back",
      equipment: "body weight",
    },
    {
      id: "0003",
      name: "Squat",
      bodyPart: "upper legs",
      equipment: "body weight",
    },
    {
      id: "0004",
      name: "Shoulder Press",
      bodyPart: "shoulders",
      equipment: "dumbbell",
    },
  ];

  return (
    <div className="bg-gray-950 text-white px-6 py-10">
      {/* HERO SECTION */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Build Your Perfect Workout
        </h1>
        <p className="text-gray-400 mb-8">
          Discover exercises, create routines, and track your fitness journey
        </p>

        <div className="flex justify-center gap-3 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search exercises..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg text-black"
          />
          <button
            onClick={() =>
              navigate(`/exercises?search=${query}`)
            }
            className="bg-green-500 hover:bg-green-600 px-6 rounded-lg font-semibold text-black"
          >
            Explore
          </button>
        </div>
      </div>

      {/* POPULAR MUSCLE GROUPS */}
      <div className="max-w-6xl mx-auto mb-16">
        <h2 className="text-2xl font-bold mb-6">
          Popular Muscle Groups
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            { name: "Chest", img: chest },
            { name: "Back", img: back },
            { name: "Legs", img: legs },
            { name: "Shoulders", img: shoulders },
            { name: "Arms", img: arms },
            { name: "Core", img: core },
          ].map((item) => (
            <div
              key={item.name}
              onClick={() =>
                navigate(`/exercises?search=${item.name.toLowerCase()}`)
              }
              className="relative h-28 rounded-xl overflow-hidden cursor-pointer group"
            >
              <img
                src={item.img}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED EXERCISES */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">
          Featured Exercises
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredExercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
