import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchFilters from "../components/SearchFilters";
import ExerciseCard from "../components/ExerciseCard";
import ExerciseSkeleton from "../components/ExerciseSkeleton";
import { fetchExercises } from "../services/exerciseApi";

const BrowseExercises = () => {
  const [exercises, setExercises] = useState([]);
  const [search, setSearch] = useState("");
  const [bodyPart, setBodyPart] = useState("");
  const [equipment, setEquipment] = useState("");
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const loadExercises = async () => {
      try {
        const data = await fetchExercises();
        setExercises(data);
      } finally {
        setLoading(false);
      }
    };
    loadExercises();
  }, []);

  useEffect(() => {
    const searchFromUrl = searchParams.get("search");
    if (searchFromUrl) {
      setSearch(searchFromUrl);
    }
  }, [searchParams]);

  const filteredExercises = exercises.filter((ex) => {
    const matchBodyPart =
      !bodyPart ||
      (bodyPart === "legs"
        ? ex.bodyPart === "upper legs" ||
          ex.bodyPart === "lower legs"
        : ex.bodyPart === bodyPart);

    const matchEquipment =
      !equipment || ex.equipment === equipment;

    const matchSearch = ex.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchBodyPart && matchEquipment && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Browse Exercises
        </h1>

        <SearchFilters
          search={search}
          setSearch={setSearch}
          bodyPart={bodyPart}
          setBodyPart={setBodyPart}
          equipment={equipment}
          setEquipment={setEquipment}
        />

        {/* 🔥 SKELETON LOADING */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ExerciseSkeleton key={i} />
            ))}
          </div>
        ) : filteredExercises.length === 0 ? (
          <p className="text-gray-400">
            No exercises found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {filteredExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseExercises;
