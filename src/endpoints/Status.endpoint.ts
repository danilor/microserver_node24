import {respondSuccess} from "../utilities/Respond.util.ts";

const StatusEndpoint = async (req: any, res: any) => {
    return respondSuccess(res, {
        'process.env': process.env,
        'headers': req.headers
    });
}

export default StatusEndpoint;