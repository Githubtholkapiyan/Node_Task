import express from 'express';


// console.log(express);

const app = express ();

const PORT = 3000;

app.listen(PORT, ()=>{

    console.log(`Server is Successfully Running on http://localhost:${PORT}`);
    
})

