import type { Task } from '../types/task';

// Gua ubah ke v2 biar nggak tabrakan sama format array lama
const STORAGE_KEY = 'brutaltask_data_v2'; 

export const storageService = {
  getTasks: (): Task[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];

      const parsed = JSON.parse(data);
      const today = new Date().toDateString();

      // Cek apakah data ini dari hari sebelumnya
      // Kalau beda hari (sudah ganti hari), balikin array kosong
      if (parsed.date !== today) {
        return [];
      }

      return parsed.tasks || [];
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      return [];
    }
  },

  saveTasks: (tasks: Task[]): void => {
    try {
      // Simpan tasks beserta tanggal hari ini
      const payload = {
        date: new Date().toDateString(),
        tasks: tasks
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  },
};