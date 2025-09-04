const Router = require('express');
const router = new Router();
const basket = require('../controllers/basketController')

router.get('/',basket.getAll);
router.post('/', basket.store);

module.exports = router;