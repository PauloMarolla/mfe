import { useCounterStore } from "../../store/counter";

export default function Button() {
  const increment = useCounterStore((s) => s.increment);

  return <button onClick={increment}>Remote Button count</button>;
}
