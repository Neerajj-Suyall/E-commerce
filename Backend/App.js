import express from 'express';
import { configDotenv } from 'dotenv';
import bodyParser from 'body-parser';
import cors from 'cors'
import cookieParser from 'cookie-parser';

// import route
import indexRoute from './routes/index.route.js';

configDotenv();
const PORT = process.env.PORT || 3000;
const app = express();
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://72.60.102.6:5174',
        'http://72.60.102.6:5173',
        'https://www.golivenow.in',
        'https://golivenow.in/admin'
    ],
    credentials: true
}));


// const alloworigin = [
//         'http://localhost:5173',
//         'http://localhost:5174',
//         'http://72.60.102.6:5174',
//         'http://72.60.102.6:5173',
// ];


// app.use(cors({
//         origin: (origin, callback) => {
//                 // callback(null, true)
//                 if (!origin ||  alloworigin.includes(origin)) {
//                         callback(null, true)
//                 } else {
//                        callback(new Error('CORS error: Origin not allowed'));
//                 }
//         },
//         credentials: true,
//          allowedHeaders: ["Content-Type", "Authorization"]
// }
// ));
// app.use((req, res, next) => { {

//         console.log("Request URL:", req.body);
//         next();
// }});

app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));



app.use("/", indexRoute)


app.listen(PORT, () => {
        console.log('Server is running on port: ', PORT);
});


