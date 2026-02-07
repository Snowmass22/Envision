import express from 'express';
import {createServer} from "node:http";
import {Server} from "socket.io";
import mongoose from 'mongoose';
import {connectTOSocket} from './src/controller/socketmanager.js';
import cors from 'cors';
import { create } from 'node:domain';

const app=express();
const server = createServer(app);
const io= connectTOSocket(server);


app.set("port",(process.env.PORT||8000))
app.use(cors());
import userRoutes from './src/routes/usersroutes.js';

app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);
 

const start =async()=>{
    const connectionDb= await mongoose.connect("mongodb+srv://tejaskale406_db_user:%28TeJaSkAlE%2317%29@cluster0.fcji2wk.mongodb.net/");
    console.log(`database connected to ${connectionDb.connection.name}`);
    server.listen(app.get("port"),()=>{
        console.log("Server started at port 8000");

    });
}
start();