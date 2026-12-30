import yargs from "yargs";
import { hideBin } from "yargs/helpers";

yargs(hideBin(process.argv)).command("great <name>","Enter You Name",
    (yargs)=>{
    return yargs.option("age",{alias:"age",type:"string"})},
    
    (argv)=>{
        console.log(`Welcome ${argv.name}`);
       if(Number(argv.age)>18)
        console.log(`You Are Eligible`);
         
    }
)

.parse()