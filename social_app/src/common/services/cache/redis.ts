import Redis from "ioredis"
import {redis} from "../../config/env";

const client = new Redis(redis.key);

client.on("error", (err) => {
    console.log("Redis connection error");
})

export async function set(key: string, value: string, ttl: number){
   await client.set(key, value,'EX',ttl);
}

export async function get(key: string){
    return await  client.get(key);
}

export async function del(key: string){
   await client.del(key);
}
