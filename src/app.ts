import e from "express";
import dotenv from "dotenv";
import cors from "cors";
import { submitApplication } from "./controllers/application.controller.js";
import { jobRouter } from "./routes/jobRoute.route.ts";
//imports
const app = e();
dotenv.config({ path: "./.env" });

app.use(e.json());
app.use(e.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/jobs", jobRouter);
app.post("/api/application", submitApplication);

export default app;
