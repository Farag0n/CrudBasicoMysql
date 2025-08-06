import fs from 'fs';
import csv from 'csv-parser';
import db from './db.js';

export const uploadCSV = (ruteCSV) => {
    fs.createReadStream(ruteCSV)
    .pipe(csv())
    .on('data', (row) =>{
        const {name, lastname, lastname2, email, charge, city, salary, age} = row;

        const insertQuery = `
            INSERT INTO Employees(name, lastname, lastname2, email, charge, city, salary, age)
            VALUES(?,?,?,?,?,?,?,?)
        `;

        db.query(
            insertQuery,
            [name,lastname,lastname2,email,charge,city,salary,age],
            (err, result) => {
                if (err) {
                    console.error('Error insertando fila',err.message)
                }
                else {
                console.log('La imformacion se agrego de forma exitos')
                }
            }
        )
        .on('end', () => {
            console.log('La sesion se a cerrado exitosamente');
        });
    });
}


