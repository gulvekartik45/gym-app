import { useRoutines } from "../context/RoutineContext";

const Routines = () => {
  const { routines } = useRoutines();

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          My Workout Routines
        </h1>

        {routines.length === 0 ? (
          <p className="text-gray-400">
            No routines created yet
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {routines.map((routine) => (
              <div
                key={routine.id}
                className="bg-gray-900 rounded-xl p-6"
              >
                <h2 className="text-xl font-semibold mb-4">
                  {routine.name}
                </h2>

                <ul className="space-y-2">
                  {routine.exercises.map((ex, i) => (
                    <li
                      key={i}
                      className="text-gray-400 text-sm"
                    >
                      {ex.name} — {ex.sets} x {ex.reps}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Routines;
