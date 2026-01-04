# Quick Start Guide

## Frontend (Angular)

```bash
cd frontend
npm install
npm start
```

Visit: http://localhost:4200

**Note**: If you need to use Angular CLI commands directly, use:
- `npm run ng <command>` (e.g., `npm run ng build`)
- Or `npx ng <command>` (e.g., `npx ng serve`)

## Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

API available at: http://localhost:8080

## Adding Sound Effects

1. Find or create a page-flip sound effect (MP3 format)
2. Save it as `frontend/src/assets/sounds/page-flip.mp3`
3. The sound will automatically play on page flips

## Keyboard Shortcuts

- **Left Arrow (←)**: Previous page
- **Right Arrow (→)**: Next page
- **Escape (Esc)**: Close book and return to home

## Customization Tips

- Edit content in: `frontend/src/app/components/pages/`
- Modify styles in component CSS files
- Update book appearance in: `frontend/src/app/components/book/book.component.css`
- Change landing page in: `frontend/src/app/components/landing-page/`

Enjoy your interactive portfolio!

