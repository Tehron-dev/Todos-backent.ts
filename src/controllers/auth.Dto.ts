import { Request, Response } from "../config"

export type User = {
    id?: number,
    first_name?: string,
    last_name?: string,
    email: string,
    password: string
}

export abstract class Auth {
    abstract register(req:Request, res:Response):void;
    abstract login(req:Request, res:Response):void;
}