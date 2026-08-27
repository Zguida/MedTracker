import { useState } from 'react';
import AddMedModal from './AddMedModal';

interface Medication {
  id: number;
  name: string;
  dosage: string;
  nextDueAt: string;
  frequencyHrs: number;
  notes: string;
  dailyCount: number;
  timesTaken: number;
}

export default function MedicationList() {
  const [meds, setMeds] = useState<Medication[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddMed = (newMedData: { name: string; dosage: string; frequencyHrs: number; dailyCount:number, notes: string}) => {
    const newMed: Medication = {
      id: Date.now(),
      name: newMedData.name,
      dosage: newMedData.dosage,
      frequencyHrs: newMedData.frequencyHrs,
      dailyCount: newMedData.dailyCount,
      nextDueAt: new Date(Date.now() + newMedData.frequencyHrs * 60 * 60 * 1000).toISOString(),
      notes: newMedData.notes,
      timesTaken: 0
    };
    setMeds([...meds, newMed]);
  };

  const markNextDose = (med: Medication) => {
    const now = new Date();
    const dueTime = new Date(med.nextDueAt);
    if (now < dueTime) {
      window.alert(`It is not time for ${med.name}`)
      return med;
    }
    if (med.timesTaken >= med.dailyCount){
      window.alert(`${med.name} has already been taken ${med.timesTaken} times today. It can be taken again at 5 AM tomorrow.`)

      const nextDue = new Date(now);
      nextDue.setDate(nextDue.getDate() + 1);
      nextDue.setHours(5, 0, 0, 0);

      return { ...med, nextDueAt: nextDue.toISOString()};
    }
    setMeds((currentMeds) =>
      currentMeds.map((med) => {
          const nextDue = new Date(now.getTime() + med.frequencyHrs * 60 * 60 * 1000).toISOString();
          med.timesTaken += 1;
          return { ...med, nextDueAt: nextDue };
      })
    );
  };

  const handleRemoveMed = (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this med?');
    if (confirmDelete) {
      setMeds((currentMeds) => currentMeds.filter((med) => med.id !== id));
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-xl mb-8 gap-4">
        <h2 className="text-2xl text-white font-bold tracking-tight">Mom's Medications</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-lg transition-colors shadow-sm cursor-pointer"
        >
          + Add Medication
        </button>
      </div>

      {/* List / Empty State */}
      {meds.length === 0 ? (
        <p className="text-slate-400 text-sm italic">No Medications Logged.</p>
      ) : (
        <ul className="w-full max-w-xl space-y-4">
          {meds.map((med) => {
            const isDue = new Date() >= new Date(med.nextDueAt);

            return (
              <li
                key={med.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md"
              >
                <div className="space-y-1">
                  <div className="text-lg">
                    <strong className="text-white font-semibold">{med.name}</strong>{' '}
                    <span className="text-slate-400 font-normal">({med.dosage})</span>
                  </div>

                  {med.notes && (
                    <p className="text-xs text-slate-400 italic">{med.notes}</p>
                  )}

                  <div className="text-sm">
                    {isDue ? (
                      <span className="text-red-400 font-semibold flex items-center gap-1">
                        ⚠️ DUE NOW
                      </span>
                    ) : (
                      <span className="text-slate-400">
                        Next dose: {new Date(med.nextDueAt).toLocaleTimeString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => markNextDose(med)}
                    className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-3 py-2 rounded-md transition-colors cursor-pointer"
                  >
                    Log Dose
                  </button>
                  <button
                    onClick={() => handleRemoveMed(med.id)}
                    className="flex-1 sm:flex-none bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-sm font-medium px-3 py-2 rounded-md transition-colors border border-rose-500/30 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <AddMedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddMed}
      />
    </div>
  );
}