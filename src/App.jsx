import { useState } from "react";
import { Header } from "./components/Header";
import { Button } from "./components/button";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="My Vite + Tailwind App" />
      <div className="flex flex-col items-center mt-10">
        <p className="mb-4">Count: {count}</p>
        <Button label="Increment" onClick={() => setCount(count + 1)} />
      </div>
    </div>
  );
}
