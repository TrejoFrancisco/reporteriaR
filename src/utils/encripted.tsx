import forge from "node-forge";

export const encriptedString = (dataString: string) => {
  const publicKeyENV = process.env.NEXT_PUBLIC_PUBLIC_KEY;
  const publicKey = forge.pki.publicKeyFromPem(publicKeyENV as string);
  const buffer = forge.util.createBuffer(dataString, "utf8");
  const encrypted = publicKey.encrypt(buffer.getBytes(), "RSA-OAEP", {
    md: forge.md.sha256.create(),
  });
  return forge.util.encode64(encrypted);
};
