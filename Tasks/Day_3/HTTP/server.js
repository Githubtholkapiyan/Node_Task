import http from 'http';

const server = http.createServer(()=>{

    console.log("server created");
    
})

const port = 3000

server.listen(port, ()=>{

   console.log(`Server Running http://localhost:${port}`);
    
})