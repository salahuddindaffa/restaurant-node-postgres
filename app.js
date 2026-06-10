const  controller = require("./controller/controller")
const [, ,command,...input] = process.argv

switch (command) {
    case "query-1": controller.readQuery1()
        
        break;


       case "query-2": controller.readQuery2()
        
        break;

       case "query-3": controller.readQuery3()
        
        break;

       case "query-4": controller.readQuery4()
        
        break;

       case "query-5": controller.readQuery5()
        
        break;

    default:
        console.log("Command not foud");
        break;
}