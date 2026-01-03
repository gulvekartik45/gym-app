import { createContext, useContext, useEffect, useState } from "react";

const RoutineContext = createContext();

export const RoutineProvider = ({ children }) => {
  const [routines, setRoutines] = useState(() => {
    const stored = localStorage.getItem("routines");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("routines", JSON.stringify(routines));
  }, [routines]);

  const addRoutine = (routine) => {
    setRoutines((prev) => [...prev, routine]);
  };

  return (
    <RoutineContext.Provider value={{ routines, addRoutine }}>
      {children}
    </RoutineContext.Provider>
  );
};

export const useRoutines = () => useContext(RoutineContext);
