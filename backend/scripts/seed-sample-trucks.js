/* eslint-disable no-console */
const { replaceTrucksWithSamples } = require('../src/db');

try {
  replaceTrucksWithSamples();
  console.log('Seeded trucks table with curated demo listings.');
} catch (error) {
  console.error('Failed seeding trucks', error);
  process.exitCode = 1;
}
