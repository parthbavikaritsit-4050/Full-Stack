const fs=require("fs");

const ReadableStream=fs.createReadStream("input.txt",{encoding:"utf8"});

ReadableStream.on("data",(chunk)=>{console.log("Chunk Recived:",chunk);
});

ReadableStream.on("end",()=>{console.log("Finished Reading");
})