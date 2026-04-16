# خطوات ربط الدومين sh-rein.de بموقعك على Emergent

## الخطوة 1: معرفة مزود الدومين الخاص بك

أين اشتريت الدومين؟
- [ ] IONOS.de
- [ ] Strato.de  
- [ ] united-domains.de
- [ ] 1&1
- [ ] GoDaddy
- [ ] آخر: ___________

---

## الخطوة 2: تسجيل الدخول لمزود الدومين

### إذا كان IONOS:
1. اذهب إلى: https://www.ionos.de
2. سجل الدخول بحسابك
3. اذهب إلى "Domains & SSL"
4. اختر "sh-rein.de"
5. اضغط "DNS verwalten" (إدارة DNS)

### إذا كان Strato:
1. اذهب إلى: https://www.strato.de
2. سجل الدخول
3. اذهب إلى "Domains"
4. اختر "sh-rein.de"
5. اضغط "DNS-Einstellungen"

---

## الخطوة 3: إعدادات DNS (مهمة!)

عليك إضافة سجلات DNS التالية:

### A Record (للدومين الرئيسي):
```
Type: A
Host: @ (أو اتركه فارغاً)
Points to: [سيتم الحصول عليه من Emergent Support]
TTL: 3600
```

### CNAME Record (لـ www):
```
Type: CNAME
Host: www
Points to: rein-sh-de.preview.emergentagent.com
TTL: 3600
```

---

## الخطوة 4: اتصل بـ Emergent Support

**مهم جداً:** يجب عليك إخبار Emergent Support بالدومين الجديد لإكمال الإعداد:

### طريقة 1: عبر Emergent Dashboard
1. اذهب إلى لوحة التحكم Emergent
2. ابحث عن "Domain Settings" أو "Custom Domain"
3. أدخل: sh-rein.de
4. اتبع التعليمات

### طريقة 2: عبر Support Ticket
أرسل رسالة:
```
Subject: Custom Domain Setup for sh-rein.de

Hello Emergent Support,

I would like to connect my custom domain sh-rein.de to my project.

Project: rein-sh-de
Current URL: rein-sh-de.preview.emergentagent.com
New Domain: sh-rein.de
Domain Provider: [اسم المزود]

Please provide the DNS records I need to configure.

Thank you!
```

---

## الخطوة 5: الانتظار (24-48 ساعة)

بعد إعداد DNS:
- ⏳ انتظر 24-48 ساعة لتفعيل DNS
- ✅ سيتم تثبيت SSL تلقائياً (HTTPS)
- ✅ موقعك سيكون على: https://sh-rein.de

---

## التحقق من نجاح الربط:

افتح Terminal/CMD واكتب:
```bash
ping sh-rein.de
```

إذا ظهر IP address = نجح الربط! ✅

---

## 🔧 استكشاف الأخطاء:

### المشكلة: الدومين لا يعمل بعد 48 ساعة
**الحل:**
- تحقق من إعدادات DNS مرة أخرى
- تأكد من إيقاف "Parking Page" في إعدادات المزود
- اتصل بدعم المزود

### المشكلة: يظهر "غير آمن" (Not Secure)
**الحل:**
- انتظر ساعة إضافية لتثبيت SSL
- تأكد من Emergent Support قاموا بتفعيل SSL

---

## ملاحظة مهمة:
لا تقلق إذا لم يعمل فوراً - تحديث DNS يستغرق وقتاً. الموقع الحالي سيبقى يعمل على:
rein-sh-de.preview.emergentagent.com

---

**الحالة:**
- [✅] الدومين تم شراؤه
- [ ] DNS تم إعداده
- [ ] Emergent Support تم إخباره
- [ ] الدومين يعمل

**التاريخ:** 16 ديسمبر 2025
