
import os

# Change this to your folder location
folder_path = r"C:\Users\Admin\Desktop\Birthday wish\images"

image_extensions = ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp')

photos = [
    f for f in os.listdir(folder_path)
    if f.lower().endswith(image_extensions)
]

photos.sort()

for i, photo in enumerate(photos, start=1):
    old_path = os.path.join(folder_path, photo)
    extension = os.path.splitext(photo)[1]

    new_name = f"p{i}{extension}"
    new_path = os.path.join(folder_path, new_name)

    if os.path.exists(new_path):
        print(f"Skipped: {new_name} already exists")
        continue

    os.rename(old_path, new_path)

print("Renaming completed!")
