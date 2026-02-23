import { Request, Response } from "../config";
import { ClientError, globalError } from "../utils/error";
import { Error } from "../types";
import { TokenBody } from "../lib/JWT/jwt.Dto";
import { TokenService } from "../lib/JWT/jwt";
import { readFile } from "./middleware";
import { User } from "../controllers/auth.Dto";
let {verifyToken} = TokenService;

export const checkToken = async (req: Request, res: Response) => {
    try{
        let token = req.headers.token;
        if(!token) throw new ClientError("Unauthorized !", 401);
        let verify:TokenBody = verifyToken(token as string) as TokenBody
        let users = await readFile("users");
        if(!(users.some((user:User) => user.id == verify.user_id))) throw new ClientError("Token is invalid !", 401);
        if(!(verify.userAgent == req.headers["user-agent"])) throw new ClientError("Token is invalid !", 401);
        return true
    }catch(error) {
        let err: Error = {
            message: (error as Error).message,
            status: (error as Error).status || 500
        };
        globalError(res, err);
    }
}