# Pausa – app installabile (PWA)

Cartella pronta da pubblicare: `index.html`, `manifest.webmanifest`, `sw.js` e `icons/`.

## 1. Pubblicare (serve HTTPS)
**Netlify Drop:** vai su app.netlify.com/drop e trascina questa cartella. Ottieni un indirizzo `https://…netlify.app`.
**GitHub Pages:** carica tutti i file nella radice di un repository, poi Settings → Pages → "Deploy from a branch" → `main` / root.

Importante: **non cambiare l'indirizzo** una volta che qualcuno ha iniziato a usare l'app. I dati personali sono legati all'indirizzo: se cambia, l'app parte vuota. (La Fase 3 aggiungerà esportazione e ripristino.)

## 2. Installare
- **iPhone (Safari):** apri l'indirizzo → Condividi → "Aggiungi alla schermata Home".
- **Android (Chrome):** apri l'indirizzo → menu ⋮ → "Installa app".
Il primo accesso richiede la connessione; poi l'app funziona anche offline.

## 3. Pubblicare un aggiornamento
Sostituisci tutti i file della cartella con quelli della nuova versione (stesso indirizzo). Alla successiva apertura con connessione, l'app mostra "Nuova versione disponibile": con "Aggiorna" si ricarica; con "Più tardi" si continua e l'aggiornamento resta pronto. I dati personali non vengono toccati: l'aggiornamento sostituisce solo i file dell'app.
Il numero di versione è visibile in Profilo, sotto il titolo.

## 4. Backup, privacy e blocco
In Profilo → Privacy e backup:
- **Esporta i miei dati:** crea un file con tutti i dati. Consigliato proteggerlo con una password (se la dimentichi, il file non si apre).
- **Ripristina da un backup:** controlla il file, mostra il riepilogo e chiede conferma. Prima di sostituire i dati salva una copia di sicurezza, che si può riprendere con "Annulla ultimo ripristino".
- **Blocco con PIN:** facoltativo; chiede il PIN all'apertura e dopo l'inattività. Non cifra i dati e il PIN non si può recuperare.
- **Cancella tutti i miei dati:** con conferma.
Fai un backup prima di cambiare telefono o indirizzo del sito: i dati non si spostano da soli.

## 5. Cosa sapere
- I dati restano solo nel telefono. Su iPhone l'app installata e Safari hanno archivi separati. Cancellare i dati del sito o disinstallare l'app li elimina.
- I font vengono caricati da Google Fonts alla prima apertura (una richiesta esterna); poi restano in cache. Per eliminarla, incorpora i font (istruzioni nel progetto, cartella `pwa/fonts_istruzioni`).
- L'app funziona con iPhone con iOS 15.5 o successivo.
- Dalla versione 1.3.0 sonno, HRV, battito a riposo, collegamenti ad Apple Salute, Health Connect e app di biofeedback, e Pausa adattiva sono spenti (si riaccendono da `src/js/00-funzioni.js`). Promemoria e notifiche di sistema restano simulati.
- Dalla versione 1.4.0 Pausa non misura più il burnout. Chi ha dati delle versioni precedenti vede una sola volta un avviso, con la possibilità di esportare un backup, prima che vengano eliminati.
- È un prototipo di ricerca: non è un dispositivo medico e non produce diagnosi.
