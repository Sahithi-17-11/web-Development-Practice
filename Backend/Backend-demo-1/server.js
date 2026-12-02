import exp from 'express';
const app = exp();

import {userRoute} from "./routes/userRoute.js"
import {productRoute} from "./routes/productRoute.js"
import {MongoClient} from 'mongodb'
app.use(exp.json());

const dbClient = new MongoClient('mongodb://localhost:27017')
dbClient.connect().then(()=>{
                        console.log("DB connected successfully")
                        const port = 8080;
                        app.listen(port,()=>console.log(`server listening on port ${port}`))
                    })
                    .catch((err)=>{
                        console.log("Error occurred : ", err)
                    })
const dbObj = dbClient.db("bvritusers");
const usersCollectionObj = dbObj.collection("users");
app.set("usersCollectionObj", usersCollectionObj);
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
