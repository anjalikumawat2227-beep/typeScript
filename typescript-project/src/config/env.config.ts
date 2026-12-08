import dotenv from "dotenv"
dotenv.config()


function getEnvConfig(envVariable:string):string | never{
 if(!process.env[envVariable]){
    throw new Error(`Environment variable ${envVariable} is required`)
 }
 return process.env[envVariable]
}

interface ENV {
    MONGO_URI :string
}

 const config:ENV = {
 MONGO_URI :getEnvConfig("MONGO_URI")
}

export default config