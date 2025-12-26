import express from "express";
import session from "express-session";
// import api router
import adminRouter from "./routers/api/adminApiRouter.js"

//import ui router
import adminUiRouter from "./routers/ui/adminUIRouter.js"
const app = express()

//render setup
app.set("view engine", "ejs")
//middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(session({
   secret: 'mySecretKey',
   resave: false,
   saveUninitialized: true,
   cookie: {
      maxAge: 30 * 60 * 1000
   }
}));


//api router
app.use("/api/admin", adminRouter)

//ui router
app.use("/admin/", adminUiRouter)
//app  start
app.listen(3000, () => {
   console.log("server running on http://localhost:3000")
})

