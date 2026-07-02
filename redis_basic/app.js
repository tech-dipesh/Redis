import express from 'express'
import Redis from 'ioredis'


const app=express();
app.use(express.json())
const redis = new Redis({
  host: '127.0.0.1',
  port: 6379
});

app.get("/", async (req, res)=>{
  const output=await redis.get('name' )
  res.json(output)
})
app.post("/", async (req, res)=>{
  console.log('body', req.body)
  const {value}=req.body ??{} ;
  if(!value) return res.json("please enter a value")
  const output=await redis.set('name', value)
  res.json(output)
})

app.listen(4000, ()=>console.log('server is listening on 4000 port'))
