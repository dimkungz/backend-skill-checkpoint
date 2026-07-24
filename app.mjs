import express from "express";

const app = express();
const port = 4000;

app.use(express.json());

app.get("/test", (req,res)=>{
    return res.json({
        message: "Server is OK"
    })
});

app.listen(port,() => {
    console.log(`Server is running at ${port}`);
})