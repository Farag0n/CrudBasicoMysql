import mysql from 'mysql2';

const db = mysql.createConnection({
    host: 'localhost',
    user: 'faragon',
    password: 'Ultron0-5',
    database: 'Riwi'
});

db.connect(err => {
    if (err) {
        console.log('Error conectando a la base de datos', err);
        return;
    }
    console.log('Coneccion exitosa y operativa');
});

export default db;
