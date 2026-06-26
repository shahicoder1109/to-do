import { useState } from "react";
import { Plus, Trash2, CheckCircle2, Circle, ClipboardList, Star } from "lucide-react";

const FILTERS = ["Barchasi", "Aktiv", "Bajarilgan"];
const PRIORITIES = ["yuqori", "o'rta", "past"];

// Yangi palitraga moslashtirilgan ustuvorlik (priority) ranglari
const priorityColor = {
  yuqori: "text-rose-400 bg-rose-400/10 border-rose-400/30",
  "o'rta": "text-amber-400 bg-amber-400/10 border-amber-400/30",
  past: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
};

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "React loyiha boshlash", done: true, priority: "yuqori" },
    { id: 2, text: "Tailwind CSS o'rganish", done: false, priority: "o'rta" },
    { id: 3, text: "Portfolio yangilash", done: false, priority: "past" },
    { id: 4, text: "GitHub ga push qilish", done: false, priority: "yuqori" },
    { id: 5, text: "Resume yozish", done: false, priority: "o'rta" },
  ]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("o'rta");
  const [filter, setFilter] = useState("Barchasi");

  const add = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false, priority }]);
    setInput("");
  };
  const toggle = (id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));
  const clearDone = () => setTodos(todos.filter((t) => !t.done));

  const filtered = todos.filter((t) =>
    filter === "Aktiv" ? !t.done : filter === "Bajarilgan" ? t.done : true
  );
  const done = todos.filter((t) => t.done).length;
  const pct = todos.length ? Math.round((done / todos.length) * 100) : 0;

  return (
    // Asosiy fon eng to'q yashil rangga o'zgartirildi (#051F20)
    <div className="min-h-screen bg-[#051F20] flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-md">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          {/* Ikonka foni zumrad rangga o'zgardi (#235347) */}
          <div className="w-12 h-12 bg-[#235347] rounded-2xl flex items-center justify-center shadow-lg shadow-[#235347]/20">
            <ClipboardList size={22} className="text-[#DAF1DE]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#DAF1DE] tracking-tight">To-Do App</h1>
            <p className="text-sm text-[#8EB69B]">{done} / {todos.length} vazifa bajarildi</p>
          </div>
          {/* Foiz ko'rsatkichi och yashil rangda (#8EB69B) */}
          <div className="ml-auto flex items-center gap-1.5 text-sm font-semibold text-[#8EB69B]">
            <Star size={14} className="fill-[#8EB69B]" />
            {pct}%
          </div>
        </div>

        {/* Progress Bar (Och yalpiz rangda to'ladi) */}
        <div className="w-full h-1.5 bg-[#0B2B26] rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#235347] to-[#8EB69B] rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Input card (#0B2B26 rangli fon) */}
        <div className="bg-[#0B2B26] border border-[#163832] rounded-2xl p-5 mb-6 shadow-xl">
          <p className="text-xs text-[#8EB69B] uppercase tracking-widest mb-3">Yangi vazifa</p>
          <div className="flex gap-2 mb-4">
            <input
              className="flex-1 bg-[#163832] border border-[#235347]/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#8EB69B]/40 focus:outline-none focus:border-[#8EB69B]/60 transition-colors"
              placeholder="Vazifa nomini kiriting..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
            />
            {/* Qo'shish tugmasi (#235347) */}
            <button
              onClick={add}
              className="w-10 h-10 bg-[#235347] hover:bg-[#163832] rounded-xl flex items-center justify-center transition-colors shadow-md border border-[#8EB69B]/20"
            >
              <Plus size={18} className="text-[#DAF1DE]" />
            </button>
          </div>
          <div className="flex gap-2 items-center">
            <span className="text-xs text-[#8EB69B] mr-1">Muhimlik:</span>
            {PRIORITIES.map((p) => (
              <button
                key={p}
                onClick={() => setPriority(p)}
                className={`px-3 py-1 rounded-lg text-xs border transition-all capitalize font-medium ${
                  priority === p ? priorityColor[p] : "text-[#8EB69B]/60 border-[#163832] hover:border-[#235347]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 mb-4 bg-[#0B2B26]/60 rounded-xl p-1 border border-[#163832]/40">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === f ? "bg-[#235347] text-[#DAF1DE] shadow-md" : "text-[#8EB69B]/60 hover:text-[#DAF1DE]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-2">
          {filtered.length === 0 && (
            <div className="text-center text-[#8EB69B]/50 py-12 text-sm">Vazifa topilmadi</div>
          )}
          {filtered.map((todo) => (
            <div
              key={todo.id}
              className={`group flex items-center gap-3 border rounded-xl px-4 py-3 transition-all duration-200 ${
                todo.done
                  ? "bg-[#0B2B26]/30 border-[#163832]/30 opacity-40"
                  : "bg-[#0B2B26] border-[#163832] hover:border-[#235347]"
              }`}
            >
              <button onClick={() => toggle(todo.id)} className="flex-shrink-0 text-[#8EB69B] hover:text-[#DAF1DE] transition-colors">
                {todo.done
                  ? <CheckCircle2 size={19} className="text-[#8EB69B]" />
                  : <Circle size={19} className="text-[#235347]" />}
              </button>
              <span className={`flex-1 text-sm leading-relaxed ${todo.done ? "line-through text-[#8EB69B]/50" : "text-[#DAF1DE]"}`}>
                {todo.text}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-md border capitalize ${priorityColor[todo.priority]}`}>
                {todo.priority}
              </span>
              <button
                onClick={() => remove(todo.id)}
                className="opacity-0 group-hover:opacity-100 text-[#8EB69B]/60 hover:text-rose-400 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Clear Done Button */}
        {todos.some((t) => t.done) && (
          <button
            onClick={clearDone}
            className="mt-5 w-full text-xs text-[#8EB69B] hover:text-rose-400 transition-colors py-2.5 border border-[#163832] rounded-xl hover:border-rose-500/20 bg-[#0B2B26]/40"
          >
            Bajarilganlarni tozalash ({done} ta)
          </button>
        )}
      </div>
    </div>
  );
}