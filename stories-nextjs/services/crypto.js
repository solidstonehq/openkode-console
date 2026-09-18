import CryptoJS from "crypto-js";
import { SecureKeys } from "./constants";

export {
    encrypt,
    decrypt
}

function getKey() {
    return CryptoJS.enc.Hex.parse(SecureKeys.authKey);
}
 
function encrypt(text) {
    let iv = CryptoJS.lib.WordArray.random(16);
    let ivString = CryptoJS.enc.Hex.stringify(iv);

    const aesOptions = {
        iv,
        format: CryptoJS.format.Hex,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
    };

    let encryptedText =  CryptoJS.AES.encrypt(text, getKey(), aesOptions).toString();

    let data = {
        text : encryptedText,
        ivString
    }

    return data;
}

function decrypt(encryptedData) {

    let { text, ivString } = encryptedData;

    let iv = CryptoJS.enc.Hex.parse(ivString);
   
    const aesOptions = {
        iv,
        format: CryptoJS.format.Hex,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
    };

    return CryptoJS.AES.decrypt(text, getKey(), aesOptions).toString(CryptoJS.enc.Utf8);
}