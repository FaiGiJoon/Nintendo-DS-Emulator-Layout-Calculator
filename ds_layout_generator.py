import json
import argparse
import sys

def calculate_layout(monitor_res, orientation, gap):
    try:
        monitor_w, monitor_h = map(int, monitor_res.split('x'))
    except ValueError:
        print("Error: Resolution must be in WIDTHxHEIGHT format (e.g., 1920x1080)")
        sys.exit(1)

    ds_w = 256
    ds_h = 192

    if orientation == 'vertical':
        # Stacked: Top screen above Bottom screen
        # Total DS width = 256
        # Total DS height = 192 * 2 + gap
        scale = min(monitor_w / ds_w, (monitor_h - gap) / (2 * ds_h))
        
        scaled_ds_w = ds_w * scale
        scaled_ds_h = ds_h * scale
        
        total_content_h = 2 * scaled_ds_h + gap
        
        top_x = (monitor_w - scaled_ds_w) / 2
        top_y = (monitor_h - total_content_h) / 2
        
        bottom_x = top_x
        bottom_y = top_y + scaled_ds_h + gap
        
    elif orientation == 'horizontal':
        # Side-by-side: Top screen (Left) and Bottom screen (Right)
        # Total DS width = 256 * 2 + gap
        # Total DS height = 192
        scale = min((monitor_w - gap) / (2 * ds_w), monitor_h / ds_h)
        
        scaled_ds_w = ds_w * scale
        scaled_ds_h = ds_h * scale
        
        total_content_w = 2 * scaled_ds_w + gap
        
        top_x = (monitor_w - total_content_w) / 2
        top_y = (monitor_h - scaled_ds_h) / 2
        
        bottom_x = top_x + scaled_ds_w + gap
        bottom_y = top_y
    else:
        print(f"Error: Unsupported orientation '{orientation}'")
        sys.exit(1)

    layout = {
        "monitor_resolution": f"{monitor_w}x{monitor_h}",
        "orientation": orientation,
        "gap": gap,
        "top_screen": {
            "x": round(top_x, 2),
            "y": round(top_y, 2),
            "width": round(scaled_ds_w, 2),
            "height": round(scaled_ds_h, 2),
            "scale": round(scale, 4)
        },
        "bottom_screen": {
            "x": round(bottom_x, 2),
            "y": round(bottom_y, 2),
            "width": round(scaled_ds_w, 2),
            "height": round(scaled_ds_h, 2),
            "scale": round(scale, 4)
        }
    }
    
    return layout

def main():
    parser = argparse.ArgumentParser(description="Generate Nintendo DS emulation layout configuration.")
    parser.add_argument("resolution", help="Monitor resolution (e.g., 1920x1080)")
    parser.add_argument("orientation", choices=["vertical", "horizontal"], help="Layout orientation")
    parser.add_argument("--gap", type=int, default=0, help="Gap between screens in pixels (default: 0)")
    parser.add_argument("--output", default="ds_layout.json", help="Output JSON file name (default: ds_layout.json)")
    
    args = parser.parse_args()
    
    layout = calculate_layout(args.resolution, args.orientation, args.gap)
    
    with open(args.output, 'w') as f:
        json.dump(layout, f, indent=4)
        
    print(f"Configuration generated and saved to {args.output}")

if __name__ == "__main__":
    main()
