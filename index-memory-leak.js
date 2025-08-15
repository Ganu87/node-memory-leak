const express = require('express');
const app = express();
const PORT = 3000;

const task = [];

app.get('/', (req, res) => {

    task.push(function () {
        return req.headers
    })

    req.user = {
        id: 1,
        userName: "test",
        badObject: req
    }

    setTimeout(() => {
        res.send("hello");
    })

    setInterval(() => {
        const m = process.memoryUsage();
        console.log(
            `[mem] heapUsed=${(m.heapUsed / 1024 / 1024).toFixed(1)}MB heapTotal=${(m.heapTotal / 1024 / 1024).toFixed(1)}MB`
        );
    }, 5000);

});

app.listen(PORT, () => { console.log(`app is runnng on port ${PORT}`) })
