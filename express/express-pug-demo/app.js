import express from 'express'

const app=express();

app.set("view engine","pug");
app.set("views","./views");

const Port=3000;

app.get("/",(req,res)=>{
    res.render('index',{
        title:'Express Pug Demo',
        message:'Welcome to express with pug'
    })
})

app.get("/about",(req,res)=>{
    res.render('about',{
        title:'About Page',
        message:'Welcome to about page'
    })
})

app.get("/profile",(req,res)=>{
   const user={
    name:"Parth Bavikar",
    age:21,
    profession:"Student",
    skills:["React","Html Css","Js","MongoDb","Sql"]
   }
    res.render('profile',{
        title:"User Profile",
        user:user
    })
})


app.listen(Port,console.log("Running on Port 3000"));