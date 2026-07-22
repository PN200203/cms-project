const Navigation = require("../models/Navigation");

// Get Navigation Menu
exports.getNavigation = async (req, res) => {
  try {
    const navigation = await Navigation.find().sort({ order: 1 });

    res.json({
      success: true,
      navigation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};