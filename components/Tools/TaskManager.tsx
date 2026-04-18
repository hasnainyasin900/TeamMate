import React, { useState } from 'react';
import { Task } from '../../types';
import { CheckSquare, Filter, Calendar, Lock, AlertCircle, CheckCircle, Circle, Edit2, X, ArrowUpDown, Save, Clock, ShieldAlert } from 'lucide-react';

const INITIAL_TASKS: Task[] = [
    { id: '1', title: 'Create Business Manager Account', description: 'Set up Meta Business Suite and add payment methods.', status: 'DONE', priority: 'HIGH', dueDate: '2023-11-01', dependencies: [] },
    { id: '2', title: 'Verify Domain Name', description: 'Add DNS records to verify domain ownership.', status: 'DONE', priority: 'HIGH', dueDate: '2023-11-02', dependencies: ['1'] },
    { id: '3', title: 'Install Meta Pixel', description: 'Generate pixel code and install on website header.', status: 'IN_PROGRESS', priority: 'HIGH', dueDate: '2023-11-05', dependencies: ['2'] },
    { id: '4', title: 'Setup Conversions API', description: 'Configure server-side tracking for better data accuracy.', status: 'TODO', priority: 'MEDIUM', dueDate: '2023-11-10', dependencies: ['3'] },
    { id: '5', title: 'Design Ad Creatives', description: 'Create 3 variations of image ads and 2 video reels.', status: 'IN_PROGRESS', priority: 'MEDIUM', dueDate: '2023-11-08', dependencies: [] },
    { id: '6', title: 'Draft Ad Copy', description: 'Write primary text, headlines, and descriptions.', status: 'TODO', priority: 'MEDIUM', dueDate: '2023-11-08', dependencies: [] },
    { id: '7', title: 'Launch Traffic Campaign', description: 'Initial testing phase to gather data.', status: 'TODO', priority: 'LOW', dueDate: '2023-11-15', dependencies: ['3', '5', '6'] },
    { id: '8', title: 'Launch Sales Campaign', description: 'Main conversion campaign using winning creatives.', status: 'TODO', priority: 'HIGH', dueDate: '2023-11-20', dependencies: ['7'] },
];

const TaskManager: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
    
    // Filters
    const [filterStatus, setFilterStatus] = useState<string>('ALL');
    const [filterPriority, setFilterPriority] = useState<string>('ALL');
    const [filterDateMode, setFilterDateMode] = useState<string>('ALL'); // ALL, OVERDUE, NEXT_7, CUSTOM
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [filterDependency, setFilterDependency] = useState<string>('ALL'); // ALL, LOCKED, AVAILABLE

    // Sorting
    const [sortBy, setSortBy] = useState<'PRIORITY' | 'DUE_DATE'>('DUE_DATE');

    // Editing
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const toggleStatus = (id: string) => {
        setTasks(prev => prev.map(t => {
            if (t.id !== id) return t;
            const newStatus = t.status === 'TODO' ? 'IN_PROGRESS' : t.status === 'IN_PROGRESS' ? 'DONE' : 'TODO';
            return { ...t, status: newStatus };
        }));
    };

    const isLocked = (task: Task) => {
        if (task.dependencies.length === 0) return false;
        const depTasks = tasks.filter(t => task.dependencies.includes(t.id));
        return depTasks.some(t => t.status !== 'DONE');
    };

    const getDependencyNames = (task: Task) => {
        return tasks.filter(t => task.dependencies.includes(t.id)).map(t => t.title).join(', ');
    };

    const handleSaveTask = (updatedTask: Task) => {
        setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
        setEditingTask(null);
    };

    // Filter Logic
    const filteredTasks = tasks.filter(t => {
        // Status Filter
        if (filterStatus !== 'ALL' && t.status !== filterStatus) return false;
        
        // Priority Filter
        if (filterPriority !== 'ALL' && t.priority !== filterPriority) return false;
        
        // Date Filter
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const taskDate = new Date(t.dueDate);
        
        if (filterDateMode === 'OVERDUE') {
            if (taskDate >= today || t.status === 'DONE') return false;
        } else if (filterDateMode === 'NEXT_7') {
            const nextWeek = new Date(today);
            nextWeek.setDate(today.getDate() + 7);
            if (taskDate < today || taskDate > nextWeek) return false;
        } else if (filterDateMode === 'CUSTOM') {
            if (customStartDate && taskDate < new Date(customStartDate)) return false;
            if (customEndDate && taskDate > new Date(customEndDate)) return false;
        }
        
        // Dependency Filter
        const locked = isLocked(t);
        if (filterDependency === 'LOCKED' && !locked) return false;
        if (filterDependency === 'AVAILABLE' && locked) return false;

        return true;
    });

    // Sort Logic
    const sortedTasks = [...filteredTasks].sort((a, b) => {
        if (sortBy === 'PRIORITY') {
            const priorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        } else {
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
    });

    const getPriorityColor = (p: string) => {
        switch(p) {
            case 'HIGH': return 'text-red-400 bg-red-500/10 border-red-500/20';
            case 'MEDIUM': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
            case 'LOW': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
            default: return 'text-slate-400';
        }
    };

    const getStatusIcon = (status: string, locked: boolean) => {
        if (locked) return <Lock className="w-6 h-6 text-slate-600" />;
        switch(status) {
            case 'DONE': return <CheckCircle className="w-6 h-6 text-emerald-500" />;
            case 'IN_PROGRESS': return <div className="w-6 h-6 rounded-full border-2 border-orange-400 flex items-center justify-center"><div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div></div>;
            default: return <Circle className="w-6 h-6 text-slate-500" />;
        }
    };

    return (
        <div className="max-w-6xl mx-auto animate-fade-in space-y-8 pb-20 relative">
            {/* Header */}
            <div className="bg-[#0F1629]/90 backdrop-blur-md rounded-3xl border border-white/5 shadow-2xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <div className="flex items-center gap-4 mb-2">
                        <div className="p-3 bg-orange-600/20 rounded-2xl border border-orange-500/30">
                            <CheckSquare className="w-8 h-8 text-orange-400" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-white">Campaign Task Manager</h2>
                    </div>
                    <p className="text-slate-400 text-lg">Track your launch progress and manage dependencies.</p>
                </div>
                
                <div className="flex gap-4">
                    <div className="text-center">
                        <p className="text-3xl font-black text-white">{tasks.filter(t => t.status === 'DONE').length}/{tasks.length}</p>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Completed</p>
                    </div>
                    <div className="w-px bg-slate-700 h-10 self-center"></div>
                    <div className="text-center">
                        <p className="text-3xl font-black text-orange-400">{tasks.filter(t => t.priority === 'HIGH' && t.status !== 'DONE').length}</p>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">High Priority</p>
                    </div>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="bg-[#0B0F19] p-4 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                    <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
                        <div className="flex items-center gap-2 text-slate-400 text-sm font-bold uppercase mr-2 shrink-0">
                            <Filter className="w-4 h-4" /> Filters:
                        </div>
                        
                        <select 
                            value={filterStatus} 
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 outline-none hover:bg-slate-800 transition-colors"
                        >
                            <option value="ALL">All Statuses</option>
                            <option value="TODO">To Do</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="DONE">Completed</option>
                        </select>

                        <select 
                            value={filterPriority} 
                            onChange={(e) => setFilterPriority(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 outline-none hover:bg-slate-800 transition-colors"
                        >
                            <option value="ALL">All Priorities</option>
                            <option value="HIGH">High Priority</option>
                            <option value="MEDIUM">Medium Priority</option>
                            <option value="LOW">Low Priority</option>
                        </select>

                        <select 
                            value={filterDependency} 
                            onChange={(e) => setFilterDependency(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 outline-none hover:bg-slate-800 transition-colors"
                        >
                            <option value="ALL">All Tasks</option>
                            <option value="AVAILABLE">Available (Ready)</option>
                            <option value="LOCKED">Locked (Blocked)</option>
                        </select>

                        <select 
                            value={filterDateMode} 
                            onChange={(e) => setFilterDateMode(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 outline-none hover:bg-slate-800 transition-colors"
                        >
                            <option value="ALL">All Dates</option>
                            <option value="NEXT_7">Next 7 Days</option>
                            <option value="OVERDUE">Past Due</option>
                            <option value="CUSTOM">Custom Range</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-4">
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-wide">Sort By:</span>
                        <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                            <button 
                                onClick={() => setSortBy('DUE_DATE')}
                                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${sortBy === 'DUE_DATE' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                Date
                            </button>
                            <button 
                                onClick={() => setSortBy('PRIORITY')}
                                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${sortBy === 'PRIORITY' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                Priority
                            </button>
                        </div>
                    </div>
                </div>

                {/* Custom Date Range Inputs */}
                {filterDateMode === 'CUSTOM' && (
                    <div className="flex items-center gap-4 pt-2 animate-fade-in">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] uppercase font-bold text-slate-500">Start Date</label>
                            <input 
                                type="date" 
                                value={customStartDate} 
                                onChange={(e) => setCustomStartDate(e.target.value)}
                                className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg p-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] uppercase font-bold text-slate-500">End Date</label>
                            <input 
                                type="date" 
                                value={customEndDate} 
                                onChange={(e) => setCustomEndDate(e.target.value)}
                                className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg p-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Task List */}
            <div className="space-y-4">
                {sortedTasks.length === 0 ? (
                    <div className="text-center py-20 text-slate-500 bg-[#0F1629]/50 rounded-3xl border border-dashed border-slate-800">
                        <Filter className="w-10 h-10 mx-auto mb-3 opacity-50" />
                        <p className="text-lg font-medium">No tasks match your filters.</p>
                        <button onClick={() => { setFilterStatus('ALL'); setFilterDateMode('ALL'); setFilterPriority('ALL'); setFilterDependency('ALL'); }} className="text-orange-400 hover:underline mt-2">Clear Filters</button>
                    </div>
                ) : (
                    sortedTasks.map((task) => {
                        const locked = isLocked(task);
                        return (
                            <div 
                                key={task.id} 
                                className={`group relative bg-[#0F1629] border ${locked ? 'border-slate-800/50 opacity-70' : task.status === 'DONE' ? 'border-emerald-500/20' : 'border-slate-700 hover:border-orange-500/50'} rounded-2xl p-6 transition-all shadow-lg hover:shadow-xl`}
                            >
                                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                    {/* Action Button */}
                                    <button 
                                        onClick={() => !locked && toggleStatus(task.id)}
                                        disabled={locked}
                                        className={`shrink-0 p-2 rounded-xl transition-all ${locked ? 'cursor-not-allowed opacity-50' : 'hover:scale-110 cursor-pointer'}`}
                                    >
                                        {getStatusIcon(task.status, locked)}
                                    </button>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-3 mb-1">
                                            <h3 className={`text-xl font-bold truncate ${task.status === 'DONE' ? 'text-slate-500 line-through decoration-emerald-500/50' : 'text-white'}`}>{task.title}</h3>
                                            <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase border ${getPriorityColor(task.priority)}`}>
                                                {task.priority}
                                            </span>
                                            {locked && (
                                                <div className="flex items-center gap-1 text-red-400 bg-red-500/10 px-2 py-0.5 rounded text-xs border border-red-500/20 font-bold">
                                                    <Lock className="w-3 h-3" />
                                                    Locked
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-slate-400 text-sm mb-3 truncate">{task.description}</p>
                                        
                                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 font-medium uppercase tracking-wide">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                Due: <span className="text-slate-300">{task.dueDate}</span>
                                            </div>
                                            {task.dependencies.length > 0 && (
                                                <div className="flex items-center gap-1.5 text-orange-400/80">
                                                    <AlertCircle className="w-3.5 h-3.5" />
                                                    Depends on: {getDependencyNames(task)}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Edit Button */}
                                    <div className="flex items-center gap-4 shrink-0">
                                         <span className={`hidden md:block text-sm font-bold px-3 py-1.5 rounded-lg border ${
                                            task.status === 'DONE' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                            task.status === 'IN_PROGRESS' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                            'bg-slate-800 text-slate-400 border-slate-700'
                                         }`}>
                                             {task.status.replace('_', ' ')}
                                         </span>
                                         <button 
                                            onClick={() => setEditingTask(task)}
                                            className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-700"
                                            title="Edit Task"
                                         >
                                             <Edit2 className="w-4 h-4" />
                                         </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Edit Modal */}
            {editingTask && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-[#0F1629] border border-slate-700 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Edit2 className="w-5 h-5 text-orange-400" />
                                Edit Task
                            </h3>
                            <button onClick={() => setEditingTask(null)} className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded-lg transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        
                        <div className="p-8 overflow-y-auto space-y-6 custom-scrollbar">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Task Title</label>
                                    <input 
                                        type="text" 
                                        value={editingTask.title} 
                                        onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                                        className="w-full bg-[#0B0F19] border border-slate-700 rounded-xl p-4 text-white focus:border-orange-500 outline-none transition-colors"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Description</label>
                                    <textarea 
                                        value={editingTask.description} 
                                        onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                                        className="w-full bg-[#0B0F19] border border-slate-700 rounded-xl p-4 text-white focus:border-orange-500 outline-none transition-colors h-24 resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Priority</label>
                                        <select 
                                            value={editingTask.priority}
                                            onChange={(e) => setEditingTask({ ...editingTask, priority: e.target.value as any })}
                                            className="w-full bg-[#0B0F19] border border-slate-700 rounded-xl p-3 text-white focus:border-orange-500 outline-none"
                                        >
                                            <option value="HIGH">High</option>
                                            <option value="MEDIUM">Medium</option>
                                            <option value="LOW">Low</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Due Date</label>
                                        <input 
                                            type="date" 
                                            value={editingTask.dueDate} 
                                            onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })}
                                            className="w-full bg-[#0B0F19] border border-slate-700 rounded-xl p-3 text-white focus:border-orange-500 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-slate-400 text-xs font-bold uppercase mb-3 flex items-center gap-2">
                                        <ShieldAlert className="w-4 h-4 text-orange-400" />
                                        Dependencies (Prerequisites)
                                    </label>
                                    <div className="bg-[#0B0F19] border border-slate-700 rounded-xl p-4 max-h-48 overflow-y-auto custom-scrollbar">
                                        {tasks.filter(t => t.id !== editingTask.id).map(t => (
                                            <label key={t.id} className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors group">
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${editingTask.dependencies.includes(t.id) ? 'bg-orange-500 border-orange-500' : 'border-slate-600 group-hover:border-slate-500'}`}>
                                                    {editingTask.dependencies.includes(t.id) && <CheckSquare className="w-3.5 h-3.5 text-white" />}
                                                </div>
                                                <input 
                                                    type="checkbox" 
                                                    className="hidden"
                                                    checked={editingTask.dependencies.includes(t.id)}
                                                    onChange={(e) => {
                                                        const newDeps = e.target.checked 
                                                            ? [...editingTask.dependencies, t.id]
                                                            : editingTask.dependencies.filter(id => id !== t.id);
                                                        setEditingTask({ ...editingTask, dependencies: newDeps });
                                                    }}
                                                />
                                                <div className="flex-1">
                                                    <span className="text-sm font-medium text-slate-300 group-hover:text-white block">{t.title}</span>
                                                </div>
                                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase ${t.status === 'DONE' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-700 text-slate-400 border-slate-600'}`}>
                                                    {t.status}
                                                </span>
                                            </label>
                                        ))}
                                        {tasks.length <= 1 && <p className="text-slate-500 text-sm text-center py-2">No other tasks to depend on.</p>}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">Selected tasks must be completed before this task can be started.</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-white/5 bg-slate-900/50 flex justify-end gap-3">
                            <button 
                                onClick={() => setEditingTask(null)}
                                className="px-6 py-3 rounded-xl text-slate-300 font-bold hover:bg-slate-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => handleSaveTask(editingTask)}
                                className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2"
                            >
                                <Save className="w-5 h-5" />
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskManager;