import { User } from "./auth.Dto";
import { readFile, writeFile } from "../models/middleware";
import { Error } from "../types";
import { ClientError, globalError, ServerError } from "../utils/error";
import { loginValidator, registerValidator } from "../utils/validator";
import { Auth } from "./auth.Dto";
import { Request, Response } from "../config";
import { TokenService } from "../lib/JWT/jwt";
let {createToken} = TokenService;

class AuthController extends Auth {
    register(req: Request, res: Response): void {};
    login(req: Request, res: Response): void {};
    constructor() {
        super();
        this.register = async (req, res):Promise<void> => {
            try{
                let newUser:string = ""
                req.on("data", (chunk) => {
                    newUser += chunk
                });
                req.on("end", async () => {
                    try{
                        let user:User = await JSON.parse(newUser);
                        let validator = registerValidator(user);
                        if(validator) {
                            let users:User[] = await readFile("users");
                            if(users.some((u:User) => u.email == user.email)) throw new ClientError("It's user already exist !", 400);
                            user = {id: users.length ? (((users as User[]).at(-1) as User).id as number) + 1 : 1, ...user};
                            (users as User[]).push(user);
                            let write:boolean = await writeFile("users", users);
                            if(write) return res.end(JSON.stringify({message: "User successfuly registred !", status: 201, accessToken: createToken({user_id: user.id, userAgent: req.headers["user-agent"]})}));
                            else throw new ServerError("User not saved !");
                        }
                    }catch(error) {
                        let err:Error = {
                            message: (error as Error).message,
                            status: (error as Error).status || 500
                        };
                        globalError(res, err);
                    }
                })
            }catch(error) {
                let err:Error = {
                    message: (error as Error).message,
                    status: (error as Error).status || 500
                };
                globalError(res, err);
            }
        };
        this.login = async (req, res):Promise<void> => {
            try{
                let user:string | User = "";
                req.on("data", (chunk) => {
                    user += chunk
                });
                req.on("end", async () => {
                    try{
                        user = await JSON.parse(user as string);
                        let validator = loginValidator(user as User);
                        if(validator) {
                            let users:User[] = await readFile("users");
                            let findUser = users.find((u:User) => u.email == (user as User).email);
                            if(!findUser) throw new ClientError("User is not found !", 404);
                            if(findUser?.password == (user as User).password) return res.end(JSON.stringify({message: "User successfuly logined !", status: 200, accessToken: createToken({user_id: (findUser as User).id, userAgent: req.headers["user-agent"]})}));
                            else throw new ClientError("User is not found !", 404);
                        }
                    }catch(error) {
                        let err:Error = {
                            message: (error as Error).message,
                            status: (error as Error).status || 500
                        };
                        globalError(res, err);
                    }
                })
            }catch(error) {
                let err:Error = {
                    message: (error as Error).message,
                    status: (error as Error).status || 500
                };
                globalError(res, err);
            }
        }
    }
};

export default new AuthController();