const express = require("express");

const app = express();

app.use(express.json());

const notes = []; //This is bad actually - eventually we'll learn about databases mongodb, postgres,mysql

//POST - create a note
app.post("/notes", function(req,res){
    const note = req.body.note;
    notes.push(note);

    res.json({
        message: "Done!"
    })
})


//GET - get all notes
app.get("/notes",function(req,res){
    res.json({
        notes
    })
})

const path = require("path");

app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

app.listen(3000);