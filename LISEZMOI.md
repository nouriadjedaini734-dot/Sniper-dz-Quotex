# qxSig — application Android (APK)

Application WebView : elle ouvre Quotex (https://qxbroker.com/) et injecte le script
`app/src/main/assets/qxsig.js` (qxSig v7.33.0) à chaque chargement de page.
Démo uniquement. L'écran reste allumé pendant l'utilisation.

## Obtenir l'APK — option A : GitHub (sans rien installer, depuis un téléphone possible)
1. Créez un dépôt GitHub (privé) et envoyez-y tout le contenu de ce dossier
   (y compris le dossier caché `.github`).
2. Onglet **Actions** → « Build APK » → **Run workflow** (ou il se lance tout seul à l'envoi).
3. Quand c'est vert (3-6 min), ouvrez l'exécution → **Artifacts** → `qxSig-apk` → téléchargez le zip,
   extrayez `app-debug.apk`.

## Option B : Android Studio
Fichier → Open → ce dossier → attendre la synchronisation Gradle → Build → Build APK(s).
L'APK est dans `app/build/outputs/apk/debug/app-debug.apk`.

## Installer
Copiez l'APK sur le téléphone, ouvrez-le, autorisez « sources inconnues » pour l'application utilisée.

## Réglages
- Mettre à jour le script : remplacez `app/src/main/assets/qxsig.js` puis recompilez.
- Version « ordinateur » de Quotex : dans `MainActivity.java`, `DESKTOP_MODE = true`.
- Page de départ : `START_URL`.
- Journal du script : `adb logcat -s qxSig`.
