# Site d'études — schéma des données

Artifact claude.ai, base `db`, collection `cours`. Un document par cours, id = dossier (`droit`, `ogf`…).

```json
{
  "nom": "Environnement Légal I",
  "bloc": "bac1 | bac2 | tp",
  "priorite": 1,
  "maj": "2026-12-03",
  "sections": [
    {
      "id": "ch1",
      "titre": "Ch. 1 — Sources du droit",
      "fiche": "# Titre\n- puce\n**gras**\n| Col | Col |\n|---|---|\n| a | b |",
      "niveau": 0,            // 0 jamais vu, 1 nouveau, 2 fragile, 3 acquis
      "revu": null,           // "AAAA-MM-JJ" ; prochaine révision = +1 j (1), +7 j (2), +21 j (3)
      "questions": [ { "id": "q1", "q": "Question", "r": "Réponse + [Slides ch.1, diapo 4]" } ]
    }
  ]
}
```

Claude écrit avec `db_get` puis `db_write` (document complet : relire avant d'écrire pour ne rien écraser).
Le slug de l'artifact est noté dans `etudes/site/ARTIFACT.md`.
