import { decrypt } from "../../services/crypto";
import { createNewSubscriber } from "../../services/client";

export default async function (req, res){

    const body = req.body;

    let encryptedData = {
        text : body.emailId,
        ivString: body.iv
    }

    let emailId = decrypt(encryptedData);
       
    let response = await createNewSubscriber(emailId);
  
    res.status(200).json("success");
}
  