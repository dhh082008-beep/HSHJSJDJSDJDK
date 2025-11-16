const { createCanvas } = require('canvas');
const fs = require('fs');

// Create canvas - format A4-like ratio (1200x1600)
const width = 1200;
const height = 1600;
const canvas = createCanvas(width, height);
const ctx = canvas.getContext('2d');

// Colors
const blue = '#0066CC';
const yellow = '#FFD700';
const white = '#FFFFFF';
const darkBlue = '#003366';

// Background - white
ctx.fillStyle = white;
ctx.fillRect(0, 0, width, height);

// Top blue banner
ctx.fillStyle = blue;
ctx.fillRect(0, 0, width, 200);

// Yellow accent stripe
ctx.fillStyle = yellow;
ctx.fillRect(0, 180, width, 40);

// Title "YOUTH VOICE AGADIR"
ctx.fillStyle = white;
ctx.font = 'bold 70px Arial';
ctx.textAlign = 'center';
ctx.fillText('YOUTH VOICE', width / 2, 100);
ctx.fillText('AGADIR', width / 2, 170);

// Blue decorative elements (circles)
ctx.fillStyle = blue;
ctx.beginPath();
ctx.arc(150, 350, 80, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = yellow;
ctx.beginPath();
ctx.arc(1050, 350, 60, 0, Math.PI * 2);
ctx.fill();

// Main content box
ctx.fillStyle = blue;
ctx.fillRect(80, 280, width - 160, 900);

// Inner white box
ctx.fillStyle = white;
ctx.fillRect(100, 300, width - 200, 860);

// Yellow accent bar
ctx.fillStyle = yellow;
ctx.fillRect(100, 300, width - 200, 15);

// Text content
ctx.fillStyle = darkBlue;
ctx.font = 'bold 50px Arial';
ctx.textAlign = 'center';
ctx.fillText('COLLECTE DE DONS', width / 2, 400);

ctx.font = 'bold 40px Arial';
ctx.fillStyle = blue;
ctx.fillText('pour Dar Talib', width / 2, 460);

// Body text
ctx.font = '32px Arial';
ctx.fillStyle = '#333333';
ctx.textAlign = 'left';

const lines = [
    'Dès demain, Youth Voice Agadir lance',
    'une collecte de dons pour Dar Talib,',
    'un établissement qui accueille des',
    'enfants vivant des difficultés familiales',
    'ou juridiques. Ils y étudient, vivent et',
    'sont accompagnés au quotidien.'
];

let yPos = 550;
lines.forEach(line => {
    ctx.fillText(line, 150, yPos);
    yPos += 45;
});

// Highlighted section
ctx.fillStyle = yellow;
ctx.fillRect(100, 850, width - 200, 120);

ctx.fillStyle = darkBlue;
ctx.font = 'bold 36px Arial';
ctx.textAlign = 'center';
ctx.fillText('Matériel scolaire recherché :', width / 2, 900);
ctx.font = '30px Arial';
ctx.fillText('cahiers • stylos • sacs • trousses • feuilles', width / 2, 945);

// Call to action
ctx.fillStyle = darkBlue;
ctx.font = 'bold 42px Arial';
ctx.fillText('Aidez-nous à leur donner', width / 2, 1040);
ctx.fillText('le sourire', width / 2, 1090);

// Bottom message
ctx.fillStyle = blue;
ctx.font = 'italic bold 35px Arial';
ctx.fillText('Chaque don compte,', width / 2, 1250);
ctx.fillText('même le plus petit.', width / 2, 1295);

// Bottom blue banner
ctx.fillStyle = blue;
ctx.fillRect(0, 1400, width, 200);

// Yellow accent stripe at bottom
ctx.fillStyle = yellow;
ctx.fillRect(0, 1400, width, 40);

// Footer text
ctx.fillStyle = white;
ctx.font = 'bold 40px Arial';
ctx.fillText('ENSEMBLE POUR L\'ÉDUCATION', width / 2, 1520);

// Decorative circles at bottom
ctx.fillStyle = yellow;
ctx.beginPath();
ctx.arc(200, 1500, 50, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(1000, 1500, 50, 0, Math.PI * 2);
ctx.fill();

// Save the image
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('/vercel/sandbox/youth_voice_announcement.png', buffer);

console.log('Image créée avec succès : youth_voice_announcement.png');
