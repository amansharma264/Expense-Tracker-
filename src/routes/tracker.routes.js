import {Router} from "express";
import { addExpense, deleteExpense, summaryExpense, updateExpense, viewExpense } from "../controllers/tracker.controllers.js"
import {upload} from "../middlewares/multer.middleware.js"
import {verifyJWT} from "../middlewares/auth.middleware.js"

const router = Router();

router.route("/").post(addExpense)
router.route("/").get(viewExpense)
router.route("/summary").get(summaryExpense)
router.route("/:id").put(updateExpense)
router.route("/:id").delete(deleteExpense)

export default router;