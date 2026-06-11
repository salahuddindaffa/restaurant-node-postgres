class View{

    static printError(error){
        console.log(error);

    }
    static query1(query1){

        query1 = query1.map(obj=>{
            return{
                name : obj.name,
                price : obj.price,
                stock : obj.stock,
                category : obj.category,
                createdAt : obj.createdAt
            }
        })
        console.log(query1);

    }
        static query2(query2){

        query2 = query2.map(obj=>{
            return{
                name : obj.name,
                price : obj.price,
                stock : obj.stock,
                category : obj.category,
                createdAt : obj.createdAt
            }
        })
        console.log(query2);

    }
        static query3(query3){

        query3 = query3.map(obj=>{
            return{
                name : obj.name,
                price : obj.price,
                stock : obj.stock,
                category : obj.category,
                createdAt : obj.createdAt
            }
        })
        console.log(query3);

    }
        static query4(query4){

        query4 = query4.map(obj=>{
            return{
                name : obj.name,
                price : obj.price,
                stock : obj.stock,
                category : obj.category,
                createdAt : obj.createdAt
            }
        })
        console.log(query4);

    }
        static query5(query5){

        query5 = query5.map(obj=>{
            return{
                category: obj.category,
                totalStock:obj.totalStock,
                totalSales: obj.totalSales
            }
        })
        console.log(query5);

    }
}









module.exports = View