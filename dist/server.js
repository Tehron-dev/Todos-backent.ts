"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = __importDefault(require("node:http"));
const config_1 = require("./config");
let { port } = config_1.ServerConfiguration;
const types_1 = require("./types");
let { CREATE, READ, UPDATE, DELETE } = types_1.METHODS;
const auth_controller_1 = __importDefault(require("./controllers/auth.controller"));
let { register, login } = auth_controller_1.default;
const checkToken_1 = require("./models/checkToken");
const user_controller_1 = __importDefault(require("./controllers/user.controller"));
let { GET_TODOS, CREATE_TODO, GET_TODO, UPDATE_TODO, DELETE_TODO } = user_controller_1.default;
const server = node_http_1.default.createServer(async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method == "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }
    let reqUrl = req.url?.trim().toLowerCase();
    let reqMethod = req.method?.trim().toUpperCase();
    res.setHeader("Content-type", "application/json");
    if (reqUrl.startsWith("/api")) {
        if (reqUrl.startsWith("/api/auth/register") && reqMethod == CREATE)
            return register(req, res);
        if (reqUrl.startsWith("/api/auth/login") && reqMethod == CREATE)
            return login(req, res);
        if (await (0, checkToken_1.checkToken)(req, res)) {
            if (reqUrl.startsWith("/api/todos/") && reqMethod == READ)
                return GET_TODO(req, res, reqUrl);
            if (reqUrl.startsWith("/api/todos") && reqMethod == READ)
                return GET_TODOS(req, res);
            if (reqUrl.startsWith("/api/todos/create") && reqMethod == CREATE)
                return CREATE_TODO(req, res);
            if (reqUrl.startsWith("/api/todos/delete") && reqMethod == DELETE)
                return DELETE_TODO(req, res, reqUrl);
            if (reqUrl.startsWith("/api/todos/update") && reqMethod == UPDATE)
                return UPDATE_TODO(req, res, reqUrl);
        }
    }
    else
        return res.end(JSON.stringify({ message: "Invalid url !", status: 404 }));
});
server.listen(port, () => {
    console.log(`Server is running on ${port}-port`);
});
