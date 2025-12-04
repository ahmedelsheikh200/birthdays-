const express = require ('express');
const app = express()
const bodyParser = require('body-parser')
const port = 3000;
const path = require('path');
const indexRouter = require('./routers/index')
const addRouter = require('./routers/add')
const birthdayRouter = require('./routers/birthdays');


app.set('view engine', 'ejs');
app.set('views','views')
app.use(express.static(path.join(__dirname,"./public")));
app.use(bodyParser.urlencoded())

app.use(indexRouter);
app.use('/add' ,addRouter);
app.use('/birthdays' , birthdayRouter);




app.listen(port,()=>{
    console.log(`The App Running on port ${port}`);
})
