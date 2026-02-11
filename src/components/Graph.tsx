import React, { useState } from "react";

const initialContributions = [
  5, 0, 3, 8, 10, 6, 2, 1, 0, 0, 5, 12, 0, 3, 9, 4, 7, 2, 1, 0, 5, 4, 8, 1, 0, 3, 9, 7, 2, 10,
];

const getColor = (contributions: number) => {
  if (contributions > 8) return "bg-blue-600";
  if (contributions > 5) return "bg-blue-500";
  if (contributions > 2) return "bg-blue-400";
  if (contributions > 0) return "bg-blue-300";
  return "bg-gray-300";
};

const Graph: React.FC = () => {
  const [contributions, setContributions] = useState(initialContributions);

  const handleBoxClick = (index: number) => {
    const newContributions = [...contributions];
    if (newContributions[index] < 12) {
      newContributions[index]++;
    }
    setContributions(newContributions);
  };

  return (
    <div className="p-4 space-y-4">
      {/* title and btn */}
      <div className="bg-white flex justify-between items-center">
        {/* this has to be editable */}
        <h1 className="text-2xl font-bold">Graph</h1>
        <button className="px-3 py-2 bg-blue-500 text-white rounded-md">
          Button
        </button>
      </div>

      {/* Graph */}
      <div className="grid grid-cols-7 gap-1">
        {contributions.map((contrib, index) => (
          <div 
            key={index}
            className={`relative w-8 h-8 rounded-sm ${getColor(contrib)}`}
            onClick={() => handleBoxClick(index)}
          >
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