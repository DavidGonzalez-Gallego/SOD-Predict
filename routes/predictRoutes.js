// predict/routes/predictRoutes.js
const express = require("express");
const router = express.Router();
const { health, ready, doPredict } = require("../controllers/predictController");

router.get("/health", health);
router.get("/ready", ready);
router.post("/predict", doPredict);

module.exports = router;
