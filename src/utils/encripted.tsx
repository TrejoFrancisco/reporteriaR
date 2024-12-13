import forge from "node-forge";
import { tokenToObject } from "./tokenToObject";

export const encriptedString = (dataString: string) => {
  const publicKeyENV = process.env.NEXT_PUBLIC_PUBLIC_KEY;
  const publicKey = forge.pki.publicKeyFromPem(publicKeyENV as string);
  const buffer = forge.util.createBuffer(dataString, "utf8");
  const encrypted = publicKey.encrypt(buffer.getBytes(), "RSA-OAEP", {
    md: forge.md.sha256.create(),
  });
  return forge.util.encode64(encrypted);
};

export const decryptString = (encryptedData: string) => {
  try {
    const privateKeyENV = process.env.NEXT_PUBLIC_PRIVATE_KEY;
    const privateKey = forge.pki.privateKeyFromPem(privateKeyENV as string);
    const decrypted = privateKey.decrypt(
      forge.util.decode64(encryptedData),
      "RSA-OAEP",
      {
        md: forge.md.sha256.create(),
      }
    );
    return decrypted;
  } catch (error) {
    error;
  }
};
