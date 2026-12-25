import { formatHeroDate } from '../../../utils/formatDate';
import styles from './DateInfo.module.css';

function DateInfo() {
  const { monthYear, weekday, day, suffix } = formatHeroDate(new Date());

  return (
    <p className={styles.date}>
      {monthYear}
      <br />
      {weekday}, {day}
      <sup>{suffix}</sup>
    </p>
  );
}

export default DateInfo;