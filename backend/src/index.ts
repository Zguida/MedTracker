import express from'express'
import cors from 'cors'
import {PrismaClient} from '@prisma/client'

const prisma = new PrismaClient();
const app = express();

app.use(express.json());
app.use(cors());

app.get('/api/meds', async (req, res) => {
    try{
        const meds = await prisma.medication.findMany();
        res.json(meds);
    }catch (error){
        res.status(500).json({error: "failed to fetch medications"});
    }
});

app.post('/api/meds', async(req, res) =>{

    try{
        const{name, dosage, frequencyHrs, dailyCount, notes} = req.body;
        const newMed = await prisma.medication.create({
            data:{
                name,
                dosage,
                frequencyHrs: Number(frequencyHrs),
                dailyCount: Number(dailyCount),
                notes: notes || "",
                lastTakenDate: new Date(Date.now()),
                timesTaken: 1,
                nextDueAt: new Date(Date.now() + Number(frequencyHrs) * 60 * 60 * 1000)
            }
        });
        res.json(newMed);
    }catch (error){
        res.status(500).json({error: "failed to add medication"});
    }
});

app.patch("/api/meds/:id", async(req, res)=>{
    try{
    const id = Number(req.params.id);
        const {nextDueAt, timesTaken} = req.body;

        const updateMed = await prisma.medication.update({
            where: {id},
            data:{
                nextDueAt: new Date(nextDueAt),
                timesTaken: Number(timesTaken),
                lastTakenDate: new Date(),
                logs: {
                    create: {
                        takenAt: new Date().toLocaleString(),
                    }
                }
            },
        });
        res.json(updateMed);
    } catch (error){
        res.status(500).json({error: "could not update med"})
    }
});

app.delete("/api/meds/:id", async(req, res) => {
    try{
        const id = Number(req.params.id)
        await prisma.medication.delete({where: {id}});
        res.json({success: true})
    }catch (error){
        res.status(500).json({error: "could not delete med"})
    }
})


export async function resetTimesTaken() {
    try{
        const result = await prisma.medication.updateMany({
            data: {
                timesTaken: 0
            }
        });
    }catch (err){
        console.log("could not reset times taken")
    }
}

function scheduleForMidngiht(){
    const today = new Date();
    const midnight = new Date(today);

    midnight.setDate(today.getDate() + 1);
    midnight.setHours(0,0,0,0);

    const msUntilMidnight = midnight.getTime() - today.getTime();

    setTimeout(() =>{
        resetTimesTaken();

        setInterval(resetTimesTaken, 24*60*60*1000);
    }, msUntilMidnight);
}

scheduleForMidngiht();


const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`backend server running on ${PORT}`)
})