require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");


const PORT = process.env.PORT || 3000


const startServer = async()=>{

    try{

        await connectDB();

        app.listen(PORT, "0.0.0.0", ()=>{
            console.log(`App Running on Port ${PORT}`)
        })

    }

    catch(err){
        
        console.log(`Error occured: ${err}`);
        process.exit(1);

    }

};


startServer();



