# Copy: transactional email

Sub-child of `references/copy-app.md`, read when the text is an email the product sends.
Detail only: the frame, the rules of every pass, the proof and the report stay in `copy-app.md`.

## Parts

| Part | Rule | FR | EN |
|---|---|---|---|
| Sender | The product's name | Nom de l'app | App name |
| Subject | What happened, with the object | Votre export « Montage_v3 » est prêt | Your export "Edit_v3" is ready |
| Preheader | The next fact, not a repeat of the subject | Lien valable jusqu'au 30 septembre | Link works until September 30 |
| First line | The information itself | Montage_v3.mp4 (2,1 Go) est prêt à télécharger. | Edit_v3.mp4 (2.1 GB) is ready to download. |
| Action | One button, verb + object | Télécharger le fichier | Download file |
| Fallback | The same link, written out | https://… | https://… |
| Why | Why this person gets it, and how to stop | Vous recevez cet e-mail parce que vous avez lancé cet export. Gérer les e-mails | You're getting this because you started this export. Manage emails |

Send a plain-text part that reads the same as the HTML one. No greeting line before the
information, no "We're excited to…", no second call to action.
