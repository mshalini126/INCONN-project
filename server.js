const express = require('express');
const app = express();
app.use(express.json());
require('./database/db');
const apiRoutes = require('./controllers/api');
app.get('/', (req, res) => {
    res.send('INCONN Server is running');
});
app.use('/api', apiRoutes);
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});