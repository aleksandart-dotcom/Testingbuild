const express = require('express');
const { db, hydrateTruck, prepareTruckRecord } = require('../db');

const router = express.Router();

const baseQuery = `
  SELECT
    id, slug, title, make, model, year, price, mileage,
    powertrain, drivetrain, exterior_color, location_city,
    location_state, condition, description, photo_url,
    tags, specs, created_at
  FROM trucks
`;

router.get('/', (req, res) => {
  const {
    q,
    minYear,
    maxYear,
    minPrice,
    maxPrice,
    maxMileage,
    condition,
    state,
    limit,
    sort = 'newest'
  } = req.query;

  const clauses = ['1 = 1'];
  const params = {};

  if (q) {
    params.q = `%${q.toLowerCase()}%`;
    clauses.push(
      `(LOWER(title) LIKE @q OR LOWER(make) LIKE @q OR LOWER(model) LIKE @q OR LOWER(location_city) LIKE @q OR LOWER(location_state) LIKE @q)`
    );
  }

  if (condition) {
    params.condition = condition.toLowerCase();
    clauses.push('LOWER(condition) = @condition');
  }

  if (state) {
    params.state = state.toLowerCase();
    clauses.push('LOWER(location_state) = @state');
  }

  if (minYear) {
    params.minYear = Number(minYear);
    clauses.push('year >= @minYear');
  }

  if (maxYear) {
    params.maxYear = Number(maxYear);
    clauses.push('year <= @maxYear');
  }

  if (minPrice) {
    params.minPrice = Number(minPrice);
    clauses.push('price >= @minPrice');
  }

  if (maxPrice) {
    params.maxPrice = Number(maxPrice);
    clauses.push('price <= @maxPrice');
  }

  if (maxMileage) {
    params.maxMileage = Number(maxMileage);
    clauses.push('mileage <= @maxMileage');
  }

  const orderBy =
    sort === 'price-asc'
      ? 'price ASC'
      : sort === 'price-desc'
        ? 'price DESC'
        : 'created_at DESC';

  let query = `${baseQuery} WHERE ${clauses.join(' AND ')} ORDER BY ${orderBy}`;

  if (limit) {
    params.limit = Number(limit);
    query += ' LIMIT @limit';
  }

  const rows = db.prepare(query).all(params);
  res.json(rows.map(hydrateTruck));
});

router.get('/:idOrSlug', (req, res) => {
  const { idOrSlug } = req.params;

  let row = null;

  if (/^\\d+$/.test(idOrSlug)) {
    row = db.prepare(`${baseQuery} WHERE id = ?`).get(Number(idOrSlug));
  }

  if (!row) {
    row = db.prepare(`${baseQuery} WHERE slug = ?`).get(idOrSlug);
  }

  if (!row) {
    return res.status(404).json({ message: 'Listing not found' });
  }

  res.json(hydrateTruck(row));
});

router.post('/', (req, res) => {
  const payload = req.body || {};
  const requiredFields = ['title', 'make', 'model', 'year', 'price', 'mileage'];

  const missing = requiredFields.filter((field) => payload[field] === undefined);
  if (missing.length) {
    return res.status(400).json({
      message: 'Missing required fields',
      missing
    });
  }

  const normalized = prepareTruckRecord({
    ...payload,
    tags:
      typeof payload.tags === 'string'
        ? payload.tags.split(',').map((tag) => tag.trim())
        : payload.tags || [],
    specs: payload.specs || {}
  });

  try {
    const result = db
      .prepare(`
        INSERT INTO trucks (
          slug, title, make, model, year, price, mileage,
          powertrain, drivetrain, exterior_color,
          location_city, location_state, condition,
          description, photo_url, tags, specs
        )
        VALUES (
          @slug, @title, @make, @model, @year, @price, @mileage,
          @powertrain, @drivetrain, @exteriorColor,
          @locationCity, @locationState, @condition,
          @description, @photoUrl, @tags, @specs
        )
      `)
      .run(normalized);

    const created = db.prepare(`${baseQuery} WHERE id = ?`).get(result.lastInsertRowid);
    res.status(201).json(hydrateTruck(created));
  } catch (error) {
    if (error.message && error.message.includes('UNIQUE constraint failed: trucks.slug')) {
      return res.status(409).json({ message: 'Slug already exists. Provide a unique slug.' });
    }
    console.error('[truck:create] failed', error);
    res.status(500).json({ message: 'Unable to create truck listing' });
  }
});

module.exports = router;
