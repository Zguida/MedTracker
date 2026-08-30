import MedicationList from './Components/MedicationList'

export default function App() {

  return (
    <main style={{padding:"20px", fontFamily:'sans-serif'}}>
      <title>Moms Meds</title>
    <div className="flex flex-col items-center pt-8 px-4">
      <h1 className="text-[25px] flex flex-col items-center font-extrabold text-white">
        Home Network Med Tracker
      </h1>
      
      <MedicationList />
    </div>
    </main>
  )
   
}

