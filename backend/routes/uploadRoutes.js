const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Ensure assets directory exists
const assetsDir = path.join(__dirname, '..', 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// File upload endpoint
router.post('/upload', (req, res) => {
  try {
    console.log('Upload request received');
    console.log('req.files:', req.files);
    
    // Check if file is in request
    if (!req.files || Object.keys(req.files).length === 0) {
      console.log('No files in request');
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const file = req.files.file;
    console.log('File received:', file.name);
    
    // Generate unique filename
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(7);
    const fileExt = path.extname(file.name);
    const fileName = `${timestamp}-${randomStr}${fileExt}`;
    const filePath = path.join(assetsDir, fileName);
    
    console.log('Saving file to:', filePath);

    // Save file
    file.mv(filePath, (err) => {
      if (err) {
        console.error('Error saving file:', err);
        return res.status(500).json({
          success: false,
          message: 'Error saving file',
          error: err.message
        });
      }

      console.log('File saved successfully:', fileName);
      res.status(200).json({
        success: true,
        message: 'File uploaded successfully',
        filePath: `/assets/${fileName}`,
        fileName: file.name
      });
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading file',
      error: error.message
    });
  }
});

module.exports = router;
