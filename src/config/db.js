const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'api_clientes',
    port: 3307
});

connection.connect((err) => {

    if (err) {
        console.log(err);
    } else {
        console.log('Conectado a MySQL');
    }

});

module.exports = connection;