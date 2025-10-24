import path from "path";
import express from 'express';
// const path = require('path');

import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
    // const express = require('express');
    // const path = require('path'); // Import the path module
    const app = express();
    const PORT = 5000;

    // Serve static files from the 'public' directory
        // app.use(express.static(path.join(__dirname, 'public')));
    
        // Optional: Define a route for the root URL to explicitly send index.html
        // app.get('/', (req, res) => {
        //     res.sendFile(path.join(__dirname, 'public', '../../frontend/index.html'));
        // });
    
        // // Start the server
        // app.listen(PORT, () => {
        //     console.log(`Server listening on port ${PORT}`);
        // });
//         app.use(express.static(frontendPath));
const frontendPath = "../../frontend";
app.use(express.static(frontendPath));

// (optional) fallback route to index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));