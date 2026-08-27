-- CreateTable
CREATE TABLE "Medication" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "frequencyHrs" INTEGER NOT NULL,
    "nextDueAt" DATETIME NOT NULL,
    "notes" TEXT NOT NULL DEFAULT '',
    "dailyCount" INTEGER NOT NULL DEFAULT 1,
    "timesTaken" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "DispersalLog" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "takenAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "medicationId" INTEGER NOT NULL,
    CONSTRAINT "DispersalLog_medicationId_fkey" FOREIGN KEY ("medicationId") REFERENCES "Medication" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
