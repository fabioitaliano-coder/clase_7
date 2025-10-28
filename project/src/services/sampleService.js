const sampleModel = require('../models/sampleModel');

function getItems() {
  // Lógica de negocio simple delegada al modelo
  return sampleModel.getAll();
}

module.exports = { getItems };
