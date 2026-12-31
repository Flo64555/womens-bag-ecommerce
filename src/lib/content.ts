// Contenus éditoriaux : FAQ, blog et pages légales (texte modifiable ici).

export const FAQ_GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Commandes",
    items: [
      { q: "Comment passer une commande ?", a: "Ajoutez vos sacs au panier, puis cliquez sur « Passer la commande ». Renseignez vos coordonnées et votre adresse, choisissez votre mode de paiement et validez. Vous obtenez aussitôt un numéro de commande pour suivre votre colis." },
      { q: "Puis-je commander sans créer de compte ?", a: "Oui, vous pouvez commander en tant qu’invité. Créer un compte vous permet de retrouver votre historique, vos adresses enregistrées, vos moyens de paiement et votre liste d’envies." },
      { q: "Mon panier est-il sauvegardé ?", a: "Oui. Votre panier est conservé sur nos serveurs : il vous attend lorsque vous revenez sur le site, et il est fusionné avec votre compte lorsque vous vous connectez." },
      { q: "Puis-je modifier ou annuler ma commande ?", a: "Contactez-nous rapidement par WhatsApp ou par e-mail. Une commande peut être modifiée ou annulée tant qu’elle n’a pas été expédiée." },
    ],
  },
  {
    title: "Paiement",
    items: [
      { q: "Quels moyens de paiement acceptez-vous ?", a: "MTN Mobile Money, Orange Money, cartes Visa et Mastercard, ainsi que le paiement à la livraison pour les commandes livrées à domicile." },
      { q: "Le paiement est-il sécurisé ?", a: "Les échanges avec le site sont chiffrés (HTTPS). Nous ne conservons jamais le numéro complet de votre carte bancaire : seuls la marque, les quatre derniers chiffres et la date d’expiration sont enregistrés." },
      { q: "Comment fonctionne le paiement à la livraison ?", a: "Vous réglez en espèces au livreur, au moment de la réception du colis. Le montant exact (sac et livraison) vous est indiqué avant l’envoi." },
    ],
  },
  {
    title: "Livraison",
    items: [
      { q: "Où livrez-vous ?", a: "Nous livrons à Douala et Yaoundé en 1 à 2 jours ouvrés, et dans les principales villes du Cameroun (Bafoussam, Bamenda, Garoua, Kribi, Limbé, etc.) en 2 à 5 jours ouvrés via nos transporteurs partenaires." },
      { q: "Combien coûte la livraison ?", a: "1 500 FCFA à Douala et Yaoundé, 3 500 FCFA dans les autres villes. La livraison est offerte dès 50 000 FCFA d’achat, et le retrait en boutique est gratuit." },
      { q: "Puis-je suivre ma commande ?", a: "Oui, depuis votre espace « Mes commandes » ou la page de confirmation, grâce à votre numéro de commande." },
    ],
  },
  {
    title: "Retours & remboursements",
    items: [
      { q: "Puis-je retourner un sac ?", a: "Vous disposez de 7 jours après réception pour demander un retour, à condition que le sac soit non utilisé, avec ses étiquettes et son emballage d’origine. Consultez notre politique de retour pour le détail." },
      { q: "Quand serai-je remboursé ?", a: "Le remboursement intervient sous 14 jours après réception et contrôle du produit retourné, sur le moyen de paiement utilisé ou par virement." },
    ],
  },
  {
    title: "Produits",
    items: [
      { q: "Comment entretenir mon sac ?", a: "Dépoussiérez-le avec un chiffon doux, évitez l’exposition prolongée au soleil et à l’humidité, et utilisez un nettoyant adapté au cuir. Le raphia se nettoie à sec, sans le faire tremper." },
      { q: "Les produits sont-ils garantis ?", a: "Tous nos sacs bénéficient de la garantie légale de conformité, conformément à la loi camerounaise sur la protection du consommateur." },
      { q: "Comment choisir la bonne taille ?", a: "Consultez notre guide des tailles : il indique les dimensions de chaque modèle et les usages recommandés." },
    ],
  },
  {
    title: "Compte & données",
    items: [
      { q: "Comment récupérer mes données personnelles ?", a: "Depuis « Mon profil », cliquez sur « Télécharger mes données ». Vous recevez un fichier JSON contenant votre profil, vos adresses, vos commandes, vos favoris et vos avis." },
      { q: "Comment supprimer mon compte ?", a: "Depuis « Mon profil », section « Supprimer mon compte ». Vos données sont effacées, sous réserve des obligations légales de conservation des factures." },
    ],
  },
];

export const BLOG_POSTS: { slug: string; title: string; excerpt: string; dateLabel: string; readTime: string; image: string; paragraphs: string[] }[] = [
  {
    slug: "bien-choisir-son-sac-a-main",
    title: "Comment bien choisir son sac à main selon son style et son quotidien",
    excerpt: "Taille, matière, bandoulière : nos conseils pour trouver le sac qui vous accompagne vraiment, du bureau au marché.",
    dateLabel: "12 mars 2026",
    readTime: "5 min",
    image: "https://images.pexels.com/photos/11320210/pexels-photo-11320210.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    paragraphs: [
      "Un bon sac à main se choisit d’abord selon son usage. Pour le travail, privilégiez un modèle structuré avec un compartiment pour votre ordinateur ou vos dossiers. Pour les journées chargées entre rendez-vous et courses, un cabas souple ou une bandoulière réglable libère les mains.",
      "La matière compte autant que la forme. Le cuir de vachette vieillit magnifiquement mais demande de l’entretien ; le simili cuir premium est plus léger et plus abordable ; le raphia et le wax apportent une touche culturelle et estivale.",
      "Enfin, pensez à la taille : un sac trop grand alourdit la silhouette, un sac trop petit oblige à tout fourrer dans les poches. Notre guide des tailles vous aide à comparer les dimensions de chaque modèle avant de commander.",
    ],
  },
  {
    slug: "raphia-savoir-faire-camerounais",
    title: "Le raphia, un savoir-faire camerounais à (re)découvrir",
    excerpt: "Tressé à la main, léger et résistant, le raphia traverse les générations. Rencontre avec les gestes qui donnent vie à nos cabas.",
    dateLabel: "28 février 2026",
    readTime: "4 min",
    image: "https://images.pexels.com/photos/17504051/pexels-photo-17504051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    paragraphs: [
      "Le raphia est une fibre végétale extraite des palmiers. Séché puis teinté, il est tressé à la main en motifs réguliers qui demandent plusieurs jours de travail pour un seul panier.",
      "Chez Bella Sacs, nous travaillons avec des artisanes qui conservent ces gestes transmis de mère en fille. Chaque cabas porte donc une légère variation de teinte et de tressage : c’est sa signature.",
      "Pour le garder beau, dépoussiérez-le régulièrement, évitez de le laisser tremper et protégez-le de l’humidité prolongée pendant la saison des pluies.",
    ],
  },
  {
    slug: "entretenir-sac-cuir-climat-humide",
    title: "Entretenir son sac en cuir sous le climat humide de Douala",
    excerpt: "Moisissures, cuir qui se dessèche, odeurs : nos gestes simples pour préserver un sac en cuir toute l’année.",
    dateLabel: "9 février 2026",
    readTime: "6 min",
    image: "https://images.pexels.com/photos/35270330/pexels-photo-35270330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    paragraphs: [
      "L’humidité est l’ennemie du cuir. À Douala, l’air chargé d’eau peut favoriser les taches et les moisissures. Rangez votre sac dans un endroit aéré, dans sa housse en coton, et évitez de le laisser dans une voiture fermée.",
      "Une fois par mois, passez un chiffon doux et sec sur la surface. Appliquez ensuite un baume nourrissant adapté au cuir, en petite quantité, et laissez sécher à l’air libre, loin de toute source de chaleur directe.",
      "Pour les petites taches, agissez vite avec un chiffon légèrement humide, sans frotter. En cas de doute, confiez votre sac à un cordonnier : un entretien professionnel prolonge sa durée de vie.",
    ],
  },
  {
    slug: "wax-motifs-identite",
    title: "Wax, motifs et identité : l’histoire derrière nos pièces en tissu",
    excerpt: "Pourquoi le wax occupe une place si particulière dans nos collections, et comment chaque motif raconte une histoire.",
    dateLabel: "21 janvier 2026",
    readTime: "4 min",
    image: "/images/products/wax-cabas.jpg",
    paragraphs: [
      "Le wax est un tissu imprimé dont les motifs géométriques et colorés sont devenus un symbole de fierté dans toute l’Afrique de l’Ouest et Centrale. Il accompagne les fêtes, les cérémonies et le quotidien.",
      "Dans la collection Wax Héritage, nous associons ces tissus à du cuir pour créer des cabas et des pochettes uniques. Chaque pièce est coupée et cousue à la main par nos couturières, ce qui garantit des motifs jamais identiques.",
      "Porter un sac en wax, c’est affirmer ses racines tout en restant résolument moderne. C’est aussi soutenir l’artisanat local.",
    ],
  },
];

export type LegalSection = { title: string; body: string[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  cgv: {
    title: "Conditions générales de vente",
    updated: "1er janvier 2026",
    intro: "Les présentes conditions régissent les ventes conclues entre Bella Sacs et toute personne qui passe commande sur notre site.",
    sections: [
      { title: "1. Objet et champ d’application", body: ["Les présentes Conditions Générales de Vente (CGV) s’appliquent à toutes les commandes passées sur le site Bella Sacs. Toute commande implique l’acceptation sans réserve des présentes CGV."] },
      { title: "2. Produits et prix", body: ["Nos produits sont présentés avec le plus grand soin. Les photographies sont non contractuelles ; de légères différences de teinte peuvent apparaître selon les écrans et les matières naturelles (raphia, wax).", "Les prix sont indiqués en francs CFA (FCFA), toutes taxes comprises. Ils peuvent être modifiés à tout moment ; la commande est facturée au prix affiché au moment de sa validation."] },
      { title: "3. Commande", body: ["La commande est enregistrée lorsque le client valide son panier et reçoit la confirmation affichée sur le site, qui vaut acceptation. Bella Sacs peut refuser une commande pour motif légitime (stock insuffisant, informations incomplètes, suspicion de fraude)."] },
      { title: "4. Paiement", body: ["Le paiement s’effectue par MTN Mobile Money, Orange Money, carte bancaire (Visa, Mastercard) ou à la livraison lorsque cette option est proposée pour la commande."] },
      { title: "5. Livraison", body: ["Les délais et frais de livraison sont précisés dans nos Conditions de livraison et d’expédition. Le transfert des risques intervient à la remise du colis au client ou à son représentant."] },
      { title: "6. Droit de retour", body: ["Le client dispose d’un délai de 7 jours après réception pour demander un retour, selon les conditions de notre Politique de retour et remboursement."] },
      { title: "7. Garanties", body: ["Les produits bénéficient de la garantie légale de conformité et de la garantie contre les vices cachés, prévues par la loi n°2011/012 du 6 mai 2011 portant protection du consommateur au Cameroun."] },
      { title: "8. Responsabilité", body: ["La responsabilité de Bella Sacs est limitée au montant de la commande concernée. Bella Sacs ne saurait être tenue responsable d’un usage non conforme des produits ni des retards imputables à un cas de force majeure."] },
      { title: "9. Droit applicable et litiges", body: ["Les présentes CGV sont soumises au droit camerounais. En cas de litige, le client peut recourir à une solution amiable ; à défaut, les tribunaux compétents de Douala sont saisis."] },
    ],
  },
  "mentions-legales": {
    title: "Mentions légales",
    updated: "1er janvier 2026",
    intro: "Conformément à la législation camerounaise en vigueur, les présentes mentions identifient l’éditeur et l’hébergeur du site.",
    sections: [
      { title: "Éditeur du site", body: ["Bella Sacs, enseigne de vente de sacs pour femmes. Siège : Akwa, Douala, Cameroun. Téléphone : +237 699 000 000. E-mail : contact@bellasacs.cm.", "Directeur de la publication : [nom à compléter]. Numéro RCCM et NIU : [à compléter]."] },
      { title: "Hébergement", body: ["Le site est hébergé sur une infrastructure d’hébergement cloud. Coordonnées de l’hébergeur : [à compléter selon le prestataire retenu]."] },
      { title: "Propriété intellectuelle", body: ["L’ensemble des contenus du site (textes, photographies, logotype, charte graphique, noms de collections) est protégé par le droit d’auteur et le droit des marques. Toute reproduction sans autorisation écrite préalable est interdite."] },
      { title: "Responsabilité", body: ["Bella Sacs s’efforce d’assurer l’exactitude des informations diffusées sur le site, sans pouvoir garantir l’absence d’erreurs ou d’omissions. Les liens vers des sites tiers n’engagent pas sa responsabilité."] },
      { title: "Données personnelles et cookies", body: ["Le traitement des données personnelles et l’usage des cookies sont décrits dans notre Politique de confidentialité et dans la page Gestion des cookies."] },
    ],
  },
  confidentialite: {
    title: "Politique de confidentialité (RGPD)",
    updated: "1er janvier 2026",
    intro: "Bella Sacs protège vos données personnelles. Cette politique explique quelles données nous collectons, pourquoi, et quels sont vos droits, conformément au Règlement général sur la protection des données (RGPD) et à la loi n°2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel au Cameroun.",
    sections: [
      { title: "1. Données collectées", body: ["Identité et coordonnées (nom, e-mail, téléphone, adresse de livraison), données de compte (mot de passe haché, jamais stocké en clair), historique de commandes, panier, liste d’envies, avis publiés et messages envoyés via le formulaire de contact.", "Pour les cartes bancaires, nous ne conservons que la marque, les quatre derniers chiffres et la date d’expiration."] },
      { title: "2. Finalités et bases légales", body: ["Exécution de la commande et de la livraison (exécution du contrat) ; gestion de votre compte et service client ; prévention de la fraude ; respect des obligations comptables et fiscales (obligation légale).", "Envoi de la newsletter et mesure d’audience : uniquement avec votre consentement, révocable à tout moment."] },
      { title: "3. Durée de conservation", body: ["Données de compte : pendant la relation commerciale, puis 3 ans après la dernière activité. Données de facturation : 10 ans, conformément aux obligations comptables. Cookies : 6 mois maximum."] },
      { title: "4. Destinataires", body: ["Vos données sont accessibles aux seules équipes habilitées de Bella Sacs et à nos prestataires techniques (hébergement, livraison, opérateurs Mobile Money et cartes), tenus à la confidentialité. Nous ne vendons jamais vos données."] },
      { title: "5. Vos droits", body: ["Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité. Vous pouvez télécharger vos données depuis « Mon profil » ou supprimer votre compte. Pour toute autre demande : contact@bellasacs.cm."] },
      { title: "6. Sécurité", body: ["Les échanges avec le site sont chiffrés (HTTPS). Les mots de passe sont hachés avec un algorithme robuste (scrypt) et l’accès aux données est restreint aux personnes habilitées."] },
      { title: "7. Réclamation", body: ["Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l’autorité de contrôle compétente en matière de protection des données personnelles au Cameroun."] },
    ],
  },
  retours: {
    title: "Politique de retour et remboursement",
    updated: "1er janvier 2026",
    intro: "Votre satisfaction compte. Si un sac ne vous convient pas, vous disposez de 7 jours pour le retourner.",
    sections: [
      { title: "1. Délai de retour", body: ["Vous disposez de 7 jours calendaires à compter de la date de réception pour demander un retour ou un échange."] },
      { title: "2. Conditions", body: ["Le produit doit être non utilisé, sans trace d’usure, avec ses étiquettes et son emballage d’origine. Les articles achetés en vente flash peuvent être échangés mais ne sont pas remboursables, sauf défaut."] },
      { title: "3. Comment retourner un article", body: ["Contactez-nous par e-mail ou WhatsApp en indiquant votre numéro de commande et le motif du retour. Notre équipe confirme la prise en charge et vous indique le point de dépôt : boutique Akwa (Douala) ou boutique Bastos (Yaoundé)."] },
      { title: "4. Frais de retour", body: ["Les frais de retour sont à la charge du client, sauf en cas de produit défectueux, non conforme ou d’erreur de notre part."] },
      { title: "5. Remboursement", body: ["Le remboursement intervient sous 14 jours après réception et contrôle du produit, sur le moyen de paiement utilisé (Mobile Money, carte) ou par virement. Les frais de livraison initiaux ne sont pas remboursés, sauf erreur de notre part."] },
      { title: "6. Échanges", body: ["L’échange contre un autre modèle de valeur équivalente ou supérieure (différence à régler) est possible dans le même délai."] },
      { title: "7. Produit défectueux", body: ["Si votre sac présente un défaut à la réception, signalez-le dans les 48 heures avec des photos. Il sera remplacé ou intégralement remboursé, frais de port inclus."] },
    ],
  },
  livraison: {
    title: "Conditions de livraison et d’expédition",
    updated: "1er janvier 2026",
    intro: "Nous livrons nos sacs partout au Cameroun, à domicile ou en retrait dans nos boutiques.",
    sections: [
      { title: "1. Zones et délais", body: ["Douala et Yaoundé : 1 à 2 jours ouvrés après validation de la commande.", "Autres villes (Bafoussam, Bamenda, Garoua, Maroua, Ngaoundéré, Bertoua, Ebolowa, Kribi, Limbé, Buea, Edéa, Foumban…) : 2 à 5 jours ouvrés via nos transporteurs partenaires."] },
      { title: "2. Frais de livraison", body: ["Douala et Yaoundé : 1 500 FCFA. Autres villes : 3 500 FCFA. Livraison offerte dès 50 000 FCFA d’achat. Retrait en boutique : gratuit."] },
      { title: "3. Retrait en boutique", body: ["Disponible à Douala (boutique Akwa, rue Joss) et à Yaoundé (boutique Bastos), du lundi au samedi de 9h à 19h. Vous êtes prévenu(e) dès que votre commande est prête."] },
      { title: "4. Suivi de commande", body: ["Le suivi est accessible dans votre espace « Mes commandes » et sur la page de confirmation, grâce à votre numéro de commande."] },
      { title: "5. Livraison non réussie", body: ["Si le livreur ne parvient pas à vous joindre ou si l’adresse est incomplète, une seconde tentative est effectuée. Au-delà, le colis peut être retourné en boutique et des frais de réexpédition peuvent s’appliquer."] },
      { title: "6. Transfert des risques", body: ["Les risques de perte ou de détérioration sont transférés au client à la remise du colis. Vérifiez l’état du colis à la réception et signalez immédiatement toute anomalie au livreur."] },
      { title: "7. Paiement à la livraison", body: ["Lorsque cette option est choisie, le montant total (produits et livraison) est réglé en espèces au livreur, qui peut demander une pièce d’identité."] },
    ],
  },
  cookies: {
    title: "Gestion des cookies",
    updated: "1er janvier 2026",
    intro: "Un cookie est un petit fichier déposé sur votre appareil lors de votre visite. Cette page détaille ceux que nous utilisons et vous permet de gérer vos choix.",
    sections: [
      { title: "1. Cookies strictement nécessaires", body: ["Ils assurent le fonctionnement du site : maintien de votre connexion (bs_session), conservation du panier d’un visiteur (bs_visitor) et mémorisation de vos préférences (bs_cookie_consent). Ils ne nécessitent pas votre consentement et ne peuvent pas être désactivés."] },
      { title: "2. Cookies de mesure d’audience", body: ["Ils nous aident à comprendre comment le site est utilisé afin de l’améliorer. Ils ne sont déposés qu’avec votre accord."] },
      { title: "3. Cookies de personnalisation et publicité", body: ["Ils servent à adapter les contenus et les offres à vos centres d’intérêt. Ils ne sont déposés qu’avec votre accord."] },
      { title: "4. Stockage local", body: ["Le site mémorise sur votre appareil les produits consultés récemment (rubrique « Vus récemment »). Vous pouvez effacer ces données à tout moment depuis les paramètres de votre navigateur."] },
      { title: "5. Durée", body: ["Votre choix est conservé 6 mois. Vous pouvez le modifier à tout moment depuis la page ci-dessous."] },
      { title: "6. Paramétrer votre navigateur", body: ["Vous pouvez aussi bloquer ou supprimer les cookies depuis les réglages de votre navigateur. Le blocage des cookies essentiels peut toutefois empêcher l’usage du panier et du compte."] },
    ],
  },
};
