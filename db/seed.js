
const pool = require('./config')
const fs = require('fs').promises

     

async function seed() {
    
    try {
         let dataCat  = JSON.parse (await fs.readFile("./data/categories.json", "utf-8"))
        dataCat = dataCat.map(obj => {
            return `('${obj.name}')`
        })
        let dataMenus = JSON.parse(await fs.readFile("./data/menus.json","utf-8"))
        dataMenus = dataMenus.map(obj=>{
            return `('${obj.name}','${obj.CategoryId}','${obj.stock}','${obj.price}','${obj.createdAt}')`
        })

        let Categories = ` 
        INSERT INTO "Categories" (name)
        VALUES ${dataCat}`

        let Menus = `
        INSERT INTO "Menus" (name, "CategoryId",stock,price,"createdAt")
        VALUES ${dataMenus}`

        await pool.query(Categories)
        console.log("Succses sending Categories");
        await pool.query(Menus)
        console.log("Succses sending Menus");
        
    } catch (error) {
        console.log('Error sending ',error);
        
    }
    
}
seed()
