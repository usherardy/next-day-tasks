export const startOfDayIso = (d = new Date()) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();

export const isoForToday = () => startOfDayIso(new Date());

export const isoForTomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return startOfDayIso(d);
};
