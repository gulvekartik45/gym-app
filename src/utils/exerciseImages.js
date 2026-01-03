import arms from "../assets/arms.jpg";
import back from "../assets/back.jpg";
import chest from "../assets/chest.jpg";
import legs from "../assets/legs.jpg";
import shoulders from "../assets/shoulders.jpg";
import core from "../assets/core.jpg";
import cardio from "../assets/cardio.jpg";
import def from "../assets/default.jpg";

export const getExerciseImage = (name = "", bodyPart = "") => {
  const n = name.toLowerCase();

  // 🔥 NAME based matching (highest priority)
  if (n.includes("squat") || n.includes("lunge") || n.includes("leg")) {
    return legs;
  }

  if (n.includes("bench") || n.includes("press") || n.includes("push")) {
    return chest;
  }

  if (n.includes("pull") || n.includes("row") || n.includes("lat")) {
    return back;
  }

  if (n.includes("curl") || n.includes("extension")) {
    return arms;
  }

  if (n.includes("shoulder") || n.includes("raise")) {
    return shoulders;
  }

  if (
    n.includes("sit-up") ||
    n.includes("crunch") ||
    n.includes("abs") ||
    n.includes("waist")
  ) {
    return core;
  }

  if (n.includes("jump") || n.includes("run") || n.includes("bike")) {
    return cardio;
  }

  // 🟡 BODY PART fallback
  switch (bodyPart) {
    case "chest":
      return chest;
    case "back":
      return back;
    case "upper arms":
    case "lower arms":
      return arms;
    case "upper legs":
    case "lower legs":
      return legs;
    case "shoulders":
      return shoulders;
    case "waist":
      return core;
    case "cardio":
      return cardio;
    default:
      return def;
  }
};
