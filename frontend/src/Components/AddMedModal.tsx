import { useState } from 'react';

interface AddMedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newMed: { name: string; dosage: string; frequencyHrs: number; dailyCount: number; notes: string }) => void;
}

export default function AddMedModal({ isOpen, onClose, onAdd }: AddMedModalProps) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequencyHrs, setFrequencyHrs] = useState(0);
  const [notes, setNotes] = useState('');
  const [dailyCount, setDailyCount] = useState(0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAdd({
      name,
      dosage,
      frequencyHrs: Number(frequencyHrs),
      dailyCount,
      notes,
    });

    setName('');
    setDosage('');
    setFrequencyHrs(0);
    setDailyCount(0);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-xl p-6 w-full max-w-md shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-5">Add New Medication</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Medication Name
            <input
              type="text"
              required
              placeholder="e.g. Lisinopril"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Dosage
            <input
              type="text"
              required
              placeholder="e.g. 10mg"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Frequency (Hours between doses)
            <input
              type="number"
              required
              value={frequencyHrs || ''}
              onChange={(e) => setFrequencyHrs(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Allowed Times per day
            <input
              type="number"
              value={dailyCount || ''}
              onChange={(e) => setDailyCount(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Notes (Optional)
            <textarea
              rows={2}
              placeholder="e.g. Take with food"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
          </label>

          <div className="flex justify-end gap-3 mt-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-colors cursor-pointer"
            >
              Save Medication
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}