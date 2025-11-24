const express = require('express');
const { db } = require('../db');

const router = express.Router();

router.post('/', (req, res) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    experienceYears,
    equipmentType,
    preferredFreight,
    homeBase,
    message
  } = req.body || {};

  if (!firstName || !lastName || !email || !phone) {
    return res.status(400).json({
      message: 'First name, last name, email, and phone are required.'
    });
  }

  const stmt = db.prepare(`
    INSERT INTO applications (
      first_name, last_name, email, phone,
      experience_years, equipment_type, preferred_freight,
      home_base, message
    ) VALUES (
      @firstName, @lastName, @email, @phone,
      @experienceYears, @equipmentType, @preferredFreight,
      @homeBase, @message
    )
  `);

  const result = stmt.run({
    firstName,
    lastName,
    email,
    phone,
    experienceYears: experienceYears || null,
    equipmentType: equipmentType || null,
    preferredFreight: preferredFreight || null,
    homeBase: homeBase || null,
    message: message || null
  });

  res.status(201).json({
    id: result.lastInsertRowid,
    submittedAt: new Date().toISOString()
  });
});

router.get('/insights', (_req, res) => {
  const summary = db
    .prepare(
      `
      SELECT
        COUNT(1) as total,
        AVG(experience_years) as avgExperience,
        MAX(created_at) as lastSubmission
      FROM applications
    `
    )
    .get();

  res.json({
    totalSubmissions: summary.total || 0,
    averageExperience: summary.avgExperience ? Number(summary.avgExperience).toFixed(1) : '0.0',
    lastSubmission: summary.lastSubmission
  });
});

module.exports = router;
