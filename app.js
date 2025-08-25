require("dotenv").config();
const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

const app = express();
const connectDB = require("./db/db");
const router = require("./router/routes");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true
}));

app.use(flash());

app.use((req, res, next) => {
    res.locals.success_msg = req.flash("success_msg");
    res.locals.error_msg = req.flash("error_msg");
    next();
});

app.use("/hello", (req, res) => {
    res.send("Hello World");
});

// Use your main routes
app.use("/", router);

// Start server
const port = process.env.PORT || 8080;
connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log("Connected to DB and server started on port", port);
        });
    })
    .catch((error) => {
        console.error("Error connecting to the database:", error);
    });
