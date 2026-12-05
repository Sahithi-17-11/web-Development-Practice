import {Schema,model} from 'mongoose'

const userSchema = Schema({
    username : {
        type : String,
        required : [true,'username is required'],
        minLength : [4,"Min length of username is 4"],
        maxLength : [12,"Max length of username is 12"]
    },
    email : {
        type : String,
        required : [true,"Email is required"]
    },
    dateOfBirth : {
        type : Date,
        required : [true, "Date of birth is required"]
    }
},{
    strict : true,
    versionKey : false,
    timeStamps : true
})
export const UserModel = model('user',userSchema)