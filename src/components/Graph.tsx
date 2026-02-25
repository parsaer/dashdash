import React, { useState } from "react";

// need to get this info from another json
const genYearData = () => {
  return Array.from({length:365}, () => Math.floor(Math.random() * 13));
}

// needs to be decided in the settings panel
const getColor = (contributions: number) => {
  if (contributions > 8) return "bg-blue-600";
  if (contributions > 5) return "bg-blue-500";
  if (contributions > 2) return "bg-blue-400";
  if (contributions > 0) return "bg-blue-300";
  return "bg-blue-200";
};

const Graph: React.FC = () => {
  // all of these has to be changeable via a setting window
  const [contributions, setContributions] = useState(genYearData());
  const [habitName, setHabitName] = useState("Name");
  const [habitIcon, setHabitIcon] = useState("ICON");
  const [description, setDescription] = useState("description"); 
  const [timesPerWeek, setTimesPerWeek] = useState(5);
  
  const handleBoxClick = (index: number) => {
    const newContributions = [...contributions];
    if (newContributions[index] < 12) {
      newContributions[index]++;
    }
    setContributions(newContributions);
  };

  const fillToday = () => {
    const newContributions = [...contributions];
    newContributions[364] = 12; // Last index is today
    setContributions(newContributions);
  };

  // has to be relative to every week
  const calculateStreak = () => {
    let streak = 0;
    for (let i = contributions.length - 1; i >= 0; i--) {
      if (contributions[i] > 0) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const currentStreak = calculateStreak();

  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 364);
  
  const weeks = [];
  const weeksStartDates = [];
  
  for(let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
    const weekDate = new Date(startDate);
    weekDate.setDate(startDate.getDate() + i);
    weeksStartDates.push(weekDate);
  }
  
  const monthLabel = weeksStartDates.map((date) => {
    const isFirstWeekOfMonth = date.getDate() <= 7;
    if(isFirstWeekOfMonth) {
      return date.toLocaleDateString('en-US', { month: 'short' });
    }
    return '';
  });

  return (
    <div className="p-6 space-y-4 max-w-5xl">
      {/* Top row: Icon, Name, Tick button */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">{habitIcon}</span>
          <input
            type="text"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            className="text-2xl font-bold bg-transparent border-none outline-none"
          />
        </div>
        <button
          onClick={fillToday}
          className="ml-auto px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 flex items-center gap-2"
        >
          ✓ Mark Today
        </button>
      </div>

      {/* Description */}
      <div>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="text-gray-600 bg-transparent border-none outline-none w-full"
          placeholder="Add a description..."
        />
      </div>

      {/* Graph with months close to grid */}
      <div className="inline-block">
        {/* Month labels - minimal spacing */}
        <div className="flex gap-[3px] mb-1 ml-8">
          {monthLabel.map((month, index) => (
            <div key={index} className="w-[11px] text-[10px] text-gray-500 font-medium">
              {month}
            </div>
          ))}
        </div>
        
        {/* Days of week + Grid */}
        <div className="flex gap-2">
          {/* Day labels */}
          <div className="flex flex-col gap-[3px] justify-around text-[10px] text-gray-500 pr-1">
            <div>Mon</div>
            <div>Wed</div>
            <div>Fri</div>
          </div>
          
          {/* Contribution grid */}
          <div className="flex gap-[3px]">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-[3px]">
                {week.map((contrib, dayIndex) => {
                  const actualIndex = weekIndex * 7 + dayIndex;
                  return (
                    <div
                      key={dayIndex}
                      onClick={() => handleBoxClick(actualIndex)}
                      className={`w-[11px] h-[11px] rounded-sm cursor-pointer hover:ring-1 hover:ring-blue-500 ${getColor(contrib)}`}
                      title={`${contrib} contributions`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row: Complete/Incomplete, Streak, Rule */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          {currentStreak >= timesPerWeek ? (
            <span className="text-green-500 text-xl">✓</span>
          ) : (
            <span className="text-red-500 text-xl">✗</span>
          )}
          <span className="text-gray-600">
            {currentStreak >= timesPerWeek ? 'Complete' : 'Incomplete'}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xl">📊</span>
          <div className="text-pretty">n</div>
          <span className="text-gray-600">times per week</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xl">🔥</span>
          <span className="font-bold">{currentStreak}</span>
          <span className="text-gray-600">day streak</span>
        </div>
      </div>
    </div>
  );
};

export default Graph;