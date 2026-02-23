"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServerConfiguration = void 0;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const node_path_1 = __importDefault(require("node:path"));
exports.ServerConfiguration = {
    port: process.env.PORT || 4000,
    databasePath: (filename) => {
        return node_path_1.default.resolve("db", filename + ".json");
    },
    TOKEN_KEY: process.env.TOKEN_KEY
};
