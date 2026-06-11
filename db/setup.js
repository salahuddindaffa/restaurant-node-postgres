const pool =require("./config")


        let categories =`
        CREATE TABLE IF NOT EXISTS "Categories"(
        id SERIAL PRIMARY KEY,
        name varchar not null)
        `

            let menus =`
        CREATE TABLE IF NOT EXISTS "Menus"(
        id SERIAL PRIMARY KEY,
        name varchar not null,
        "CategoryId"  INT,
        stock INT,
        price INT,
        "createdAt" DATE,
        CONSTRAINT fk_CategoryId
        FOREIGN KEY ("CategoryId")
        REFERENCES "Categories"("id")
        )
        `
          let dropTable =`
        DROP TABLE IF EXISTS "Menus","Categories" CASCADE`
        

async function setup(params) {
    try {

        await pool.query(dropTable)
        console.log("Droppinh all table");
        await pool.query(categories)
        console.log("Create table Categories");
        await pool.query(menus)
        console.log("Create table Menus ");


       
    } catch (error) {
        console.log("Error create table",error);
        

      
    }
    
}
setup()