import exp from 'express'
export const UserRoute = exp.Router()
import {UserModel} from "../models/UserModel.js";

UserRoute.post('/user',async(req,res)=>{
    let newUser = req.body;
    const newUserDocumnet = new UserModel(newUser)
    await newUserDocumnet.save()
    res.send({message : "user created"})
})

UserRoute.get("/users", async (req, res) => {
    let userList = await UserModel.find();
    res.json({
        message: "all users",
        payload: userList
    });
});

UserRoute.get("/users/:userId", async(req,res) => {
    let id = req.params.userId;
    let userObj = await UserModel.findById({_id:id})
    res.json({message:"user",payload:userObj})
})

UserRoute.put("/user", async (req, res) => {
    let modifiedUser = req.body;
    let updatedUser = await UserModel.findOneAndUpdate(
        { _id: modifiedUser._id },
        { $set: { ...modifiedUser } },
        { new: true }
    );
    res.json({
        message: "User modified",
        payload: updatedUser
    });
});