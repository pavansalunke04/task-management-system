const router = require('express').Router();
const protect = require('../middleware/auth');
const c = require('../controllers/taskController');

router.use(protect);
router.get('/stats', c.getStats);
router.route('/').get(c.getTasks).post(c.createTask);
router.route('/:id').put(c.updateTask).delete(c.deleteTask);

module.exports = router;
