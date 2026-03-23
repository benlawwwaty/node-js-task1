require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');

const brandRoutes = require('./routes/brandRoutes');

const app = express();
const port = process.env.PORT || 4000;

dns.setServers(['1.1.1.1', '8.8.8.8']);

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile('views/index.html', { root: __dirname });
});

app.use('/api/brands', brandRoutes);

app.use((req, res) => {
  res.status(404).json({ status: 'fail', message: 'Route not found' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected ✅');
    console.log(mongoose.connection.host);
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((error) => {
    console.log('Error connecting to MongoDB:', error.message);
  });
