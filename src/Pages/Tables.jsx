import React, { useState } from "react";
import BottomNav from "./BottomNav";
import BackButton from "../components/shared/BackButton";
import TableCard from "../components/Tables/TableCard";
import { tables } from ".";

const Tables = () => {
  const [status, setStatus] = useState("all");
  return (
    <section className="bg-[#1f1f1f] h-[calc(101.2vh-5rem)] overflow-hidden ">
      <div className="flex justify-between px-6 py-4  ">
        <div className="flex items-center gap-4">
          <BackButton />
          <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
            Table
          </h1>
        </div>
        <div className="flex items-center justify-around gap-4">
          <button
            onClick={() => setStatus("all")}
            className={`text-[#ababab] text-lg ${
              status === "all" ? "bg-[#383838]" : ""
            } rounded-lg px-5 py-2 font-semibold`}
          >
            All
          </button>
          <button
            onClick={() => setStatus("booked")}
            className={`text-[#ababab] text-lg ${
              status === "booked" ? "bg-[#383838]" : ""
            } rounded-lg px-5 py-2 font-semibold`}
          >
            Booked
          </button>
        </div>
        </div>
      <div className="  flex flex-wrap justify-center  gap-6 overflow-y-scroll scrollbar-hide h-[calc(100vh-5rem-8rem)] px-6 py-6">
       {

         tables.map((table) => (
            <TableCard
              key={table.id}
              name={table.id}
              status={table.status}
              initials={table.initial}
            />
         ))
       }
       
      </div>
      <BottomNav />
    </section>
  );
};

export default Tables;
