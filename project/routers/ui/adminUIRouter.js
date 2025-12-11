import express from "express"

const router = express.Router()

router.get('/',async (req,res)=>{
    try{
        //fetch the api router
        const response = await fetch('http://localhost:3000/api/admin')
        if(response.status === 200){
            const data = await response.json()
            return res.render('pages/adminTable.ejs',{data})
        }
        else{
            return res.render('pages/adminTable.ejs',{data:[]})
        }
    }
    catch(err){
        console.log(err)
    }
})
router.get("/add",(req,res)=>{
    const pageName = 'add'
    return res.render('pages/adminAdd.ejs',{data:[],pageName})
})
export default router
