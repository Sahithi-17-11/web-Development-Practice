import exp from "express"
export const productRoute = exp.Router()

let productsList = [
    {
        id : 1234,
        name : "TV",
        price : 200000
    }
]
productRoute.get('/products',(req,res)=>{
    res.json({message :"all products",payload : productsList })
})