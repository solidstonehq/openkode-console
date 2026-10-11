
import { authenticate } from "../../services/dataService"
import { decrypt } from "../../services/crypto";

export default async function (req, res){

    const body = req.body;

    let encryptedData = {
        text : body.password,
        ivString: body.iv
    }

    let password = decrypt(encryptedData);
       
    let credentials = {
        emailAddress: body.emailId,
        password: password
    }

    let response = await authenticate(credentials);
  
    console.log(response);

    res.status(response.status).json(response.data);
}
  