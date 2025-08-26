import express from 'express'
import { dataRegistration, deleteSpecificData, retrieveAllData, retrieveDataById, updateSpecificData } from '../controller/taskController.js'

const router = express.Router()

router.post('/tasks', dataRegistration)
router.get('/tasks', retrieveAllData)
router.get('/tasks/:id', retrieveDataById)
router.put('/tasks/:id', updateSpecificData)
router.delete('/tasks/:id', deleteSpecificData)

export default router;
