import sqlite3

db_path = "prisma/dev.db"

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

try:
    cursor.execute('ALTER TABLE "User" ADD COLUMN "authorizedDeviceId" TEXT;')
    print("authorizedDeviceId added")
except Exception as e:
    print("authorizedDeviceId:", e)

try:
    cursor.execute('ALTER TABLE "User" ADD COLUMN "deviceLockedAt" DATETIME;')
    print("deviceLockedAt added")
except Exception as e:
    print("deviceLockedAt:", e)

conn.commit()
conn.close()

print("Done.")