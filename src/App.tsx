import { useTasks } from './hooks/useTasks';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { TaskInput } from './components/TaskInput';
import { TaskCard } from './components/TaskCard';

function App() {
  const {
    tasks,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    stats,
  } = useTasks();

  return (
    // Wrapper luar untuk mensimulasikan layar monitor
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4 font-sans">
      
      {/* Container utama sesuai SRS: 480x700 px dengan Brutalism UI */}
      <div className="w-[480px] h-[700px] bg-[#FFD600] brutal-border brutal-shadow flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <header className="p-4 border-b-4 border-black bg-white flex flex-col items-center text-center">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-black">BRUTALTASK</h1>
          <p className="text-xs font-bold uppercase mt-1 text-black bg-[#FFD600] px-2 py-1 brutal-border">GET SH*T DONE.</p>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col p-4 gap-4 overflow-hidden">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar currentFilter={filter} onFilterChange={setFilter} />

          {/* Task List (Scrollable Area) */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1 pb-2">
            {tasks.length === 0 ? (
              // Empty State
              <div className="h-full flex flex-col items-center justify-center text-center p-4 border-4 border-dashed border-black bg-white/50">
                <span className="text-xl font-black uppercase">NO TASKS.</span>
                <span className="text-sm font-bold uppercase mt-2">GO DO SOMETHING.</span>
              </div>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onEdit={editTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>
        </main>

        {/* Bottom Section: Input & Statistics */}
        <div className="p-4 border-t-4 border-black bg-gray-100 flex flex-col gap-4">
          <TaskInput onAddTask={addTask} />
          
          <div className="flex justify-between items-center text-xs font-black uppercase bg-white brutal-border p-2">
            <span>Completed : {stats.completed}</span>
            <span>Total : {stats.total}</span>
            <span>Remaining : {stats.remaining}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;