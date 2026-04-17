# دليل إعداد إرسال الإيميلات من نموذج الاتصال

## 📧 الوضع الحالي:

✅ **نموذج الاتصال يعمل!**
- عند ملء النموذج والضغط على "إرسال"، يتم حفظ الرسالة في:
  `/app/backend/logs/contact_YYYYMMDD_HHMMSS.txt`

❗ **لكن:** الرسائل لا تُرسل إلى البريد الإلكتروني `info@sh-rein.de` تلقائياً حالياً.

---

## 🎯 لإرسال الرسائل إلى البريد الإلكتروني تلقائياً:

### الخيار 1: استخدام SMTP (الموصى به)

تحتاج إلى:
1. **حساب بريد إلكتروني** مع إعدادات SMTP
2. **Username & Password** للبريد

#### خدمات SMTP المقترحة:
- **Gmail**: مجاني (حتى 500 إيميل/يوم)
- **SendGrid**: مجاني (حتى 100 إيميل/يوم)
- **Mailgun**: مجاني (حتى 5000 إيميل/شهر)
- **IONOS Email**: إذا كان لديك استضافة IONOS

---

## 📝 كيفية الإعداد:

### 1. للاستخدام مع Gmail:

#### الخطوة 1: إنشاء App Password
1. اذهب إلى: https://myaccount.google.com/security
2. فعّل "2-Step Verification"
3. اذهب إلى "App passwords"
4. اختر "Mail" و "Other"
5. سمّها "SH-REIN Website"
6. انسخ الـ password (16 حرف)

#### الخطوة 2: أضف المعلومات إلى `.env`
افتح `/app/backend/.env` وأضف:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password-here
SMTP_FROM=your-email@gmail.com
SMTP_TO=info@sh-rein.de
```

#### الخطوة 3: عدّل ملف `contact.py`
أضف في بداية الملف:
```python
# إعدادات SMTP
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
SMTP_FROM = os.getenv("SMTP_FROM")
SMTP_TO = os.getenv("SMTP_TO", "info@sh-rein.de")
```

في function `send_contact_email`، استبدل قسم الحفظ في ملف بـ:
```python
# إرسال البريد الإلكتروني
with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
    server.starttls()
    server.login(SMTP_USER, SMTP_PASSWORD)
    server.send_message(msg)
```

---

### 2. للاستخدام مع SendGrid (أسهل):

#### الخطوة 1: إنشاء حساب
1. اذهب إلى: https://sendgrid.com
2. سجل مجاناً

#### الخطوة 2: احصل على API Key
1. Settings > API Keys
2. Create API Key
3. اختر "Full Access"
4. انسخ الـ API key

#### الخطوة 3: أضف إلى `.env`
```
SENDGRID_API_KEY=your-api-key-here
SMTP_TO=info@sh-rein.de
```

#### الخطوة 4: عدّل `contact.py`
```python
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

SENDGRID_API_KEY = os.getenv("SENDGRID_API_KEY")

# في function send_contact_email:
message = Mail(
    from_email=contact.email,
    to_emails='info@sh-rein.de',
    subject=f'رسالة جديدة: {contact.subject}',
    html_content=html_content
)

sg = SendGridAPIClient(SENDGRID_API_KEY)
response = sg.send(message)
```

---

## 🔧 الطريقة الأسهل (بدون SMTP):

### استخدام خدمة Formspree (مجاني):

1. اذهب إلى: https://formspree.io
2. سجل مجاناً
3. أنشئ Form جديد
4. استخدم الـ endpoint في Frontend بدلاً من `/api/contact`

**ميزة:** لا يحتاج Backend!
**عيب:** رسائل محدودة شهرياً (50 رسالة/شهر في الباقة المجانية)

---

## 📊 المقارنة:

| الطريقة | التكلفة | سهولة الإعداد | الحد |
|---------|---------|--------------|------|
| Gmail SMTP | مجاني | متوسطة | 500/يوم |
| SendGrid | مجاني | سهلة | 100/يوم |
| Formspree | مجاني | سهلة جداً | 50/شهر |
| IONOS Email | ~€1/شهر | متوسطة | غير محدود |

---

## ✅ الوضع الحالي:

**نظام النسخ الاحتياطي يعمل!**
- جميع الرسائل تُحفظ في `/app/backend/logs/`
- يمكنك قراءتها يدوياً والرد على العملاء
- لن تفقد أي رسالة!

**للترقية:** اتبع أحد الخيارات أعلاه لإرسال الإيميلات تلقائياً.

---

## 🆘 إذا كنت تريد مساعدة:

أخبرني أي خدمة تريد استخدامها وسأساعدك في الإعداد!
