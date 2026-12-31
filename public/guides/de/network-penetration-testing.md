# Network Penetration Testing — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Network Penetration Testing** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Network Penetration Testing**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Network Penetration Testing**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: Reconnaissance & Nmap Scanning**
  - Installation & Setup
  - Passive Reconnaissance & OSINT
  - Network Port Scanning with Nmap (`nmap -sS`, `-sV`, `-O`)
  - Nmap Scripting Engine (NSE)
  - Packet Analysis with Wireshark & Tcpdump
- **Module 2: Exploitation & Metasploit Framework**
  - Metasploit Architecture (`msfconsole`)
  - Generating Shells & Payloads (`msfvenom`)
  - Meterpreter Post-Exploitation & Pivoting
  - Linux Privilege Escalation (SUID, Sudo, Kernel)
  - Windows Privilege Escalation (Token Impersonation & Unquoted Service Paths)
- **Module 3: Wireless Hacking & Red Teaming**
  - Wireless Hacking (WPA2 Handshake Capture & Aircrack-ng)
  - Active Directory Enumeration & Kerberoasting
  - Password Cracking with Hashcat & John the Ripper
  - Reporting & Remediation Deliverables
  - Network PenTest Capstone: Full Attack Chain Simulation

## Kommentierte ausführbare Beispiele
```bash
nmap --version
msfconsole -v
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Network Penetration Testing** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Network Penetration Testing** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```bash
nmap --version
msfconsole -v
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Network Penetration Testing** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Network Penetration Testing** (Ethical Hacking): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
