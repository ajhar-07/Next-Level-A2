import app from "./app";
import { initDB } from "./config/db";
import config from "./config/env";

const main=()=>{
    initDB()
    app.listen(config.port,()=>{
        console.log(`server is running on port ${config.port}`)
    })
}

main()