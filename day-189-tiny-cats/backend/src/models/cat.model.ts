import mongoose from "mongoose";
import type { ICat } from "../types/cats.types.ts";

const catSchema = new mongoose.Schema<ICat>({
    name: {
        type: String,
        required: true
    },
    breed: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    kidsFriendly: {
        type: Boolean,
        default: true
    },
    apartmentFriendly: {
        type: Boolean,
        default: true
    },
    lifeSpan: {
        type: Number,
        dafault: 1
    },
    energyLevel: {
        type: String,
        enum: ["Low", "Medium", "High"]
    },
    image: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
}, { timestamps: true });

const catModel = mongoose.model("Cat", catSchema);

export default catModel;