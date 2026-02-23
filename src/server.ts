import http from "node:http";
import { ServerConfiguration } from "./config";
let {port} = ServerConfiguration;
import { METHODS } from "./types";
let {CREATE, READ, UPDATE, DELETE} = METHODS;
import authController from "./controllers/auth.controller";
let {register, login} = authController;
import { checkToken } from "./models/checkToken";
import TodosController from "./controllers/user.controller";
let {GET_TODOS, CREATE_TODO, GET_TODO, UPDATE_TODO, DELETE_TODO} = TodosController

const server = http.createServer(async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method == "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }
    let reqUrl:string = (req.url as string)?.trim().toLowerCase();
    let reqMethod:string = (req.method as string)?.trim().toUpperCase();
    res.setHeader("Content-type", "application/json");
    if(reqUrl.startsWith("/api")) {
        if(reqUrl.startsWith("/api/auth/register") && reqMethod == CREATE) return register(req, res);
        if(reqUrl.startsWith("/api/auth/login") && reqMethod == CREATE) return login(req, res);
        if(await checkToken(req, res)) {
            if(reqUrl.startsWith("/api/todos/") && reqMethod == READ) return GET_TODO(req, res, reqUrl);
            if(reqUrl.startsWith("/api/todos") && reqMethod == READ) return GET_TODOS(req, res);
            if(reqUrl.startsWith("/api/todos/create") && reqMethod == CREATE) return CREATE_TODO(req, res);
            if(reqUrl.startsWith("/api/todos/delete") && reqMethod == DELETE) return DELETE_TODO(req, res, reqUrl);
            if(reqUrl.startsWith("/api/todos/update") && reqMethod == UPDATE) return UPDATE_TODO(req, res, reqUrl);
        }
    }else return res.end(JSON.stringify({message: "Invalid url !", status: 404}));
});

server.listen(port, () => {
    console.log(`Server is running on ${port}-port`);
}); 