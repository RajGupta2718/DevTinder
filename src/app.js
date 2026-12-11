const express = require(`express`);

const app = express();


app.use ("/test", (req, res) => {
    res.send("Hello World");
})
const port = 3000;
app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})