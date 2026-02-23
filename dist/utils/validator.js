"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.todosValidator = exports.loginValidator = exports.registerValidator = void 0;
const error_1 = require("./error");
let emailRegex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
let passwordRegex = /^(?=(?:.*[A-Z,a-z]){4,8})(?=(?:.*\d){1,4})(?=.*[^A-Za-z0-9]{1}).{6,}$/;
const registerValidator = (user) => {
    let { first_name, last_name, email, password } = user;
    if (!first_name)
        throw new error_1.ClientError("First name is required !", 400);
    if (!last_name)
        throw new error_1.ClientError("Last name is required !", 400);
    if (!email)
        throw new error_1.ClientError("Email is required !", 400);
    if (!password)
        throw new error_1.ClientError("Password is required !", 400);
    if (!(emailRegex.test(email)))
        throw new error_1.ClientError("Email is invalid !", 400);
    if (!(passwordRegex.test(password)))
        throw new error_1.ClientError("Password is invalid !", 400);
    return true;
};
exports.registerValidator = registerValidator;
const loginValidator = (user) => {
    let { email, password } = user;
    if (!email)
        throw new error_1.ClientError("Email is required !", 400);
    if (!password)
        throw new error_1.ClientError("Password is required !", 400);
    if (!(emailRegex.test(email)))
        throw new error_1.ClientError("Email is invalid !", 400);
    if (!(passwordRegex.test(password)))
        throw new error_1.ClientError("Password is invalid !", 400);
    return true;
};
exports.loginValidator = loginValidator;
const todosValidator = (todo) => {
    let { message, description } = todo;
    if (!message)
        throw new error_1.ClientError("Message is required !", 400);
    if (!description)
        throw new error_1.ClientError("Description is required !", 400);
    return true;
};
exports.todosValidator = todosValidator;
