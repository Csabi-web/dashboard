import mongoose from "mongoose";
import dotenv from "dotenv";
import KPI from "../models/KPI.js";
import { kpis } from "./data.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("Connected ✅");
    console.log("KPIs:", kpis);

    await KPI.insertMany(kpis);

    console.log("Inserted data ✅");
    process.exit();
  } catch (error) {
    console.log("ERROR:", error);
    process.exit(1);
  }
};

seedData();



