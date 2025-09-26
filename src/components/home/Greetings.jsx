import React, { useEffect, useState } from "react";

const Greetings = () => {
  const [dateTime, setDateTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    return `${months[date.getMonth()]} ${String(date.getDate()).padStart(
      2,
      "0"
    )}, ${date.getFullYear()}`;
  };

  const formatTime = (date) => { 
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // convert 0 -> 12 for midnight
    return `${hours}:${minutes}:${seconds} ${ampm}`;
  };

  return (
    <div className="flex justify-between items-center px-8 mt-5">
      <div>
        <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
          Good Morning, Razii
        </h1>
        <p className="text-[#ababab] text-xs">
          give your best services for customers😎
        </p>
      </div>
      <div>
        <h1 className="text-[#f5f5f5] text-3xl font-semibold tracking-wide w-[]130px">{formatTime(dateTime)}</h1>
        <p className="text-[#ababab] text-xs">{formatDate(dateTime)}</p>
      </div>
    </div>
  );
};

export default Greetings;
