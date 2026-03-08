const express = require("express");
// const figlet = require("figlet");
const app=express();

app.use(function(req,res,next){
    console.log("This is middleware111");
    next();
});

app.use(function(req,res,next){
    console.log("This is second middleware");
    next(); 
});

app.get("/home", function(req,res){
    res.send("Hello World");

})

app.get("/about", function(req,res){
    res.send("This is about page");
})

app.listen(3000);