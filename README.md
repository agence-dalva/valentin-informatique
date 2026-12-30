# Valentin Informatique

Site vitrine de Valentin Informatique (Montbéliard) : Next.js, TypeScript, Tailwind CSS, Motion et Lucide. Hébergement prévu sur Vercel.

## Lancer le site

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Formulaire de contact

Les messages partent par [Resend](https://resend.com). Copier `.env.example` en `.env.local` et remplir les valeurs. Les mêmes variables sont à créer dans Vercel (Settings > Environment Variables). Sans elles, le formulaire affiche une erreur au visiteur.

## Avant chaque envoi

```bash
npm run lint
npm run build
```

Les photos ajoutées dans `public/` doivent être débarrassées de leurs données GPS.
