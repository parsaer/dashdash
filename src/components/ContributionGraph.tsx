import React from "react";

const sample = [5, 0, 3, 8, 10, 6, 2, 1, 0, 0, 5, 12, 0, 3, 9, 4, 7, 2, 1, 0, 5,4, 8, 1, 0, 3, 9, 7, 2, 10];

const getColor = (contributions: number) => {
  if(contributions > 8) return "bg-blue-600";
  if(contributions > 5) return "bg-blue-500";
  if(contributions > 2) return "bg-blue-400";
  if(contributions > 0) return "bg-blue-300";
  return "bg-gray-300";
}

const ContributionGraph: React.FC = () => {
  return (
    <div className="grid grid-cols-7 grid-row-52 gap-1 p-4">
      {sample.map((contrib, index) => (
        <div
        key={index}
        className={`w-8 h-8 rounded-sm ${getColor(contrib)}`}
        />
      ))}
    </div>
  );
};

export default ContributionGraph;