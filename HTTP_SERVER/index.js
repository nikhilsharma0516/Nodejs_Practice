const http =require('http');
const fs=require('fs');
const mySever=http.createServer((req,res)=>{
    const log =`${new Date()} ${req.url} : New Request Recevied \n`;
    fs.appendFile('log.txt',log,(err,data)=>{
        switch(req.url){
            case '/':
                res.end('Home Page');
                break;
            case '/about':
                res.end('My name is nikhil');
                break;
            default:
                res.end('404 Page Not Found');
                break;
            }
    })
    
})
mySever.listen(8000,()=>{
    console.log('Server started')
    console.log('Listening on port 8000')
})