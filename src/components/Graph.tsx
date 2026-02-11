import React, { useState } from "react";

const genYearData = () => {
  return Array.from({length:365}, () => Math.floor(Math.random() * 13));
}

const getColor = (contributions: number) => {
  if (contributions > 8) return "bg-blue-600";
  if (contributions > 5) return "bg-blue-500";
  if (contributions > 2) return "bg-blue-400";
  if (contributions > 0) return "bg-blue-300";
  return "bg-gray-300";
};

const Graph: React.FC = () => {
  const [contributions, setContributions] = useState(genYearData());

  const handleBoxClick = (index: number) => {
    const newContributions = [...contributions];
    if (newContributions[index] < 12) {
      newContributions[index]++;
    }
    setContributions(newContributions);
  };

  const weeks = [];
  for(let i = 0;i<contributions.length;i+=7) {
    weeks.push(contributions.slice(i, i+7));
  }

  return (
    <div className="p-4 space-y-4">
      {/* title and btn */}
      <div className="bg-white flex justify-between items-center">
        {/* this has to be editable */}
        <h1 className="text-2xl">Graph</h1>
        <button className="px-3 py-2 bg-blue-500 text-white rounded-md">
          Button
        </button>
      </div>

      {/* Graph */}
      <div className="flex gap-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((contrib, dayIndex) => {
              const actualIndex = weekIndex * 7 + dayIndex;
              return (
                <div
                  key={dayIndex}
                  onClick={() => handleBoxClick(actualIndex)}
                  className={`w-3 h-3 rounded-sm cursor-pointer ${getColor(contrib)}`}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* info */}
      <div className="bg-gray-500 p-4 rounded-md">
        <p>info or details about the graph can go here</p>
      </div>
    </div>
  );
};

export default Graph;