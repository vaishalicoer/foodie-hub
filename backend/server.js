const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://vaishali:vaishali456@railway.uropxuv.mongodb.net/foodiehub?retryWrites=true&w=majority")
.then(()=>console.log("Database Connected"))
.catch(err=>console.log(err))
const FoodSchema = new mongoose.Schema({
name:String,
price:Number
})

const Food = mongoose.model("Food",FoodSchema)

app.get("/",(req,res)=>{
res.send("Foodie Hub Server Running")
})

app.get("/foods",async(req,res)=>{
const foods = await Food.find()
res.json(foods)
})

app.post("/foods",async(req,res)=>{
const food = new Food(req.body)
await food.save()
res.json(food)
})

app.listen(5000,()=>{
console.log("Server running on port 5000")
})