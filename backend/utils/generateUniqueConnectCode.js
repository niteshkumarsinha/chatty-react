import { customAlphabet } from "nanoid";
import User from "../models/User.js";


const generateCode = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", 6);

const generateUniqueConnectCode = async () => {
    let code, existingUser;
    do {
        code = generateCode();
        existingUser = await User.exists({ connectCode: code });
    } while (existingUser);
    return code;
};

export default generateUniqueConnectCode;