import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = process.env.API_PORT || 3000;
// 3000;

app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL
}));

const MONGO_URL = process.env.MONGO_URL;
// "mongodb://mongo:27017/testdb";

if (MONGO_URL) {
    mongoose
        .connect(MONGO_URL)
        .then(() => console.log("MongoDB connected"))
        .catch((err) => console.error(err));
} else {
    throw new Error("MONGO_URL is not defined");
}

const TestSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const TestModel = mongoose.model("Test", TestSchema);

app.get("/", (req, res) => {
    res.json({ status: "ok"});
});

app.post("/test-post", async (req, res) => {
  try {
    const { message } = req.body;

    const doc = await TestModel.create({ message });

    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: "failed to save" });
  }
});

app.listen(PORT, () => {
    console.log(`API listening on ${PORT}`);
});