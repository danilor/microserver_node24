import {respondSuccess, respondServerError} from "../utilities/Respond.util.ts";
import {getSecurityToken} from "../utilities/String.util.ts";
import axios from "axios";

const OnlineUsersEndpoint = async (req: any, res: any) => {

    const securityToken = getSecurityToken();

    const url = 'https://creativestudioservices.cisco.com/api/auth/online/' + securityToken;
    try {
        const { data } = await axios.get(url);
        return respondSuccess(res, {
            onlineUsers: data.online[0]
        });
    } catch (error) {
        return respondServerError(res, JSON.stringify(error));
    }


}

export default OnlineUsersEndpoint;