import { model, Schema } from "mongoose";

const SaleSchema = new Schema(
  {
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },

        name: {
          type: String,
          required: true
        },

        price: {
          type: Number,
          required: true
        },

        quantity: {
          type: Number,
          required: true,
          min: 1
        }
      }
    ],

    totalPrice: {
      type: Number,
      required: true
    },

    soldBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    soldAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export const Sale = model("Sale", SaleSchema);
