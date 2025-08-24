import { conectar } from "../models/db_conectar.js";

var Crud = {};

Crud.leer = (req, res) => {
    const sql = `
        SELECT 
            e.id_estudiante, 
            e.carne, 
            e.nombres, 
            e.apellidos, 
            e.direccion, 
            e.telefono, 
            e.correo_electronico, 
            e.id_tipo_sangre,
            ts.sangre, 
            DATE_FORMAT(e.fecha_nacimiento, "%d-%m-%Y") as fecha_nacimiento
        FROM estudiantes e
        LEFT JOIN tipos_sangre ts ON e.id_tipo_sangre = ts.id_tipo_sangre
    `;
    conectar.query(sql, (error, estudiantes) => {
        if (error) {
            throw error;
        } else {
            conectar.query('SELECT id_tipo_sangre, sangre FROM tipos_sangre', (err, tipos_sangre) => {
                if (err) {
                    throw err;
                } else {
                    res.render("Estudiantes/index", { resultados: estudiantes, tipos_sangre });
                }
            });
        }
    });
};

Crud.mae = (req, res) => {
    const btn_agregar = req.body.btn_agregar;
    const btn_modificar = req.body.btn_modificar;  
    const btn_eliminar = req.body.btn_eliminar;

    const carne = req.body.carne;
    const nombres = req.body.nombres;
    const apellidos = req.body.apellidos;
    const direccion = req.body.direccion;
    const telefono = req.body.telefono;
    const correo_electronico = req.body.correo_electronico;
    const id_tipo_sangre = req.body.id_tipo_sangre;
    const fecha_nacimiento = req.body.fecha_nacimiento;

    if (btn_agregar) {
        conectar.query(
            'insert into estudiantes set ?', {carne:carne, nombres:nombres, apellidos:apellidos, direccion:direccion, telefono:telefono, correo_electronico:correo_electronico, id_tipo_sangre:id_tipo_sangre, fecha_nacimiento:fecha_nacimiento},(error, estudiantes)=> {
                if (error) {
                    throw error;
                } else {
                    res.redirect('/');
                }
            }
        )
    }

    if (btn_modificar) {
        conectar.query(
            'update estudiantes set ? where carne = ?', [{carne:carne, nombres:nombres, apellidos:apellidos, direccion:direccion, telefono:telefono, correo_electronico:correo_electronico, id_tipo_sangre:id_tipo_sangre, fecha_nacimiento:fecha_nacimiento},carne],(error, estudiantes)=> {
                if (error) {
                    throw error;
                } else {
                    res.redirect('/');
                }
            }
        )
    }

    if (btn_eliminar) {
        conectar.query(
            'delete from estudiantes where carne = ?', [carne], (error, estudiantes) => {
                if (error) {
                    throw error;
                } else {
                    res.redirect('/');
                }
            }
        )
    }
};

Crud.leerTiposSangre = (req, res) => {
    const sql = 'SELECT id_tipo_sangre, sangre FROM tipos_sangre ORDER BY sangre';
    conectar.query(sql, (error, tipos_sangre) => {
        if (error) {
            throw error;
        } else {
            res.render("TiposSangre/index", { tipos_sangre });
        }
    });
};

export { Crud };