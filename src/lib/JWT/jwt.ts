import {sign, verify} from "jsonwebtoken";
import { TokenServiceInterface } from "./jwt.Dto";
import { ServerConfiguration } from "../../config";
let {TOKEN_KEY} = ServerConfiguration;

export const TokenService:TokenServiceInterface = {
    createToken: (peyload:object) => sign(peyload, TOKEN_KEY, {expiresIn: "10d"}),
    verifyToken: (token:string) => verify(token, TOKEN_KEY)
}