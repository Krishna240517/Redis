
import { createClient } from "redis";
const redis_url = "redis://:redis@localhost:6380"

const redis = createClient({
    url: redis_url
})

redis.on("connect", () => {
  console.log("Connecting to Redis...");
});

redis.on("ready", () => {
  console.log("✅ Redis connected");
});

redis.on("error", (err) => {
  console.error("Redis Error:", err);
});

redis.on("reconnecting", () => {
  console.log("Reconnecting to Redis...");
});

await redis.connect();
const response = await redis.set("name","Krishna",{NX: true});
console.log(response);
const val = await redis.get("name");
console.log(val);
await redis.quit();