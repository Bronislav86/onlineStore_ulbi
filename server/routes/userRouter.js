const Router = require("express");
const router = new Router();
const userController = require("../controllers/userController");

router.post("/registration", userController.registration);
router.post("/login", userController.login);
router.post("/auth", userController.check);

module.exports = router;
//30.07 - сделать котроллеры для остальных роутов и добавить соответствующие фукнции
