import express from "express"
import {createNote, getNotes, updateNote, deleteNote} from "../controllers/node.controllers.js"

const router = express.router()

router.post("/create-note", createNote)
route.get("/get-notes", getnotes)
route.put("/update-note", updateNote)
route.delete("/delete-note", deleteNote)

export default router