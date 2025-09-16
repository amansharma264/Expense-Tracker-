import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import {Expense} from "../models/tracker.model.js"

// Adding Expenses with description, amount and category

const addExpense = asyncHandler(async(req, res)=>{
    const {description, amount, category} = req.body;
    if(!description || !amount){
        throw new ApiError(400, "Description and amount are required")
    }

    const expense = await Expense.create({description, amount, category});
    return res
    .status(201)
    .json(new ApiResponse(201, expense, "Expense added successfully"))
})

// Update an expense 

const updateExpense = asyncHandler(async(req, res)=>{
    const {id} = req.params;
    const update = await Expense.findByIdAndUpdate(id, req.body, {new:true})

    if(!update){
        throw new ApiError(404, "Expense not found")
    }
    return res
    .status(201)
    .json(new ApiResponse(201, update, "Expense update Successfully"))
})

// delete an expense

const deleteExpense = asyncHandler(async(req, res)=>{
    const {id} = req.params;
    const deleted = await Expense.findByIdAndDelete(id);

    if(!deleted){
        throw new ApiError(404, "Expense not found")
    }

    return res
    .status(201)
    .json(new ApiResponse(201, deleted, "Expense deleted Successfully"))
})

// view all expenses

const viewExpense = asyncHandler(async(req, res)=>{
    const expense = await Expense.find();
    return res
    .status(201)
    .json(new ApiResponse(201, expense, "All expense fetched"))
})

// summary of all expenses

const summaryExpense = asyncHandler(async (req, res) => {
    let { month } = req.query;
    // Use current month if not provided
    if (!month) {
        month = new Date().getMonth() + 1; // getMonth() is 0-based
    }

    const expense = await Expense.find({
        date: {
            $gte: new Date(new Date().getFullYear(), month - 1, 1),
            $lt: new Date(new Date().getFullYear(), month, 1),
        },
    });

    const total = expense.reduce((acc, e) => acc + e.amount, 0);
    return res
        .status(200)
        .json(new ApiResponse(200, { total, expense }, "Monthly Summary fetched"));
});


export {
    addExpense,
    updateExpense,
    deleteExpense,
    viewExpense,
    summaryExpense
}