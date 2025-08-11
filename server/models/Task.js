const mongoose = require('mongoose');
const customerSchema = new mongoose.Schema({
  name: String,
  details: String,
});
module.exports = mongoose.model('Customer', customerSchema);