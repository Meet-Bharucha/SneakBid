import { randomBytes } from "crypto"
export const generateSecretCode = (len = 6) => {
  return randomBytes(3).toString("hex").slice(0, len).toUpperCase()
}
  