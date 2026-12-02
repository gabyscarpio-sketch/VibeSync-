import "dotenv/config";
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

// Ruta de prueba: comprueba que el backend responde
app.get("/api/salud", (req, res) => {
  res.json({ ok: true, mensaje: "El servidor funciona" });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://127.0.0.1:${PORT}`);
});
