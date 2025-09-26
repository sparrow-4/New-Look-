import React from "react";
import { getRandomBG } from "../../utils";

const TableCard = ({ id, name, status, initials }) => {
  return (
    <div className="w-[300px] bg-[#262626] hover:bg-[#383838] rounded-lg p-4 gap-4">
      <div className="flex items-center justify-between px-2 cursor-pointer">
        <h1 className="text-[#f5f5f5] text-lg font-semibold">{name}</h1>
        <p
          className={`${
            status === "Available"
              ? "text-green-600 bg-[#2e4a40]"
              : "text-red-600 bg-[#4a2e2e]"
          } px-2 py-1 rounded-lg`}
        >
          {status}
        </p>
      </div>
      <div className="flex items-center justify-center my-5">
        <h1
          className="text-[#f5f5f5] text-2xl rounded-full p-4"
          style={{ backgroundColor: getRandomBG() }}
        >
          {initials}
        </h1>
      </div>
    </div>
  );
};

export default TableCard;
