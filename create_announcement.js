const { createCanvas } = require('canvas');
const fs = require('fs');

// Dimensions de l'image
const width = 1080;
const height = 1080;

// Créer le canvas
const canvas = createCanvas(width, height);
const ctx = canvas.getContext('2d');

// Couleurs
const blue = '#0066CC';
const yellow = '#FFD700';
const white = '#FFFFFF';

// Fond blanc
ctx.fillStyle = white;
ctx.fillRect(0, 0, width, height);

// Bande bleue en haut
ctx.fillStyle = blue;
ctx.fillRect(0, 0, width, 200);

// Bande jaune décorative
ctx.fillStyle = yellow;
ctx.fillRect(0, 180, width, 40);

// Titre "YOUTH VOICE AGADIR"
ctx.fillStyle = white;
ctx.font = 'bold 60px Arial';
ctx.textAlign = 'center';
ctx.fillText('YOUTH VOICE AGADIR', width / 2, 120);

// Sous-titre
ctx.fillStyle = blue;
ctx.font = 'bold 48px Arial';
ctx.fillText('COLLECTE DE DONS', width / 2, 320);

// Ligne décorative jaune
ctx.fillStyle = yellow;
ctx.fillRect(width / 2 - 150, 340, 300, 5);

// Texte "Pour Dar Talib"
ctx.fillStyle = blue;
ctx.font = 'italic 36px Arial';
ctx.fillText('Pour Dar Talib', width / 2, 410);

// Texte principal - fonction pour gérer le retour à la ligne
function wrapText(text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, currentY);
            line = words[n] + ' ';
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, currentY);
    return currentY;
}

// Description
ctx.fillStyle = '#333333';
ctx.font = '28px Arial';
ctx.textAlign = 'center';

const description = "Un établissement qui accueille des enfants vivant des difficultés familiales ou juridiques. Ils y étudient, vivent et sont accompagnés au quotidien.";
wrapText(description, width / 2, 480, 900, 40);

// Encadré jaune pour "Matériel scolaire"
ctx.fillStyle = yellow;
ctx.fillRect(100, 620, width - 200, 120);

// Texte dans l'encadré
ctx.fillStyle = blue;
ctx.font = 'bold 32px Arial';
ctx.fillText('MATÉRIEL SCOLAIRE RECHERCHÉ', width / 2, 660);

ctx.font = '26px Arial';
ctx.fillText('Cahiers • Stylos • Sacs • Trousses • Feuilles', width / 2, 710);

// Message d'appel à l'action
ctx.fillStyle = blue;
ctx.font = 'bold 36px Arial';
ctx.fillText('Aidez-nous à leur donner le sourire', width / 2, 820);

// Encadré bleu en bas
ctx.fillStyle = blue;
ctx.fillRect(0, 880, width, 200);

// Texte final
ctx.fillStyle = yellow;
ctx.font = 'bold 42px Arial';
ctx.fillText('CHAQUE DON COMPTE', width / 2, 950);

ctx.fillStyle = white;
ctx.font = '32px Arial';
ctx.fillText('Même le plus petit', width / 2, 1000);

// Icône/symbole décoratif (coeur)
ctx.fillStyle = yellow;
ctx.beginPath();
ctx.arc(width / 2 - 80, 1035, 15, 0, Math.PI * 2);
ctx.fill();
ctx.beginPath();
ctx.arc(width / 2 + 80, 1035, 15, 0, Math.PI * 2);
ctx.fill();

// Sauvegarder l'image
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('/vercel/sandbox/youth_voice_announcement.png', buffer);

console.log('✅ Image créée avec succès : youth_voice_announcement.png');
