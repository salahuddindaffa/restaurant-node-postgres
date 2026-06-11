const pg = require('pg')
const {Pool} = pg

const pool = new Pool({
    user: 'postgres',
  password: 'Dvasji2233',
  host: 'localhost', // '127.0.0.1'
  port: 5432,
  database: 'RestaurantDB',
  idleTimeoutMillis: 500

})

module.exports = pool