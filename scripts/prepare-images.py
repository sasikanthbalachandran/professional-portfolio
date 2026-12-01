"""Regenerate portfolio portrait sizes and the social card with Pillow."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ASSETS = Path(__file__).resolve().parents[1] / "public" / "assets"


def build_portraits(portrait):
    for width in (480, 800):
        height = round(portrait.height * width / portrait.width)
        portrait.resize((width, height), Image.Resampling.LANCZOS).save(
            ASSETS / f"portrait-{width}.jpg", quality=84, optimize=True, progressive=True
        )


def build_social_card(portrait):
    canvas = Image.new("RGB", (1200, 630), "#f5f5f7")
    photo = ImageOps.fit(portrait, (369, 530), Image.Resampling.LANCZOS, centering=(0.5, 0.4))
    canvas.paste(photo, (780, 50))
    draw = ImageDraw.Draw(canvas)
    ink = "#1d1d1f"
    muted = "#626268"
    bold = lambda size: ImageFont.truetype("segoeuib.ttf", size)
    regular = lambda size: ImageFont.truetype("segoeui.ttf", size)
    draw.rounded_rectangle((65, 65, 119, 119), radius=8, outline="#959599", width=2)
    draw.text((92, 92), "SB", font=bold(19), fill=ink, anchor="mm")
    draw.multiline_text((61, 169), "Sasikanth\nBalachandran", font=bold(76), fill=ink, spacing=-8)
    draw.multiline_text(
        (65, 358), "Enterprise Integration &\nAI Solution Architect", font=regular(39), fill=ink, spacing=4
    )
    draw.line((65, 489, 707, 489), fill="#d3d3d5", width=2)
    draw.text(
        (65, 521), "Enterprise Architecture · Applied AI · Integration Engineering",
        font=regular(22), fill=muted
    )
    canvas.save(ASSETS / "social-preview.jpg", quality=89, optimize=True, progressive=True)


if __name__ == "__main__":
    with Image.open(ASSETS / "profile-portrait.jpg") as original:
        portrait = ImageOps.exif_transpose(original).convert("RGB")
        build_portraits(portrait)
        build_social_card(portrait)
