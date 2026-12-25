const getDaySuffix = (day) => {
  if (day > 3 && day < 21) return 'th';

  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
};


export const formatHeroDate = (date) => {
  const day = date.getDate();

  return {
    monthYear: date.toLocaleString('en-US', { month: 'long', year: 'numeric' }),
    weekday: date.toLocaleString('en-US', { weekday: 'long' }),
    day,
    suffix: getDaySuffix(day),
  };
};