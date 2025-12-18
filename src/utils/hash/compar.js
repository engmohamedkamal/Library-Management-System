import bcrypt from 'bcrypt';

export const compar = async({Plaintext , cipherText } = {})=>(
    bcrypt.compareSync(Plaintext, cipherText)
)