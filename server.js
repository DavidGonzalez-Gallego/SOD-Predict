// predict/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { initModel } = require("./services/tfModelService");
const predictRoutes = require("./routes/predictRoutes"); 

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("[PREDICT] Error: MONGO_URI no está definido en .env");
  process.exit(1);
}

// Conexión a MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log("[PREDICT] MongoDB conectado"))
  .catch(err => {
    console.error("[PREDICT] Error MongoDB:", err);
    process.exit(1);
  });

app.use("/model", express.static("model")); 
app.use("/", predictRoutes);

app.listen(PORT, async () => {
  const serverUrl = `http://localhost:${PORT}`;
  console.log(`[PREDICT] Servicio escuchando en ${serverUrl}`);

  try {
    await initModel(serverUrl); 
    console.log("[PREDICT] Modelo inicializado y listo para predicciones");
  } catch (err) {
    console.error("[PREDICT] Error inicializando modelo, saliendo:", err.message);
    process.exit(1);
  }
});
