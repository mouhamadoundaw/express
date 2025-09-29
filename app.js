const express = require("express");
const path = require("path");
const app = express();

// Configuration du moteur de template (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware pour fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Middleware personnalisé pour vérifier les heures ouvrables
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = dimanche, 6 = samedi
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Autoriser la requête
  } else {
    res.send("<h1>⚠️ Le site est disponible uniquement du lundi au vendredi, de 9h à 17h.</h1>");
  }
});

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Lancement du serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
