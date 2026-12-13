# Empfohlene HTTP-Sicherheitsheader für nginx (optional für eigene Server)

Das Projekt nutzt bereits in allen HTML-Dateien `<meta http-equiv="Content-Security-Policy" ...>`, sodass GitHub Pages und der direkte Start über `file://` ohne Serverkonfiguration abgesichert sind.

Für selbst gehostete Instanzen (z. B. mit nginx hinter dem unveränderten `Dockerfile`) können zusätzlich die folgenden HTTP-Response-Header in der nginx-Serverkonfiguration gesetzt werden:

```nginx
# Beispiel-Snippet für /etc/nginx/conf.d/default.conf (Kommentar-Vorschlag)
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Content-Security-Policy (ergänzt den <meta>-Tag und blockiert zusätzlich Framing)
    add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self';" always;

    # MIME-Sniffing unterbinden
    add_header X-Content-Type-Options "nosniff" always;

    # Keine Referrer-Daten an externe Ziele senden
    add_header Referrer-Policy "no-referrer" always;

    # Clickjacking-Schutz
    add_header X-Frame-Options "SAMEORIGIN" always;

    # Unbenutzte Browser-APIs deaktivieren
    add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;
}
```

> Hinweis: `frame-ancestors` wird von Browsern nur über echte HTTP-Header ausgewertet (nicht über `<meta http-equiv>`). Das `Dockerfile` im Repository bleibt bewusst unverändert; bei Bedarf kann eine eigene `default.conf` im Docker-Compose-Setup als Volume gemountet werden.
