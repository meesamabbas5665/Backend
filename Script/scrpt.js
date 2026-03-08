var jokes=require("one-liner-joke");
console.log(jokes.getRandomJoke());

var a=require("figlet");
a("Ramzan Mubarak", function(err,data){
    if(err){
        console.log("Something went wrong");
        console.dir(err);
        return;
    }
    console.log(data);
}

)