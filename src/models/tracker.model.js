import mongoose, { mongo } from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const expenseSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    category:{
        type: String,
        default: "General"
    }
},
{
    timestamps: true
}
)

export const Expense = mongoose.model("Expense", expenseSchema)