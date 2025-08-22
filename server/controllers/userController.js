const ApiError = require("../error/ApiError");
const bcrypt = require("bcrypt");
const {Basket, User} = require("../models/models");
const jwt = require("jsonwebtoken");

const generateJwt = (id, email, role) => {
	return jwt.sign(
		{ id, email, role },
		process.env.SECRET_KEY,
		{
			expiresIn: '24h'
		});
}

class UserController {

	async registration(req, res, next) {
		const { email, password, role } = req.body;
		if (!email || !password) {
			return next(ApiError.badRequest('Некорректный email или пароль'));
		}
		const condidate = await User.findOne({where: {email}});
		if (condidate) {
			return next(ApiError.badRequest('Пользователь с таким email уже существует'));
		}
		const hashedPassword = await bcrypt.hash(password, 5);
		const user = await User.create({email, role, password: hashedPassword});
		const basket = await Basket.create({userId: user.id});
		const token = generateJwt(user.id, user.role, user.email);
		return res.json({token});
	}

	async login(req, res, next) {
		const { email, password } = req.body;
		const user = await User.findOne({where: {email}});
		if (!user) {
			return next(ApiError.internal('Пользователь с таким email не найден'));
		}
		let comparePassword = bcrypt.compareSync(password, user.password);
		if (!comparePassword) {
			return next(ApiError.internal('Пароль неверный'));
		}
		const token = generateJwt(user.id);
		return res.json({token});
	}

	async check(req, res, next) {

		// const query = req.query;
		// if(!query.id){
		// 	return next(ApiError.badRequest('Не задан ID'))
		// }
		// res.json(query.id);

	}
}

module.exports = new UserController();
//1.02.43