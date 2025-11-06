import { useState } from "react";

function Cricket() {
  const [runs, setRuns] = useState(0);
  const [fours, setFours] = useState(0);
  const [sixes, setSixes] = useState(0);

  const addRun = () => setRuns(runs + 1);
  const addFour = () => {
    setRuns(runs + 4);
    setFours(fours + 1);
  };
  const addSix = () => {
    setRuns(runs + 6);
    setSixes(sixes + 1);
  };

  return (
    <div>
      <h3>Players: Sweden</h3>
      <p>Runs: {runs}</p>
      <p>Fours: {fours}</p>
      <p>Sixes: {sixes}</p>

      <button onClick={addRun}>Add Single</button>
      <button onClick={addFour}>Add Four</button>
      <button onClick={addSix}>Add Six</button>
    </div>
  );
}

export default Cricket;
