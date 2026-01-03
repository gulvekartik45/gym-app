import { api } from "./api";

export const fetchExercises = async () => {
  const res = await api.get("/exercises");
  return res.data;
};

export const fetchExerciseById = async (id) => {
  const res = await api.get(`/exercises/exercise/${id}`);
  return res.data;
};
