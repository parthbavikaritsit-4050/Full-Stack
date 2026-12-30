import express from 'express';
import logger from './middleware/logger.js';
import errorHandler from './middleware/errorhandler.js';



const app=express();

app.use(logger);
app.use(errorHandler);

app.get('/',(req,res)=>{
res.status(200).send("Home Page")
});

app.get('/products/:id',(req,res)=>{
    const id = req.params.id;
    res.status(200).send("Product with ID: "+id);
});


app.get('/products',(req,res)=>{
res.status(200).send("Get All Products")
});

app.post('/products',(req,res)=>{
    res.status(200).send("New Product Addedd")
});

app.put('/products/:id',(req,res)=>{
    const id=req.params.id;
    res.status(200).send("Product:"+id+" Upadated")
});

app.delete('/products/:id',(req,res)=>{
    const id = req.params.id;
    res.status(200).send("The Product:"+id+" Deleted")
});


app.listen(5000,()=>{console.log("Running On Port 5000");});
