import { useEffect, useState } from "react";
import { getDate, getDay, getTime } from "../utils/helper";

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
    <div className="flex items-center gap-3 text-sm text-gray-600">
      <div className="flex items-center gap-2">
        <span className="text-lg">📅</span>
        <span className="font-medium">{date}</span>
      </div>
      <span className="text-gray-300">•</span>
      <div className="flex items-center gap-2">
        <span className="text-lg">🕐</span>
        <span className="font-medium">{time}</span>
      </div>
      <span className="text-gray-300">•</span>
      <span className="font-medium text-indigo-600">{day}</span>
    </div>
  );
};

export default Clock;
