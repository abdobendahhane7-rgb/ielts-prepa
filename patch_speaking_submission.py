import sqlite3

db_path = "dev.db"

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS "SpeakingSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "partType" TEXT NOT NULL,
    "prompt" TEXT NOT NULL,
    "audioUrl" TEXT,
    "durationSeconds" INTEGER NOT NULL,
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "aiTranscript" TEXT,
    "aiBandScore" REAL,
    "aiFeedback" TEXT,
    "aiStatus" TEXT NOT NULL DEFAULT 'PENDING',
    CONSTRAINT "SpeakingSubmission_userId_fkey"
      FOREIGN KEY ("userId")
      REFERENCES "User" ("id")
      ON DELETE CASCADE
      ON UPDATE CASCADE
);
""")

cursor.execute("""
CREATE INDEX IF NOT EXISTS "SpeakingSubmission_userId_idx"
ON "SpeakingSubmission"("userId");
""")

conn.commit()
conn.close()

print("SpeakingSubmission table created successfully.")