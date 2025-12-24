export const getDate = (ms: number) => {
  const d = new Date(ms);

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
};

export const getTime = (ms: number) => {
  const d = new Date(ms);

  const time = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${time}`;
};

export const getDay = (ms: number) => {
  const d = new Date(ms);

  return d.toLocaleDateString("en-GB", {
    weekday: "long",
  });
};
