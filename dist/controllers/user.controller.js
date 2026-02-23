"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promises_1 = __importDefault(require("node:fs/promises"));
const user_Dto_1 = require("./user.Dto");
const error_1 = require("../utils/error");
const config_1 = require("../config");
const validator_1 = require("../utils/validator");
let { databasePath } = config_1.ServerConfiguration;
const error_2 = require("../utils/error");
const jwt_1 = require("../lib/JWT/jwt");
let { verifyToken } = jwt_1.TokenService;
class TodosController extends user_Dto_1.Todos {
    GET_TODOS(req, res) { }
    ;
    GET_TODO(req, res, reqUrl) { }
    ;
    CREATE_TODO(req, res) { }
    ;
    UPDATE_TODO(req, res, reqUrl) { }
    ;
    DELETE_TODO(req, res, reqUrl) { }
    ;
    constructor() {
        super();
        this.GET_TODOS = async function (req, res) {
            try {
                let users = await promises_1.default.readFile(databasePath("todos"), "utf-8");
                res.writeHead(200, { "content-type": "application/json" });
                res.end(users);
            }
            catch (error) {
                let err = {
                    message: error.message,
                    status: error.status || 500
                };
                (0, error_1.globalError)(res, err);
            }
        },
            this.CREATE_TODO = async function (req, res) {
                try {
                    let data = "";
                    req.on("data", (chunk) => {
                        data += chunk;
                    });
                    req.on("end", async () => {
                        try {
                            let user = await JSON.parse(data);
                            let validator = (0, validator_1.todosValidator)(user);
                            if (validator) {
                                let users = await promises_1.default.readFile(databasePath("todos"), "utf-8");
                                let todos = JSON.parse(users);
                                if (todos.some((u) => u.message == user.message))
                                    throw new error_2.ClientError("It's todo already exist !", 400);
                                user.id = todos.length ? todos.at(-1).id + 1 : 1;
                                let token = req.headers.token;
                                let idl = verifyToken(token);
                                const newTodo = {
                                    id: user.id,
                                    user_id: idl.user_id,
                                    userAgent: idl.userAgent,
                                    message: user.message,
                                    description: user.description,
                                    isComplate: false
                                };
                                todos.push(newTodo);
                                await promises_1.default.writeFile(databasePath("todos"), JSON.stringify(todos, null, 4));
                                res.writeHead(201, { "Content-Type": "application/json" });
                                res.end(JSON.stringify({ message: "Todo successfully created", status: 201 }));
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
            },
            this.GET_TODO = async function (req, res, reqUrl) {
                try {
                    let id = reqUrl.split("/").at(-1);
                    let users = await promises_1.default.readFile(databasePath("todos"), "utf-8");
                    users = JSON.parse(users);
                    let index = users.findIndex((user) => user.id == (+id));
                    if (index < 0)
                        throw new error_2.ClientError(`Todo not found!`, 404);
                    res.writeHead(200, { "content-type": "application/json" });
                    res.end(JSON.stringify(users[index]));
                }
                catch (error) {
                    let err = {
                        message: error.message,
                        status: error.status || 500
                    };
                    (0, error_1.globalError)(res, err);
                }
            },
            this.DELETE_TODO = async function (req, res, reqUrl) {
                try {
                    let id = reqUrl.split("/").at(-1);
                    let users = await promises_1.default.readFile(databasePath("todos"), "utf-8");
                    users = JSON.parse(users);
                    let token = req.headers.token;
                    let idl = verifyToken(token);
                    let index = users.findIndex((user) => user.id == (+id) && user.user_id == idl.user_id && user.userAgent == idl.userAgent);
                    if (index < 0)
                        throw new error_2.ClientError("Todo is not found !", 400);
                    users.splice(index, 1);
                    await promises_1.default.writeFile(databasePath("todos"), JSON.stringify(users, null, 4));
                    res.writeHead(200, { "content-type": "application/json" });
                    res.end(JSON.stringify({ message: "Todo successfuly deleted !", status: 200 }));
                }
                catch (error) {
                    let err = {
                        message: error.message,
                        status: error.status || 500
                    };
                    (0, error_1.globalError)(res, err);
                }
            },
            this.UPDATE_TODO = async function (req, res, reqUrl) {
                try {
                    let id = reqUrl.split("/").at(-1);
                    let users = await promises_1.default.readFile(databasePath("todos"), "utf-8");
                    users = JSON.parse(users);
                    let token = req.headers.token;
                    let idl = verifyToken(token);
                    let index = users.findIndex((user) => user.id == (+id) && user.user_id == idl.user_id && user.userAgent == idl.userAgent);
                    if (index < 0)
                        throw new error_2.ClientError("Todo does not exist !", 400);
                    let data = '';
                    req.on("data", (chunk) => {
                        data += chunk;
                    });
                    req.on("end", async () => {
                        try {
                            data = JSON.parse(data);
                            let validator = (0, validator_1.todosValidator)(data);
                            if (validator) {
                                users[index] = {
                                    ...users[index],
                                    message: data.message,
                                    description: data.description,
                                    isComplate: data.isComplate = true
                                };
                                await promises_1.default.writeFile(databasePath("todos"), JSON.stringify(users, null, 4));
                                res.writeHead(200, { "content-type": "application/json" });
                                res.end(JSON.stringify({ message: "Todo successfuly updated !", status: 200 }));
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
exports.default = new TodosController();
