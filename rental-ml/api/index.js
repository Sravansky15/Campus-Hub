import express from "express";
import cors from "cors";
import { pipeline } from "@xenova/transformers";

const pipe = await pipeline("sentiment-analysis");

const app = express();

app.use(cors("*"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/sentiment-analysis", async (req, res) => {
    const { text } = req.query;
    console.log(`text: ${text}`);
    let out = await pipe(text);
    res.json({ out });
});

app.listen(8000, () => {
    console.log("Server is running on port 8000");
});


export default app;