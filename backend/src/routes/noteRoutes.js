const express = require('express');

const router = express.Router();

const {
    createNote,
    getAllNotes,
    getNoteByid,
    updateNote,
    deleteNote
} = require('../controllers/notecontroller');

// create a note

router.post('/',createNote);

//get note
router.get('/',getAllNotes);

//get single note
router.get('/:id',getNoteByid);

//update
router.put('/:id',updateNote);

// delete note
router.delete('/:id',deleteNote);

module.exports = router;
