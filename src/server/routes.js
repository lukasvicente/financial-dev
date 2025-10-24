const express = require('express');

const usersController = require('./controllers/users.controller')
const authController = require('./controllers/auth.controller')
const projectController = require('./controllers/project.controller')
const companyController = require('./controllers/company.controller')
const bankAccountController = require('./controllers/bank-account.controller')
const categoryController = require('./controllers/category.controller')
const transactionController = require('./controllers/transaction.controller')
const transactionDashboardController = require('./controllers/dashboard.controller')

const routes = express.Router();
 
//AUTH
routes.post('/users', usersController.createUser)
routes.post('/login', authController.loginUserAndPassword)

//PROJECT
routes.post('/project', projectController.store)
routes.get('/project', projectController.listAll)
routes.get('/project/:id', projectController.listOne)

//COMPANY
routes.post('/company', companyController.store)
routes.get('/company', companyController.listAll)
routes.get('/company/:id', companyController.listOne)

//BANK_ACCOUNT
routes.post('/bank-account', bankAccountController.store)
routes.get('/bank-account', bankAccountController.listAll)
routes.get('/bank-account/:id', bankAccountController.listOne)

//CATEGORY
routes.post('/category', categoryController.store)
routes.get('/category', categoryController.listAll)
routes.get('/category/:id', categoryController.listOne)

//TRANSACTION
routes.post('/transaction', transactionController.store)
routes.get('/transaction', transactionController.listAll)
routes.get('/transaction/:id', transactionController.listOne)
routes.post('/transaction/edit/:id', transactionController.update)
routes.delete('/transaction/delete/:id', transactionController.delete)

//TRANSACTION-DASHBOARD
routes.get('/transaction/dashboard/home-card', transactionDashboardController.cardHome)
routes.get('/transaction/dashboard/home-chart', transactionDashboardController.graficHomeRecepeitAndExpenseYear)
routes.get('/transaction/dashboard/home-grafic-type', transactionDashboardController.graficPieGroupType)
routes.get('/transaction/dashboard/home-transaction-backward', transactionDashboardController.transactionBackwardDueDate)


module.exports = routes; 