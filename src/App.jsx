import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import useTimer from "./commponents/useHooks/useTimer";
import usePrevious from "./commponents/useHooks/usePrevies";
import useRequest from "./commponents/useHooks/useRequest";
function generateName() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("name");
    }, 5000);
  });
}

function App() {
  const [count, setCount] = useState(0);
  // const { countState, pause, reUse } = useTimer(100, 1000);
  console.log("count", count);
  const { data, loading, run, error } = useRequest(generateName, {
    a: 1,
  });
  useEffect(() => {
    run({
      a: 11,
    });
  }, []);
  const prevStte = usePrevious(count, (pre, next) => {
    console.log("pre", pre);
    console.log("next", next);
    if (pre === next) return true;
    return false;
  });
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      {/* <h1>{countState}</h1> */}
      {/* <button onClick={() => pause()}>暂停</button>
      <button onClick={() => reUse(500)}>回复</button> */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
