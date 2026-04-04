const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Backend de Cruuz Apk funcionando");
});

app.post("/api/login-key", async (_req, res) => {
  return res.json({
    success: false,
    message: "Aplicación desactivada"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
