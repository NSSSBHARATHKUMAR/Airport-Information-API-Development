require('reflect-metadata');
const express = require('express');
const { createConnection } = require('typeorm');
const airportRoutes = require('./routes/airport');

const app = express();
const PORT = process.env.PORT || 3000;

createConnection().then(() => {
  console.log('Database connected');

  app.use('/api/airport', airportRoutes);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((error) => console.log(error));
