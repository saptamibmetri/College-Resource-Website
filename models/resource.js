const mongoose = require("mongoose");
const Subject = require("./subjects");
const Schema = mongoose.Schema;
 
const resourceScema = new Schema({
   tittle : {
      type :String,
      required :true ,
      trim: true
   },
   description: {
      type: String,
      trim: true,
      required : true
    },

    type:{
        type : String ,
        enum : ["doc","youtube"],
        required : true 
    },
    filepath : {
        type: String
    },
    youtube : {
        type : String
    },
    subjectid :{
        type : Schema.Types.ObjectId,
        ref: "Subject",
        required : true
    },
    moduleid :{
        type : Schema.Types.ObjectId,
        ref: "Module",
        required : true
    }

}, {
    timestamps: true
  }

)

const Resource = mongoose.model("Resource",resourceScema);
module.exports = Resource;
