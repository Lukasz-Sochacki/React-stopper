import { useState } from 'react';
import styles from './App.module.scss';
import FormattedTime from './FormattedTime/FormattedTime';

const App = () => {
  const [actualTime, setActualTime] = useState(0);
  const [timer, setTimer] = useState(null);

  const start = () => {
    if (timer) return;
    const appTimer = setInterval(() => {
      setActualTime((prevTime) => prevTime + 10);
    }, 1);
    setTimer(appTimer);
  };
  const stop = () => {
    if (timer) {
      clearInterval(timer);
      setTimer(null);
    }
  };
  const reset = () => {
    if (!timer) {
      clearInterval(timer);
      setActualTime(0);
    }
  };

  return (
    <div>
      <FormattedTime time={actualTime} />
      <button onClick={start}>START</button>
      <button onClick={stop}>STOP</button>
      <button onClick={reset}>RESET</button>
    </div>
  );
};

export default App;
