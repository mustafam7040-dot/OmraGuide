---
name: questions-revision
description: Répond à toutes les questions de révision données par le prof, uniquement à partir des supports déposés, puis crée des questions d'entraînement.
---
Entrées : `etudes/cours/<cours>/questions-revision/`, `supports/`, `manuel/`, `notes/`. Lis tout avant de répondre.

Pour **chaque** question, dans l'ordre, sans en sauter aucune :
1. **Réponse** (d'abord, en 1 à 3 phrases).
2. **Explication simple** : pour comprendre, pas réciter ; un exemple concret (belge si possible).
3. **Termes clés** que le prof attend.
4. **Source** : `[Slides Chx, diapo y]` / `[Manuel ch.x §y]`.
5. **Prof vs manuel** : si l'accent diffère, suivre le prof et le signaler.
Si la réponse n'est pas dans les supports : « ⚠️ Hors supports » + réponse externe clairement marquée, ou [À VÉRIFIER].

Puis :
- **Thèmes prioritaires** : tableau thème | nb de questions | nb de diapos | poids estimé.
- **Questions d'entraînement** (10 env.), formulées autrement que celles du prof (cas pratique, vrai/faux justifié, calcul, comparaison). **Ne pas donner les réponses** : attendre ses tentatives, puis corriger avec `correction-reponse`.

Écris aussi le résultat dans `etudes/cours/<cours>/notes/reponses-revision.md` et, si le site a `db`, ajoute les questions dans la section correspondante (voir `etudes/site/README.md`).
