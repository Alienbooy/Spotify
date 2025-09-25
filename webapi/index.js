
require('dotenv').config()

const express = require('express')
const bodyParser = require("body-parser");
const fileUpload = require('express-fileupload');

const db = require("./models/");

const app = express()
const port = 3000



app.use(express.static('public'));


app.use(bodyParser.urlencoded({ extended: false }));

app.use(bodyParser.json());


app.use(fileUpload({
    limits: { fileSize: 10 * 1024 * 1024 }, 
}));



// Usa force: true SOLO cuando quiera borrar y recrear la base de datos desde cero
//db.sequelize.sync({ force: false }).then(() => {
 //    console.log("db resync");
//});


db.sequelize.sync().then(() => {
    console.log("db sincronizada");
});

require("./routes")(app);


app.listen(port, () => {
    console.log(`App listening on port ${port}`)
})
