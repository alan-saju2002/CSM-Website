import os
import sys

pdf_path = r"C:\Users\alan\OneDrive\Documents\CATHOLIC STUDENTS MOVEMENT SJCET.pdf"
output_dir = r"C:\Users\alan\.gemini\antigravity-ide\scratch\csm-website\public\images"

os.makedirs(output_dir, exist_ok=True)

try:
    import fitz # PyMuPDF
    print("Using PyMuPDF (fitz)")
    doc = fitz.open(pdf_path)
    img_count = 0
    for i, page in enumerate(doc):
        image_list = page.get_images(full=True)
        print(f"Page {i+1} has {len(image_list)} images")
        for j, img in enumerate(image_list):
            xref = img[0]
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            image_name = f"pdf_extracted_p{i+1}_img{j+1}.{image_ext}"
            image_filepath = os.path.join(output_dir, image_name)
            with open(image_filepath, "wb") as f:
                f.write(image_bytes)
            print(f"Saved: {image_filepath}")
            img_count += 1
    print(f"Total extracted: {img_count}")
except Exception as e:
    print(f"PyMuPDF failed: {e}")
    # Fallback to pdf2image or pypdf
    try:
        import pypdf
        print("Trying PyPDF fallback...")
        reader = pypdf.PdfReader(pdf_path)
        img_count = 0
        for i, page in enumerate(reader.pages):
            for j, img in enumerate(page.images):
                image_name = f"pdf_extracted_p{i+1}_img{j+1}_{img.name}"
                image_filepath = os.path.join(output_dir, image_name)
                with open(image_filepath, "wb") as f:
                    f.write(img.data)
                print(f"Saved: {image_filepath}")
                img_count += 1
    except Exception as ex2:
        print(f"PyPDF fallback failed: {ex2}")
