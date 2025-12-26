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

export const getDuration = (startTime: string, endTime: string): string => {
  const startTimeUnixMs = new Date(startTime).getTime();
  const endTimeUnixMs = new Date(endTime).getTime();

  const diff = endTimeUnixMs - startTimeUnixMs;
  console.log("diff: ", diff);

  if (diff < 1800000) {
    return `Duration cannot be less then 30 Minutes`;
  }

  const minutes = Math.floor(diff / 60000);

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0) {
    return mins > 0 ? `${hours} Hours ${mins} Minutes` : `${hours} Hours`;
  }

  return `${mins} Minutes`;
};
