const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoriesRoutes")

const app = express();
const port = 2000;

app.use(express.json());
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

mongoose
    .connect("mongodb://localhost:27017/onlineStore")
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error(err));

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);

