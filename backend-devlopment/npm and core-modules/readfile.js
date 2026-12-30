const { log } = require("console");

const fs=require("fs").promises

async function readData(){

    try{

        const data= await fs.readFile("data.txt");
        console.log(data.toString());
        
    }
    catch(error){
        console.log(error);
        
    }
    

}
readData();