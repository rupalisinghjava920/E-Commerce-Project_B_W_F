package com.ecommerc.service;

import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendEmail(String to, String subject, String otp) {

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            String htmlContent = """
                <!DOCTYPE html>
                <html>
                <body style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
                
                  <div style="max-width:500px; margin:auto; background:#ffffff; padding:25px; border-radius:12px; box-shadow:0 5px 15px rgba(0,0,0,0.1);">
                
                    <h2 style="text-align:center; color:#333;">🔐 Password Reset</h2>
                
                    <p style="font-size:14px; color:#555;">
                      Hello,<br><br>
                      Use the OTP below to reset your password:
                    </p>
                
                    <div style="text-align:center; margin:20px 0;">
                      <span style="font-size:28px; font-weight:bold; letter-spacing:4px; color:#667eea;">
                        """ + otp + """
                      </span>
                    </div>
                
                    <p style="font-size:13px; color:#777;">
                      This OTP is valid for 5 minutes. Do not share it with anyone.
                    </p>
                
                    <hr style="margin:20px 0;" />
                
                    <p style="font-size:12px; color:#aaa; text-align:center;">
                      If you didn’t request this, please ignore this email.
                    </p>
                
                  </div>
                
                </body>
                </html>
            """;

            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true); //HTML enable

            mailSender.send(message);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}