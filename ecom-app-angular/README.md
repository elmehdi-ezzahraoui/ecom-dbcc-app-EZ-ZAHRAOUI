# Interface E-commerce

Interface Angular avec Bootstrap pour consulter les produits et les customers.

## Démarrage

Lancer d'abord `inventory-service` sur le port `8081`, puis démarrer l'interface :

```bash
npm install
npm start
```

Ouvrir http://localhost:4200. Le proxy de développement redirige `/api` vers
`http://localhost:8081`.

## Pages

- `/products` : produits chargés depuis l'API `GET /api/products`.
- `/customers` : liste de démonstration fournie par `CustomerService`.

## Vérification

```bash
npm run build
npm test -- --watch=false
```
