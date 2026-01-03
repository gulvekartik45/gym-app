import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchExerciseById } from "../services/exerciseApi";
import { useFavorites } from "../context/FavoritesContext";
import { useRoutines } from "../context/RoutineContext";
import { getExerciseImage } from "../utils/exerciseImages";

const ExerciseDetail = () => {
  const { id } = useParams();
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const { addRoutine } = useRoutines();

  const [exercise, setExercise] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadExercise = async () => {
      try {
        const data = await fetchExerciseById(id);
        setExercise(data);
      } finally {
        setLoading(false);
      }
    };

    loadExercise();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Loading exercise...
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Exercise not found
      </div>
    );
  }

  const isFavorite = favorites.some(
    (item) => item.id === exercise.id
  );

  const image = getExerciseImage(
    exercise.name,
    exercise.bodyPart
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        <img
          src={image}
          alt={exercise.name}
          className="rounded-xl w-full h-96 object-cover"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4 capitalize">
            {exercise.name}
          </h1>

          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-green-500 text-black px-4 py-1 rounded-full text-sm capitalize">
              {exercise.target}
            </span>

            <span className="bg-gray-800 px-4 py-1 rounded-full text-sm capitalize">
              {exercise.bodyPart}
            </span>

            <span className="bg-gray-700 px-4 py-1 rounded-full text-sm capitalize">
              {exercise.equipment}
            </span>
          </div>

          <p className="text-gray-400 mb-8">
            Perform this exercise with proper form and controlled movement
            to maximize muscle activation and reduce injury risk.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() =>
                isFavorite
                  ? removeFavorite(exercise.id)
                  : addFavorite(exercise)
              }
              className={`px-6 py-3 rounded-xl font-semibold transition ${
                isFavorite
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {isFavorite ? "Remove Favorite" : "Add to Favorites"}
            </button>

            <button
              onClick={() =>
                addRoutine({
                  id: Date.now(),
                  name: "My Workout",
                  exercises: [
                    {
                      id: exercise.id,
                      name: exercise.name,
                      sets: 3,
                      reps: 12,
                    },
                  ],
                })
              }
              className="px-6 py-3 rounded-xl font-semibold bg-green-500 hover:bg-green-600 text-black"
            >
              Add to Workout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseDetail;
