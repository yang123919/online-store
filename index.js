const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();
const port = 2000;

app.use(express.json());
app.use(cors());

mongoose
    .connect("mongodb://localhost:27017/onlineStore")
    .then(() => {
        console.log("MongoDB connected");
        app.listen(port, () => console.log(`Server running on port ${port}`));
    })
    .catch((err) => console.error(err));

app.use("/products", productRoutes);
