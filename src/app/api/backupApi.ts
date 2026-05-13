export async function exportBackup() {
  const res = await fetch('http://localhost:3001/api/backup');
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Failed to export backup: ${res.status} ${t}`);
  }
  return res.json();
}

export async function importBackup(backup: any) {
  const res = await fetch('http://localhost:3001/api/backup/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(backup)
  });

  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Failed to import backup: ${res.status} ${t}`);
  }

  return res.json();
}

