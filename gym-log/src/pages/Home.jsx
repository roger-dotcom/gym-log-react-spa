import { useEffect, useState } from "react";
import WorkoutCard from "../components/WorkoutCard";

export default function Home() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Nätverksfel");
        }
        return res.json();
      })
      .then((data) => {
        const mapped = data.map((item) => ({
          id: item.id,
          exercise: item.title,
        }));
        setWorkouts(mapped);
      })
      .catch((err) => {
        setError("Kunde inte hämta data");
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <h1>Gym Log</h1>

      {loading && <p>Laddar...</p>}
      {error && <p>{error}</p>}

      {workouts.map((w) => (
        <WorkoutCard key={w.id} exercise={w.exercise} />
      ))}
    </>
  );
}