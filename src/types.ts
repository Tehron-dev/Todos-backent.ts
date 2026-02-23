export interface ServerConfig {
    port: number | string;
    databasePath: (filename:string) => string;
    TOKEN_KEY: string;
};

export enum METHODS {
    CREATE = "POST",
    READ = "GET",
    UPDATE = "PUT",
    DELETE = "DELETE"
};

export type Error = {
    message: string,
    status: number
};