import { db } from '../src/lib/db';

async function dropAllTables() {
  // Get all table names in the public schema
  const tables = await db.execute(
    `SELECT tablename FROM pg_tables WHERE schemaname = 'public';`
  );

  for (const row of tables.rows) {
    const table = row.tablename;
    // Drop each table, cascade to remove dependencies
    console.log(`Dropping table: ${table}`);
    await db.execute(`DROP TABLE IF EXISTS "${table}" CASCADE;`);
  }
}

dropAllTables()
  .then(() => {
    console.log('✅ All tables dropped.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Error dropping tables:', err);
    process.exit(1);
  }); 