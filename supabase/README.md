
# LONGRICH SHOP V3

Boutique en ligne Longrich avec catalogue de produits, panier, commandes WhatsApp et espace administrateur sécurisé par Supabase.

## Fonctionnalités

- Catalogue de produits
- Catégories de produits
- Recherche
- Panier avec gestion des quantités
- Formulaire client et adresse de livraison
- Commandes via WhatsApp
- Enregistrement des commandes dans Supabase
- Connexion administrateur
- Gestion des produits
- Gestion des commandes
- Suivi du statut des commandes

## Technologies

- React
- Vite
- JavaScript
- CSS
- Supabase
- WhatsApp

## Installation

Installer les dépendances :

```bash
npm install
```

## Configuration

Créer un fichier `.env.local` à la racine du projet.

Ajouter les paramètres suivants :

```env
VITE_SUPABASE_URL=https://TON-PROJET.supabase.co
VITE_SUPABASE_ANON_KEY=TA_CLE_ANON
VITE_WHATSAPP_NUMBER=22670713314
```

Remplacer les valeurs par les informations réelles de ton projet Supabase.

## Base de données

1. Ouvrir Supabase.
2. Aller dans SQL Editor.
3. Exécuter le contenu de `supabase/schema.sql`.
4. Créer un utilisateur dans Authentication.
5. Lui attribuer le rôle admin avec `supabase/create-admin.sql`.

## Lancer le projet

```bash
npm run dev
```

## Vérifier la compilation

```bash
npm run build
```

## Prévisualiser la version compilée

```bash
npm run preview
```

## Déploiement

Le projet peut être déployé sur une plateforme compatible avec Vite, comme Render.

Commande de construction :

```bash
npm install && npm run build
```

Dossier de publication :

```text
dist
```

## Sécurité

- Ne jamais publier `.env.local`.
- Ne jamais exposer la clé Supabase service_role.
- Conserver les politiques RLS activées.
- Réserver les opérations administratives aux comptes autorisés.

## Projet

Nom : Longrich Shop V3

Version : 3.0.0
