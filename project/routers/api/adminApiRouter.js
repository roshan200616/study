import express from "express";
//mysql file
import quryExec from "../../serverConnection.js";

const router = express.Router()
//get all record end point
router.get('/', async (req, res) => {
    try {
        const result = await quryExec(`select admin_id,username,email,role from admin`)
        // valadition
        if (result.length === 0) {
            return res.status(404).send("No records")
        }
        else {
            return res.status(200).json(result)
        }
    }
    catch (err) {
        console.log(err.message)
        return res.status(500).send("server error")
    }
})
router.post("/register",async (req, res) => {
    try {
        const {username,email,password,role} = req.body
        const values =[
            username,
            email,
            password,
            role
        ]
        if(username === ''||email === '' || password === '' || role === ''){
            return res.status(400).send(" all fileds are fill")        }
        const result = await quryExec("insert into admin(username,email,password,role) values(?,?,?,?)",values)
        console.log(result)
    }
    catch(err){
        console.log(err)
    }
})
router.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params
        const result = await quryExec(`delete from admin where admin_id=?`, [id])
        if (result.affectedRows === 0) {
            return res.status(404).send("Not found")
        }
        else {
            return res.status(200).send("Successful")
        }
    }
    catch (err) {
        console.log(err.message)
    }
})
export default router

