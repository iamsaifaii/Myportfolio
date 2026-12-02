import os
import sys
from PIL import Image, ImageDraw, ImageFilter

def generate_portfolio_mockup(src_path: str, out_path: str, bg_bottom=(255, 255, 255, 255), is_dark=False, add_titlebar=False):
    """
    Transforms any raw screenshot into the signature Portfolio 3D tilted macOS browser window mockup:
    - Dimensions: 1280 x 740
    - macOS three-dot window controls (red, yellow, green)
    - 32px rounded top corners & subtle border
    - Multi-layer realistic ambient & directional drop shadows
    - 1.8 degree signature tilt angle
    - Bottom & right edges cleanly bleed off-card
    """
    src = Image.open(src_path).convert("RGBA")
    
    # 2x Retina canvas resolution
    W, H = 1280, 740
    win_w = 1220
    
    scale = win_w / src.width
    scaled_h = int(src.height * scale)
    resized_src = src.resize((win_w, scaled_h), Image.Resampling.LANCZOS)
    
    titlebar_h = 42 if add_titlebar else 0
    win_h = max(scaled_h + titlebar_h + 80, 750)
    window = Image.new("RGBA", (win_w, win_h), bg_bottom)
    
    if add_titlebar:
        titlebar_bg = (18, 19, 22, 255) if is_dark else (245, 245, 247, 255)
        draw_tb = ImageDraw.Draw(window)
        draw_tb.rectangle((0, 0, win_w, titlebar_h), fill=titlebar_bg)
        divider_c = (255, 255, 255, 20) if is_dark else (0, 0, 0, 20)
        draw_tb.line((0, titlebar_h, win_w, titlebar_h), fill=divider_c, width=1)
        window.paste(resized_src, (0, titlebar_h))
        dots = [
            ((28, 14, 42, 28), (255, 95, 87), (224, 68, 62)),
            ((50, 14, 64, 28), (255, 189, 46), (222, 161, 35)),
            ((72, 14, 86, 28), (39, 201, 63), (26, 171, 47))
        ]
        draw_win = ImageDraw.Draw(window)
        for box, fill_c, stroke_c in dots:
            draw_win.ellipse(box, fill=fill_c + (255,), outline=stroke_c + (255,), width=1)
    else:
        window.paste(resized_src, (0, 0))
        dots = [
            ((32, 22, 46, 36), (255, 95, 87), (224, 68, 62)),
            ((54, 22, 68, 36), (255, 189, 46), (222, 161, 35)),
            ((76, 22, 90, 36), (39, 201, 63), (26, 171, 47))
        ]
        draw_win = ImageDraw.Draw(window)
        for box, fill_c, stroke_c in dots:
            draw_win.ellipse(box, fill=fill_c + (255,), outline=stroke_c + (255,), width=1)
        
    # Top corner radius = 32px (16px at 1x)
    mask = Image.new("L", (win_w, win_h), 0)
    draw_mask = ImageDraw.Draw(mask)
    draw_mask.rounded_rectangle((0, 0, win_w, win_h + 200), radius=32, fill=255)
    window.putalpha(mask)
    
    # Subtle window outline border
    border_img = Image.new("RGBA", (win_w, win_h), (0, 0, 0, 0))
    draw_border = ImageDraw.Draw(border_img)
    outline_color = (255, 255, 255, 40) if is_dark else (0, 0, 0, 30)
    draw_border.rounded_rectangle((0, 0, win_w - 1, win_h + 200), radius=32, outline=outline_color, width=2)
    window = Image.alpha_composite(window, border_img)
    
    # Multi-layer soft drop shadow
    pad = 100
    shadow_w = win_w + pad * 2
    shadow_h = win_h + pad * 2
    
    shadow1 = Image.new("RGBA", (shadow_w, shadow_h), (0, 0, 0, 0))
    draw_s1 = ImageDraw.Draw(shadow1)
    draw_s1.rounded_rectangle(
        (pad - 10, pad + 25, pad + win_w + 10, pad + win_h + 200),
        radius=36,
        fill=(0, 0, 0, 50 if is_dark else 45)
    )
    shadow1 = shadow1.filter(ImageFilter.GaussianBlur(40))
    
    shadow2 = Image.new("RGBA", (shadow_w, shadow_h), (0, 0, 0, 0))
    draw_s2 = ImageDraw.Draw(shadow2)
    draw_s2.rounded_rectangle(
        (pad - 4, pad + 12, pad + win_w + 4, pad + win_h + 200),
        radius=34,
        fill=(0, 0, 0, 40 if is_dark else 35)
    )
    shadow2 = shadow2.filter(ImageFilter.GaussianBlur(16))
    
    comp_shadow = Image.alpha_composite(shadow1, shadow2)
    comp = Image.new("RGBA", (shadow_w, shadow_h), (0, 0, 0, 0))
    comp = Image.alpha_composite(comp, comp_shadow)
    comp.paste(window, (pad, pad), window)
    
    # 1.8 degree signature portfolio tilt
    rotated = comp.rotate(1.8, resample=Image.Resampling.BICUBIC, expand=True)
    
    # Position on canvas
    final_canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pos_x = 45
    pos_y = -35
    final_canvas.paste(rotated, (pos_x, pos_y), rotated)
    final_canvas = final_canvas.crop((0, 0, W, H))
    
    # Ensure destination folder exists
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    final_canvas.save(out_path, "PNG")
    print(f"Successfully generated mockup: {out_path} ({W}x{H})")

if __name__ == "__main__":
    if len(sys.argv) > 2:
        src = sys.argv[1]
        dst = sys.argv[2]
        generate_portfolio_mockup(src, dst)
    else:
        print("Usage: python create_mockup.py <src_screenshot_path> <dst_mockup_path>")
