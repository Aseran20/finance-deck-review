#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extract PDF pages to PNG images
Usage: python extract-pdf-slides.py <pdf_path> <output_dir>
"""

import sys
import io
from pathlib import Path

# Fix Windows encoding issues
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

try:
    from pdf2image import convert_from_path
except ImportError:
    print("ERROR: pdf2image not installed.")
    print("Install with: pip install pdf2image pillow")
    sys.exit(1)


def extract_pdf_to_png(pdf_path: str, output_dir: str, dpi: int = 150) -> int:
    """
    Extract all pages from PDF to PNG files.

    Args:
        pdf_path: Path to the PDF file
        output_dir: Directory where PNG files will be saved
        dpi: Resolution (default 150, increase for better quality)

    Returns:
        Number of pages extracted
    """
    pdf_path = Path(pdf_path)
    output_dir = Path(output_dir)

    if not pdf_path.exists():
        print(f"ERROR: PDF not found: {pdf_path}")
        sys.exit(1)

    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"Extracting pages from: {pdf_path.name}")
    print(f"Output directory: {output_dir}")
    print(f"DPI: {dpi}")

    try:
        # Convert PDF to list of PIL Image objects
        images = convert_from_path(pdf_path, dpi=dpi)

        # Save each image as PNG
        for i, image in enumerate(images, start=1):
            output_file = output_dir / f"slide-{i:02d}.png"
            image.save(output_file, "PNG")
            print(f"  [OK] Extracted page {i}/{len(images)}: {output_file.name}")

        print(f"\n[SUCCESS] Successfully extracted {len(images)} pages")
        return len(images)

    except Exception as e:
        print(f"ERROR: Failed to extract PDF: {e}")
        sys.exit(1)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python extract-pdf-slides.py <pdf_path> <output_dir>")
        print("Example: python extract-pdf-slides.py deck.pdf ./extracted/")
        sys.exit(1)

    pdf_path = sys.argv[1]
    output_dir = sys.argv[2]

    extract_pdf_to_png(pdf_path, output_dir)
