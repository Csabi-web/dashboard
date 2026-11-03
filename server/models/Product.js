import mongoose from "mongoose";
import { loadType } from "mongoose-currency";

const Schema = mongoose.Schema;
loadType(mongoose);

const ProductSchema = new Schema(
  {
    price: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    expense: {
      type: mongoose.Types.Currency,
      currency: "€",
      get: (v) => v / 100
    },
    transactions: [{
      type: mongoose.Schema.Types.ObjectId,
      currency: "€",
      ref: "Transaction"
    }],
    },
  { timestamps: true, toJSON: { getters: true } }
);

const Product = mongoose.model("Product", ProductSchema);

export default Product;

