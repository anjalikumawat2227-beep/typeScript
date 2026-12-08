import {Router} from "express"
import {createNote,getNote} from "../controller/note.controller.js"
import {asyncHandler} from "../utils/error.utils.js"
const router = Router()

router.post("/",asyncHandler(createNote))
router.get("/:id", asyncHandler<{id:string}>(getNote))
export default router

