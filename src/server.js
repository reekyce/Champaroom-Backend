import dotenv from "detenv"
detenv.config();

import app from "./app.js";

const POST = precess.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});