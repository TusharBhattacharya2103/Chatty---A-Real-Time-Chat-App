export const otpEmailTemplate = (otp, fullName) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>OTP Verification</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 40px auto;
          background-color: #ffffff;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: #ffffff;
          padding: 30px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 600;
        }
        .content {
          padding: 40px 30px;
        }
        .greeting {
          font-size: 18px;
          color: #333333;
          margin-bottom: 20px;
        }
        .message {
          font-size: 16px;
          color: #555555;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .otp-container {
          background-color: #f8f9fa;
          border: 2px dashed #667eea;
          border-radius: 8px;
          padding: 25px;
          text-align: center;
          margin: 30px 0;
        }
        .otp-label {
          font-size: 14px;
          color: #666666;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .otp-code {
          font-size: 36px;
          font-weight: bold;
          color: #667eea;
          letter-spacing: 8px;
          font-family: 'Courier New', monospace;
        }
        .expiry-note {
          font-size: 14px;
          color: #888888;
          margin-top: 15px;
        }
        .warning {
          background-color: #fff3cd;
          border-left: 4px solid #ffc107;
          padding: 15px;
          margin: 20px 0;
          border-radius: 4px;
        }
        .warning-text {
          font-size: 14px;
          color: #856404;
          margin: 0;
        }
        .footer {
          background-color: #f8f9fa;
          padding: 20px 30px;
          text-align: center;
          font-size: 13px;
          color: #666666;
          border-top: 1px solid #e9ecef;
        }
        .footer p {
          margin: 5px 0;
        }
        .security-icon {
          font-size: 48px;
          margin-bottom: 10px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="security-icon">🔐</div>
          <h1>Two-Factor Authentication</h1>
        </div>
        
        <div class="content">
          <p class="greeting">Hello ${fullName || 'User'},</p>
          
          <p class="message">
            We received a login request for your Chat App account. To complete your login, 
            please use the One-Time Password (OTP) below:
          </p>
          
          <div class="otp-container">
            <div class="otp-label">Your OTP Code</div>
            <div class="otp-code">${otp}</div>
            <div class="expiry-note">⏱️ This code will expire in 5 minutes</div>
          </div>
          
          <div class="warning">
            <p class="warning-text">
              <strong>⚠️ Security Notice:</strong> If you didn't request this code, 
              please ignore this email and ensure your account is secure. Never share 
              this code with anyone.
            </p>
          </div>
          
          <p class="message">
            For your security, this OTP can only be used once and will expire shortly.
          </p>
        </div>
        
        <div class="footer">
          <p><strong>Chat App Security Team</strong></p>
          <p>This is an automated message, please do not reply to this email.</p>
          <p>© ${new Date().getFullYear()} Chat App. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};
