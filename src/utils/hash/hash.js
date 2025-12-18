import bcrypt from 'bcrypt';


export const HASH = async({Plaintext, saltRounds = process.env.SALT_ROUNDS}= {})=>{
    return bcrypt.hashSync(Plaintext, +saltRounds);
}