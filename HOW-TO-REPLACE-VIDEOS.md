# How to Replace Your Videos, Images & Contact Details

Everything you need to customize is centralized in **`films-config.js`**. You do not need to dig through HTML or animation code.

## 1. Replace Your 3 Featured Wedding Films (and Hero Showreel)
Open `films-config.js` and find `heroShowreel` and `featuredFilms`.

For each film, paste your link inside `videoUrl: ""`:
- **YouTube link** (regular or share link):  
  `"https://www.youtube.com/watch?v=dQw4w9WgXcQ"` or `"https://youtu.be/dQw4w9WgXcQ"`
- **Vimeo link**:  
  `"https://vimeo.com/123456789"`
- **Google Drive link** (set Drive sharing to *Anyone with the link can view*):  
  `"https://drive.google.com/file/d/FILE_ID/view?usp=sharing"`
- **Local MP4 file** (put your `.mp4` inside `assets/videos/`):  
  `"assets/videos/my-wedding-highlight.mp4"`

The full-screen cinema modal automatically converts YouTube, Vimeo, and Google Drive links into clean embedded players.

## 2. Replace Thumbnail Images
Save your custom `.jpg` or `.png` thumbnails inside `assets/` and update the `thumbnail` field in `films-config.js`, e.g.:
```js
thumbnail: "assets/my-udaipur-thumb.jpg"
```

## 3. Update Your Studio Name, WhatsApp & Email
In `films-config.js`, update the `studio` object:
- `name`: Your studio or editor name
- `monogram`: 2–3 letters shown in the royal crest seal
- `whatsappNumber`: Digits only with country code (e.g., `"919876543210"`)
- `whatsappDisplay`: Formatted phone number shown on screen
- `email`: Your booking email
- `instagramHandle` & `instagramUrl`: Your Instagram profile

## 4. Enable Live Contact Form Emails (Optional)
By default, submitting the contact form lets the visitor dispatch their structured inquiry straight to your WhatsApp or Email app with zero backend cost.  
If you want silent background email submissions instead:
1. Create a free form endpoint at [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Paste your endpoint URL into `formEndpoint: "https://formspree.io/f/xxxxxxx"` in `films-config.js`.
