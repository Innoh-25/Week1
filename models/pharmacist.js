const {mongoose} = require('../db');

const {Schema} = mongoose;

//schema

const pharmacistSchema = new Schema({
    name: {type:String},
    phone_no: {type:Number},
    email: {type:String, unique:true, required:true}    
});

const pharmacist = mongoose.model("pharmacist", pharmacistSchema);

module.exports = {pharmacist}
