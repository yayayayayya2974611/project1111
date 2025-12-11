const express = require('express');
const app = express();
const mysql = require('mysql2');

// Исправьте настройки парсинга
app.use(express.urlencoded({ extended: true })); // extended: true вместо false
app.use(express.json());

// доступ к файлам
app.use(express.static('.'));

// подключение к базе данных
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1111',
    database: 'pract'
});

// проверка подключения к базе данных
db.connect((err) => {
    if (err) {
        console.error('Ошибка подключения к базе данных:', err);
        return;
    }
    console.log('Подключено к базе данных');
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/iii", (req, res) => {
    const winner = req.body.msg; 
    
    console.log(winner);
 if (winner === 'O') {
       
        const sql = 'INSERT INTO schet (winner_O, winner_X) VALUES (1, 0)';
        db.query(sql, (err, result) => {
            if (err) {
                console.error(err);
                
            } else {
                
                res.redirect('/');
            }
        });
    } 
    else if (winner === 'X') {

        const sql = 'INSERT INTO schet (winner_O, winner_X) VALUES (0, 1)';
        db.query(sql, (err, result) => {
            if (err) {
                console.error(err);
              
            } else {
               
                res.redirect('/');
            }
        });
    } 

});

app.post("/iiii", (req, res) => {
   
    
        const sql = 'SELECT SUM(winner_O) AS победы_нолика, SUM(winner_X) AS победы_крестика FROM schet;';
        db.query(sql, (err, result) => {
            if (err) {
                console.error(err);
                
            } else {
                res.send(result);
                
            }
        });

   

});

app.post("/iiiii", (req, res) => {
   
    
        const sql = 'DELETE FROM schet';
        db.query(sql, (err, result) => {
            if (err) {
                console.error(err);
                
            } else {
                res.redirect('/');
                
            }
            
        });

   

});

app.listen(3000, () => {
    console.log('Сервер успешно запущен');
});

