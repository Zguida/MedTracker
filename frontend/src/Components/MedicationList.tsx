import { useState, useEffect } from 'react';
import AddMedModal from './AddMedModal';

interface Medication {
  id: number;
  name: string;
  dosage: string;
  nextDueAt: string;
  frequencyHrs: number;
  lastTakenDate: string;
  notes: string;
  dailyCount: number;
  timesTaken: number;
}

export default function MedicationList() {
  const [meds, setMeds] = useState<Medication[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch('/api/meds')
      .then((res) => res.json())
      .then((data) => setMeds(data))
      .catch((err) => console.error("failed to fetch meds:", err))
  }, [])

  const handleAddMed = async (newMedData: { name: string; dosage: string; frequencyHrs: number; dailyCount:number, notes: string}) => {
    try{
      const response = await fetch('/api/meds', {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(newMedData)
      });
      const newMed = await response.json();
      setMeds([...meds, newMed]);
    }catch (err){
      console.error("failed to add med:", err)
    }
  };

  const markNextDose = async (med: Medication) => {
    const now = new Date();
    const dueTime = new Date(med.nextDueAt);
    if (now < dueTime) {
      window.alert(`It is not time for ${med.name}`)
      return med;
    }

    let nextDueAt: string;
    let timesTaken: Number;

    if (med.timesTaken >= med.dailyCount){
      window.alert(`${med.name} has already been taken ${med.timesTaken} times today. It can be taken again at 5 AM tomorrow.`)

      const nextDue = new Date(now);
      nextDue.setDate(nextDue.getDate() + 1);
      nextDue.setHours(5, 0, 0, 0);

      nextDueAt = nextDue.toISOString();
      timesTaken = med.timesTaken;
    }else{
      nextDueAt = new Date(Date.now() + med.frequencyHrs * 60 * 60 * 1000).toISOString();
      timesTaken = med.timesTaken + 1;
    }

    try{
      const response = await fetch(`/api/meds/${med.id}`, {
        method: 'PATCH',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({nextDueAt, timesTaken})
      });
      const updateMed = await response.json();
      setMeds((currentMeds) => currentMeds.map((m) => m.id === med.id ? updateMed:m));
    }catch (err){
      console.error("failed to log", err)
    }
  };

  const handleRemoveMed = async (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this med?');
    if (confirmDelete) {
      try{
        await fetch(`/api/meds/${id}`, {
          method: 'DELETE'
        });
        setMeds((currentMeds) => currentMeds.filter((med) => med.id !== id));
      }catch (err){
        console.error("failed to delete", err)
      }
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-xl mb-8 gap-4">
        <h2 className="text-2xl text-white tracking-tight mt-15">Mom's Medications</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-lg  cursor-pointer"
        >
          + Add Medication
        </button>
      </div>

      {/* List / Empty State */}
      {!Array.isArray(meds) || meds.length === 0 ? (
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
                      <div>
                      <div className="text-slate-400 flex flex-col gap-1">
                        <div>
                        Previous dose : {new Date(med.lastTakenDate).toLocaleString()}
                        </div>
                        <div>
                        Times Taken Today: {med.timesTaken}
                        </div>
                      <span className="text-red-400 font-semibold flex flex-col mt-4">
                        ⚠️ Availabe Now
                      </span>
                      </div>
                        </div>
                    ) : (
                      <span className="text-slate-400 flex flex-col gap-1">
                        <div>
                        Next dose: {new Date(med.nextDueAt).toLocaleString()}
                        </div>
                        <div>
                        Previous dose : {new Date(med.lastTakenDate).toLocaleString()}
                        </div>
                        <div>
                        Times Taken Today: {med.timesTaken}
                        </div>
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