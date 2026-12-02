# 13 - Mise en ligne sur d-multiconseils.com

Plan de travail établi le 16/11/2026, après l'achat chez OVH du domaine
`d-multiconseils.com` (commande 23340425) avec l'offre `hosting-starter` et le
MX Plan.

Il **remplace** la piste `dougazmulticonseil.tn` : le dossier ATI, l'attente de
délégation et la question du second domaine tombent avec lui. C'est le gain
principal de cet achat - le site n'attend plus personne pour être en ligne.

---

## 1. État constaté

Mesuré le 16/11/2026, pas supposé.

| Point | Valeur relevée |
|---|---|
| Enregistrement `.com` | actif (RDAP Verisign, registrar OVH) |
| Serveurs de noms | `dns200.anycast.me` / `ns200.anycast.me` - zone OVH active |
| `A d-multiconseils.com` | `51.161.122.78` (cluster151, l'hébergement mutualisé) |
| `A www` | idem |
| `MX` | `mx0..mx3.mail.ovh.ca` - MX Plan en place |
| `TXT` | `v=spf1 -all` **et** `1|www.d-multiconseils.com` |
| Site actuel | Netlify, `magnificent-lolly-29cc14.netlify.app`, répond 200 |

Deux relevés méritent qu'on s'y arrête.

**`v=spf1 -all` interdit à quiconque d'envoyer du courrier au nom du domaine.**
C'est le réglage posé par défaut sur une zone neuve, et il est fait pour ça :
tant qu'aucune boîte n'existe, autant qu'un usurpateur soit rejeté. Mais laissé
en place, il fait rejeter *aussi* les messages du cabinet et ceux des
formulaires du site. À corriger avant tout essai d'envoi, sinon on cherchera la
panne dans le code.

**Le MX Plan de cette offre contient deux vraies boîtes de 1 Go** (ligne
« included in the plan: 2 1GB » du bon de commande). L'avertissement de
`.env.example` - « le MX Plan ne contient AUCUNE boîte » - était vrai du MX Plan
livré seul avec un domaine, pas de celui-ci. Conséquence directe : plus besoin
de relais transactionnel payant, `contact@d-multiconseils.com` envoie par
`smtp.mail.ovh.ca`.

---

## 2. La décision : où tourne le site

**L'hébergement `hosting-starter` ne peut pas faire tourner ce site.** C'est de
l'Apache/PHP, sans Node, et le courriel OVH le confirme : « L'accès SSH n'est
pas inclus dans l'offre hosting-starter ». Or le site est une application
Next.js 16 qui a besoin d'un serveur Node pour :

- les quatre formulaires (contact, devis, rendez-vous, inscription), qui
  passent par une action serveur (`src/lib/actions.ts`) ;
- l'interface d'édition du CMS (`/api/keystatic/[...params]`) ;
- le rendu des pages de normes, formations et ressources, l'optimisation des
  images et le `sitemap.xml`.

Trois issues possibles, une seule tient.

### Retenue - le domaine chez OVH, le site sur Netlify

Le site reste où il tourne déjà et où il est déployé à chaque `git push`. On
déplace seulement le pointage DNS. L'hébergement OVH **n'est pas perdu pour
autant** : les deux boîtes aux lettres y sont rattachées (`*001.001` dans le bon
de commande, sous-produit de l'hébergement). Le payer, c'est payer le domaine
et la messagerie ; l'espace web reste simplement inoccupé. Ne pas le résilier,
on perdrait les boîtes avec.

Rien à réécrire, rien à perdre, mise en ligne en une journée ouvrée.

### Écartée - tout sur OVH, en site statique

Techniquement faisable : `output: "export"` produit un dossier HTML à déposer
par FTP. Le prix est le suivant, et il n'est pas théorique :

- les quatre formulaires cessent de fonctionner. Il faudrait les réécrire vers
  un service tiers, ou revenir à un `mailto:` - c'est-à-dire renoncer aux
  demandes entrantes, qui sont l'objet du site ;
- l'interface d'édition disparaît du site. Le client ne modifie plus son
  contenu que depuis un poste de développement ;
- plus d'optimisation d'images : il faudrait livrer les photos telles quelles ;
- chaque modification de contenu demande une reconstruction puis un dépôt FTP
  manuel.

Soit, en ordre de grandeur, plusieurs jours de réécriture pour obtenir un site
qui fait moins.

### Écartée - un VPS OVH

Ferait tourner le site, mais ajoute un serveur à administrer, à mettre à jour
et à surveiller, pour un résultat que Netlify donne déjà sans entretien.

---

## 3. Lot A - le code ✓ fait le 19/11/2026 (commit 3dfe57f)

Le domaine est écrit en dur à onze endroits. La source unique existe déjà
(`src/lib/site.ts`) mais deux fichiers l'avaient recopiée.

| Fichier | Ce qui change |
|---|---|
| `src/lib/site.ts` | `SITE` vers `https://d-multiconseils.com` |
| `src/app/layout.tsx:30` | `metadataBase` : importer `SITE` au lieu de réécrire l'URL |
| `src/lib/actions.ts:40` | adresse de repli vers `contact@d-multiconseils.com` |
| `src/lib/email-gabarit.ts` | valeur par défaut + trois libellés de pied de page |
| `src/lib/email.ts` | commentaire |
| `src/components/Footer.tsx:13` | `contact.dmc.tn@gmail.com` vers `contact@d-multiconseils.com` (ferme E1-07) |
| `content/personnes/sami-dougaz.json` | champ `email` |
| `.env.example` | `EMAIL_EXPEDITEUR`, réglages SMTP OVH, retrait de l'avertissement devenu faux |
| `kit-video/*.md` (3) | mentions du domaine |

Rien d'autre : les huit autres fichiers lisent déjà `SITE`.

---

## 4. Lot B - DNS et messagerie chez OVH (Rachid, ~30 min)

Dans l'espace client OVH, **Noms de domaine → d-multiconseils.com → Zone DNS**.

1. **Pointer le site vers Netlify.**
   - `A` racine `51.161.122.78` remplacé par l'adresse donnée par Netlify à
     l'étape C-2. Ne pas la recopier d'ici ni d'un forum : la prendre sur
     l'écran Netlify, elle lui appartient et peut changer.
   - `www` : remplacer le `A` par un `CNAME` vers
     `magnificent-lolly-29cc14.netlify.app.`
   - Supprimer le `TXT` `1|www.d-multiconseils.com`, qui est le rattachement à
     l'hébergement mutualisé.
   - Ne toucher à **aucun** enregistrement `MX` : ils servent la messagerie.

2. **Rendre la messagerie émettrice.**
   - Remplacer `v=spf1 -all` par
     `v=spf1 include:mx.ovh.com include:mx.ovh.ca ~all`.

     ⚠️ C'est `mx.ovh.ca` qui compte, et la case proposée par OVH donne
     l'autre. Son libellé dit « Inclure les serveurs e-mail OVH
     (include:mx.ovh.com) » jusque dans le manager canadien, alors que
     `mx.ovh.com` n'autorise que `ptr:mail-out.ovh.net` - l'infrastructure
     européenne. Ce compte émet depuis `smtpout1.mo11.mail-out.ovh.ca`, qui
     n'y figure pas : Gmail a rejeté le premier essai en 550-5.7.26, « the
     sender is unauthenticated ». `mx.ovh.ca` se saisit à la main dans le
     champ « Serveurs supplémentaires à autoriser ».

     `mx.ovh.com` est conservé à côté : il coûte une résolution DNS sur les
     dix qu'autorise SPF, et couvre le cas où la migration OWA → Zimbra
     annoncée par OVH déplacerait la sortie vers un hôte `.ovh.net`.

     Le TTL de la zone est d'une heure : un rejet persistant dans les
     minutes qui suivent la correction peut n'être qu'un cache.
   - Activer DKIM (onglet Emails, sécurité) : OVH pose la clé lui-même.
   - Ajouter `_dmarc` en TXT :
     `v=DMARC1; p=none; rua=mailto:contact@d-multiconseils.com`.
     `p=none` d'abord : on observe avant de durcir.

3. **Créer les deux boîtes** (Hébergements → Emails) :
   `contact@` pour le site et le public, `sami@` pour le dirigeant.
   Mot de passe de la boîte `contact@` conservé pour l'étape C-1.

4. **Relever `contact@` depuis la boîte déjà ouverte.** Arbitrage du
   19/11/2026 : le site affiche `contact@d-multiconseils.com`, et les
   notifications de formulaire sont poussées vers `contact.dmc.tn@gmail.com`.
   Les formulaires arrivent donc à bon port sans rien faire - mais **tout ce
   qui est écrit directement à l'adresse affichée** tombe dans la boîte OVH.
   Si personne ne l'ouvre, ces messages-là sont perdus, et ce sont ceux des
   prospects qui ont pris la peine d'écrire.

   Dans Gmail (Paramètres → Comptes) :
   - **Consulter d'autres comptes** → POP `pop.mail.ovh.ca`, port 995, SSL ;
   - **Envoyer des e-mails en tant que** → SMTP `smtp.mail.ovh.ca`, port 587,
     STARTTLS, identifiant = l'adresse complète.

   La seconde moitié compte autant que la première : sans elle, les réponses
   partent de l'adresse Gmail, et le prospect reçoit une réponse d'une autre
   adresse que celle à laquelle il a écrit. Avec elle, le message part
   réellement par OVH, donc avec un SPF et un DKIM valides.

Délai : la zone est déjà servie par OVH, la propagation se compte en minutes,
pas dans les 24-48 h annoncées pour l'installation initiale.

---

## 5. Lot C - Netlify (Rachid aux manettes, moi en appui, ~30 min)

1. **Variables d'environnement** (Site configuration → Environment variables) :

   ```
   SITE_URL=https://d-multiconseils.com
   SMTP_HOTE=smtp.mail.ovh.ca
   SMTP_PORT=587
   SMTP_UTILISATEUR=contact@d-multiconseils.com
   SMTP_MOTDEPASSE=<mot de passe de la boîte>
   EMAIL_EXPEDITEUR=contact@d-multiconseils.com
   EMAIL_DESTINATAIRE=contact.dmc.tn@gmail.com
   ```

2. **Domaine** : Domain management → Add a domain → `d-multiconseils.com`.
   Netlify affiche alors l'adresse `A` exacte à poser en B-1.

3. **HTTPS** : une fois le DNS pointé, Netlify délivre le certificat Let's
   Encrypt tout seul. Vérifier que « Force HTTPS » est actif.

4. **CMS, et dans cet ordre.** L'assistant « Create GitHub App » de Keystatic
   inscrit l'adresse de retour OAuth du domaine depuis lequel on le lance. Le
   lancer trop tôt, c'est graver l'adresse `netlify.app` et devoir refaire
   l'application. Donc : d'abord le domaine, ensuite seulement
   `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=dougazmulticonseils/dmc`, redéploiement,
   puis `https://d-multiconseils.com/keystatic` pour obtenir les trois secrets
   à recoller dans Netlify.
   Entre le moment où la variable est posée et celui où les secrets le sont,
   `/keystatic` est ouvert à qui connaît l'adresse : poser `APERCU_PUBLIC=1`
   pendant ce créneau, et le retirer après.
   ⚠️ L'application GitHub doit être **installée sur** le dépôt
   `dougazmulticonseils/dmc`, pas seulement créée.

---

## 5 bis. Qui a le droit de déclencher un déploiement

Le dépôt est **privé**, et le plan Netlify du compte n'autorise à construire
que les commits de contributeurs reconnus comme membres du compte. Tout
appartient à `dougazmulticonseils@gmail.com` : le dépôt GitHub, le projet
Netlify, et le compte sous lequel le CMS écrit.

Un commit signé d'une autre adresse - même celle d'un contributeur invité sur
le dépôt - fait échouer le déploiement avec :

> Build blocked: Unrecognized Git contributor. This plan allows only verified
> account members to push to private repos

D'où, dans ce dépôt et lui seul :

```bash
git config --local user.name  "dougazmulticonseils"
git config --local user.email "dougazmulticonseils@gmail.com"
```

⚠️ **Cette configuration vit dans `.git/config`, qui ne se clone pas.** Qui
clone le dépôt repart de son identité globale et reverra l'erreur, sur un
commit par ailleurs parfaitement valide. La refaire est le premier geste après
un clone.

`--local` et non `--global` : l'identité globale sert aux autres projets, elle
n'a pas à être écrasée pour celui-ci.

Un déploiement déjà refusé ne se rattrape pas en changeant l'identité - le
commit est déjà poussé. Il se relance à la main : Deploys → **Trigger
deploy**, qui part du compte et non d'un contributeur git.

---

## 6. Lot D - vérification (moi, ~45 min)

- Les 19 pages répondent 200 sur le nouveau domaine ; `http` et `www`
  redirigent vers `https://d-multiconseils.com`.
- `sitemap.xml` et `robots.txt` citent le nouveau domaine, pas l'ancien.
- Les données structurées (JSON-LD) désignent la bonne entité.
- Un envoi réel par chacun des quatre formulaires, **réception vérifiée en
  boîte, dossier indésirable compris**. Ce test-là ne s'automatise pas.
- Contrôle SPF/DKIM/DMARC sur un message reçu chez Gmail (en-têtes
  `Authentication-Results` : trois `pass`).
- `/keystatic` : une modification de contenu enregistrée produit bien un commit
  sur `dougazmulticonseils/dmc`.

---

## 7. Mise en ligne proprement dite

Trois bascules, à ne faire qu'une fois le lot D vert :

- `NEXT_PUBLIC_INDEXABLE=1` dans Netlify ;
- retrait de `robots: { index: false, follow: false }` dans
  `src/app/layout.tsx` (backlog E21-10) ;
- `APERCU_PUBLIC` retiré.

Puis déclaration du domaine dans Google Search Console et dépôt du
`sitemap.xml`.

---

## 8. Ordre et dépendances

```
A (code)   ─┐
            ├─→ B-1 DNS ─→ C-2/C-3 domaine + HTTPS ─→ C-4 CMS ─→ D ─→ 7
B-2 (SPF)  ─┘                                           ▲
C-1 (SMTP) ─────────────────────────────────────────────┘
```

Deux enchaînements seulement sont rigides : **B-2 avant tout essai d'envoi**
(sinon tout part en rejet et on diagnostique un faux problème dans le code), et
**le domaine avant le CMS** (sinon l'application GitHub est à refaire).

---

## 9. Ce que cet achat débloque

Disparaissent de la liste des points en attente côté client : le dossier ATI
(CIN + formulaire signé), l'attente de délégation du `.tn` et la décision sur
un second domaine. Le site peut être en ligne sans eux.

Reste à trancher, et seul Sami peut le faire : l'adresse publique devient
`contact@d-multiconseils.com`, qui abrège « Dougaz » en « d- » et met
« conseils » au pluriel, alors que la marque écrite s'orthographie « Dougaz
Multi Conseils ». À valider avant impression de cartes ou de plaquettes.
