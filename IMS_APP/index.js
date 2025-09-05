const express=require("express")
const app=express();

app.use(express.json());
let products=[
  {
    "productId": 1,
    "productName": "Veg Rolls",
    "description": "Good for vegetarians",
    "Stock": true
  },
  {
    "productId": 2,
    "productName": "Chicken Manchuria",
    "description": "Preferred by Non Vegetarians",
    "Stock": true
  },
  {
    "productId": 3,
    "productName": "Noodles",
    "description": "Comes under Snacks",
    "Stock": false
  },
  {
    "productId": 4,
    "productName": "Paneer Butter Masala",
    "description": "Rich and creamy curry for vegetarians",
    "Stock": true
  },
  {
    "productId": 5,
    "productName": "Chicken Biryani",
    "description": "Aromatic rice dish with chicken",
    "Stock": true
  },
  {
    "productId": 6,
    "productName": "Veg Fried Rice",
    "description": "Popular vegetarian rice item",
    "Stock": false
  },
  {
    "productId": 7,
    "productName": "Samosa",
    "description": "Crispy and spicy Indian snack",
    "Stock": true
  },
  {
    "productId": 8,
    "productName": "Fish Curry",
    "description": "Spicy curry for seafood lovers",
    "Stock": true
  },
  {
    "productId": 9,
    "productName": "Pav Bhaji",
    "description": "Famous Indian street food",
    "Stock": false
  },
  {
    "productId": 10,
    "productName": "Mutton Curry",
    "description": "Traditional spicy mutton dish",
    "Stock": true
  }
]
app.get("/",(req,res)=>{
    res.send(products)
})

//getproducts with id
  app.get("/:id",(req,res)=>{
let id=req.params.id
let specificproduct=products.find(item=>item.productId==id)
res.send(specificproduct)
  })

//add products with id//okey
app.post("/addproducts",(req,res)=>{
let newproduct=req.body
products.push(newproduct)
res.send({message:"product added successfuly", products:newproduct})
})

//delete products with id
app.delete("/deleteproduct/:id",(req,res)=>{
let productId=parseInt(req.params.id)
  products = products.filter(item => item.productId !== productId)
 res.send({ message: "Product deleted successfully", products })
})

//updated method
app.patch("/updatedproduct/:id",(req,res)=>{
let productId=req.params.id
let description=req.body.description
products[productId-1].description=description
 res.send({ message: "Product updated successfully", products })
})

//localhost:2024
  app.listen(2024,()=>{
console.log("this is server is runing at http://localhost:2024")
  })