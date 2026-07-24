import React, { useState } from 'react';
import type { Priority } from '../types/task';

interface TaskInputProps {
  onAddTask: (title: string, priority: Priority) => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('High');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask(title, priority);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-3 brutal-border brutal-shadow flex flex-col gap-3">
      <div>
        <label className="block text-xs font-black uppercase mb-1">Task</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="WHAT NEEDS TO BE DONE?"
          className="w-full bg-white text-black font-bold brutal-border px-3 py-2 text-sm focus:outline-none uppercase"
        />
      </div>

      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="block text-xs font-black uppercase mb-1">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="w-full bg-white text-black font-bold brutal-border px-2 py-2 text-sm focus:outline-none cursor-pointer uppercase"
          >
            <option value="High">HIGH (RED)</option>
            <option value="Medium">MEDIUM (YELLOW)</option>
            <option value="Low">LOW (BLUE)</option>
          </select>
        </div>

        <button
          type="submit"
          className="brutal-btn bg-[#FFD600] text-black px-4 py-2 text-sm font-black uppercase cursor-pointer"
        >
          + ADD TASK
        </button>
      </div>
    </form>
  );
};

// fingishing