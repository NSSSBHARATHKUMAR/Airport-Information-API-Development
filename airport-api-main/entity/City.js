const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'City',
  tableName: 'cities',
  columns: {
    id: { primary: true, type: 'int', generated: true },
    name: { type: 'varchar' },
    country_id: { type: 'int' },
    is_active: { type: 'boolean'},
    lat: { type: 'float' },
    long: { type: 'float' }
  },
  relations: {
    country: {
      type: 'many-to-one',
      target: 'Country',
      joinColumn: { name: 'country_id' },
      onDelete: 'SET NULL'
    },
    airports: {
      type: 'one-to-many',
      target: 'Airport',
      inverseSide: 'city'
    }
  }
});
