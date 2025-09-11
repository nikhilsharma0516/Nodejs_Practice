const http =require('http');
const fs=require('fs');
const url =require('url');
const mySever=http.createServer((req,res)=>{
    const log =`${new Date()} ${req.url} : New Request Recevied \n`;
    if(req.url==='/favicon.ico'){
        return res.end();
    }
    const myUrl=url.parse(req.url,true);
    // console.log(myUrl);
    fs.appendFile('test_url.txt',log,(err,data)=>{
        switch(myUrl.pathname){
            case '/':
                res.end(`Hi ${myUrl.query.userName} Welcome to Home Page`);
                break;
            case '/about':
                 res.end(`Hi ${myUrl.query.userName} Welcome to About Page`);
                break;
            case '/search':
                const result=myUrl.query.search_query;
                res.end('here are your search results for '+ result);
                break;
            case '/signup':
                if(req.method==='POST'){
                    res.end('Form Submitted Successfully');
                }
                else if(req.method==='GET'){
                    res.end('This is Signup Page');
                }
            default:
                res.end('404 Page Not Found');
                break;
            }
    })
    
})
mySever.listen(8001,()=>{
    console.log('Server started')
    console.log('Listening on port 8001')
})