
const fs = require('fs');
const path = require('path');
const fileContent = path.join(__dirname,"../data/data.json")

exports.getAdd = (req,res,next)=>{
    res.render('add',{title:'add'})
}


exports.postAdd = (req , res , next)=>{
      const {  day, month, year ,name } = req.body;

    // Create a date string in ISO format: yyyy-mm-dd
    const dateString = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    const date = new Date(dateString);
    const newBirthDay = {
        name: name,
        date: date.toISOString().split('T')[0] // stored as yyyy-mm-dd
    };
    let birthdays = [] ;
    fs.readFile(fileContent , (err , data)=>{
         
        if (!err){
            birthdays = JSON.parse(data);
        }
        birthdays.push(newBirthDay);
        fs.writeFile(fileContent , JSON.stringify(birthdays),(err)=>{
            if (!err){
                console.log ("data saved ");
                res.redirect('/');

            }

        })
        

    
    })
}



