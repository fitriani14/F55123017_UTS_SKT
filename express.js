import express from "express";
import { Worker } from "worker_threads";

const app = express();
app.use(express.json());

app.post("/geometry", (req, res) => {
  const { bangun, parameter } = req.body;

  const worker = new Worker("./worker.js", {
    workerData: { bangun, parameter },
  });

  worker.on("message", (hasil) => {
    res.json({ bangun, hasil });
  });

  worker.on("error", (err) => {
    res.status(500).json({ error: err.message });
  });
});

app.listen(3000, () => {
  console.log("✅ Express server running at http://localhost:3000");
});
