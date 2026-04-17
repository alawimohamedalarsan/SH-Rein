# Zoho Mail SMTP-Konfiguration für SH-REIN

## ✅ Bereits konfiguriert:

Die SMTP-Einstellungen für Zoho Mail wurden bereits in `/app/backend/.env` eingetragen:

```
SMTP_HOST=smtp.zoho.eu
SMTP_PORT=587
SMTP_USER=info@sh-rein.de
SMTP_PASSWORD=IHR_ZOHO_PASSWORT_HIER
SMTP_FROM=info@sh-rein.de
SMTP_TO=info@sh-rein.de
```

---

## 🔧 Was Sie jetzt tun müssen:

### Schritt 1: Zoho Mail Passwort eintragen

1. Öffnen Sie die Datei: `/app/backend/.env`
2. Ersetzen Sie `IHR_ZOHO_PASSWORT_HIER` mit Ihrem echten Zoho-Passwort
3. Speichern Sie die Datei

**Beispiel:**
```
SMTP_PASSWORD=MeinSicheresPasswort123
```

---

### ⚠️ WICHTIG: App-spezifisches Passwort verwenden

Wenn Sie **Zwei-Faktor-Authentifizierung (2FA)** bei Zoho aktiviert haben, benötigen Sie ein **App-spezifisches Passwort**:

#### App-Passwort erstellen:
1. Melden Sie sich bei Zoho Mail an: https://mail.zoho.eu
2. Gehen Sie zu: **Einstellungen** → **Sicherheit** → **App-Passwörter**
3. Klicken Sie auf "App-Passwort generieren"
4. Name: "SH-REIN Website"
5. Kopieren Sie das generierte Passwort
6. Verwenden Sie dieses Passwort in der .env-Datei

---

## 🚀 Schritt 2: Backend neu starten

Nach dem Eintragen des Passworts:

```bash
sudo supervisorctl restart backend
```

**Fertig!** E-Mails werden jetzt automatisch an info@sh-rein.de gesendet.

---

## 📊 Zoho SMTP-Details (bereits konfiguriert):

| Einstellung | Wert |
|-------------|------|
| **Server** | smtp.zoho.eu (für Europa) |
| **Port** | 587 (STARTTLS) |
| **Verschlüsselung** | TLS |
| **Username** | info@sh-rein.de |
| **Absender** | info@sh-rein.de |
| **Empfänger** | info@sh-rein.de |

---

## 🌍 Hinweis zur Region:

- **Europa**: `smtp.zoho.eu` ✅ (bereits eingestellt)
- **USA**: `smtp.zoho.com`
- **Indien**: `smtp.zoho.in`
- **China**: `smtp.zoho.com.cn`

Da Sie in Deutschland sind, ist `smtp.zoho.eu` korrekt!

---

## ✅ Funktionsweise nach der Konfiguration:

1. **Kunde füllt Kontaktformular aus**
2. **Nachricht wird an info@sh-rein.de gesendet** ✉️
3. **Sie erhalten E-Mail in Ihrem Zoho-Posteingang**
4. **Backup-Kopie in `/app/backend/logs/`** (für Sicherheit)

---

## 🔍 Test nach der Konfiguration:

### Einfacher Test:
1. Öffnen Sie: https://www.sh-rein.de/kontakt
2. Füllen Sie das Formular aus
3. Senden Sie ab
4. ✅ Prüfen Sie Ihr Zoho-Postfach (info@sh-rein.de)

### Logs überprüfen:
```bash
cat /app/backend/logs/contact_*.txt
```

Wenn "E-Mail gesendet: Ja" steht → ✅ Funktioniert!

---

## ⚠️ Fehlerbehebung:

### Fehler: "Authentication failed"
→ Falsches Passwort oder 2FA aktiviert (App-Passwort benötigt)

### Fehler: "Connection refused"
→ Firewall blockiert Port 587 (selten bei Emergent)

### E-Mail kommt nicht an
→ Überprüfen Sie Spam-Ordner in Zoho Mail

---

## 📞 Bereit zum Testen?

**Sagen Sie mir einfach, wenn Sie das Passwort eingetragen haben, und ich teste das System für Sie!**

Oder geben Sie einfach "Test" ein, und ich führe einen Live-Test durch.
