const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_,res)=>res.json({ok:true,app:'MADAR Isometric Company'}));
const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log(`MADAR game running at http://localhost:${port}`));
