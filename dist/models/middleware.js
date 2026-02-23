"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeFile = exports.readFile = void 0;
const promises_1 = __importDefault(require("node:fs/promises"));
const config_1 = require("../config");
let { databasePath } = config_1.ServerConfiguration;
const readFile = async (filename) => {
    let read = await promises_1.default.readFile(databasePath(filename), "utf-8");
    return read ? JSON.parse(read) : [];
};
exports.readFile = readFile;
const writeFile = async (filename, users) => {
    await promises_1.default.writeFile(databasePath(filename), JSON.stringify(users, null, 4));
    return true;
};
exports.writeFile = writeFile;
