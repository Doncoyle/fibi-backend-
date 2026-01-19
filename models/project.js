const express = require('express');
const router = express.Router();
const { getProjects, createProject } = require('../fibi-backend/controllers/projectcontroller');
const { protect } = require('../middleware/authMiddleware');

// Everyone can see projects
router.get('/', getProjects);

// ONLY authorized users (using protect) can create projects
router.post('/', protect, createProject);

module.exports = router;