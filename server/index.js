const path = require('path');
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'db.sqlite');

const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.run(`PRAGMA foreign_keys = ON;`);

  db.run(`
    CREATE TABLE IF NOT EXISTS tax_declarations (
      id TEXT PRIMARY KEY,
      td_no TEXT,
      arp_no TEXT,
      pin TEXT,
      oct_tct_no TEXT,
      lot_no TEXT,
      owner_name TEXT,
      owner_address TEXT,
      admin_name TEXT,
      admin_address TEXT,

      municipality TEXT,
      province TEXT,
      barangay TEXT,
      street TEXT,
      north_boundary TEXT,
      east_boundary TEXT,
      south_boundary TEXT,
      west_boundary TEXT,

      assessment_level REAL,

      total_land_market_value REAL,
      total_plants_trees_market_value REAL,
      total_market_value REAL,
      assessed_value REAL,

      basic_tax REAL,
      sef REAL,
      total_tax REAL,

      status TEXT,
      created_at TEXT,
      updated_at TEXT
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tax_declaration_land_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      td_id TEXT NOT NULL,
      classification TEXT,
      subclass TEXT,
      area REAL,
      actual_use TEXT,
      unit_value REAL,
      market_value REAL,
      FOREIGN KEY(td_id) REFERENCES tax_declarations(id) ON DELETE CASCADE
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tax_declaration_plant_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      td_id TEXT NOT NULL,
      product_class TEXT,
      area_planted REAL,
      total_number INTEGER,
      non_fruit_bearing INTEGER,
      fruit_bearing INTEGER,
      age TEXT,
      unit_price REAL,
      market_value REAL,
      FOREIGN KEY(td_id) REFERENCES tax_declarations(id) ON DELETE CASCADE
    );
  `);
});

function nowIso() {
  return new Date().toISOString();
}

function toNumber(v) {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : 0;
}

function buildTdNo() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `TD-${y}-${m}${day}-${rand}`;
}

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/assessments', (req, res) => {
  try {
    const payload = req.body || {};

    const id = payload.id || `td_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    const tdNo = payload.td_no || buildTdNo();

    const createdAt = nowIso();
    const updatedAt = createdAt;

    const assessment = {
      id,
      td_no: tdNo,
      arp_no: payload.arpNo || null,
      pin: payload.pin || null,
      oct_tct_no: payload.octTctNo || null,
      lot_no: payload.lotNo || null,
      owner_name: payload.ownerName || null,
      owner_address: payload.ownerAddress || null,
      admin_name: payload.adminName || null,
      admin_address: payload.adminAddress || null,

      municipality: payload.municipality || null,
      province: payload.province || null,
      barangay: payload.barangay || null,
      street: payload.street || null,
      north_boundary: payload.northBoundary || null,
      east_boundary: payload.eastBoundary || null,
      south_boundary: payload.southBoundary || null,
      west_boundary: payload.westBoundary || null,

      assessment_level: toNumber(payload.assessmentLevel),

      total_land_market_value: toNumber(payload.totalMarketValue && payload.totalLandMarketValue ? payload.totalLandMarketValue : payload.totalLandMarketValue),
      total_plants_trees_market_value: toNumber(payload.totalPlantsTreesMarketValue || 0),
      total_market_value: toNumber(payload.totalMarketValue || 0),
      assessed_value: toNumber(payload.assessedValue || 0),

      basic_tax: toNumber(payload.basicTax || 0),
      sef: toNumber(payload.sef || 0),
      total_tax: toNumber(payload.totalTax || 0),

      status: payload.status || 'Draft',
      created_at: createdAt,
      updated_at: updatedAt
    };

    const stmt = db.prepare(`
      INSERT INTO tax_declarations (
        id, td_no, arp_no, pin, oct_tct_no, lot_no, owner_name, owner_address, admin_name, admin_address,
        municipality, province, barangay, street, north_boundary, east_boundary, south_boundary, west_boundary,
        assessment_level,
        total_land_market_value, total_plants_trees_market_value, total_market_value, assessed_value,
        basic_tax, sef, total_tax,
        status, created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?, ?, ?,
        ?,
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?
      )
    `);

    stmt.run(
      assessment.id,
      assessment.td_no,
      assessment.arp_no,
      assessment.pin,
      assessment.oct_tct_no,
      assessment.lot_no,
      assessment.owner_name,
      assessment.owner_address,
      assessment.admin_name,
      assessment.admin_address,
      assessment.municipality,
      assessment.province,
      assessment.barangay,
      assessment.street,
      assessment.north_boundary,
      assessment.east_boundary,
      assessment.south_boundary,
      assessment.west_boundary,
      assessment.assessment_level,
      assessment.total_land_market_value,
      assessment.total_plants_trees_market_value,
      assessment.total_market_value,
      assessment.assessed_value,
      assessment.basic_tax,
      assessment.sef,
      assessment.total_tax,
      assessment.status,
      assessment.created_at,
      assessment.updated_at,
      (err) => {
        if (err) return res.status(500).json({ error: err.message });

        const landEntries = Array.isArray(payload.landEntries) ? payload.landEntries : [];
        const plantEntries = Array.isArray(payload.plantEntries) ? payload.plantEntries : [];

        const insertLand = db.prepare(`
          INSERT INTO tax_declaration_land_entries (
            td_id, classification, subclass, area, actual_use, unit_value, market_value
          ) VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

        const insertPlant = db.prepare(`
          INSERT INTO tax_declaration_plant_entries (
            td_id, product_class, area_planted, total_number, non_fruit_bearing, fruit_bearing, age, unit_price, market_value
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        db.serialize(() => {
          for (const e of landEntries) {
            insertLand.run(
              id,
              e.classification || null,
              e.subclass || null,
              toNumber(e.area),
              e.actualUse || null,
              toNumber(e.unitValue),
              toNumber(e.marketValue),
            );
          }
          insertLand.finalize();

          for (const p of plantEntries) {
            insertPlant.run(
              id,
              p.productClass || null,
              toNumber(p.areaPlanted),
              toNumber(p.totalNumber),
              toNumber(p.nonFruitBearing),
              toNumber(p.fruitBearing),
              p.age || null,
              toNumber(p.unitPrice),
              toNumber(p.marketValue),
            );
          }
          insertPlant.finalize();
        });

        res.status(201).json({ id, tdNo });
      }
    );
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/assessments', (req, res) => {
  try {
    const query = String(req.query.query || '').toLowerCase();

    const year = req.query.year ? String(req.query.year) : null; // optional, not yet derived from dates

    const qLike = query ? `%${query}%` : null;

    const sql = `
      SELECT * FROM tax_declarations
      WHERE
        (? IS NULL) OR (
          lower(owner_name) LIKE ? OR lower(arp_no) LIKE ? OR lower(pin) LIKE ? OR lower(td_no) LIKE ?
        )
      ORDER BY updated_at DESC
      LIMIT 500
    `;

    db.all(sql, [qLike === null ? null : qLike, qLike || '', qLike || '', qLike || '', qLike || ''], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/assessments/:id', (req, res) => {
  const { id } = req.params;

  db.get(`SELECT * FROM tax_declarations WHERE id = ?`, [id], (err, header) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!header) return res.status(404).json({ error: 'Not found' });

    db.all(`SELECT * FROM tax_declaration_land_entries WHERE td_id = ?`, [id], (err2, landRows) => {
      if (err2) return res.status(500).json({ error: err2.message });
      db.all(`SELECT * FROM tax_declaration_plant_entries WHERE td_id = ?`, [id], (err3, plantRows) => {
        if (err3) return res.status(500).json({ error: err3.message });

        res.json({
          ...header,
          landEntries: landRows.map((r) => ({
            classification: r.classification,
            subclass: r.subclass,
            area: r.area,
            actualUse: r.actual_use,
            unitValue: r.unit_value,
            marketValue: r.market_value
          })),
          plantEntries: plantRows.map((r) => ({
            productClass: r.product_class,
            areaPlanted: r.area_planted,
            totalNumber: r.total_number,
            nonFruitBearing: r.non_fruit_bearing,
            fruitBearing: r.fruit_bearing,
            age: r.age,
            unitPrice: r.unit_price,
            marketValue: r.market_value
          }))
        });
      });
    });
  });
});

app.put('/api/assessments/:id', (req, res) => {
  const { id } = req.params;
  try {
    const payload = req.body || {};
    const updatedAt = nowIso();

    const assessmentLevel = toNumber(payload.assessmentLevel);

    const landEntries = Array.isArray(payload.landEntries) ? payload.landEntries : [];
    const plantEntries = Array.isArray(payload.plantEntries) ? payload.plantEntries : [];

    // Recompute totals if present
    const totalLand = landEntries.reduce((s, e) => s + toNumber(e.marketValue), 0);
    const totalPlants = plantEntries.reduce((s, e) => s + toNumber(e.marketValue), 0);
    const totalMV = payload.totalMarketValue != null ? toNumber(payload.totalMarketValue) : (totalLand + totalPlants);
    const assessedValue = payload.assessedValue != null ? toNumber(payload.assessedValue) : (totalMV * (assessmentLevel || 0));

    const basicTax = payload.basicTax != null ? toNumber(payload.basicTax) : (assessedValue * 0.01);
    const sef = payload.sef != null ? toNumber(payload.sef) : (basicTax * 0.01);
    const totalTax = payload.totalTax != null ? toNumber(payload.totalTax) : (basicTax + sef);

    db.serialize(() => {
      db.run(`
        UPDATE tax_declarations
        SET
          arp_no = ?, pin = ?, oct_tct_no = ?, lot_no = ?,
          owner_name = ?, owner_address = ?, admin_name = ?, admin_address = ?,
          municipality = ?, province = ?, barangay = ?, street = ?,
          north_boundary = ?, east_boundary = ?, south_boundary = ?, west_boundary = ?,
          assessment_level = ?,
          total_land_market_value = ?, total_plants_trees_market_value = ?, total_market_value = ?, assessed_value = ?,
          basic_tax = ?, sef = ?, total_tax = ?,
          status = ?,
          updated_at = ?
        WHERE id = ?
      `,
      [
        payload.arpNo || null,
        payload.pin || null,
        payload.octTctNo || null,
        payload.lotNo || null,
        payload.ownerName || null,
        payload.ownerAddress || null,
        payload.adminName || null,
        payload.adminAddress || null,
        payload.municipality || null,
        payload.province || null,
        payload.barangay || null,
        payload.street || null,
        payload.northBoundary || null,
        payload.eastBoundary || null,
        payload.southBoundary || null,
        payload.westBoundary || null,
        assessmentLevel,
        totalLand,
        totalPlants,
        totalMV,
        assessedValue,
        basicTax,
        sef,
        totalTax,
        payload.status || 'Draft',
        updatedAt,
        id
      ], (err) => {
        if (err) return res.status(500).json({ error: err.message });

        // Replace entries (no DELETE endpoint; but update does replace rows)
        db.run(`DELETE FROM tax_declaration_land_entries WHERE td_id = ?`, [id], (err2) => {
          if (err2) return res.status(500).json({ error: err2.message });
          const insertLand = db.prepare(`
            INSERT INTO tax_declaration_land_entries (
              td_id, classification, subclass, area, actual_use, unit_value, market_value
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
          `);
          for (const e of landEntries) {
            insertLand.run(id, e.classification || null, e.subclass || null, toNumber(e.area), e.actualUse || null, toNumber(e.unitValue), toNumber(e.marketValue));
          }
          insertLand.finalize();

          db.run(`DELETE FROM tax_declaration_plant_entries WHERE td_id = ?`, [id], (err3) => {
            if (err3) return res.status(500).json({ error: err3.message });
            const insertPlant = db.prepare(`
              INSERT INTO tax_declaration_plant_entries (
                td_id, product_class, area_planted, total_number, non_fruit_bearing, fruit_bearing, age, unit_price, market_value
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);
            for (const p of plantEntries) {
              insertPlant.run(
                id,
                p.productClass || null,
                toNumber(p.areaPlanted),
                toNumber(p.totalNumber),
                toNumber(p.nonFruitBearing),
                toNumber(p.fruitBearing),
                p.age || null,
                toNumber(p.unitPrice),
                toNumber(p.marketValue)
              );
            }
            insertPlant.finalize();

            res.json({ ok: true });
          });
        });
      });
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/backup', (_req, res) => {
  // Export: all declarations + entries
  db.all(`SELECT * FROM tax_declarations ORDER BY updated_at DESC`, (err, headers) => {
    if (err) return res.status(500).json({ error: err.message });
    db.all(`SELECT * FROM tax_declaration_land_entries`, (err2, landRows) => {
      if (err2) return res.status(500).json({ error: err2.message });
      db.all(`SELECT * FROM tax_declaration_plant_entries`, (err3, plantRows) => {
        if (err3) return res.status(500).json({ error: err3.message });

        res.json({
          taxDeclarations: headers,
          landEntries: landRows,
          plantEntries: plantRows
        });
      });
    });
  });
});

app.post('/api/backup/import', (req, res) => {
  const body = req.body || {};
  const { taxDeclarations, landEntries, plantEntries } = body;

  db.serialize(() => {
    db.run(`DELETE FROM tax_declaration_land_entries`);
    db.run(`DELETE FROM tax_declaration_plant_entries`);
    db.run(`DELETE FROM tax_declarations`);

    const decls = Array.isArray(taxDeclarations) ? taxDeclarations : [];
    for (const d of decls) {
      db.run(`
        INSERT INTO tax_declarations (
          id, td_no, arp_no, pin, oct_tct_no, lot_no, owner_name, owner_address, admin_name, admin_address,
          municipality, province, barangay, street, north_boundary, east_boundary, south_boundary, west_boundary,
          assessment_level,
          total_land_market_value, total_plants_trees_market_value, total_market_value, assessed_value,
          basic_tax, sef, total_tax,
          status, created_at, updated_at
        ) VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?, ?, ?, ?,
          ?,
          ?, ?, ?, ?,
          ?, ?, ?,
          ?, ?, ?
        )
      `, [
        d.id,
        d.td_no,
        d.arp_no,
        d.pin,
        d.oct_tct_no,
        d.lot_no,
        d.owner_name,
        d.owner_address,
        d.admin_name,
        d.admin_address,
        d.municipality,
        d.province,
        d.barangay,
        d.street,
        d.north_boundary,
        d.east_boundary,
        d.south_boundary,
        d.west_boundary,
        d.assessment_level,
        d.total_land_market_value,
        d.total_plants_trees_market_value,
        d.total_market_value,
        d.assessed_value,
        d.basic_tax,
        d.sef,
        d.total_tax,
        d.status,
        d.created_at,
        d.updated_at
      ]);
    }

    const lands = Array.isArray(landEntries) ? landEntries : [];
    for (const l of lands) {
      db.run(`
        INSERT INTO tax_declaration_land_entries (
          td_id, classification, subclass, area, actual_use, unit_value, market_value
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [l.td_id, l.classification, l.subclass, l.area, l.actual_use, l.unit_value, l.market_value]);
    }

    const plants = Array.isArray(plantEntries) ? plantEntries : [];
    for (const p of plants) {
      db.run(`
        INSERT INTO tax_declaration_plant_entries (
          td_id, product_class, area_planted, total_number, non_fruit_bearing, fruit_bearing, age, unit_price, market_value
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        p.td_id,
        p.product_class,
        p.area_planted,
        p.total_number,
        p.non_fruit_bearing,
        p.fruit_bearing,
        p.age,
        p.unit_price,
        p.market_value
      ]);
    }

    res.json({ ok: true });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

