const  express = require('express');
const notesModel = require('./config/models/notes.model');

const app = express();

app.use(express.json());

app.post("/notes",async (req,res)=>{
  const {tittle, description , age} = req.body;
 const note =await notesModel.create({tittle, description,age
 })
 res.status(201).json({
  message:"Note created successfully",
  note
 })

} 
)


module.exports = app;