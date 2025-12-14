const express = require("express");
const app = express();

// Import routes
const loginRoute = require("./Routes/login");
const signupRoute = require("./Routes/signup");

// Home route
app.get("/", (req, res) => {
    res.send("<h2>Welcome to Express Routing Demo</h2>");
});

// Use routes
app.use("/Login", loginRoute);
app.use("/Signup", signupRoute);

// Route with parameters
app.get("/display/:username/:password", (req, res) => {
    const user = req.params.username;
    const pwd = req.params.password;

    res.send(
        "<h2>Display Page</h2>" +
        "<p>Username: " + user + "</p>" +
        "<p>Password: " + pwd + "</p>"
    );
});

// Start server
app.listen(8080, () => {
    console.log("Server running at http://localhost:8080");
});
