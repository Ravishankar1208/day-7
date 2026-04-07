const mongoose = require('mongoose');

function connectToDb() {
  mongoose.connect(process.env.MONGO_URI)
  .then(()=>{
    console.log("Connected to MongoDB");
  })
    .catch((err)=>{
    console.log("DB Error:", err);
  })
}


module.exports  = connectToDb;