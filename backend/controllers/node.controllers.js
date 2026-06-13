import Note from "../models/Note.models.js"

export const createNote = async(req,res) => {// iss function ko run karne ke liye humko route create krna hoga 
    try{                                     // taki ye kisi particular url mai jake run ho ye Function
        const {title, content} = req.body
        if(!title || !content){
            return res.status(400).json({message: "Title and content are required"})
        }

        const newNote = new Note({title, content})
        await newNote.save();
        res.status(201).json(newNote)
    }catch(error){
        res.status(500).json({message: error.Message})
    }     
}

export const getNotes = async(req,res) => {
    try{
        const notes = await Note.find().Sort({createdAt:-1})
        res.status(200).json(notes)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const updateNote = async(req,res) => {
    try{
        const {title, content} = req.body
        const updateNotes = await Note.findByIdAndUpdate(req.params.id,{title,content},{trim:true})
        if(!updateNote){
            return res.status(404).json({message:"Note not uploaded"})
        }  
        res.status(200).json(updateNode)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const deleteNote = async(req,res) => {
    try{
        const deleteNotes = await Note.findByIdAndDelete(req.params.id)
        if(!deleteNotes){
            return res.status(404).json({message:"Note not found"})
        }
        res.status(200).json({message:"Note deleted succesfully"})
    }catch(error){
        res.status(500).json({message:error.Message})
    }
}
