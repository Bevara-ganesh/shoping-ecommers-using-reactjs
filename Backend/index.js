const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const { type } = require("os");


app.use(express.json());
app.use(cors());

// Database content using with MongoDB
mongoose.connect("mongodb+srv://ganeshbevara:ganesh@cluster0.qvr2ext.mongodb.net/e-commers")



// API Creation
app.get("/",(req,res)=>{
    res.send("Express App is Running")
})


// Text image storage
const storage = multer.diskStorage({
    destination:'./upload/images',
    filename:(req,file,cb)=>{
    return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`) 
    }
})
const upload = multer({storage})

//Creating upload Endpoint for images
// app.use('/images',express.static('upload/images'))
// app.post("/upload",upload.single('product'),(req,res)=>{
//      res.json({
//         success: 1,
//         image_url:`http://localhost:${port}/images/${req.file.filename}`
//      })
// })


// upload multiple images

app.use('/images', express.static('upload/images'))

app.post("/upload", upload.array('product', 37), (req, res) => {
    res.json({
        success: 1,
        image_urls: req.files.map(file => 
            `http://localhost:${port}/images/${file.filename}`
        )
    })
})




// Schema for creating Products
  const Product = mongoose.model("product",{
    id:{
        type: Number,
        required:true
    },
    name:{
        type: String,
        required:true,
    },
    image:{
        type: [String],
        required:true,
    },
    new_price:{
      type: Number,
    //   require:true, 
    },
    old_price:{
        type:Number,
        // require:true,
    },
    date:{
        type:Date,
        default:Date.now,
    },
    available:{
        type:Boolean,
        default:true,
    },
    category: {
    type: String,
    required: true
},

  })

  app.post('/addproduct',async (req,res)=>{
    let products = await Product.find({});
    let id;
    if(products.length>0){
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        id = last_product.id+1;
    }
    else{
        id = 1 ;
    }
   const product = new Product({
    id:id,
    name:req.body.name,
    image:req.body.image,
    category:req.body.category,
    new_price:req.body.new_price,
    old_price:req.body.old_price,
   })
   console.log(product);
   await product.save();
   console.log("saved");
   res.json({
    success:true,
    name:req.body.name,
   })
  })
 //creating api for deleting products
//  app.post('/removeproduct',async (req,res)=>{
//     await Product.findOneAndDelete({id:req.body.id});
//     console.log("Removed");
//     res.json({
//         success:true,
//         name:req.body.name
//     })
//  })



 app.post('/removeproduct', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.body.id); 
        console.log("Removed product with ID:", req.body.id);
        res.json({
            success: true
        });
    } catch (error) {
        console.error("Error removing product:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});


// Creating API for getting all products
app.get('/allproducts',async(req,res)=>{
    let products = await Product.find({});
    console.log("All Products Fetched");
    res.send(products);
})

// shema creating for user model

const users = mongoose.model('user',{
    name:{
        type: String ,
    },
    email:{
        type:String,
        unique:true,

    },
    password:{
        type:String,
    },
    cartdata:{
        type:Object,
    },
    date:{
        type:Date,
        default:Date.now,
    }
})

// Creating Endpoint for registering
app.post('/signup',async(req,res)=>{
    let check = await users.findOne({email:req.body.email});
    if(check){
        return res.status(400).json({success:false,errors:"existing user eith same email address"})
    }
    let cart ={};
    for (let i = 0; i < 300 ; i++){
        cart[i] = 0;
    }
    const user = new users({
        name:req.body.username,
        email:req.body.email,
        password:req.body.password,
        cartdata:cart,
    })
    await user.save();

    const data ={
        user:{
            id:user.id
        }
    }
    const token = jwt.sign(data,'secret_ecom');
    res.json({success:true,token})
})

// Creating  endpoint for user login
app.post('/login',async (req,res)=>{
    let user = await users.findOne({email:req.body.email});
    if (user) {
        const passcompare = req.body.password === user.password;
        if (passcompare) {
            const data ={
                user:{
                    id:user.id
                }
            }
            const token = jwt.sign(data,'secret_ecom');
            res.json({success:true,token});
        }
        else{
            res.json({success:false,errors:"wrong password"})
        }
    }
    else{
        res.json({sucess:false,errors:"wrong Email id"})
    }
})

//Creating endpoint for newcollection data
app.get('/newcollections',async(req,res)=>{
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log('Newcollection Fetched');
    res.send(newcollection);
})

// creatinng endpoint for popular i women section
app.get('/popularinwomen',async (req,res)=>{
    let products = await Product.find({category:"women"});
    let popular_in_women = products.slice(0,4);
    console.log("Popular in womens fetched");
    res.send(popular_in_women);
})

//creating middelware to fetch user

 const fetchuser = async (req,res,next)=>{
    const token = req.header('auth-token');
    if(!token){
        res.status(401).send({errors:"please authenticate using valid token"})
    }
    else{
        try{
            const data = jwt.verify(token,'secret_ecom');
            req.user = data.user;
            next();
        }catch(error){
            res.status(401).send({error:"plese authenticate using valid token"})
        }
    }
 }


 

// cerating endpoin for adding products in cartdata

app.post('/addtocart',fetchuser,async(req,res)=>{
     console.log("Added",req.body.itemId);
    let userdata = await users.findOne({_id:req.user.id});
    userdata.cartdata[req.body.itemId] +=1;
    await users.findOneAndUpdate({_id:req.user.id},{cartdata:userdata.cartdata})
    res.send("Added")
})

// creating endpoint to deleted product from cartdata

app.post('/deletedfromcart',fetchuser,async(req,res)=>{
    console.log("Deteled",req.body.itemId);
    let userdata = await users.findOne({_id:req.user.id});
    if(userdata.cartdata[req.body.itemId]>0)
    userdata.cartdata[req.body.itemId] = 0 ;
    await users.findOneAndUpdate({_id:req.user.id},{cartdata:userdata.cartdata})
    res.send("Deteled")
})


// creating endpoint to remove one producr

app.post('/removefromcart',fetchuser,async(req,res)=>{
    console.log("removed",req.body.itemId);
    let userdata = await users.findOne({_id:req.user.id});
    if(userdata.cartdata[req.body.itemId]>0)
    userdata.cartdata[req.body.itemId] -=1;
    await users.findOneAndUpdate({_id:req.user.id},{cartdata:userdata.cartdata})
    res.send("removed")
})


// creating endpoint to get cartdata

app.post('/getcart',fetchuser,async(req,res)=>{
    console.log("Getcart");
    let userdata = await useState.findOne({_id:req.user.id});
    res.json(userdata.cartdata);
})

 
app.listen(port,(error)=>{
    if(!error){
        console.log("server runnimg on port"+port)
    }
    else{
        console.log("Error: "+error)
    }
})