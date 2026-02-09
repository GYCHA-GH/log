const express = require('express');
const { Pool } = require('pg');
const app = express();

app.use(express.json(), express.static('public'));
const pool = new Pool({user:'postgres',host:'localhost',database:'postgres',password:'2468680',port:5432});

app.post('/register', async (req, res) => {
    await pool.query('INSERT INTO users (login,password,fio,phone,email) VALUES ($1,$2,$3,$4,$5)', Object.values(req.body));
    res.json({});
});

app.listen(3000);
