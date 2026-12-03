---
name: session-start
description: Démarre une session d'étude quand Mustaf dit « start session », « on commence », « session [cours] ». Lit la mémoire et demande d'abord ce qu'il sait déjà.
---
1. Lis `etudes/CLAUDE.md`, `etudes/memoire/current-session.md`, `etudes/memoire/past-sessions.md`.
2. Identifie le cours (nommé, sinon celui de la dernière session, sinon le plus prioritaire : Droit). Lis `etudes/cours/<cours>/progression.md` et liste les fichiers de `supports/`, `manuel/`, `questions-revision/`.
3. Si aucun support n'est présent : dis-le en une ligne et demande de les déposer ; ne pas enseigner de mémoire.
4. Annonce en 3 lignes max : où on s'est arrêté, les notions ●○○/●●○ à travailler aujourd'hui, et les révisions espacées dues (J+1, J+7).
5. Pose **une seule** question : « Que sais-tu déjà sur <notion> ? ». Attends la réponse. Ensuite enchaîne avec le skill `questionnement-socratique`.
6. Mets à jour `current-session.md` (date, cours, sujet).
