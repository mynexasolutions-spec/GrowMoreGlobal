# ChatGPT Image Prompts: GMG Realty landing page

## Kaise use karein
1. Neeche ka ek prompt ChatGPT mein paste karo. Har prompt apne aap mein poora hai.
2. Image ko **PNG** mein download karo aur **exactly diye gaye naam** se `public/images/` mein save karo. Purani placeholder file replace ho jayegi, code badalne ki zaroorat nahi.
3. Mobile version **usi chat mein, desktop image ke turant baad** banao, taaki building same rahe.

| Size | Ratio | Kahan dikhegi |
|------|-------|---------------|
| Desktop: 1536 x 1024 | 3:2 | 640px se badi screens |
| Mobile: 1024 x 1024 | 1:1 | 640px se chhoti screens |

Property cards har screen par 3:2 hi dikhte hain, isliye unki ek hi image chahiye.

---

## 1. Hero

Website par desktop image ka left side curve se katta hai aur neeche search bar aata hai, isliye villa right side mein hai.

**Desktop: `hero-desktop.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic architectural photograph of a modern two-storey luxury villa in Hyderabad, India. White walls, warm wood cladding, large glass windows, a balcony with glass railing, warm interior lights on. Late afternoon golden light, clear blue sky, manicured lawn, stone pathway, green trees. Composition: place the whole villa in the right 60% of the frame, fully visible with nothing cut off. The left 35% has only sky, trees and lawn. Keep the bottom 15% as plain lawn and pathway. Eye-level three-quarter view, sharp detail, natural colours. No people, no cars, no text, no logo, no watermark.
```

**Mobile: `hero-mobile.png`**
```
Create a square 1:1 image, 1024x1024, of the same villa as the previous image: modern two-storey luxury villa in Hyderabad, India, white walls, warm wood cladding, large glass windows, balcony with glass railing, warm interior lights, golden late afternoon light, blue sky, green lawn. Composition: whole villa centred and fully visible with clear space on both sides, sky above, and plain lawn and pathway in the bottom 20%. Photorealistic architectural photograph, sharp detail, natural colours. No people, no cars, no text, no logo, no watermark.
```

## 2. About

Is prompt ke saath apna logo bhi attach karo. Agar yeh aapka asli office nahi hai, to sign wali line hata do ya asli office ki photo lagao.

**Desktop: `about-desktop.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of a modern two-storey corporate office building in Hyderabad, India, with dark navy cladding, light grey panels and large reflective glass windows, warm interior lights, at early evening with a soft blue sky. On the navy wall, a gold 3D metal sign with the house-and-buildings emblem from the attached logo and the exact text "GMG REALTY", spelled correctly and easy to read. Landscaped shrubs and a clean paved front. Composition: whole building and sign centred and fully visible with a 10% margin on every side. Three-quarter eye-level view. No people, no cars, no other text, no watermark.
```

**Mobile: `about-mobile.png`**
```
Create a square 1:1 image, 1024x1024, of the same office building as the previous image: modern two-storey corporate office with dark navy cladding, light grey panels, reflective glass, warm interior lights, early evening blue sky, landscaped shrubs. Same gold 3D metal sign with the house-and-buildings emblem from the attached logo and the exact text "GMG REALTY", larger in the frame and easy to read on a phone. Composition: building and sign centred and fully visible with a 10% margin on every side. Photorealistic. No people, no cars, no other text, no watermark.
```

## 3. Category: Villas

**Desktop: `category-villas-desktop.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of an elegant modern Indian villa with cream walls, stone columns, wide balconies and a small front garden, bright morning light, clear blue sky. Composition: whole villa centred and fully visible with a 10% margin on every side, simple uncluttered background so it reads clearly at small size. Straight-on to slight three-quarter view, natural colours. No people, no cars, no text, no logo, no watermark.
```

**Mobile: `category-villas-mobile.png`**
```
Create a square 1:1 image, 1024x1024, of the same villa as the previous image: elegant modern Indian villa, cream walls, stone columns, wide balconies, small front garden, bright morning light, clear blue sky. Composition: villa centred, filling about 80% of the width, fully visible, very simple background so it reads clearly as a small phone thumbnail. Photorealistic, natural colours. No people, no cars, no text, no logo, no watermark.
```

## 4. Category: Apartments

**Desktop: `category-apartments-desktop.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of a modern five-storey residential apartment building in Hyderabad, India, white and warm brown facade, rows of balconies with a few plants, landscaped entrance, bright morning light, clear blue sky. Composition: whole building centred and fully visible with a 10% margin on every side, uncluttered background. Three-quarter view, straight vertical lines, natural colours. No people, no cars, no text, no logo, no watermark.
```

**Mobile: `category-apartments-mobile.png`**
```
Create a square 1:1 image, 1024x1024, of the same apartment building as the previous image: modern five-storey residential building, white and warm brown facade, rows of balconies, landscaped entrance, bright morning light, clear blue sky. Composition: building centred, filling about 80% of the frame, roof and entrance both fully visible, very simple background so it reads clearly as a small phone thumbnail. Photorealistic. No people, no cars, no text, no logo, no watermark.
```

## 5. Category: Commercial

**Desktop: `category-commercial-desktop.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of a modern four-storey commercial office building in an Indian business district, blue reflective glass facade with dark metal frames, clean paved forecourt, a few trees, bright daylight, clear blue sky. Composition: whole building centred and fully visible with a 10% margin on every side, uncluttered background. Three-quarter view, straight vertical lines, natural colours. No people, no cars, no text, no signage, no watermark.
```

**Mobile: `category-commercial-mobile.png`**
```
Create a square 1:1 image, 1024x1024, of the same commercial building as the previous image: modern four-storey office, blue reflective glass facade, dark metal frames, paved forecourt, bright daylight, clear blue sky. Composition: building centred, filling about 80% of the frame, fully visible, very simple background so it reads clearly as a small phone thumbnail. Photorealistic. No people, no cars, no text, no signage, no watermark.
```

## 6. Category: Plots / Land

**Desktop: `category-plots-desktop.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic slightly elevated photograph of an open residential plot layout near Hyderabad, India: flat green land divided into clear rectangular plots by white boundary stones and narrow paths, a clean internal road, a line of trees on the horizon, bright morning light, blue sky with light clouds. Composition: plot boundaries clearly visible in the centre, horizon in the upper third. Natural colours. No people, no vehicles, no buildings, no text, no watermark.
```

**Mobile: `category-plots-mobile.png`**
```
Create a square 1:1 image, 1024x1024, of the same plot layout as the previous image: flat green land divided by white boundary stones, a clean internal road, trees on the horizon, bright morning light, blue sky. Composition: two or three large plots in the centre with bold, clear boundary lines that stay readable as a small phone thumbnail, horizon in the upper third. Photorealistic. No people, no vehicles, no buildings, no text, no watermark.
```

---

## 7. Property cards (desktop aur mobile dono, ek hi image)

Yeh sirf demo ke liye hain. Live karne se pehle inki jagah **asli property ki photos** lagao, kyunki buyer inhe wahi property samjhega. Top-left corner par "For Sale" tag aata hai.

**`property-plot.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic ground-level photograph of a single 200 square yard residential plot in Shamshabad, Hyderabad: level green grass, white boundary stones at the corners, a paved road along the front, trees behind, bright daylight, blue sky. Composition: whole plot centred and visible, plain sky in the top-left corner. No people, no vehicles, no text, no watermark.
```

**`property-villa.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of a premium 3 BHK two-storey independent villa in Kompally, Hyderabad: white and beige walls, stone accent wall, covered porch, glass balcony, compact garden, warm evening light. Composition: whole villa centred and fully visible with a 10% margin on every side, plain sky in the top-left corner. No people, no cars, no text, no watermark.
```

**`property-apartment.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of a modern mid-rise apartment block in Gachibowli, Hyderabad: light grey and terracotta facade, private balconies, landscaped walkway, bright daylight, blue sky. Composition: building centred and fully visible with a 10% margin on every side, plain sky in the top-left corner. No people, no cars, no text, no watermark.
```

**`property-commercial.png`**
```
Create a landscape 3:2 image, 1536x1024. Photorealistic photograph of a contemporary glass commercial building in Hitech City, Hyderabad, at dusk: dark blue glass, lit office floors, wide entrance, clean plaza. Composition: building centred and fully visible with a 10% margin on every side, plain sky in the top-left corner. No people, no cars, no text, no signage, no watermark.
```
