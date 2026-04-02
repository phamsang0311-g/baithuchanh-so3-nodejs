const express = require('express');
const router = express.Router();

let posts = require('../data/db');

// GET all
router.get('/', (req, res) => {
    res.json(posts);
});

// GET by id
router.get('/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    res.json(post);
});

// CREATE
router.post('/', (req, res) => {
    const newPost = {
        id: Date.now(),
        ...req.body
    };
    posts.push(newPost);
    res.json(newPost);
});

// DELETE
router.delete('/:id', (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;