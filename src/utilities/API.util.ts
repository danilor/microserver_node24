
import serverConfig from "../config/Server.config.ts";

const createAPIPath = (endpoint: string) => {
    return `${serverConfig.sep}${serverConfig.path}${serverConfig.sep}${serverConfig.api}/${endpoint}`;
}

export {createAPIPath};