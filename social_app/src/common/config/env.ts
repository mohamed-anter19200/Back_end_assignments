import 'dotenv/config';
interface EnvConfig {
    db: {
        url: string;
    };
    jwt: {
        key: string;
    };
    port: string;
    redis:{
        key: string;
    }
}

export const env: EnvConfig = {
    db: {
        url: process.env.DATABASE_URL ?? "",
    },
    jwt: {
        key: process.env.SECRET_KEY ?? "",
    },
    port: process.env.PORT ?? "3000",
    redis:{
        key: process.env.REDIS_KEY ?? "",
    }
};