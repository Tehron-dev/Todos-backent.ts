import { User } from "../controllers/auth.Dto";
import { Todo } from "../controllers/user.Dto";
import { ClientError } from "./error";

let emailRegex:RegExp = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
let passwordRegex:RegExp = /^(?=(?:.*[A-Z,a-z]){4,8})(?=(?:.*\d){1,4})(?=.*[^A-Za-z0-9]{1}).{6,}$/;

export const registerValidator = (user:User) => {
    let {first_name, last_name, email, password} = user;
    if(!first_name) throw new ClientError("First name is required !", 400);
    if(!last_name) throw new ClientError("Last name is required !", 400);
    if(!email) throw new ClientError("Email is required !", 400);
    if(!password) throw new ClientError("Password is required !", 400);
    if(!(emailRegex.test(email))) throw new ClientError("Email is invalid !", 400);
    if(!(passwordRegex.test(password))) throw new ClientError("Password is invalid !", 400);
    return true
};
export const loginValidator = (user:User) => {
    let {email, password} = user;
    if(!email) throw new ClientError("Email is required !", 400);
    if(!password) throw new ClientError("Password is required !", 400);
    if(!(emailRegex.test(email))) throw new ClientError("Email is invalid !", 400);
    if(!(passwordRegex.test(password))) throw new ClientError("Password is invalid !", 400);
    return true;
};
export const todosValidator = (todo:Todo) => {
    let {message, description} = todo;
    if(!message) throw new ClientError("Message is required !", 400);
    if(!description) throw new ClientError("Description is required !", 400);
    return true;
}