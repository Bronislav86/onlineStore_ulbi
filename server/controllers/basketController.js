const {Basket} = require('../models/models');

class BasketController {
    async store(req, res) {

    }

    async getAll (req, res) {
        const devices = await Basket.findAll();

        return res.json(devices);
    }
}

module.exports = new BasketController();