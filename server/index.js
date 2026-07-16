import dotenv from 'dotenv'
dotenv.config();
import express from 'express';

const app = express();
const PORT = process.env.PORT;




async function main() {

}


main();



app.listen(PORT , () => {

    console.log(` server is running on the port ${PORT} `)
})
