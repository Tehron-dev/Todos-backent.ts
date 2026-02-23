import fs from "node:fs/promises";
import { Request, Response } from "../config";
import { Todo, Todos } from "./user.Dto";
import { globalError } from "../utils/error";
import { Error } from "../types";
import { ServerConfiguration } from "../config";
import { todosValidator } from "../utils/validator";
let { databasePath } = ServerConfiguration;
import { ClientError } from "../utils/error";
import { TokenService } from "../lib/JWT/jwt";
import { TokenBody } from "../lib/JWT/jwt.Dto";
let {verifyToken} = TokenService;

class TodosController extends Todos {
    GET_TODOS(req: Request, res: Response): void { };
    GET_TODO(req: Request, res: Response, reqUrl:string): void { };
    CREATE_TODO(req: Request, res: Response): void { };
    UPDATE_TODO(req: Request, res: Response, reqUrl:string): void { };
    DELETE_TODO(req: Request, res: Response, reqUrl:string): void { };
    constructor() {
        super();
        this.GET_TODOS = async function (req, res): Promise<void> {
            try {
                let users: string = await fs.readFile(databasePath("todos"), "utf-8");
                res.writeHead(200, { "content-type": "application/json" });
                res.end(users);
            } catch (error) {
                let err: Error = {
                    message: (error as Error).message,
                    status: (error as Error).status || 500
                };
                globalError(res, err);
            }
        },
            this.CREATE_TODO = async function (req, res): Promise<void> {
                try {
                    let data: string = ""
                    req.on("data", (chunk) => {
                        data += chunk
                    });
                    req.on("end", async () => {
                        try {
                            let user: Todo = await JSON.parse(data);
                            let validator = todosValidator(user);
                            if (validator) {
                                let users = await fs.readFile(databasePath("todos"), "utf-8");
                                let todos: Todo[] = JSON.parse(users);
                                if (todos.some((u: Todo) => u.message == (user as Todo).message)) throw new ClientError("It's todo already exist !", 400);
                                user.id = todos.length ? ((todos.at(-1) as Todo).id as number) + 1 : 1;
                                let token = req.headers.token;
                                let idl: TokenBody = verifyToken(token as string) as TokenBody;
                                const newTodo: Todo = {
                                    id: user.id,
                                    user_id: idl.user_id,
                                    userAgent: idl.userAgent,
                                    message: user.message,
                                    description: user.description,
                                    isComplate: false
                                };
                                (todos as Todo[]).push(newTodo);
                                await fs.writeFile(databasePath("todos"), JSON.stringify(todos, null, 4));
                                res.writeHead(201, { "Content-Type": "application/json" });
                                res.end(JSON.stringify({ message: "Todo successfully created", status: 201 }));
                            }
                        } catch (error) {
                            let err: Error = {
                                message: (error as Error).message,
                                status: (error as Error).status || 500
                            };
                            globalError(res, err);
                        }
                    })
                } catch (error) {
                    let err: Error = {
                        message: (error as Error).message,
                        status: (error as Error).status || 500
                    };
                    globalError(res, err);
                }
            },
            this.GET_TODO = async function(req, res, reqUrl):Promise<void> {
                try{
                    let id:string = reqUrl.split("/").at(-1) as string;
                    let users:string | Todo[] = await fs.readFile(databasePath("todos"), "utf-8");
                    users = JSON.parse(users) as Todo[];
                    let index:number = users.findIndex((user:Todo) => user.id == (+id));
                    if(index < 0) throw new ClientError(`Todo not found!`, 404);
                    res.writeHead(200, {"content-type": "application/json"});
                    res.end(JSON.stringify(users[index]));  
                } catch (error) {
                    let err: Error = {
                        message: (error as Error).message,
                        status: (error as Error).status || 500
                    };
                    globalError(res, err);
                }
            },
            this.DELETE_TODO = async function(req, res, reqUrl):Promise<void> {
                try{
                    let id:string = reqUrl.split("/").at(-1) as string;
                    let users:string | Todo[] = await fs.readFile(databasePath("todos"), "utf-8");
                    users = JSON.parse(users) as Todo[];
                    let token = req.headers.token;
                    let idl: TokenBody = verifyToken(token as string) as TokenBody;
                    let index:number = users.findIndex((user:Todo) => user.id == (+id) && user.user_id == idl.user_id && user.userAgent == idl.userAgent);
                    if(index < 0) throw new ClientError("Todo is not found !", 400);
                    users.splice(index, 1);
                    await fs.writeFile(databasePath("todos"), JSON.stringify(users, null, 4));
                    res.writeHead(200, {"content-type": "application/json"});
                    res.end(JSON.stringify({message: "Todo successfuly deleted !", status: 200}));
                } catch (error) {
                    let err: Error = {
                        message: (error as Error).message,
                        status: (error as Error).status || 500
                    };
                    globalError(res, err);
                }
            },
            this.UPDATE_TODO = async function(req, res, reqUrl):Promise<void> {
                try {
                    let id:string = reqUrl.split("/").at(-1) as string;
                    let users:string | Todo[] = await fs.readFile(databasePath("todos"), "utf-8");
                    users = JSON.parse(users) as Todo[];
                    let token = req.headers.token;
                    let idl: TokenBody = verifyToken(token as string) as TokenBody;
                    let index:number = users.findIndex((user:Todo) => user.id == (+id) && user.user_id == idl.user_id && user.userAgent == idl.userAgent);
                    if(index < 0) throw new ClientError("Todo does not exist !", 400);
                    let data:string | Todo = '';
                    req.on("data", (chunk) => {
                        data += chunk
                    });
                    req.on("end", async () => {
                        try {
                            data = JSON.parse(data as string) as Todo;
                            let validator = todosValidator(data);
                            if(validator) {
                                users[index] = {
                                    ...users[index],     
                                    message: data.message,   
                                    description: data.description,
                                    isComplate: data.isComplate = true
                                };
                                await fs.writeFile(databasePath("todos"), JSON.stringify(users, null, 4));
                                res.writeHead(200, {"content-type": "application/json"});
                                res.end(JSON.stringify({message: "Todo successfuly updated !", status: 200}));
                            }
                        } catch (error) {
                            let err: Error = {
                                message: (error as Error).message,
                                status: (error as Error).status || 500
                            };
                            globalError(res, err);
                        }
                    })
                } catch (error) {
                    let err: Error = {
                        message: (error as Error).message,
                        status: (error as Error).status || 500
                    };
                    globalError(res, err);
                }
            }
            
    }
}

export default new TodosController();