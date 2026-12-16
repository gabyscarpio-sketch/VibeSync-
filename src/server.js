import "dotenv/config";
import express from "express";
import { vibes } from "./vibes/vibes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/salud", (req, res) => {
  res.json({ ok: true, mensaje: "El servidor funciona" });
});

// Lista de vibras para la galería (sin exponer artistas ni géneros)
app.get("/api/vibes", (req, res) => {
  const lista = vibes.map(({ id, image, label, keywords }) => ({
    id,
    image,
    label,
    keywords,
  }));
  res.json(lista);
});

app.listen(PORT, () => {
  console.log(`Servidor en http://127.0.0.1:${PORT}`);
});
