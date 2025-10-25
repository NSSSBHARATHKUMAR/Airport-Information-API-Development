module.exports = {
  type: 'sqlite',
  database: 'airport.db',
  synchronize: true,
  logging: false,
  entities: [
    'entity/*.js'
  ]
};
