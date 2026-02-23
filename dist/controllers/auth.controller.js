"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const middleware_1 = require("../models/middleware");
const error_1 = require("../utils/error");
const validator_1 = require("../utils/validator");
const auth_Dto_1 = require("./auth.Dto");
const jwt_1 = require("../lib/JWT/jwt");
let { createToken } = jwt_1.TokenService;
class AuthController extends auth_Dto_1.Auth {
    register(req, res) { }
    ;
    login(req, res) { }
    ;
    constructor() {
        super();
        this.register = async (req, res) => {
            try {
                let newUser = "";
                req.on("data", (chunk) => {
                    newUser += chunk;
                });
                req.on("end", async () => {
                    try {
                        let user = await JSON.parse(newUser);
                        let validator = (0, validator_1.registerValidator)(user);
                        if (validator) {
                            let users = await (0, middleware_1.readFile)("users");
                            if (users.some((u) => u.email == user.email))
                                throw new error_1.ClientError("It's user already exist !", 400);
                            user = { id: users.length ? users.at(-1).id + 1 : 1, ...user };
                            users.push(user);
                            let write = await (0, middleware_1.writeFile)("users", users);
                            if (write)
                                return res.end(JSON.stringify({ message: "User successfuly registred !", status: 201, accessToken: createToken({ user_id: user.id, userAgent: req.headers["user-agent"] }) }));
                            else
                                throw new error_1.ServerError("User not saved !");
                        }
                    }
                    catch (error) {
                        let err = {
                            message: error.message,
                            status: error.status || 500
                        };
                        (0, error_1.globalError)(res, err);
                    }
                });
            }
            catch (error) {
                let err = {
                    message: error.message,
                    status: error.status || 500
                };
                (0, error_1.globalError)(res, err);
            }
        };
        this.login = async (req, res) => {
            try {
                let user = "";
                req.on("data", (chunk) => {
                    user += chunk;
                });
                req.on("end", async () => {
                    try {
                        user = await JSON.parse(user);
                        let validator = (0, validator_1.loginValidator)(user);
                        if (validator) {
                            let users = await (0, middleware_1.readFile)("users");
                            let findUser = users.find((u) => u.email == user.email);
                            if (!findUser)
                                throw new error_1.ClientError("User is not found !", 404);
                            if (findUser?.password == user.password)
                                return res.end(JSON.stringify({ message: "User successfuly logined !", status: 200, accessToken: createToken({ user_id: findUser.id, userAgent: req.headers["user-agent"] }) }));
                            else
                                throw new error_1.ClientError("User is not found !", 404);
                        }
                    }
                    catch (error) {
                        let err = {
                            message: error.message,
                            status: error.status || 500
                        };
                        (0, error_1.globalError)(res, err);
                    }
                });
            }
            catch (error) {
                let err = {
                    message: error.message,
                    status: error.status || 500
                };
                (0, error_1.globalError)(res, err);
            }
        };
    }
}
;
exports.default = new AuthController();
