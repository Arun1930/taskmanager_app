const nodemailer = require('nodemailer');

// Email notification for task assignment
const sendEmailNotification = async (assignedTo, taskTitle, taskDescription) => {
  try {
    // For demonstration, we'll just log to console
    console.log(`
╔════════════════════════════════════════════╗
║         EMAIL NOTIFICATION SENT            ║
╠════════════════════════════════════════════╣
║ To: ${assignedTo.padEnd(37)}║
║ Subject: New Task Assigned                 ║
║ Task: ${taskTitle.substring(0, 35).padEnd(35)}║
║ Description: ${(taskDescription || 'N/A').substring(0, 30).padEnd(30)}║
╚════════════════════════════════════════════╝
    `);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

module.exports = { sendEmailNotification };
