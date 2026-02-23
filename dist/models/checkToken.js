"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkToken = void 0;
const error_1 = require("../utils/error");
const jwt_1 = require("../lib/JWT/jwt");
const middleware_1 = require("./middleware");
let { verifyToken } = jwt_1.TokenService;
const checkToken = async (req, res) => {
    try {
        let token = req.headers.token;
        if (!token)
            throw new error_1.ClientError("Unauthorized !", 401);
        let verify = verifyToken(token);
        let users = await (0, middleware_1.readFile)("users");
        if (!(users.some((user) => user.id == verify.user_id)))
            throw new error_1.ClientError("Token is invalid !", 401);
        if (!(verify.userAgent == req.headers["user-agent"]))
            throw new error_1.ClientError("Token is invalid !", 401);
        return true;
    }
    catch (error) {
        let err = {
            message: error.message,
            status: error.status || 500
        };
        (0, error_1.globalError)(res, err);
    }
};
exports.checkToken = checkToken;
