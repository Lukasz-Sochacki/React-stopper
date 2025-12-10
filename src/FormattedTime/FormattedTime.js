import styles from './FormattedTime.module.scss';

const FormattedTime = (props) => {
  const time = props.time;

  const formatTime = (ms) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    ms %= 1000 * 60 * 60;

    const minutes = Math.floor(ms / (1000 * 60));
    ms %= 1000 * 60;

    const seconds = Math.floor(ms / 1000);
    const milliseconds = ms % 1000;

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    const formattedMilliseconds = String(milliseconds).padStart(3, '0');

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}:${formattedMilliseconds}`;
  };

  return <div className={styles.stopper}>{formatTime(time)}</div>;
};

export default FormattedTime;
