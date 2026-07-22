const mongoose = require("mongoose");

const navigationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  slug: {
    type: String,
    required: true,
    unique: true,
  },

  order: {
    type: Number,
    default: 1,
  },
});

module.exports = mongoose.model("Navigation", navigationSchema);