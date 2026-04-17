# E-Mail-Konfiguration für Kontaktformular

## ✅ Aktueller Status:

Das Kontaktformular funktioniert und speichert alle Nachrichten in:
`/app/backend/logs/contact_YYYYMMDD_HHMMSS.txt`

❗ **Wichtig:** Um E-Mails an `info@sh-rein.de` zu senden, müssen Sie SMTP konfigurieren.

---

## 🎯 E-Mail-Versand aktivieren:

### Option 1: Gmail verwenden (Empfohlen für Tests)

#### Schritt 1: App-Passwort erstellen
1. Gehen Sie zu: https://myaccount.google.com/security
2. Aktivieren Sie "2-Faktor-Authentifizierung"
3. Gehen Sie zu "App-Passwörter"
4. Wählen Sie "Mail" und "Sonstiges"
5. Name: "SH-REIN Website"
6. Kopieren Sie das 16-stellige Passwort

#### Schritt 2: .env-Datei bearbeiten
Öffnen Sie `/app/backend/.env` und füllen Sie aus:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=ihre-email@gmail.com
SMTP_PASSWORD=ihr-app-passwort-hier
SMTP_FROM=ihre-email@gmail.com
SMTP_TO=info@sh-rein.de
```

#### Schritt 3: Backend neu starten
```bash
sudo supervisorctl restart backend
```

**Fertig!** E-Mails werden jetzt an info@sh-rein.de gesendet.

---

### Option 2: IONOS E-Mail verwenden

Wenn Sie eine E-Mail-Adresse bei IONOS haben:

#### SMTP-Einstellungen für IONOS:
```
SMTP_HOST=smtp.ionos.de
SMTP_PORT=587
SMTP_USER=info@sh-rein.de
SMTP_PASSWORD=ihr-email-passwort
SMTP_FROM=info@sh-rein.de
SMTP_TO=info@sh-rein.de
```

**Wichtig:** Sie benötigen ein E-Mail-Postfach bei IONOS (ca. 1€/Monat)

---

### Option 3: SendGrid (Professionell & Kostenlos)

SendGrid ist speziell für Transaktions-E-Mails und sehr zuverlässig.

#### Schritt 1: Konto erstellen
1. Gehen Sie zu: https://sendgrid.com
2. Registrieren Sie sich kostenlos (100 E-Mails/Tag)

#### Schritt 2: API-Key erstellen
1. Settings > API Keys
2. "Create API Key"
3. "Full Access" wählen
4. Key kopieren

#### Schritt 3: Code anpassen
In `/app/backend/routes/contact.py` SendGrid verwenden statt SMTP.

---

## 📊 Vergleich:

| Methode | Kosten | Zuverlässigkeit | Einrichtung |
|---------|--------|-----------------|-------------|
| Gmail | Kostenlos | Gut | Einfach |
| IONOS | ~1€/Monat | Sehr gut | Einfach |
| SendGrid | Kostenlos | Sehr gut | Mittel |

---

## 🆘 Welche Methode möchten Sie verwenden?

Sagen Sie mir einfach:
- **"Gmail"** - Ich helfe Ihnen mit Gmail
- **"IONOS"** - Ich helfe Ihnen mit IONOS
- **"SendGrid"** - Ich richte SendGrid ein

Und ich werde die vollständige Konfiguration für Sie einrichten!

---

## 📝 Hinweise:

1. **Backup-System:** Alle Nachrichten werden immer in Dateien gespeichert, auch wenn SMTP fehlschlägt
2. **Logs ansehen:** `cat /app/backend/logs/contact_*.txt`
3. **Sicherheit:** SMTP-Passwörter werden in .env gespeichert und nicht im Code
