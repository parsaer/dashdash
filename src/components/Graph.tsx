import React, { useState } from "react";
import SettingsModal from "./SettingsModal";

// get data from a json file 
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
  const [habitName, setHabitName] = useState("Exercise");
  const [habitIcon, setHabitIcon] = useState("🏃");
  const [description, setDescription] = useState("Daily workout routine");
  const [timesPerWeek, setTimesPerWeek] = useState(5);
  const [showSettings, setShowSettings] = useState(false);
  const [streakThreshold, setStreakThreshold] = useState(1);
  const [firstDayOfWeek, setFirstDayOfWeek] = useState("sunday");
  
  const fillToday = () => {
    const newContributions = [...contributions];
    newContributions[364] = 12;
    setContributions(newContributions);
  };

  const calculateStreak = () => {
    let streak = 0;
    for (let i = contributions.length - 1; i >= 0; i--) {
      if (contributions[i] >= streakThreshold) {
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
    <div className="p-6 space-y-3 max-w-5xl">
      {/* Top row */}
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
          ✓ Today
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

      {/* Graph */}
      <div className="inline-block">
        <div className="flex gap-[3px] mb-1 ml-8">
          {monthLabel.map((month, index) => (
            <div key={index} className="w-[11px] text-[10px] text-gray-500 font-medium">
              {month}
            </div>
          ))}
        </div>
        
        <div className="flex gap-2">
          <div className="flex flex-col gap-[3px] justify-around text-[10px] text-gray-500 pr-1">
            <div>Mon</div>
            <div>Wed</div>
            <div>Fri</div>
          </div>
          
          <div className="flex gap-[3px]">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-[3px]">
                {week.map((contrib, dayIndex) => {
                  return (
                    <div
                      key={dayIndex}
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

      {/* Stats row */}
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
          <span className="text-xl">🔥</span>
          <span className="font-bold">{currentStreak}</span>
          <span className="text-gray-600">day streak</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xl">📊</span>
          <div>n</div>
          <span className="text-gray-600">times per week</span>
        </div>

        <button
          onClick={() => setShowSettings(true)}
          className="ml-auto text-2xl hover:bg-gray-100 p-2 rounded-lg transition-colors"
          title="Settings"
        >
          ⚙️
        </button>
      </div>

      {/* Settings */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        habitName={habitName}
        setHabitName={setHabitName}
        habitIcon={habitIcon}
        setHabitIcon={setHabitIcon}
        description={description}
        setDescription={setDescription}
        streakThreshold={streakThreshold}
        setStreakThreshold={setStreakThreshold}
        firstDayOfWeek={firstDayOfWeek}
        setFirstDayOfWeek={setFirstDayOfWeek}
      />
    </div>
  );
};

export default Graph;