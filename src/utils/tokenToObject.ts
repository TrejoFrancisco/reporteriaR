import { jwtDecode } from "jwt-decode";

export const tokenToObject = (token: string) => {
  const decoded = jwtDecode(token);
  return decoded;
};
