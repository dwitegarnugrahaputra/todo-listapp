import { useState, useEffect, useMemo } from 'react';
import type { Task, Priority, FilterStatus } from '../types/task';
import { storageService } from '../services/storage';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(() => storageService.getTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('All');

  // Sync data ke storage setiap ada perubahan state tasks
  useEffect(() => {
    storageService.saveTasks(tasks);
  }, [tasks]);

  // Logic BARU: Reset task jadi kosong tiap jam 00:00 (Midnight Reset)
  useEffect(() => {
    const checkMidnight = setInterval(() => {
      const now = new Date();
      // Cek apakah jam menunjukkan pukul 00:00
      if (now.getHours() === 0 && now.getMinutes() === 0) {
        setTasks([]); // Kosongkan task!
      }
    }, 60000); // Pengecekan jalan setiap 60 detik (1 menit)

    return () => clearInterval(checkMidnight); // Cleanup interval
  }, []);

  // Add Task
  const addTask = (title: string, priority: Priority) => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  // Toggle Status Complete
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Edit Task
  const editTask = (id: string, newTitle: string, newPriority: Priority) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, title: newTitle.trim(), priority: newPriority }
          : task
      )
    );
  };

  // Delete Task
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Filter & Search Logic
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (filter === 'Active') return !task.completed;
      if (filter === 'Completed') return task.completed;
      return true; // Filter 'All'
    });
  }, [tasks, searchQuery, filter]);

  // Calculated Stats
  const stats = useMemo(() => {
    const completedCount = tasks.filter((t) => t.completed).length;
    const remainingCount = tasks.length - completedCount;
    return {
      total: tasks.length,
      completed: completedCount,
      remaining: remainingCount,
    };
  }, [tasks]);

  return {
    tasks: filteredTasks,
    allTasksCount: tasks.length,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    stats,
  };
};