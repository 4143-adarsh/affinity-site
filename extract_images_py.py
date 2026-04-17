import fitz  # PyMuPDF
import os

pdf_path = "C:/Users/krada/OneDrive/Desktop/AaffinitySportsInfraCompanyProfile (1).pdf"
output_dir = "public/pdf-images"
os.makedirs(output_dir, exist_ok=True)

try:
    doc = fitz.open(pdf_path)
    count = 0
    for i in range(len(doc)):
        page = doc[i]
        image_list = page.get_images(full=True)
        if image_list:
            for img in image_list:
                xref = img[0]
                pix = fitz.Pixmap(doc, xref)
                # If it has an alpha channel or is CMYK, convert to RGB
                if pix.n - pix.alpha > 3:
                     pix = fitz.Pixmap(fitz.csRGB, pix)
                
                # Filter out very tiny images (usually artifacts or small icons we don't care about as raw)
                if pix.width < 50 or pix.height < 50:
                    continue

                output_file = os.path.join(output_dir, f"img_p{i}_x{xref}.png")
                pix.save(output_file)
                pix = None
                count += 1

    print(f"Extraction successful: Extracted {count} images to {output_dir}")
except Exception as e:
    print(f"Error during extraction: {str(e)}")
