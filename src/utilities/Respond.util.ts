

const wrapError = (message: string) => {
    return {
        status: 'error',
        message
    }
}

const respond = (res: any, statusCode: number, data: any) => {
    res.writeHead(statusCode, {'Content-Type': 'application/json'});
    if(data) res.write(JSON.stringify(data));
    res.end();
}

const respondRaw = (res: any, statusCode: number, data: any) => {
    res.write(data);
    res.end();
}

const respondSuccess = (res: any, data: any) => {
    try{
        respond(res, 200, data);
    }catch (e){
        console.error(e);
    }
}

const respondClientError = (res: any, message = '', code = 400) => {
    respond(res, code, {status: false, error: true, data: null, message: message});
}
const respondServerError = (res: any, message: string) => {
    respond(res, 500, wrapError(message));
}


export {
    respond,
    respondRaw,
    respondSuccess,
    respondClientError,
    respondServerError,
    wrapError
}