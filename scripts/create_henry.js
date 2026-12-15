const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const bcrypt = require('bcryptjs');

let envPath = path.join(__dirname, '..', '.env.local');
if (!fs.existsSync(envPath)) {
  envPath = path.join(__dirname, '..', '.env');
}

if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  lines.forEach((line) => {
    const match = line.match(/^\s*([\w_]+)\s*=\s*"?([^"\r\n]+)"?/);
    if (match) {
      process.env[match[1]] = match[2];
    }
  });
}

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

const client = new Client({
  connectionString: connectionString,
});

async function main() {
  try {
    const henryEmail = process.env.ADMIN_HENRY_EMAIL;
    const henryPassword = process.env.ADMIN_HENRY_PASSWORD;
    const adminEmail = process.env.ADMIN_NFC_EMAIL;
    const adminPassword = process.env.ADMIN_NFC_PASSWORD;
    if (!henryEmail || !henryPassword || !adminEmail || !adminPassword) {
      throw new Error('ADMIN_HENRY_EMAIL, ADMIN_HENRY_PASSWORD, ADMIN_NFC_EMAIL et ADMIN_NFC_PASSWORD sont requis.');
    }
    if (henryPassword.length < 12 || adminPassword.length < 12) {
      throw new Error('Chaque mot de passe administrateur doit contenir au moins 12 caractères.');
    }

    await client.connect();
    console.log('Connected to DB...');

    // 1. Create Henry user
    const henryHash = await bcrypt.hash(henryPassword, 12);
    await client.query(`
      INSERT INTO "User" (id, name, email, "passwordHash", role, "mustChangePassword", "updatedAt")
      VALUES ('user-henry-1', 'Henry Admin', $2, $1, 'ADMIN', true, NOW())
      ON CONFLICT (email) DO UPDATE
      SET "passwordHash" = EXCLUDED."passwordHash", role = 'ADMIN', "mustChangePassword" = true, "updatedAt" = NOW();
    `, [henryHash, henryEmail]);
    console.log(`✅ Administrateur ${henryEmail} créé/mis à jour. Une modification du mot de passe temporaire sera exigée.`);

    // 2. Create Admin user
    const adminHash = await bcrypt.hash(adminPassword, 12);
    await client.query(`
      INSERT INTO "User" (id, name, email, "passwordHash", role, "mustChangePassword", "updatedAt")
      VALUES ('admin-id-1', 'Admin NFC', $2, $1, 'ADMIN', true, NOW())
      ON CONFLICT (email) DO UPDATE
      SET "passwordHash" = EXCLUDED."passwordHash", role = 'ADMIN', "mustChangePassword" = true, "updatedAt" = NOW();
    `, [adminHash, adminEmail]);
    console.log(`✅ Administrateur ${adminEmail} créé/mis à jour. Une modification du mot de passe temporaire sera exigée.`);

    await client.end();
  } catch (err) {
    console.error('Error creating users:', err);
    process.exit(1);
  }
}

main();
