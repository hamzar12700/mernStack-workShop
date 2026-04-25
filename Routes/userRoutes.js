import express from "express"
import { deleteData, getSingleData, insertData, showData, updateData } from "../controller/userController.js"
import upload from "../utils/multer.js"


let router = express.Router()


router.post('/insert', upload,insertData)
router.get('/showData',showData)
router.get('/:id',getSingleData)
router.delete('/:id',deleteData)
router.put('/:id',upload,updateData)

// updateData
// deleteData




export default router