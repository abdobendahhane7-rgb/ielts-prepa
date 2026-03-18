import sqlite3

db_path = "dev.db"

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS "ListeningSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "testTitle" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "totalQuestions" INTEGER NOT NULL,
    "answersJson" TEXT NOT NULL,
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ListeningSubmission_userId_fkey"
      FOREIGN KEY ("userId")
      REFERENCES "User" ("id")
      ON DELETE CASCADE
      ON UPDATE CASCADE
);
""")

cursor.execute("""
CREATE INDEX IF NOT EXISTS "ListeningSubmission_userId_idx"
ON "ListeningSubmission"("userId");
""")

conn.commit()
conn.close()

print("ListeningSubmission table created successfully.")