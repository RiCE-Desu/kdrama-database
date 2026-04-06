const mysql = require("mysql2");

// koneksi ke MySQL
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "kdrama_db",
});

module.exports = db.promise();