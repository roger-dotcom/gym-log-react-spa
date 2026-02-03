import { useState } from "react";
import WorkoutCard from "../components/WorkoutCard";
import { useNavigate } from "react-router-dom";

export default function Add() {
  const navigate = useNavigate();

  const [exercise, setExercise] = useState("");
  const [list, setList] = useState([
    { id: 1, exercise: "Bänkpress" },
    { id: 2, exercise: "Knäböj" },
  ]);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (exercise.trim() === "") {
      setError("Skriv en övning först.");
      return;
    }

    const newWorkout = {
      id: Date.now(),
      exercise: exercise.trim(),
    };

    setList((prev) => [newWorkout, ...prev]);
    setExercise("");
    setError("");
  }

  return (
    <>
      <h1>Lägg till övning</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Övning:
          <input
            type="text"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            placeholder="t.ex. Marklyft"
          />
        </label>

        <button type="submit">Spara</button>
      </form>

      {error && <p>{error}</p>}

      <h2>Mina övningar</h2>
      {list.map((w) => (
        <WorkoutCard key={w.id} exercise={w.exercise} />
      ))}

      <button onClick={() => navigate("/")}>Tillbaka</button>
    </>
  );
}
