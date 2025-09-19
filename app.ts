import express, { type NextFunction, type Request, type Response } from 'express'

import globalErrorHandler from './middlewares/globalErrorHandler.ts';
import personRouter from './person/person.ts';



const app = express();
app.use(express.json());

app.get("/", (req, res, next) => {
    
    res.json({message: "Welcome to TDApp"});
});

app.use("/api/todolist", personRouter);

app.use(globalErrorHandler);


export default app;
