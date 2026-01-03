import { useNavigate } from "react-router-dom";
import { getExerciseImage } from "../utils/exerciseImages";

const ExerciseCard = ({ exercise }) => {
  const navigate = useNavigate();

  const image = getExerciseImage(
    exercise.name,
    exercise.bodyPart
  );

  return (
    <div
      onClick={() => navigate(`/exercise/${exercise.id}`)}
      className="bg-gray-900 hover:bg-gray-800 transition rounded-xl overflow-hidden cursor-pointer"
    >
      <div className="h-44 w-full">
        <img
          src={image}
          alt={exercise.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 capitalize">
          {exercise.name}
        </h3>

        <p className="text-gray-400 text-sm capitalize">
          {exercise.bodyPart}
        </p>

        <p className="text-gray-500 text-xs capitalize">
          {exercise.equipment}
        </p>
      </div>
    </div>
  );
};

export default ExerciseCard;
