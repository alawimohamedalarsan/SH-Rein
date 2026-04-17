from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from datetime import datetime, timezone

router = APIRouter()

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    subject: str
    message: str

# SMTP Configuration
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
SMTP_FROM = os.getenv("SMTP_FROM", "noreply@sh-rein.de")
SMTP_TO = os.getenv("SMTP_TO", "info@sh-rein.de")

@router.post("/api/contact")
async def send_contact_email(contact: ContactRequest):
    """
    Send contact form message to email
    """
    try:
        # Create email message
        recipient_email = SMTP_TO
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f"Neue Nachricht von der Website: {contact.subject}"
        msg['From'] = SMTP_FROM
        msg['To'] = recipient_email
        msg['Reply-To'] = contact.email
        
        # Email content in German
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                    <h2 style="color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">
                        Neue Kontaktanfrage von SH-REIN Website
                    </h2>
                    
                    <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="margin: 5px 0;"><strong>Name:</strong> {contact.name}</p>
                        <p style="margin: 5px 0;"><strong>E-Mail:</strong> <a href="mailto:{contact.email}">{contact.email}</a></p>
                        <p style="margin: 5px 0;"><strong>Telefon:</strong> {contact.phone if contact.phone else "Nicht angegeben"}</p>
                        <p style="margin: 5px 0;"><strong>Betreff:</strong> {contact.subject}</p>
                    </div>
                    
                    <h3 style="color: #0d9488; margin-top: 20px;">Nachricht:</h3>
                    <div style="background-color: #ffffff; padding: 15px; border-left: 4px solid #0d9488; margin: 10px 0;">
                        <p style="white-space: pre-wrap;">{contact.message}</p>
                    </div>
                    
                    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                    
                    <p style="color: #666; font-size: 12px; text-align: center;">
                        Diese Nachricht wurde über das Kontaktformular auf <a href="https://www.sh-rein.de" style="color: #0d9488;">www.sh-rein.de</a> gesendet<br>
                        Datum: {datetime.now(timezone.utc).strftime("%d.%m.%Y %H:%M:%S UTC")}
                    </p>
                </div>
            </body>
        </html>
        """
        
        html_part = MIMEText(html_content, 'html', 'utf-8')
        msg.attach(html_part)
        
        # Try to send email if SMTP is configured
        email_sent = False
        if SMTP_USER and SMTP_PASSWORD:
            try:
                with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
                    server.starttls()
                    server.login(SMTP_USER, SMTP_PASSWORD)
                    server.send_message(msg)
                email_sent = True
            except Exception as smtp_error:
                print(f"SMTP Error: {str(smtp_error)}")
                # Continue to save to file as backup
        
        # Always save to file as backup
        log_dir = "/app/backend/logs"
        os.makedirs(log_dir, exist_ok=True)
        
        timestamp = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
        log_file = f"{log_dir}/contact_{timestamp}.txt"
        
        with open(log_file, "w", encoding="utf-8") as f:
            f.write(f"=== Neue Kontaktanfrage ===\n")
            f.write(f"Datum: {datetime.now(timezone.utc).isoformat()}\n")
            f.write(f"Name: {contact.name}\n")
            f.write(f"E-Mail: {contact.email}\n")
            f.write(f"Telefon: {contact.phone}\n")
            f.write(f"Betreff: {contact.subject}\n")
            f.write(f"Nachricht:\n{contact.message}\n")
            f.write(f"E-Mail gesendet: {'Ja' if email_sent else 'Nein (gespeichert in Datei)'}\n")
            f.write(f"=" * 50 + "\n")
        
        response_msg = "Vielen Dank für Ihre Nachricht! Wir werden uns so schnell wie möglich bei Ihnen melden."
        if not email_sent:
            response_msg += " (Nachricht wurde gespeichert)"
        
        return {
            "success": True,
            "message": response_msg,
            "email_sent": email_sent
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Fehler beim Senden der Nachricht: {str(e)}")

