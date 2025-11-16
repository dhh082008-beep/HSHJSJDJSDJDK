from PIL import Image, ImageDraw, ImageFont
import textwrap

# Text content
text = """Dès demain, Youth Voice Agadir lance une collecte de dons pour Dar Talib, un établissement qui accueille des enfants vivant des difficultés familiales ou juridiques. Ils y étudient, vivent et sont accompagnés au quotidien.

Ils ont besoin de matériel scolaire : cahiers, stylos, sacs, trousses, feuilles… tout ce qui peut les aider à bien étudier.

Aidez-nous à leur donner le sourire.

Chaque don compte, même le plus petit."""

# Image dimensions
width, height = 800, 600

# Create image with white background
image = Image.new('RGB', (width, height), 'white')
draw = ImageDraw.Draw(image)

# Fonts (using default if not available)
try:
    title_font = ImageFont.truetype("arial.ttf", 24)
    body_font = ImageFont.truetype("arial.ttf", 16)
except IOError:
    title_font = ImageFont.load_default()
    body_font = ImageFont.load_default()

# Colors
blue = (0, 0, 255)
yellow = (255, 255, 0)

# Title
title = "Youth Voice Agadir - Collecte de Dons"
title_bbox = draw.textbbox((0, 0), title, font=title_font)
title_width = title_bbox[2] - title_bbox[0]
title_x = (width - title_width) // 2
title_y = 20
draw.text((title_x, title_y), title, fill=yellow, font=title_font)

# Body text
body_y = title_y + 50
lines = textwrap.wrap(text, width=50)  # Wrap text to fit
for line in lines:
    draw.text((20, body_y), line, fill=blue, font=body_font)
    body_y += 20

# Save image
image.save('youth_voice_announcement.png')
print("Image generated: youth_voice_announcement.png")