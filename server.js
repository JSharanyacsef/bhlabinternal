const express =require("express");
const app=express();
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/index.html");
});
app.post("/register",(req,res)=>{
    res.send(
        `<h2>Registration</h2>
        name=${req.body.name}<br><br>
        phone=${req.body.phone}<br><br>
         email=${req.body.email}<br><br>
          pass=${req.body.pass}<br><br>


    `);
});
app.listen(3000,()=>{
console.log("runningat http://localhost:3000");});