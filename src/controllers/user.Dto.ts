import { Request, Response } from "../config";

export type Todo = {
    id?: number,
    user_id?: number, //Token ichidagi user_id ni databsega yozamiz.
    isComplate?: boolean,
    userAgent: string,
    message: string,
    description: string
};

export type CreateTodoDto = {
    message: string;
    description: string;
};

export abstract class Todos {
    abstract GET_TODOS(req:Request, res:Response):void;
    abstract GET_TODO(req:Request, res:Response, reqUrl:string):void;
    abstract CREATE_TODO(req:Request, res:Response):void;
    abstract UPDATE_TODO(req:Request, res:Response, reqUrl:string):void;
    abstract DELETE_TODO(req:Request, res:Response, reqUrl:string):void;
}