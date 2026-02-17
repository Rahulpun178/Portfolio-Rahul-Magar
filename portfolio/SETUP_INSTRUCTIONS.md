# Portfolio Setup - Image Installation

## Professional Photo Setup

Your professional photo has been integrated into the portfolio design. To complete the setup:

### Step 1: Save the Image
1. The professional photo you provided should be saved as:
   ```
   assets/images/rahul-pun-professional.jpg
   ```

### Step 2: File Details
- **Filename**: `rahul-pun-professional.jpg`
- **Location**: `/portfolio/assets/images/`
- **Format**: JPEG
- **Used in**: 
  - Homepage hero section (circular crop)
  - About page (rounded rectangle)

### Step 3: How to Add the Image

**Option A: Manual File Operation**
1. Open Finder
2. Navigate to: `/Users/ryupun/Desktop/Individual assignmnet website/portfolio/assets/images/`
3. Copy your professional photo file into this folder
4. Rename it to: `rahul-pun-professional.jpg`

**Option B: Command Line**
```bash
cp ~/path/to/your/image.jpg ~/Desktop/Individual\ assignmnet\ website/portfolio/assets/images/rahul-pun-professional.jpg
```

### Step 4: Verify Installation
1. Open the portfolio in your browser
2. Check homepage (hero section) - image should appear in a circular frame
3. Check about.html - image should appear in a rounded rectangle

### Image Styling

The CSS automatically applies appropriate styling:
- **Homepage**: Circular crop with professional shadow effect
- **About Page**: Rounded rectangle with shadow effect
- **Responsive**: Automatically scales on mobile devices

### If Image Doesn't Show

1. Verify filename is exactly: `rahul-pun-professional.jpg` (case-sensitive on macOS)
2. Verify file is in: `portfolio/assets/images/` folder
3. Clear browser cache (Cmd+Shift+Delete on Chrome/Firefox)
4. Try opening in an incognito/private window
5. Check browser console for 404 errors (F12 → Console)

### Image Optimization Tips

For best performance, consider:
- **Resolution**: 800x800px minimum (2000x2000px for 2x displays)
- **File Size**: 200-300KB recommended
- **Format**: JPEG (best for photos)
- **Aspect Ratio**: Square for hero, any for about page

---

**Status**: HTML and CSS are ready. Just add the image file to complete setup!
