const express = require('express');
const app = express();
const PORT = 3000;

// Store only safe data (no req/res references)
const tasks = [];

app.get('/', (req, res) => {
    // 1. Store only the data we actually need (avoid capturing req)
    const safeHeaders = { ...req.headers };
    tasks.push(() => safeHeaders);

    // 2. No circular reference — only store plain data
    req.user = {
        id: 1,
        userName: "test"
    };

    // 3. Send response immediately (or with safe timer if needed)
    setTimeout(() => {
        res.send("hello");
    }, 0); // zero delay, no long retention of req/res

    setInterval(() => {
        const m = process.memoryUsage();
        console.log(
            `[mem] heapUsed=${(m.heapUsed / 1024 / 1024).toFixed(1)}MB heapTotal=${(m.heapTotal / 1024 / 1024).toFixed(1)}MB`
        );
    }, 5000);

});

// 4. Clean up tasks periodically to avoid unbounded growth
setInterval(() => {
    if (tasks.length > 1000) {
        tasks.splice(0, tasks.length - 1000); // keep only latest 1000
    }
}, 60 * 1000);



app.listen(PORT, () => console.log(`App is running on port ${PORT}`));
