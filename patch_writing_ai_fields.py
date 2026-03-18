import sqlite3

db_path = "dev.db"

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

try:
    cursor.execute('ALTER TABLE "WritingSubmission" ADD COLUMN "aiBandScore" REAL;')
    print("aiBandScore added")
except Exception as e:
    print("aiBandScore:", e)

try:
    cursor.execute('ALTER TABLE "WritingSubmission" ADD COLUMN "aiFeedback" TEXT;')
    print("aiFeedback added")
except Exception as e:
    print("aiFeedback:", e)

try:
    cursor.execute('ALTER TABLE "WritingSubmission" ADD COLUMN "aiCorrectedSample" TEXT;')
    print("aiCorrectedSample added")
except Exception as e:
    print("aiCorrectedSample:", e)

try:
    cursor.execute('ALTER TABLE "WritingSubmission" ADD COLUMN "aiStatus" TEXT DEFAULT "PENDING";')
    print("aiStatus added")
except Exception as e:
    print("aiStatus:", e)

conn.commit()
conn.close()

print("Done.")