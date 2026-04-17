from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

router = APIRouter()

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    subject: str
    message: str

@router.post("/api/contact")
async def send_contact_email(contact: ContactRequest):
    """
    إرسال رسالة من نموذج الاتصال إلى البريد الإلكتروني
    """
    try:
        # إنشاء رسالة البريد الإلكتروني
        recipient_email = "info@sh-rein.de"
        
        # إنشاء الرسالة
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f"رسالة جديدة من الموقع: {contact.subject}"
        msg['From'] = contact.email
        msg['To'] = recipient_email
        
        # محتوى الرسالة
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; direction: rtl;">
                <h2 style="color: #0d9488;">رسالة جديدة من موقع SH-REIN</h2>
                <hr>
                <p><strong>الاسم:</strong> {contact.name}</p>
                <p><strong>البريد الإلكتروني:</strong> {contact.email}</p>
                <p><strong>الهاتف:</strong> {contact.phone if contact.phone else "غير محدد"}</p>
                <p><strong>الموضوع:</strong> {contact.subject}</p>
                <hr>
                <h3>الرسالة:</h3>
                <p>{contact.message}</p>
                <hr>
                <p style="color: #666; font-size: 12px;">
                    تم إرسال هذه الرسالة من نموذج الاتصال على موقع www.sh-rein.de
                </p>
            </body>
        </html>
        """
        
        html_part = MIMEText(html_content, 'html', 'utf-8')
        msg.attach(html_part)
        
        # في الوقت الحالي، سنقوم فقط بحفظ الرسالة في ملف log
        # لأننا نحتاج إعدادات SMTP من المستخدم
        
        # حفظ الرسالة في ملف log
        log_dir = "/app/backend/logs"
        os.makedirs(log_dir, exist_ok=True)
        
        import datetime
        timestamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d_%H%M%S")
        log_file = f"{log_dir}/contact_{timestamp}.txt"
        
        with open(log_file, "w", encoding="utf-8") as f:
            f.write(f"=== رسالة جديدة ===\n")
            f.write(f"التاريخ: {datetime.datetime.now(datetime.timezone.utc).isoformat()}\n")
            f.write(f"الاسم: {contact.name}\n")
            f.write(f"البريد: {contact.email}\n")
            f.write(f"الهاتف: {contact.phone}\n")
            f.write(f"الموضوع: {contact.subject}\n")
            f.write(f"الرسالة:\n{contact.message}\n")
            f.write(f"=" * 50 + "\n")
        
        return {
            "success": True,
            "message": "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.",
            "note": "تم حفظ الرسالة. يرجى تكوين SMTP لإرسال الإيميلات تلقائياً."
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"حدث خطأ أثناء إرسال الرسالة: {str(e)}")
