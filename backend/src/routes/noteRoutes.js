const express = require('express');

const router = express.Router();

const {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require('../controllers/notecontroller');

const validateRequest =require('../middlewares/validateRequest')

const {
    createNoteValidation,
   updateNotesValidation,
    noteIdValidation
} =require('../middlewares/noteValidation');




// create a note

router.post('/',
    createNoteValidation,
    validateRequest,
    createNote);

//get note
router.get('/',getAllNotes);

//get single note
router.get('/:id',
    noteIdValidation,
    validateRequest,
    getNoteById);

//update
router.put('/:id',
    updateNotesValidation,
    validateRequest,
    updateNote);

// delete note
router.delete('/:id',
    noteIdValidation,
    validateRequest,
    deleteNote);

module.exports = router;
