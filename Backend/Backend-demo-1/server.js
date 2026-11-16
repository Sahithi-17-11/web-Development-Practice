import exp from 'express';
const app = exp();

import {userRoute} from "./routes/userRoute.js"
import {productRoute} from "./routes/productRoute.js"

app.use(exp.json());
const port = 8080;
app.listen(port,()=>console.log(`server listening on port ${port}`))

//if path starts with user-api
app.use('/user-api',userRoute)
//if path starts with product-api
app.use('/product-api',productRoute)

//handle invalid path
app.use((req,res,next)=>{
    res.json({message : `Invalid path ${req.path}`})
})

//Error handling
app.use((err,req,res,next)=>{
    res.json({message : "error occurred",
        reason : err.message
    })
})
