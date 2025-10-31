import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

// basic API test route
app.get("/", (req,res)=>res.json({ok:true, message:"FlowBuddy Backend Scaffold"}));

// basic mock AI route
app.post("/api/ai/generate-day", (req,res)=>{
  const tasks = req.body.tasks || [];
  const plan = tasks.slice(0,3).map((t,i)=>({
    start: `${9+i}:00`,
    end: `${10+i}:00`,
    title: t.title || "Task "+(i+1)
  }));
  res.json({plan});
});

const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log("Server running on port", port));
