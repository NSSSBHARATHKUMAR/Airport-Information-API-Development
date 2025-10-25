const express = require('express');
const router = express.Router();
const { getRepository } = require('typeorm');
const NodeCache = require('node-cache')
// const Airport = require('../entity/Airport');
// const City = require('../entity/City');
// const Country = require('../entity/Country');

// Initialize a cache for 10 minutes
const cache = new NodeCache({ stdTTL: 600 });

// GET /api/airport/:iata_code
router.get('/:iata_code', async (req, res) => {
  const { iata_code } = req.params;

  // Input Validation for IATA code
  if (!/^[A-Z]{3}$/.test(iata_code)) {
    return res.status(400).json({ message: 'Invalid IATA code format' });
  }

  // checking cache first 
  const cachedData = cache.get(iata_code);
  if (cachedData) {
    console.log(`Cache hit for: ${iata_code}`);
    return res.json(cachedData);
  }

  try {
    const airportRepo = getRepository('Airport');

    const airport = await airportRepo.findOne({
      where: { iata_code },
      relations: ['city', 'city.country']
    });

    if (!airport) {
      return res.status(404).json({ message: 'Airport not found' });
    }

    const responseData = {
      airport: {
        id: airport.id,
        icao_code: airport.icao_code,
        iata_code: airport.iata_code,
        name: airport.name,
        type: airport.type,
        latitude_deg: airport.latitude_deg,
        longitude_deg: airport.longitude_deg,
        elevation_ft: airport.elevation_ft,
        address: {
          city: airport.city
            ? {
                id: airport.city.id,
                name: airport.city.name,
                country_id: airport.city.country_id,
                is_active: airport.city.is_active,
                lat: airport.city.lat,
                long: airport.city.long
              }
            : null,
          country: airport.city && airport.city.country
            ? {
                id: airport.city.country.id,
                name: airport.city.country.name,
                country_code_two: airport.city.country.country_code_two,
                country_code_three: airport.city.country.country_code_three,
                mobile_code: airport.city.country.mobile_code,
                continent_id: airport.city.country.continent_id
              }
            : null
        }
      }
    };

    // cache the response
    cache.set(iata_code, responseData)
    console.log(`Cache set for: ${iata_code}`);

    return res.json(responseData);
  } catch (error) {
    console.error(`Error retrieving airport for IATA: ${iata_code}`, error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
