const {Category,Menu} = require ("./class")
const pool = require("../db/config")


class Model{


    static async readQuery1(){
        try {
            let query =`
            SELECT m.name, m.price, m.stock, c.name AS category, m."createdAt"
            FROM "Categories" c
            INNER JOIN "Menus"m
            ON c.id = m."CategoryId"
            WHERE c.name = 'Drink' AND date_part('year',m."createdAt") =2021 AND  date_part('month',m."createdAt") BETWEEN 5 AND 6`
 
            let {rows} = await pool.query(query)
            let result = rows.map(obj=>{
                return new Menu(obj.name,obj.category,obj.stock,obj.price,obj.createdAt)
            })
            return result
            
            
        } catch (error) {
            console.log(error.message);
            
        }
    }
    static async readQuery2(){
        try {
            let query2 = `
            SELECT m.name, m.price, m.stock, c.name AS category, m."createdAt"
            FROM "Categories"c
            INNER JOIN "Menus"m
            ON c.id = m."CategoryId"
            WHERE m.stock = (SELECT MAX(m2.stock)
                FROM "Categories"c2
                INNER JOIN "Menus"m2
                ON c2.id = m2."CategoryId")`

                let {rows} = await pool.query(query2)
            let result = rows.map(obj=>{
                return new Menu(obj.name,obj.category,obj.stock,obj.price,obj.createdAt)
            })
            return result
        } catch (error) {
            console.log(error.message);
            
        }
    }
    static async readQuery3(){
        try {
            let query3 = `SELECT m.name, m.price, m.stock, c.name AS category, m."createdAt"
            FROM "Categories" c
            INNER JOIN "Menus"m
            ON c.id = m."CategoryId"
            WHERE m.name ILIKE '%BURGER%' `


            let {rows} = await pool.query(query3)
            let result = rows.map(obj=>{
                return new Menu(obj.name,obj.category,obj.stock,obj.price,obj.createdAt)
            })
            return result
            
        } catch (error) {
            console.log(error.message);
            
        }

    }
    static async readQuery4(){
        try {
            let query4 = `SELECT m.name, m.price, m.stock, c.name AS category, m."createdAt"
            FROM "Categories"c
            INNER JOIN "Menus"m
            ON c.id = m."CategoryId"
            WHERE  m."createdAt" BETWEEN '2021-06-02' AND '2021-07-09'
                            AND m.stock = (SELECT MAX(m2.stock)
                                FROM "Categories"c2
                                INNER JOIN "Menus"m2
                                ON c2.id = m2."CategoryId"
                                WHERE  m2."createdAt" BETWEEN '2021-06-02' AND '2021-07-09'
                                )`


            let {rows} = await pool.query(query4)
            let result = rows.map(obj=>{
                return new Menu(obj.name,obj.category,obj.stock,obj.price,obj.createdAt)
            })
            return result
            
        } catch (error) {
            console.log(error.message);
            
        }
    }
    static async readQuery5(){
        try {
            let query5 = 
            `SELECT
            c.name AS category, SUM(m.stock) AS "totalStock",SUM(m.stock * m.price) AS "totalSales"
            FROM "Categories" c
            INNER JOIN "Menus"m
            ON c.id = m."CategoryId"
            GROUP BY c.name 
            HAVING SUM(m.stock * m.price) > 3000000
            ORDER BY "totalSales" DESC`


            let {rows} = await pool.query(query5)
            let result = rows.map(obj=>{
                return new Category(obj.category,obj.totalStock,obj.totalSales)
            })
            return result
            
        } catch (error) {
            console.log(error.message);
            
        }
    }
}
module.exports = Model
