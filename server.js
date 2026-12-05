const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
console.log("iam in sever.js");
app.use(express.static("frontend"));


app.listen(port,function(){
    console.log("server is running on the port: http://localhost:" +port);
});