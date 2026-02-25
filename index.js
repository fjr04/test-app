const express = require('express');
const app = express();
const port = 3000; // Matches the port in our Coolify payload

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>My First Deployment</title>
        <style>
          body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #111827; color: white; margin: 0; }
          .card { background-color: #1F2937; padding: 2rem; border-radius: 1rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); text-align: center; }
          h1 { color: #818CF8; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🚀 Deployment Successful!</h1>
          <p>This app was deployed automatically via my custom Vercel clone!</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
