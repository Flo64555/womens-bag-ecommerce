# Mettre Bella Sacs en ligne

Ce guide explique comment faire passer le site de votre ordinateur à Internet : un serveur loué, votre nom de domaine et le HTTPS (le cadenas du navigateur).

Chaque commande est indiquée telle quelle. Remplacez les valeurs en MAJUSCULES (ADRESSE_IP, VOTRE_DOMAINE).

## 1. Comprendre l'architecture

Trois services sont lancés ensemble avec Docker Compose :

- **web** : l'application Bella Sacs (Next.js) ;
- **db** : la base PostgreSQL (comptes, paniers, commandes, avis) ;
- **caddy** : le serveur d'entrée. Il reçoit les visites sur votre domaine, obtient le certificat HTTPS automatiquement et transmet les demandes au site.

Seul Caddy est accessible depuis Internet. La base de données n'est jamais exposée.

## 2. Ce qu'il vous faut

- **Un serveur Linux (VPS)** : Ubuntu 22.04 ou 24.04, 2 Go de RAM minimum, accès SSH (adresse IP et mot de passe, ou clé SSH). Les fournisseurs comme OVHcloud, Hetzner ou DigitalOcean en proposent. Ils demandent généralement une carte bancaire internationale.
- **Un nom de domaine** (par exemple bellasacs.cm ou bellasacs.com), dont vous pouvez modifier les enregistrements DNS. Il est obligatoire : la connexion des clients repose sur le HTTPS.
- **Un terminal** : PowerShell ou Invite de commandes (Windows 10/11), Terminal (macOS ou Linux).

## 3. Préparer le serveur

Connectez-vous au serveur :

    ssh root@ADRESSE_IP

Si votre hébergeur vous donne un autre utilisateur (par exemple ubuntu), ajoutez `sudo` devant les commandes d'administration.

Installez Docker (Docker Engine et le plugin Compose) en suivant la page officielle : https://docs.docker.com/engine/install/ubuntu/
Certains fournisseurs proposent une image « Docker » prête à l'emploi, à choisir à la création du serveur.

Ouvrez les ports nécessaires. Ne fermez pas votre session SSH avant d'avoir vérifié la connexion :

    ufw allow OpenSSH
    ufw allow 80/tcp
    ufw allow 443/tcp
    ufw --force enable

Si le serveur n'a que 2 Go de RAM, ajoutez de la mémoire virtuelle pour que la compilation ne s'arrête pas :

    fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile

## 4. Pointer le domaine vers le serveur

Chez votre fournisseur de domaine, créez un enregistrement DNS de type **A** :

- Nom : `@` (le domaine nu, sans www)
- Valeur : l'adresse IP du serveur

La propagation prend de quelques minutes à quelques heures. Vérifiez avec `nslookup VOTRE_DOMAINE` : l'adresse affichée doit être celle de votre serveur.

## 5. Envoyer le projet sur le serveur

Sur votre ordinateur, dans le dossier qui contient `bella-sacs-version-a` :

    scp -r bella-sacs-version-a root@ADRESSE_IP:/opt/bella-sacs

Vous pouvez aussi utiliser un logiciel comme WinSCP (Windows) ou FileZilla.

## 6. Configurer

Sur le serveur :

    cd /opt/bella-sacs
    cp .env.example .env
    nano .env

Renseignez :

- `DOMAIN` : votre domaine, sans https:// (par exemple bellasacs.cm) ;
- `POSTGRES_PASSWORD` : un mot de passe long, avec uniquement des lettres et des chiffres ;
- `COOKIE_SECURE` : laissez `true`, le site est servi en HTTPS.

Enregistrez avec Ctrl+O puis Entrée, et quittez avec Ctrl+X.

Le fichier `.env` contient des secrets : ne le copiez jamais dans une archive ou un dépôt public.

## 7. Lancer le site

    docker compose up -d --build

La première fois, comptez 5 à 10 minutes (téléchargement des images, compilation). Vérifiez ensuite l'état des services :

    docker compose ps

Les trois services (web, db et caddy) doivent être en état « running ». En cas de problème :

    docker compose logs web --tail 100

Ouvrez https://VOTRE_DOMAINE dans votre navigateur. Le certificat HTTPS est obtenu automatiquement dans la minute qui suit, si le domaine pointe vers le serveur.

Le catalogue de démonstration est ajouté au premier affichage du site.

## 8. Mettre à jour le site

Après une modification du code, copiez les fichiers modifiés sur le serveur (sans écraser le fichier `.env`), puis relancez :

    docker compose up -d --build

Le schéma de la base de données est mis à jour automatiquement au démarrage.

## 9. Sauvegarder la base de données

Une base de boutique contient des comptes et des commandes : faites une sauvegarde au moins une fois par jour.

    mkdir -p /opt/sauvegardes
    docker compose exec -T db pg_dump -U postgres app_db > /opt/sauvegardes/bella-sacs-$(date +%F).sql

Copiez régulièrement ces fichiers hors du serveur (ordinateur, stockage en ligne). Une sauvegarde jamais testée n'est pas une sauvegarde fiable.

## 10. Avant d'ouvrir le site au public

- **Mentions légales** : complétez les champs « [à compléter] » (RCCM, NIU, directeur de publication, hébergeur) dans `src/lib/content.ts`.
- **Coordonnées** : vérifiez le téléphone, l'e-mail et les boutiques dans `src/lib/shop-config.ts`.
- **Catalogue** : les produits de démonstration viennent de `src/lib/seed.ts`. Il n'existe pas encore d'espace d'administration pour ajouter vos propres produits.
- **Paiements** : MTN MoMo, Orange Money et carte sont simulés. Aucun argent n'est encaissé tant que les paiements réels ne sont pas branchés.
- **Test complet** : passez une commande, créez un compte et consultez l'historique sur le site en ligne.

Après chaque modification de `src/`, relancez `docker compose up -d --build` sur le serveur.

## 11. Dépannage

- **« DOMAIN est requis » ou « POSTGRES_PASSWORD est requis »** : le fichier `.env` est absent ou incomplet. Il doit se trouver dans `/opt/bella-sacs`, à côté de `docker-compose.yml`.
- **Pas de HTTPS ou erreur de certificat** : vérifiez le DNS (`nslookup VOTRE_DOMAINE`) et les ports 80 et 443 (`ufw status`).
- **Le site ne répond pas** : `docker compose logs web --tail 100`, puis `docker compose logs caddy --tail 50`.
- **Erreur de connexion à la base** : évitez les caractères spéciaux (@ : / ? #) dans `POSTGRES_PASSWORD`.
- **La compilation s'arrête sans message** : le serveur manque de mémoire. Ajoutez la mémoire virtuelle de la section 3, ou prenez un serveur avec plus de RAM.

## 12. Variante : plateforme managée

Des plateformes comme Render ou Railway lancent le site depuis un dépôt GitHub, sans que vous gériez le serveur. Réglages à reprendre :

- commande de build : `npm install && npm run build`
- commande de démarrage : `npx drizzle-kit push --config=drizzle.deploy.config.ts && npm start -- -H 0.0.0.0 -p $PORT`
- variables : `DATABASE_URL` (base PostgreSQL fournie par la plateforme) et `COOKIE_SECURE=true`

Cette variante n'a pas été testée sur ces plateformes. Le fichier `.gitignore` empêche de publier `.env`, `node_modules` et les fichiers générés.
