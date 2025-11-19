const express = require("express");
const path = require("path");

const app = express();

// Archivos públicos (CSS, imágenes, etc)
app.use(express.static(path.join(__dirname, "public")));

// Ruta para mostrar el index.html
app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Ruta de compra que manda a WhatsApp
app.get("/comprar/:producto", (req, res) => {
const producto = req.params.producto;
const telefono = "521234567890"; // Cambia al número real

res.redirect(
`https://wa.me/${telefono}?text=Hola,%20quiero%20comprar%20${producto}`
);
});

// Iniciar servidor
app.listen(3000, () =>
console.log("Servidor corriendo en [http://localhost:3000](http://localhost:3000)")
);
