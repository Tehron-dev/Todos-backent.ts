"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenService = void 0;
const jsonwebtoken_1 = require("jsonwebtoken");
const config_1 = require("../../config");
let { TOKEN_KEY } = config_1.ServerConfiguration;
exports.TokenService = {
    createToken: (peyload) => (0, jsonwebtoken_1.sign)(peyload, TOKEN_KEY, { expiresIn: "10d" }),
    verifyToken: (token) => (0, jsonwebtoken_1.verify)(token, TOKEN_KEY)
};
