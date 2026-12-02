# ecom-dbcc-app-EZ-ZAHRAOUI
## Configuration et Tests de Keycloak (OAuth2 / OIDC)

### 1. Démarrage du serveur Keycloak
Lancement de l'instance Keycloak (version 26.8.2) en mode développement (`start-dev`) sur le port `8180` afin d'éviter un conflit avec le port `8080` déjà utilisé.

<img src="screans/Capture d'écran 2026-12-02 154418.png" alt="Démarrage de Keycloak" />

---

### 2. Création du compte administrateur initial
Accès à l'interface web sur `http://localhost:8180` et remplissage du formulaire pour créer le premier utilisateur administrateur de la console Keycloak.

<img src="screans/Capture d'écran 2026-12-02 154522.png" alt="Formulaire administrateur" />

Confirmation de la création du compte administrateur et accès à la console d'administration (*Administration Console*).

<img src="screans/Capture d'écran 2026-12-02 154613.png" alt="Confirmation création administrateur" />

---

### 3. Création du Realm dédié (`dbcc-realm-emsi`)
Création d'un espace isolé (*Realm*) nommé `dbcc-realm-emsi` afin de regrouper les clients, les rôles et les utilisateurs de l'application sans utiliser le realm `master`.

<img src="screans/Capture d'écran 2026-12-02 154754.png" alt="Création du Realm" />

---

### 4. Création du Client OpenID Connect (`app-bdcc`)
Enregistrement de l'application cliente `app-bdcc` utilisant le protocole **OpenID Connect** au sein du realm `dbcc-realm-emsi`.

<img src="screans/Capture d'écran 2026-12-02 155135.png" alt="Création du Client" />

---

### 5. Définition des rôles et attribution aux utilisateurs
Création des rôles applicatifs `ADMIN` et `USER` dans la section *Realm roles* du realm `dbcc-realm-emsi`.

<img src="screans/Capture d'écran 2026-12-02 155249.png" alt="Création des rôles ADMIN et USER" />

Attribution du rôle `USER` à l'utilisateur `mehdi` dans l'onglet *Role mapping*.

<img src="screans/Capture d'écran 2026-12-02 155648.png" alt="Attribution rôle USER à mehdi" />

Attribution des rôles `ADMIN` et `USER` à l'utilisateur `yasser` avec confirmation de la mise à jour (*User role mapping successfully updated*).

<img src="screans/Capture d'écran 2026-12-02 155712.png" alt="Attribution rôles ADMIN et USER à yasser" />

---

### 6. Tests d'authentification et configuration du client via Postman

#### Échec initial (`400 Bad Request` — `unauthorized_client`)
Requête `POST` vers `/realms/dbcc-realm-emsi/protocol/openid-connect/token` avec `grant_type=password` pour l'utilisateur `mehdi` sur le client `app-bdcc`. Keycloak renvoie `400 Bad Request` (`Client not allowed for direct access grants`) car l'option *Direct access grants* n'est pas encore activée.

<img src="screans/Capture d'écran 2026-12-02 160730.png" alt="Erreur Postman 400 Bad Request" />

#### Vérification des paramètres du client `app-bdcc`
Retour dans la console d'administration Keycloak sur la fiche du client `app-bdcc` (*Clients > Client details*) pour vérifier l'état (*Enabled*) et ajuster les paramètres d'authentification.

<img src="screans/Capture d'écran 2026-12-02 161042.png" alt="Détails du client app-bdcc" />

#### Succès de l'authentification (`200 OK` — Génération du JWT)
Nouvelle requête `POST` vers l'endpoint token avec `grant_type=password` pour l'utilisateur `yasser` sur le client `app-bdcc` : Keycloak retourne `200 OK` ainsi que l'`access_token` JWT.

<img src="screans/Capture d'écran 2026-12-02 161520.png" alt="Succès Postman 200 OK" />

#### Authentification réussie pour l'utilisateur `mehdi` (`200 OK`)
Appel `POST` vers `/realms/dbcc-realm-emsi/protocol/openid-connect/token` avec `grant_type=password` pour l'utilisateur `mehdi` sur le client `app-bdcc`, retournant un statut `200 OK` et l'`access_token` JWT.

<img src="screans/Capture d'écran 2026-12-02 161945.png" alt="Token Postman pour mehdi" />

#### Décodage de l'`access_token` sur jwt.io (Header et début du Payload)
Inspection du JWT d'accès sur `jwt.io` : signature `RS256`, émetteur `http://localhost:8180/realms/dbcc-realm-emsi`, audience `account` et identifiant utilisateur (`sub`).

<img src="screans/Capture d'écran 2026-12-02 162219.png" alt="Décodage access_token header et payload" />

#### Détails du payload de l'`access_token` (`azp` et `realm_access`)
Visualisation de la suite du payload décodé montrant `azp: "app-bdcc"`, le type `Bearer` et les rôles présents dans `realm_access.roles`.

<img src="screans/Capture d'écran 2026-12-02 162253.png" alt="Payload complet access_token" />

#### Décodage du `refresh_token` sur jwt.io (`HS512`)
Inspection du *Refresh Token* sur `jwt.io` : algorithme `HS512`, `typ: "Refresh"`, `azp: "app-bdcc"` et identifiant utilisateur (`sub`) correspondant.

<img src="screans/Capture d'écran 2026-12-02 162324.png" alt="Décodage refresh_token" />

#### Renouvellement du token avec `grant_type=refresh_token` (`200 OK`)
Test de renouvellement de session sur l'endpoint token avec `grant_type=refresh_token` et `client_id=app-bdcc`, retournant un nouvel `access_token` avec un statut `200 OK`.

<img src="screans/Capture d'écran 2026-12-02 162613.png" alt="Refresh token Postman 200 OK" />

#### Authentification avec `client_secret` renseigné (`200 OK`)
Test de la requête vers l'endpoint token avec `client_id=app-bdcc` et `client_secret` activé dans le corps de la requête, confirmant l'obtention d'un `access_token` et d'un `refresh_token` (`200 OK`).

<img src="screans/Capture d'écran 2026-12-02 172044.png" alt="Authentification Postman avec client_secret" />

---

### 7. Démarrage et consultation du service d'inventaire

L'accès à l'interface du service Spring Boot affiche le formulaire de connexion.

![Formulaire de connexion du service inventory-service](screans/Capture%20d%27%C3%A9cran%202026-12-02%20182717.png)

La requête `GET /api/products` renvoie les produits enregistrés au format JSON, avec leur référence, leur prix et leur quantité en stock.

![Réponse JSON de l'API des produits](screans/Capture%20d%27%C3%A9cran%202026-12-02%20184715.png)

La console H2 demande les paramètres de connexion à la base embarquée `inventorydb`.

![Formulaire de connexion à la console H2](screans/Capture%20d%27%C3%A9cran%202026-12-02%20185122.png)

Tentative d'accès à la console H2 depuis le navigateur, qui affiche un refus de connexion.

![Refus de connexion à la console H2](screans/Capture%20d%27%C3%A9cran%202026-12-02%20185143.png)

Après connexion, la console H2 affiche la base `inventorydb` et la table `PRODUCTS`.

![Console H2 connectée et table PRODUCTS](screans/Capture%20d%27%C3%A9cran%202026-12-02%20185351.png)

L'interface Angular affiche les trois produits de démonstration, leurs références, leurs prix et les quantités disponibles.

![Page Angular de consultation des produits](screans/Capture%20d%27%C3%A9cran%202026-12-02%20194033.png)

La capture IntelliJ `Capture d'écran 2026-12-02 201355.png` montre une requête contenant un mot de passe en clair ; elle n'est pas intégrée ici. Remplace-la par une capture où les identifiants sont masqués avant de la publier. Le fichier `Capture d'écran 2026-12-02 194628.png` est une image invalide de 3 × 1 pixel.