const express= require('express');
const app= express();
const port= 3000;

app.get("/profile", (req, res) => {
    const name = req.query.name;
    res.send("Welcome " + name);
});