const express = require('express')
const employeeController = require('../Controllers/employeeController')

const routes = new express.Router()

//add employee
routes.post('/employee-add',employeeController.addEmployee)
//get all employee
routes.get('/employees',employeeController.getAllEmployee)

//get single employee
routes.get('/employee/:id/view',employeeController.getAEmployee)

//update employee
routes.put('/employee/:id/edit',employeeController.updateEmployee)

//delete employee
routes.delete('/employee/:id/remove',employeeController.removeEmployee)


module.exports = routes