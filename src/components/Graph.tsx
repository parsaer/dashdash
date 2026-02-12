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

  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 364);

  const weeks = [];
  const weeksStartDates = [];

  for(let i = 0;i<contributions.length;i+=7) {
    weeks.push(contributions.slice(i, i+7));
    const weekDate = new Date(startDate);
    weekDate.setDate(startDate.getDate() + i);
    weeksStartDates.push(weekDatek);
  }

  const monthLabel = weeksStartDates.map((date, index) => {
    const FirstWeekOfMonth = date.getDate() <= 7;
    if(FirstWeekOfMonth) {
        return date.toLocaleDateString('en-US', { month: 'short' });
    }
    return '';
  })

  return (
    <div className="p-4 space-y-4">
      <h1 className="text=2xl">graph</h1>

      {/* graph with month label */}
      <div className="inline-block">
        <div className="flex gap-1 mb-2">
          {monthLabel.map((month, index) => (
            <div key={index} className="w-3 text-xs text-gray-600">
              {month}
            </div>
          ))};
        </div>
      </div>

      {/* Graph */}
      <div className=" justify-center flex gap-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((contrib, dayIndex) => {
              const actualIndex = weekIndex * 7 + dayIndex;
              return (
                <div
                  key={dayIndex}
                  className={`w-2.5 h-2.5 rounded-sm cursor-pointer ${getColor(contrib)}`}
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