const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
     
    if(req.url==='/'){
          fs.readFile("formValues.txt","utf8",(err, data) => {

              const savedData =  data.toString();

            res.setHeader("Content-Type", "text/html");

            res.end(`
                <h2>${savedData}</h2>

                <form action="/message" method="POST">
                    <label>Name:</label>
                    <input type="text" name="username">
                    <button type="submit">Add</button>
                </form>
            `);
        });
    }else{
        if(req.url==="/message"){
            let body = [];

            req.on("data",(chunks)=>{
                body.push(chunks);
            });
            req.on('end',()=>{
                let buffer = Buffer.concat(body);
                let formData = buffer.toString();
                let formValues = formData.split('=')[1];
                
                fs.writeFile('formValues.txt',formValues,(err)=>{
                     res.statusCode=302;
                     res.setHeader('Location','/');
                     res.end();
                });

            });
        }
    }

    
    
});

const port = 3000;

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
