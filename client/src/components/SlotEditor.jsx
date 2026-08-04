import { useState } from "react";
import { HiOutlinePlusCircle, HiOutlineTrash } from "react-icons/hi";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Renders an editable list of { day, times[] } entries.
// value: [{ day: "Monday", times: ["10:00 AM", ...] }, ...]
// onChange(nextValue) is called on every edit.
const SlotEditor = ({ value = [], onChange }) => {
  const [newDay, setNewDay] = useState(WEEKDAYS[0]);
  const [newTime, setNewTime] = useState("");

  const usedDays = value.map((s) => s.day);
  const availableDays = WEEKDAYS.filter((d) => !usedDays.includes(d));

  const addDay = () => {
    if (!newDay || usedDays.includes(newDay)) return;
    onChange([...value, { day: newDay, times: [] }]);
    setNewDay(availableDays.find((d) => d !== newDay) || "");
  };

  const removeDay = (day) => onChange(value.filter((s) => s.day !== day));

  const addTime = (day) => {
    const time = newTime.trim();
    if (!time) return;
    onChange(
      value.map((s) => (s.day === day && !s.times.includes(time) ? { ...s, times: [...s.times, time] } : s))
    );
    setNewTime("");
  };

  const removeTime = (day, time) =>
    onChange(value.map((s) => (s.day === day ? { ...s, times: s.times.filter((t) => t !== time) } : s)));

  return (
    <div className="space-y-3">
      {value.map((slot) => (
        <div key={slot.day} className="rounded-lg border border-dusk-100 p-3">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-ink text-sm">{slot.day}</p>
            <button type="button" onClick={() => removeDay(slot.day)} className="text-pulse text-xs flex items-center gap-1">
              <HiOutlineTrash /> Remove day
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {slot.times.map((t) => (
              <span key={t} className="badge bg-clinical-100 text-clinical-700 flex items-center gap-1.5">
                {t}
                <button type="button" onClick={() => removeTime(slot.day, t)} className="text-clinical-500 hover:text-pulse">✕</button>
              </span>
            ))}
            {slot.times.length === 0 && <span className="text-xs text-dusk-400">No times added yet</span>}
          </div>

          <div className="flex gap-2 mt-3">
            <input
              className="input !py-1.5 text-sm"
              placeholder="e.g. 10:00 AM"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTime(slot.day);
                }
              }}
            />
            <button type="button" onClick={() => addTime(slot.day)} className="btn-outline !py-1.5 !px-3 text-sm shrink-0">
              Add time
            </button>
          </div>
        </div>
      ))}

      {availableDays.length > 0 && (
        <div className="flex gap-2 items-center pt-1">
          <select className="input !py-1.5 text-sm flex-1" value={newDay} onChange={(e) => setNewDay(e.target.value)}>
            {availableDays.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <button type="button" onClick={addDay} className="btn-ghost text-sm flex items-center gap-1 shrink-0">
            <HiOutlinePlusCircle /> Add day
          </button>
        </div>
      )}
    </div>
  );
};

export default SlotEditor;
