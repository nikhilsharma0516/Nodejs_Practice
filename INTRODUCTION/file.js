const fs=require('fs');
// fs.writeFileSync('text.txt','This is first file created by nodejs');
fs.writeFileSync('text.txt','This is updated text file by nodejs');

// // async
// fs.writeFile('text.txt','this file is updated by async method',()=>{})

// let result = fs.readFileSync('./contact.txt','utf-8')
// let result = fs.readFile('text.txt','utf-8')
fs.readFile('text.txt','utf8',(error,result)=>{
    if(error){
        console.log(error);
    }
    else{
        console.log(result);
    }
})
// console.log(result);
fs.appendFileSync('text.txt'," "+new Date().toLocaleString());
fs.writeFile('test.txt','this is a way to create a non blocking file ',()=>{})
console.log(1)
fs.readFile('test.txt','utf-8',(error,result)=>{
    if(error){
        console.log(error);
    } else console.log(result);
})
console.log(2)