import fs from 'fs';

// read File

fs.readFile("readfile.txt","utf-8",(err,filedata)=>{
    if (filedata) {
        console.log("Data read from the file 'readfile.txt' is : ",filedata);
    }
    else{
        console.log("Error :",err);
    }
});

// read filesync

try {
    const FileData=fs.readFileSync("readfile.txt","utf-8");
    console.log("reading data using readFileSync :~",FileData);
} catch (error) {
    console.log("readFileSync",error);
    
}

// Write file mechanisms

fs.writeFile("writefile.txt","Hello im here to write in file ","utf-8",(err)=>{
    if (err) {
        console.log("Error in Data writing in the file / Creation of new data file ",err);
        
    } else {
        console.log("Data file is written to the file");
        
    }
});

// writeFileSync

fs.writeFileSync("writeFileSync.txt","Im written using writeFileSync","utf-8"); 
console.log("File created using write file Sync !");

// updating content of the file using appendFile() function.

fs.appendFileSync

