# Image and brand asset sources

This concept currently references image URLs directly so the homepage can be reviewed without adding large binary files to Git history. Before a production launch, obtain permission for each photograph and copy approved assets into `public/images/` so the deployed site does not depend on third-party hotlinks.

## Institutional identity
- KINAP logo: https://kiambupoly.ac.ke/images/logo-wide.png
  - Published on the institution's official website. Confirm logo usage and approved brand specifications with KINAP.

## Kenyan / African technical-learning photography
- KINAP mechatronics training image: https://kist.ac.ke/images/bg/Mechatronics.jpg
- GIZ vocational training image: https://www.giz.de/sites/default/files/styles/tablet_no_crop/public/media/pkb-image/2025-07/giz-2023-image-ausbilder-erklaert-rdax-782x521s.jpg?itok=KN7XOYb-
- Vocational computer lab: https://vincode.dukaribu.com/assets/students-learning-CafAwA0g.webp
- Electrical engineering workshop: https://www.ttnp.ac.ke/media/menu_items/gallery/1759541197_0xKT8_electrical-engineering-department.jpg

## Supporting programme imagery
Some programme cards use Unsplash image CDN URLs embedded in `app/page.tsx`. Review the licence and replace with institution-approved department photographs before production.

## Production asset checklist
- [ ] Confirm written permission for institutional logo and all non-KINAP photographs.
- [ ] Replace remote image URLs with optimised local WebP/AVIF files in `public/images/`.
- [ ] Add photographer/source credits where required.
- [ ] Use authentic KINAP campus, student and workshop photography wherever possible.
