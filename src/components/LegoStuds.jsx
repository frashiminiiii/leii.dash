import React from "react";

const LegoStuds = ({ colorClass = "opacity-20" }) => (
  <div className={`flex gap-3 mb-1 px-4 ${colorClass}`}>
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div
        key={i}
        className="w-3.5 h-3.5 rounded-full bg-black shadow-[inset_0_-2px_0_rgba(0,0,0,0.3)]"
      />
    ))}
  </div>
);

export default LegoStuds;
