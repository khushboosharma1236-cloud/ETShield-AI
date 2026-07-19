const express = require('express');
const cors = require('cors'); 
const app = express();

app.use(cors()); 
app.use(express.json());

// Routes import
const authRoutes = require('./routes/authRoutes');
const homeRoutes = require('./routes/homeRoutes');
const callRoutes = require('./routes/callRoutes');
const threatRoutes = require('./routes/threatRoutes');
const historyRoutes = require('./routes/historyRoutes');
const settingRoutes = require('./routes/settingRoutes');
const scanCurrencyRoutes = require('./routes/scanCurrency'); // Line 15 pe
const analyzeRoutes = require('./routes/analyzeRoutes');

// Routes use
app.use('/api/auth', authRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/call', callRoutes);
app.use('/api/threat', threatRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/settings', settingRoutes); 
app.use('/api/scan', scanCurrencyRoutes); 
app.use('/api/analyze', analyzeRoutes);

// TEMPORARY SETTINGS API - DB NAHI HAI TAB TAK
app.get('/api/settings/get', (req, res) => {
  res.json({
    success: true,
    toggles: {
      autoRecord: true, 
      liveGuard: true, 
      notifyFamily: false,
      darkMode: true, 
      notifications: true, 
      vpn: false,
    }
  });
});

app.post('/api/settings/toggles', (req, res) => {
  console.log("Toggle Updated:", req.body);
  res.json({ success: true, message: "Setting Saved" });
});

// DB Connect - ABHI KE LIYE COMMENT KAR DO
// mongoose.connect("mongodb://localhost:27017/etshield")
// .then(() => console.log("MongoDB Connected Successfully ✅"))
// .catch(err => console.log(err));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));