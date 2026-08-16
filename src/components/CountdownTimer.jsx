import { useEffect, useState } from 'react';

function diff() {
  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(23, 59, 59, 999);
  const ms = Math.max(0, target - new Date());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    mins: Math.floor((ms / 60000) % 60),
    secs: Math.floor((ms / 1000) % 60)
  };
}

export default function CountdownTimer() {
  const [time, setTime] = useState(diff());
  useEffect(() => {
    const id = setInterval(() => setTime(diff()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="countdown">
      {Object.entries(time).map(([key, value]) => (
        <div key={key}><strong>{String(value).padStart(2, '0')}</strong><span>{key}</span></div>
      ))}
    </div>
  );
}
