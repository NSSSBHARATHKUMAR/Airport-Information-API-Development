const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'Airport',
  tableName: 'airports',
  columns: {
    id: { primary: true, type: 'int', generated: true },
    icao_code: { type: 'varchar' },
    iata_code: { type: 'varchar' },
    name: { type: 'varchar' },
    type: { type: 'varchar' },
    city_id: { type: 'int' },
    latitude_deg: { type: 'float' },
    longitude_deg: { type: 'float' },
    elevation_ft: { type: 'int' },
  },
  relations: {
    city: {
      type: 'many-to-one',
      target: 'City',
      joinColumn: { name: 'city_id' },
      onDelete: 'SET NULL'
    }
  }
});
