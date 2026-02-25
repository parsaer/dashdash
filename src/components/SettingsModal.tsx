import React from "react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  habitName: string;
  setHabitName: (value: string) => void;
  habitIcon: string;
  setHabitIcon: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  streakThreshold: number;
  setStreakThreshold: (value: number) => void;
  firstDayOfWeek: string;
  setFirstDayOfWeek: (value: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  habitName,
  setHabitName,
  habitIcon,
  setHabitIcon,
  description,
  setDescription,
  streakThreshold,
  setStreakThreshold,
  firstDayOfWeek,
  setFirstDayOfWeek,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Habit Name
          </label>
          <input
            type="text"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        {/* Icon */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Icon (emoji)
          </label>
          <input
            type="text"
            value={habitIcon}
            onChange={(e) => setHabitIcon(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            maxLength={2}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            rows={2}
          />
        </div>

        {/* Streak Threshold */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Minimum completions for streak
          </label>
          <input
            type="number"
            value={streakThreshold}
            onChange={(e) => setStreakThreshold(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-md"
            min="1"
            max="12"
          />
          <p className="text-xs text-gray-500 mt-1">
            How many times you need to complete this habit per week to count toward your streak
          </p>
        </div>

        {/* First Day of Week */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First day of week
          </label>
          <select
            value={firstDayOfWeek}
            onChange={(e) => setFirstDayOfWeek(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="saturday">Saturday</option>
            <option value="sunday">Sunday</option>
            <option value="monday">Monday</option>
          </select>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;