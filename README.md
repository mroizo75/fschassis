# F&S Chassis Nettbutikk

Moderne Next.js nettbutikk for crosskart chassis og deler, med handlekurv og forespørselsbasert checkout (faktura).

## Lokal oppstart

1. Installer avhengigheter:

```bash
npm install
```

2. Kopier miljøvariabler:

```bash
cp .env.example .env.local
```

3. Start utviklingsserver:

```bash
npm run dev
```

Applikasjonen kjører på [http://localhost:3000](http://localhost:3000).

## Miljøvariabler for steg 2 (e-post)

- `RESEND_API_KEY`: API-nøkkel fra Resend.
- `ORDER_REQUEST_FROM`: verifisert avsender, eksempel `F&S Chassis <noreply@domain.no>`.
- `ORDER_REQUEST_TO`: mottaker(e) for forespørsler, kommaseparert ved flere.

Når disse er satt, sendes checkout-forespørsler fra `POST /api/order-request` direkte til e-post.
