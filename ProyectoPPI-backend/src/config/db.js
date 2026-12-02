import sql from 'mssql'
import dotenv from 'dotenv'
dotenv.config()

const stringConnection = {
    user: process.env.USER,
    password: process.env.PASSWORD,
    server: process.env.SERVER || 'localhost',
    database: process.env.DATABASE,
    port: parseInt(process.env.DB_PORT, 10) || 1433,
    options: {
        trustServerCertificate: true
    }
}

export async function getConnection(){

    try {
        let conn = await sql.connect(stringConnection)
        console.log("Conectados a la Base de datos")
        return conn
    } catch (error) {
        console.log(`Error en la conexion: ${error.message}`)
        return null
    }

}
