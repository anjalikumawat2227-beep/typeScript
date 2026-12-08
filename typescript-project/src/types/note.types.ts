import {noteSchema} from "../module/note.module.js"
import type {InferSchemaType ,HydratedDocument} from "mongoose"

export type Note = InferSchemaType<typeof noteSchema>
export type NoteDocument = HydratedDocument<Note>