import { useState } from "react";

export default function useCounter({
  initial = 0,
  step = 1,
  min = -Infinity,
  max = Infinity,
} = {}) {
  const clamp = (value) => Math.min(max, Math.max(min, value));

  const [count, setCount] = useState(() => clamp(initial));

  const increment = () => setCount((prev) => clamp(prev + step));
  const decrement = () => setCount((prev) => clamp(prev - step));
  const reset = () => setCount(clamp(initial));
  const set = (value) => setCount(clamp(value));

  return {
    count,
    increment,
    decrement,
    reset,
    set,
    isMin: count <= min,
    isMax: count >= max,
  };
}
