import express from "express";
import taskRoutes from "./routes/tasks";

const app = express();

app.use(express.json());
app.use("/api/tasks", taskRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default app;
