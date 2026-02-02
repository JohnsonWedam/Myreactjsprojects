export default function Counter() {
  const [counter, setCounter] = useState(0);
  return;
  <div>
    <h1>{counter}</h1>
    <button onClick={setCounter(counter++)}>Add</button>
  </div>;
}
