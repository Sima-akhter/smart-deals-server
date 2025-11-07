const express = require ('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())

//smartdbUser
//sha4Yz3s4beR1u1q

const uri = "mongodb+srv://smartdbUser:sha4Yz3s4beR1u1q@programming-hero.ifoutmp.mongodb.net/?appName=programming-hero";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
    res.send('smart server is running')
})

async function run (){
   try{
     await client.connect();
     const db = client.db('smart_db');
     const productsCollection = db.collection('products');

       app.get('/products', async(req, res)=>{
        const cursor = productsCollection.find();
        const result = await cursor.toArray();
        res.send(result)
     })

     app.get('/products/:id', async(req, res)=>{
        const id = req.params.id;
        const query = { _id: new ObjectId(id)}
        const result = await productsCollection.findOne(query);
        res.send(result);
     })


     app.post('/products', async(req, res)=>{
       const newProduct = req.body;
       const result = await productsCollection.insertOne(newProduct);
       res.send(result);
     })

    

     app.patch('/products/:id', async(req, res)=>{
        const id = req.params.id;
        const updatedProduct =req.body;
        const query = { _id: new ObjectId(id)}
        const update = {
            $set: {
                name: updatedProduct.name,
                price:updatedProduct.price
            }
        }
        const result = await productsCollection.updateOne(query, update)
        res.send(result)
     })

     app.delete('/products/:id', async(req, res)=>{
        const id = req.params.id;
        const query = {_id: new ObjectId(id)}
        const result = await productsCollection.deleteOne(query);
        res.send(result);
     })


     await client.db("admin").command({ping: 1});
     console.log('pinged your deployment. you successfully connected to mongoDB!');
   }
   finally{

   }
}
run ().catch(console.dir)

app.listen(port, () => {
    console.log(`smart sever is running on port: ${port}`)
})