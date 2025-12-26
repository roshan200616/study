import express from "express"

const router = express.Router()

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
        //fetch the api router
        const response = await fetch(`http://localhost:3000/api/admin?limit=${limit}&page=${page}&search=${search}&searchBy=${searchBy}`)
        if (req.session.IsLogged) {
            if (response.status === 200) {
                const adminRes = await response.json()
                const records = adminRes.totalRecords
                const pageCount = Math.ceil(records / limit)
                const limitNo = adminRes.limit
                const currentPage = adminRes.page
                const search = adminRes.search
                const searchBy = adminRes.searchBy
                const IsLogged = req.session.IsLogged
                return res.render('pages/adminTable.ejs', { data: adminRes.data, pageCount, currentPage, limitNo, search, searchBy, IsLogged })
            }
            else {
                const adminRes = await response.json()
                const records = adminRes.totalRecords
                const pageCount = Math.ceil(records / limit)
                const limitNo = adminRes.limit
                const search = adminRes.search
                const searchBy = adminRes.searchBy
                const currentPage = adminRes.page
                return res.render('pages/adminTable.ejs', { data: [], pageCount, currentPage, limitNo, search, searchBy })
            }
        }
        else{
            res.redirect('/admin/login')
        }
    }
    catch (err) {
        console.log(err)
    }
})
router.get("/add", (req, res) => {
    const pageName = 'add'
    if(req.session.IsLogged){
    return res.render('pages/adminAdd.ejs', { data: [], pageName })
    }
    else{
            res.redirect('/admin/login')

    }
})
router.get("/edit/:id", async (req, res) => {
    try {
        const { id } = req.params
        const pageName = 'edit'
        const response = await fetch(`http://localhost:3000/api/admin/${id}`)
        if (response.status === 200) {
            const data = await response.json()
            return res.render("pages/adminAdd.ejs", { data, pageName })
        }
    }
    catch (err) {
        console.log(err)

    }
})
router.get("/login", (req, res) => {
    res.render("pages/login.ejs")
})
router.get("/logout",(req,res) =>{
    req.session.destroy((err)=>{
        if(err){
            res.send("error logout")
        }
        else{
            res.redirect('/admin/login')
        }
    })

}
)
export default router
