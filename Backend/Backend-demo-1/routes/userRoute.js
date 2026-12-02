import exp from 'express';
export const userRoute = exp.Router();
/*let userList = [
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
]*/

userRoute.get('/users',async(req,res)=>{
    const usersCollectionObj = req.app.get("usersCollectionObj");
    let usersData = await usersCollectionObj
        .find()
        .toArray();
    res.json({message : "all users",
        payload : usersData
    })
})

userRoute.get('/users/:name',async(req,res)=>{

    let username = req.params.name;
    const usersCollectionObj = req.app.get("usersCollectionObj");
    //let user = userList.find(userObj => userObj.id === idOfurl)
    let userObj = await usersCollectionObj.findOne({
        name: username
    });
    res.json({
        message : "user",
        payload : userObj
    })
    
})

userRoute.post('/user', async(req,res)=>{
    let newUser = req.body;
    const usersCollectionObj = req.app.get("usersCollectionObj");
    if (newUser.name && newUser.age && newUser.salary) {
       await usersCollectionObj.insertOne(newUser);
       res.status(201).json({
          message: "New user created"
      });
    }
    else {
       res.status(400).json({
           message: "Invalid user object"
       });
    }
    //userList.push(newUser)
    //res.json({message : "new user created"});
})

userRoute.put('/user/:name',async(req,res)=>{
    let username = req.params.name;
    let modifiedUser = req.body;
    /*let userIndex = userList.findIndex((userObj)=>userObj.id===modifiedUser.id);*/
    const usersCollectionObj = req.app.get("usersCollectionObj");
    await usersCollectionObj.updateOne(
        { name: username },
        { $set: modifiedUser }
    );
    res.json({message: "User modified"});
})

userRoute.delete('/user/:name',async(req,res)=>{
    let username = req.params.name;
    /*let userIndex = userList.findIndex((userObj)=>userObj.id === del)
    if (userIndex === -1) {
        res.send({message : "user not found to delete"})
    }
    else {
        userList.splice(userIndex,1);
        res.json({message : "user deleted"})
    }*/
    const usersCollectionObj = req.app.get("usersCollectionObj");
    const result = await usersCollectionObj.deleteOne({ name: username });
    if (result.deletedCount === 1) {
        return res.json({ message: "User deleted" });
    }
    return res.status(404).json({message : "user not found"})
})