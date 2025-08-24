//https://www.npmjs.com/package/mysql
import mysql2 from 'mysql2' // o tambien const mysql = require('mysql');
var conectar = mysql2.createConnection({
      host     : '127.0.0.1',
      port     : '3306',
      user     : 'root',
      password : 'Victor1234',
      database : 'estudiante'
  });

  conectar.connect(function(err) {
      if (err) {
          console.error('Error en la conexion: ' + err.stack);
      return;
    }
 
        console.log('conexion exitosa ID: ' + conectar.threadId);
  });

  export {conectar}