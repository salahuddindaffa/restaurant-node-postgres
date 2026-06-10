const Model = require("../model/model")
const View = require("../view/view")

class Controller{
    static async readQuery1(){
      try {

          let query1 = await Model.readQuery1()
            View.query1(query1)
        
      } catch (error) {
        
      }
    }
      static async readQuery2(){
      try {

          let query2 = await Model.readQuery2()
            View.query2(query2)
        
      } catch (error) {
        
      }
    }
      static async readQuery3(){
      try {

          let query3 = await Model.readQuery3()
            View.query3(query3)
        
      } catch (error) {
        
      }
    }
      static async readQuery4(){
      try {

          let query4 = await Model.readQuery4()
            View.query4(query4)
        
      } catch (error) {
        
      }
    }
      static async readQuery5(){
      try {

          let query5 = await Model.readQuery5()
            View.query5(query5)
        
      } catch (error) {
        
      }
    }
}
module.exports = Controller