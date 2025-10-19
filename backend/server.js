import express from "express";
import cors from "cors";
import { db } from "./firebase.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send({ message: "Shield 360 backend + Firebase running 🚀" });
});

// Sample alerts endpoint
app.post("/alerts", async (req, res) => {
  try {
    const alert = req.body;
    const docRef = await db.collection("alerts").add(alert);
    res.status(201).send({ id: docRef.id });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

app.get("/alerts", async (req, res) => {
  try {
    const snapshot = await db.collection("alerts").get();
    const alerts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.send(alerts);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
