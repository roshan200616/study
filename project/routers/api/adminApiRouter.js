import express, { json } from "express";
//mysql file
import qureyExec from "../../serverConnection.js";

const router = express.Router()

//get all record end point
router.get('/', async (req, res) => {
    try {
        let page
        let limit
        let search
        let searchBy
        page = req.query.page || 1
        limit = req.query.limit || 5
        search = req.query.search || ''
        searchBy = req.query.searchBy || 'username'
        const limitNo = Number(limit)
        const pageNo = Number(page)
        const offset = (pageNo-1) * limitNo

        const response = {
            limit : 0,
            page:0,
            totalRecords : 0,
            search : '',
            searchBy : 'username',
            data:[]

        }

        const result = await qureyExec(`select admin_id,username,email,role from admin  
            where ${searchBy} like '%${search}%'`)
        
        const data = await qureyExec(`select admin_id,username,email,role from
             admin where ${searchBy} like '%${search}%'limit ${limitNo} offset ${offset}`)
        if (data.length === 0) {
            return res.status(404).json(response)
        }
        else {
            response.data = data
            response.limit = limitNo
            response.page = pageNo
            response.totalRecords = result.length
            response.search = search
            response.searchBy = searchBy
            return res.status(200).json(response)
        }
    }
    catch (err) {
        console.log(err.message)
        return res.status(500).send("server error")
    }
})
router.post('/login', async(req, res) => {
    try {
        const { email, password } = req.body;

        const result = await qureyExec(`select * from admin where email = ?`, [email]);
        if (result.affectedRows === 0) {
            return res.status(401).send("Invalid User.")
        }
        else {
            const orginalPassword = result[0].password;
            if(orginalPassword !== password) {
                req.session.IsLogged = false;
                req.session.user = {};
                return res.status(401).send('Invalid Passowrd');
            }
            req.session.IsLogged = true;
            req.session.user = result[0];
            return res.status(200).send("user Logged")
        }
    }
    catch (err) {
        res.status(500).send('Server Error : ', err)
    }
})
router.get('/:id',async(req,res)=>{
    try{
      const {id} = req.params
      const data = await qureyExec("select admin_id,username,email,password,role from admin where admin_id = ?",[id])
      if(data.length === 0 ){
        return res.status(404).json({message : "not found"})
      }    
      else{
        return res.status(200).json(data[0])
      }  
    }
    catch(err){
        console.log(err.message)
        return res.status(500).json({message : "server error"})
    }
})
router.post("/", async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        if (!username || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const values = [username, email, password, role];
        const result = await qureyExec(
            "INSERT INTO admin (username,email,password,role) VALUES (?,?,?,?)",
            values
        );
        if (result.affectedRows === 0) {
            return res.status(400).json({ message: "Bad request" });
        }
        else {
            return res.status(201).json({
                message: "Admin added successfully"
            });
        }

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            error: err.message
        });
    }
});
router.put('/:id',async(req,res)=>{
    try{
        const {id} = req.params
        const data = req.body
        const keys = Object.keys(data)
        const values = Object.values(data)
        const set  = keys.map(key=>`${key}=?`).join(",")
        const result = await qureyExec(`update admin set ${set} where admin_id = ?`,[...values,id])
        if(result.affectedRows === 0){
            return res.status(404).json({message:"not found"})
        }
        else{
            return res.status(200).json(data)
        }
    }
    catch(err){
        console.log(err.message)
        return res.status(500).json({message:"server error"})
    }
})
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params
        const result = await qureyExec(`delete from admin where admin_id=?`, [id])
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
