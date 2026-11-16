import exp from 'express';
export const userRoute = exp.Router();

let userList = [
    {
        id : 100,
        name : "sai",
        age : 23
    },
    {
        id : 200,
        name : "keerthi",
        age : 19
    }
]

userRoute.get('/users',(req,res)=>{
    res.json({message : "all users",
        payload : userList
    })
})

userRoute.get('/users/:userId',(req,res)=>{
    let idOfurl = Number(req.params.userId)
    let user = userList.find(userObj => userObj.id === idOfurl)
    if (user === undefined) {
        res.send({message:"user not found"})
    }
    else {
        res.send({message : "user", payload : user})
    }
})

userRoute.post('/user',(req,res)=>{
    let newUser = req.body;
    userList.push(newUser)
    res.json({message : "new user created"})
})

userRoute.put('/user/:userId',(req,res)=>{
    let modifiedUser = req.body;
    let userIndex = userList.findIndex((userObj)=>userObj.id===modifiedUser.id);
    if (userIndex === -1) {
        res.send({message : "user not found to update"})
    }
    else {
        userList.splice(userIndex,1,modifiedUser);
        res.send({message : "user updated"})
    }
})

userRoute.delete('/user/:userId',(req,res)=>{
    let del = Number(req.params.userId)
    let userIndex = userList.findIndex((userObj)=>userObj.id === del)
    if (userIndex === -1) {
        res.send({message : "user not found to delete"})
    }
    else {
        userList.splice(userIndex,1);
        res.json({message : "user deleted"})
    }
})