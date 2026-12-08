import type { Request,Response}from "express"
import {Note} from "../types/note.types.js"
import NoteDaoInstance from "../Dao/note.Dao.js"
import {sendResponse} from "../utils/response.utils.js"

export async function createNote(req:Request<{},{},Note>,res:Response){
 const {title,content}= req.body
 const newNote = await NoteDaoInstance.createNote({title,content})
 sendResponse(res,201,"Note created successfully",newNote)
 return
}

export async function getNote(req:Request<{id:string},{},{}>,res:Response){
 const {id}=req.params
 const note = await NoteDaoInstance.getNoteById(id)
   if(!note){
        sendResponse(res, 404, "Note not found")
        return
    }
    sendResponse(res, 200, "Note retrieved successfully", note)
}

export async function ListNotes(req:Request,res:Response){
 const notes = await NoteDaoInstance.listNotes()
 if(!notes){
    sendResponse(res,404,"Notes not found")
    return
 }
 sendResponse(res,200,"Notes retrieved successfully",notes)
}