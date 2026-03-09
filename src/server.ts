// Config files
import serverConfig from "./config/Server.config.ts";

// Libraries
import express from 'express';
import cors from 'cors';
import {createAPIPath} from "./utilities/API.util.ts";
import bodyParser from "body-parser";
import StatusEndpoint from "./endpoints/Status.endpoint.ts";
import OnlineUsersEndpoint from "./endpoints/OnlineUsers.endpoint.ts";
import Logger from "./middleware/Logger.middleware.ts";


const l = (t: any) => {
    const prefix = '[S] ';
    console.log(prefix, t);
}

const server = () => {
    // We create the express app
    const app = express();


    // Parse URL-encoded bodies
    app.use(bodyParser.urlencoded({extended: true}));
    // Enable CORS
    app.use(cors());

    // ENDPOINTS
    l('');
    l('Creating endpoints...');

    const endpoints = [
        {
            path: createAPIPath('status'),
            method: 'get',
            description: 'Returns the status of the API and the request headers.',
            func: StatusEndpoint,
        },
        {
            path: createAPIPath('online'),
            method: 'get',
            description: 'Returns the list of online users.',
            func: OnlineUsersEndpoint,
        }
    ];


    for (const req of endpoints) {
        l('Creating endpoint: ' + req.method.toUpperCase() + ' ' + req.path);
        if (req.method.toLowerCase() === 'get') app.get(req.path, Logger, req.func);
        if (req.method.toLowerCase() === 'post') app.post(req.path, Logger, req.func);
        if (req.method.toLowerCase() === 'put') app.put(req.path, Logger, req.func);
        if (req.method.toLowerCase() === 'delete') app.delete(req.path, Logger, req.func);
    }

    /**
     * Starting the application
     */
    const port = process.env.PORT || serverConfig.port;
    app.listen(port, () => {
        l('');
        l('╔' + '═'.repeat(60));
        l(`║ System Info API listening to PORT ${serverConfig.port}`);
        l('╚' + '═'.repeat(60));
    });

    // Attach an 'error' listener to the server instance
    app.on('mount', (err: any) => {
        // Handle specific startup errors, e.g., EADDRINUSE
        if (err.code === 'EADDRINUSE') {
            l(`Port ${port} is already in use.`);
            // Optionally, attempt to use a different port or exit the process
            process.exit(1);
        } else {
            // Handle other types of errors
            l('An error occurred during server startup:');
            l(err.message);
        }
    });
}

export default server;