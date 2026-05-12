
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser=require('body-parser');
const path = require('path');
//const bodyParser = require('bodyparser');
const app = express();
const PORT =3000;
const FILE = "messages.json";




app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use(bodyParser.json());


if(!fs.existsSync(FILE)){
   fs.writeFileSync(FILE,"[]");
}




app.get("/messages",(req, res) => {
    const data =
JSON.parse(fs.readFileSync(FILE));
 res.json(data);
});



app.post("/messages",(req, res) => {
    const {text} = req.body;
    if (!text){
        return res.status(400).send("no text found");

}

console.log("Received message:",text)
    res.status(200).send({ message:"message received",text});

});






   try{

    let messages = [];
    if
    (fs.existsSync('messages.json')){
        messages =

    JSON.parse(fs.readFileSync('message.json'));

     }
     const  newMessage ={id:

    Date.now(), text };
       messages.push(newMessage);
       fs.writeFileSync('message.json',
    JSON.stringify(messages,null,2));

       res.status(201).json(newMessage);
     }catch (error){
        //res.status(500).send('Server error');
     }








   // delete messages

app.delete("/messages", (req, res) => {
    fs.writeFileSync(FILE, "[]");
    res.status(200).send("All messages cleared")
});

app.listen(PORT,()=>{
    console.log(`Server runnig at http://localhost:${PORT}`);

});

