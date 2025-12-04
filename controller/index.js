const fs = require('fs');
const path = require('path');

const fileContent = path.join(__dirname , "../data/data.json")

exports.getHomePage=(req,res,next)=>{
    fs.readFile(fileContent , (err , data )=>{
        if (err && err.code === "ENOENT") {
            return res.render("index", {
                title: "Birth Days",
                data: []
            });
        }
        if(!err){
            const birthDays = JSON.parse(data);
            res.render('index',{title : 'Birth Days' , data:birthDays});

        }


    
    })
    
}



