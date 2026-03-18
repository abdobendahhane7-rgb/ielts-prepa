import sqlite3

db_path = "dev.db"

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()
print("Tables before patch:", tables)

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

cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables_after = cursor.fetchall()
print("Tables after patch:", tables_after)

conn.commit()
conn.close()

print("Done.")