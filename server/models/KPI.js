import mongoose from "mongoose";
import { loadType } from "mongoose-currency";

const Schema = mongoose.Schema;
loadType(mongoose);

const daySchema = new Schema(
  {
    date: String,
    allProd: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    expenses: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
  },
  { toJSON: { getters: true } }
);

const monthSchema = new Schema(
  {
    month: String,
    allProd: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    expenses: {
      type: mongoose.Types.Currency,
      currency: "",
      get: (v) => v / 100
    },
    operationalexpenses: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    nonOperationalexpenses: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
  },
  { toJSON: { getters: true } }
);

const KPISchema = new Schema(
  {
    totalProfit: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    totalallProd: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    totalexpenses: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    expensesByCategory: {
      type: Map,
      of: {
        type: mongoose.Types.Currency,
        currency: "€",
        get: (v) => v / 100
      }
    },
    monthlyData: [monthSchema],
    dailyData: [daySchema]
  },
  { timestamps: true, toJSON: { getters: true } }
);

const KPI = mongoose.model("KPI", KPISchema);

export default KPI;



