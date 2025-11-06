import fs from 'fs';

fs.writeFile("sample.txt","Hello",(err)=>{
    if (err) {
        console.log(err);
        
    }
})


fs.appendFile("sample.txt", "\n Thank you",(err)=>{
    if (err) {
        console.log(err);
        
    }
    console.log("data added successfully");
    
})

fs.rename("sample.txt", "trailer.txt", (err)=>{
    if (err) {
        console.log(err);
        
    }
    console.log("Renamed");
    
})