import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/test", (req,res)=>res.json({status:"ok", message:"Server reachable"}));

app.post("/api/chat", async (req,res)=>{
    try{
        const { messages } = req.body;
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({model:"gpt-o3-mini", messages:messages, temperature:0.8})
        });
        const data = await response.json();
        res.json(data);
    } catch(err){ res.status(500).json({error:"Server error", details:err.message}); }
});

app.get("/", (req,res)=>res.send("Ava AI Render Server is running!"));

app.listen(process.env.PORT || 10000, ()=>console.log("Server running"));