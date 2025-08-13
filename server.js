const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

module.exports = app; // Export for Vercel

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Server Under Maintenance</title>
            <style>
                body {
                    margin: 0;
                    padding: 0;
                    font-family: Arial, sans-serif;
                    background-color: #cce4f7; /* Light blue background */
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
                .container {
                    background-color: white;
                    padding: 40px;
                    text-align: center;
                    max-width: 500px;
                    box-shadow: 0 0 15px rgba(0, 0, 0, 0.15);
                    border-radius: 8px;
                }
                .title {
                    font-size: 28px;
                    font-weight: bold;
                    margin-bottom: 15px;
                    background: linear-gradient(90deg, #0066ff, #00ccff); /* Gradient blue */
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .message {
                    font-size: 16px;
                    color: #003366; /* Navy blue text */
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="title">Server Under Maintenance</div>
                <div class="message">
                    We currently performing scheduled maintenance.<br>
                    Please check back later. Thank you for your patience.
                </div>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
