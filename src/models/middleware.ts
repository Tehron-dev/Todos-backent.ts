import fs from "node:fs/promises";
import { User } from "../controllers/auth.Dto";
import { ServerConfiguration} from "../config";
let {databasePath} = ServerConfiguration;

export const readFile = async (filename:string):Promise<[] | User[]> => {
    let read = await fs.readFile(databasePath(filename), "utf-8");
    return read ? JSON.parse(read) : [];
};
export const writeFile = async (filename:string, users:User[]):Promise<boolean> => {
    await fs.writeFile(databasePath(filename), JSON.stringify(users, null, 4));
    return true;
};