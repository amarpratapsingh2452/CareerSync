require("dotenv").config();
const { connectDB } = require('./src/config/database');
const app = require("./src/app");

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
