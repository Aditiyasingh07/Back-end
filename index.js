require('dotenv').config()
const express = require('express');
// import express from 'express';

const app = express();

const PORT = process.env.PORT

app.get('/', (req, res) => {
    return res.send('Hello, World!');
})
app.get('/about', (req, res) => {
    return res.send('Hello, World! this is the about page');
})
app.get('/contact', (req, res) => {
    return res.send('Hello, World! this is the contact page');
})

app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})