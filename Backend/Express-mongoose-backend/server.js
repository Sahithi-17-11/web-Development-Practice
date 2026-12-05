import exp from 'express';
import {connect} from 'mongoose';
import {UserRoute} from './routes/UserRoute.js';

const app = exp();
app.use(exp.json());

app.use("/user-api",UserRoute)

const dburl = "mongodb://localhost:27017/gateusers"
const port = 8080
connect(dburl)
.then(()=>{
    console.log("DB connection is success")
    app.listen(port,()=>console.log(`http server listening on port ${port}`))
})
.catch(err=>console.log("err in db connection :",err))

app.use((err,req,res,next)=>{
    res.json({message : "error",payload : err})
}
)
