const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const sampleTrucks = require('./sampleTrucks');

const dataDir = path.join(__dirname, '..', 'data');
const dbPath = path.join(dataDir, 'tagtrans.db');

fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

const createTrucksTable = `
CREATE TABLE IF NOT EXISTS trucks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE,
  title TEXT NOT NULL,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  price INTEGER NOT NULL,
  mileage INTEGER NOT NULL,
  powertrain TEXT,
  drivetrain TEXT,
  exterior_color TEXT,
  location_city TEXT,
  location_state TEXT,
  condition TEXT,
  description TEXT,
  photo_url TEXT,
  tags TEXT,
  specs TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

const createApplicationsTable = `
CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  experience_years INTEGER,
  equipment_type TEXT,
  preferred_freight TEXT,
  home_base TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

db.exec(createTrucksTable);
db.exec(createApplicationsTable);

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

const serializeTruck = (truck) => ({
  ...truck,
  tags: truck.tags ? JSON.stringify(truck.tags) : JSON.stringify([]),
  specs: truck.specs ? JSON.stringify(truck.specs) : JSON.stringify({})
});

const hydrateTruck = (row) => {
  if (!row) return null;
  return {
    ...row,
    price: Number(row.price),
    year: Number(row.year),
    mileage: Number(row.mileage),
    tags: row.tags ? JSON.parse(row.tags) : [],
    specs: row.specs ? JSON.parse(row.specs) : {}
  };
};

const insertTruckStmt = db.prepare(`
  INSERT INTO trucks (
    slug, title, make, model, year, price, mileage,
    powertrain, drivetrain, exterior_color,
    location_city, location_state, condition,
    description, photo_url, tags, specs
  ) VALUES (
    @slug, @title, @make, @model, @year, @price, @mileage,
    @powertrain, @drivetrain, @exteriorColor,
    @locationCity, @locationState, @condition,
    @description, @photoUrl, @tags, @specs
  )
`);

const deleteAllTrucksStmt = db.prepare('DELETE FROM trucks');

const countTrucksStmt = db.prepare('SELECT COUNT(1) as total FROM trucks');

const prepareTruckRecord = (truck) => {
  const slug =
    truck.slug ||
    slugify(`${truck.year}-${truck.make}-${truck.model}-${truck.locationState}-${truck.locationCity}`);

  return serializeTruck({
    ...truck,
    slug,
    exteriorColor: truck.exteriorColor || truck.exterior_color || '',
    locationCity: truck.locationCity || truck.location_city || '',
    locationState: truck.locationState || truck.location_state || ''
  });
};

const insertTrucksTransaction = db.transaction((trucks) => {
  trucks.forEach((truck) => insertTruckStmt.run(prepareTruckRecord(truck)));
});

const replaceTrucksWithSamples = () => {
  deleteAllTrucksStmt.run();
  insertTrucksTransaction(sampleTrucks);
};

const seedTrucksIfNeeded = () => {
  const { total } = countTrucksStmt.get();
  if (total === 0) {
    replaceTrucksWithSamples();
  }
};

module.exports = {
  db,
  hydrateTruck,
  prepareTruckRecord,
  replaceTrucksWithSamples,
  seedTrucksIfNeeded
};
