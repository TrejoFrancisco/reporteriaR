import forge from "node-forge";
import JSEncrypt from "jsencrypt";
import { jwtDecode } from "jwt-decode";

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
  const privateKeyENV = process.env.NEXT_PUBLIC_PRIVATE_KEY;
  const privateKey = forge.pki.privateKeyFromPem(privateKeyENV as string);
  const decrypted = privateKey.decrypt(forge.util.decode64(encryptedData), 'RSA-OAEP', {
      md: forge.md.sha256.create(),

  });
};


// export async function decrypt(encryptedData: string) {
//   console.log("Entra decrypt");

//   try {
//     const privateKeyENV = process.env.NEXT_PRIVATE_KEY;
//     console.log(privateKeyENV);
    
//       const privateKey = forge.pki.privateKeyFromPem(privateKeyENV as string);
//       const decrypted = privateKey.decrypt(forge.util.decode64(encryptedData), 'RSA-OAEP', {
//           md: forge.md.sha256.create(),

//       });
//       return decrypted;
//   } catch (error) {
//       return error;
//   }
// }

// exports.cifrado = async (cadena) => {
//   console.log(":::::::::::::::Cifrado::::::::");
//   console.log("Cadena:: " + cadena);

//   try {
//     // Lee la clave pública del archivo PEM
//     const publicKeyPath = "./private/public_key2.pem";
//     const publicKeyPem = fs.readFileSync(publicKeyPath, "utf8");
//     const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);

//     // Cifra la cadena
//     const buffer = Buffer.from(cadena, "utf8");
//     const encrypted = publicKey.encrypt(buffer.toString(), "RSA-OAEP", {
//       md: forge.md.sha256.create(),
//       mgf1: forge.mgf1.create(),
//     });
//     const encryptedBase64 = forge.util.encode64(encrypted);
//     console.log("Mensaje cifrado:", encryptedBase64);

//     return encryptedBase64;
//   } catch (error) {
//     console.error("Error en cifrado:", error);
//   }
// };

// exports.descifrado = async (cadenaCifrada) => {
//   console.log(":::::::::::::::Descifrado::::::::");
//   console.log("Cadena cifrada:: " + cadenaCifrada);

//   try {
//     // Lee la clave privada del archivo PEM
//     const privateKeyPath = "./private/private_key2.pem";
//     const privateKeyPem = fs.readFileSync(privateKeyPath, "utf8");
//     const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);

//     // Descifra la cadena
//     const encryptedBytes = forge.util.decode64(cadenaCifrada);
//     const decrypted = privateKey.decrypt(encryptedBytes, "RSA-OAEP", {
//       md: forge.md.sha256.create(),
//       mgf1: forge.mgf1.create(),
//     });
//     console.log("Mensaje desencriptado:", decrypted);

//     return decrypted;
//   } catch (error) {
//     console.error("Error al descifrar:", error);
//   }
// };
