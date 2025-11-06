const mongoose = require('mongoose')

const employeeSchema = new mongoose.Schema({
    empMail:{
        type:String,
        required:true,
        unique:true
    },
    empName:{
        type:String,
        required:true
    },
    salary:{
        type:String,
        required:true
    },
    desgnation:{
        type:String,
        required:true
    },
})

const employees = mongoose.model("employees",employeeSchema)
module.exports = employees