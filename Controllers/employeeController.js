const employees = require("../model/employeeModel")

//add employee

exports.addEmployee = async (req,res)=>{
    console.log("Inside addEmployee ");
    const {empMail,empName,salary,desgnation} = req.body
    try{
        const existingEmployee = await employees.findOne({empMail})
        if(existingEmployee){
            res.status(409).json("Employee Already exist!!!")
        }else{
            const newEmployee = new employees({
                empMail,empName,salary,desgnation
            })
            await newEmployee.save()
            res.status(200).json(newEmployee)
        }
    }catch(err){
        res.status(500).json(err)
    }
}
//get all employee
exports.getAllEmployee = async (req,res)=>{
    console.log("Inside getAllEmployee");
    try{
        const allEmployees = await employees.find()
        res.status(200).json(allEmployees)
    }catch(err){
        res.status(500).json(err)
    }
}
//get single employee
exports.getAEmployee = async (req,res)=>{
    console.log("Inside getAEmployee");
    const {id} = req.params
    try{
        const singleEmployee = await employees.findById({_id:id})
        res.status(200).json(singleEmployee)
    }catch(err){
        res.status(500).json(err)
    }
}

//update employee
exports.updateEmployee = async (req,res)=>{
    console.log("Inside updateEmployee");
    const {id} = req.params
    const  {empMail,empName,salary,desgnation} = req.body
    try{
        const updateUser = await employees.findByIdAndUpdate({_id:id},{
            empMail,empName,salary,desgnation
        },{new:true})
        res.status(200).json(updateUser)
    }catch(err){
        res.status(500).json(err)
    }
}

//delete single employee
exports.removeEmployee = async (req,res)=>{
    console.log("Inside removeEmployee");
    const {id} = req.params
    try{
        const deleteData = await employees.findByIdAndDelete({_id:id})
        res.status(200).json(deleteData)
    }catch(err){
        res.status(500).json(err)
    }
}