# Portfolio Website - Interactive 3D Book Style

A professional, interactive portfolio website built with Angular (frontend) and Spring Boot (backend), featuring a stunning 3D book-style interface with realistic page-turn animations and sound effects.

## Features

- **3D Book Interface**: Beautiful closed book landing page with smooth opening animation
- **Realistic Page Turns**: GSAP-powered 3D page flip animations with CSS transforms
- **Sound Effects**: Page flip sound effects using Howler.js
- **Six Portfolio Sections**:
  - About Me
  - Experience
  - Skills
  - Projects
  - Resume
  - Contact Me
- **Premium Styling**: Serif fonts, paper textures, shadows, and elegant book-like aesthetics
- **Keyboard Navigation**: Use arrow keys to navigate between pages
- **Responsive Design**: Modern, elegant UI with smooth animations

## Tech Stack

### Frontend
- Angular 17
- GSAP (GreenSock Animation Platform)
- Howler.js (Sound effects)
- TypeScript
- CSS3 (3D transforms, animations)

### Backend
- Java 17
- Spring Boot 3.1.5
- Spring Data JPA
- H2 Database (development)

## Project Structure

```
fortpolio/
├── frontend/          # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── landing-page/
│   │   │   │   ├── book/
│   │   │   │   └── pages/
│   │   │   └── app.module.ts
│   │   └── assets/
│   │       └── sounds/    # Place page-flip.mp3 here
│   └── package.json
└── backend/           # Spring Boot application
    ├── src/main/java/com/fortpolio/
    └── pom.xml
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Java 17 or higher
- Maven 3.6+

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Add page flip sound effect:
   - Place a `page-flip.mp3` file in `frontend/src/assets/sounds/`
   - The application will work without it, but sound effects enhance the experience

4. (Optional) Add resume file:
   - Place your `resume.pdf` file in `frontend/src/assets/resume/`
   - Update the `resumeUrl` in `resume-page.component.ts` if using a different filename

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build and run the application:
```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

### API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/info` - API information
- `POST /api/contact` - Contact form submission

## Usage

1. **Landing Page**: You'll see a closed 3D book with an "Enter My World" button
2. **Opening the Book**: Click the button to trigger the smooth opening animation
3. **Navigation**: 
   - Use the arrow buttons at the bottom to flip pages
   - Use keyboard arrow keys (← →) for navigation
4. **Sections**: Navigate through:
   - About Me
   - Experience
   - Skills
   - Projects
   - Contact Me

## Customization

### Update Content

Edit the component files in `frontend/src/app/components/pages/` to customize:
- About Me: `about-page.component.ts/html/css`
- Experience: `experience-page.component.ts`
- Skills: `skills-page.component.ts`
- Projects: `projects-page.component.ts`
- Contact: `contact-page.component.ts`

### Styling

- Main styles: `frontend/src/styles.css`
- Book styles: `frontend/src/app/components/book/book.component.css`
- Landing page: `frontend/src/app/components/landing-page/landing-page.component.css`
- Page styles: Individual page component CSS files

### Sound Effects

1. Obtain or create a page-flip sound effect (MP3 format)
2. Place it at `frontend/src/assets/sounds/page-flip.mp3`
3. The sound will automatically play on page flips

## Development

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
mvn clean package
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

Note: 3D transforms and animations work best in modern browsers.

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to fork, modify, and use this project for your own portfolio!

# bookportfolio
# bookportfolio
# bookportfolio
# bookportfolio
