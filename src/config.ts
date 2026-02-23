import {config} from "dotenv";
config();
import { ServerConfig } from "./types";
import path from "node:path";

import { IncomingMessage, ServerResponse } from "node:http"

export type Request = IncomingMessage;
export type Response = ServerResponse<Request>;

export const ServerConfiguration:ServerConfig = {
    port: process.env.PORT || 4000,
    databasePath: (filename:string):string => {
        return path.resolve("db", filename + ".json");
    },
    TOKEN_KEY: process.env.TOKEN_KEY as string
};