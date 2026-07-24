import React, { useState } from 'react';
import type { Task, Priority } from '../types/task';
import { Trash2, Edit2, Check, X } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, newTitle: string, newPriority: Priority) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState<Priority>(task.priority);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  // Priority Color Map
  const priorityColors = {
    High: 'bg-[#FF3B30] text-white',
    Medium: 'bg-[#FFD600] text-black',
    Low: 'bg-[#2979FF] text-white',
  };

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(task.id, editTitle, editPriority);
    setIsEditing(false);
  };

  return (
    <>
      <div
        className={`bg-white brutal-border brutal-shadow-sm p-3 flex items-center justify-between gap-2 transition-opacity ${
          task.completed ? 'opacity-60 bg-gray-100' : ''
        }`}
      >
        {isEditing ? (
          <div className="flex-1 flex flex-col gap-2">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full brutal-border p-1 text-sm font-bold uppercase bg-white focus:outline-none"
              autoFocus
            />
            <div className="flex justify-between items-center">
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value as Priority)}
                className="brutal-border text-xs p-1 font-bold bg-white cursor-pointer focus:outline-none"
              >
                <option value="High">HIGH</option>
                <option value="Medium">MEDIUM</option>
                <option value="Low">LOW</option>
              </select>
              <div className="flex gap-1">
                <button
                  onClick={handleSave}
                  className="bg-[#00C853] text-black p-1 brutal-border font-bold text-xs flex items-center cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-[#FF3B30] text-white p-1 brutal-border font-bold text-xs flex items-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                onClick={() => onToggle(task.id)}
                className={`w-6 h-6 brutal-border flex items-center justify-center font-black cursor-pointer ${
                  task.completed ? 'bg-black text-white' : 'bg-white'
                }`}
              >
                {task.completed ? '✓' : ''}
              </button>

              <div className="flex flex-col flex-1 min-w-0">
                <span
                  className={`font-bold text-sm truncate ${
                    task.completed ? 'line-through text-gray-500' : 'text-black'
                  }`}
                >
                  {task.title}
                </span>
                <span
                  className={`text-[10px] font-black px-1.5 py-0.5 border border-black w-fit mt-1 uppercase ${
                    priorityColors[task.priority]
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsEditing(true)}
                className="p-1.5 brutal-border bg-white hover:bg-gray-200 cursor-pointer"
              >
                <Edit2 className="w-4 h-4 text-black" />
              </button>
              <button
                onClick={() => setShowConfirmDelete(true)}
                className="p-1.5 brutal-border bg-[#FF3B30] text-white hover:opacity-90 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>

      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-4 brutal-border brutal-shadow w-full max-w-xs text-center flex flex-col gap-3">
            <h3 className="text-lg font-black uppercase text-black">DELETE TASK?</h3>
            <p className="text-xs font-bold text-red-600 uppercase">
              THIS ACTION CANNOT BE UNDONE.
            </p>
            <div className="flex gap-2 justify-center mt-2">
              <button
                onClick={() => {
                  onDelete(task.id);
                  setShowConfirmDelete(false);
                }}
                className="flex-1 bg-[#FF3B30] text-white py-2 brutal-border font-black text-xs uppercase brutal-btn"
              >
                DELETE
              </button>
              <button
                onClick={() => setShowConfirmDelete(false)}
                className="flex-1 bg-white text-black py-2 brutal-border font-black text-xs uppercase brutal-btn"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// finishing