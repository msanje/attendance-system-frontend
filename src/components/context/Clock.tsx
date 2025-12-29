import { useEffect, useState } from "react";
import { getDate, getDay, getTime } from "../../utils/helper";

const Clock = () => {
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now();

      const t = getTime(now);
      const d = getDate(now);
      const day = getDay(now);

      setTime(t);
      setDate(d);
      setDay(day);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex gap-2 text-sm text-black">
      <span>
        {date} {time}
      </span>
      <span>{day}</span>
    </div>
  );
};

export default Clock;
