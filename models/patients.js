const {mongoose} = require('../db');
const {Schema} = mongoose;

//Creating the schema

const patientSchema = new Schema({
    name:String,
    idNo:{type:Number, unique:true},
    email:{type:String,unique:true, required:true}
});

const patient = mongoose.model("patient",patientSchema);

module.exports = {patient}