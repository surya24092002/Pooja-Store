# Sri Krishna Pooja Store

A bilingual (English and Tamil) website for Sri Krishna Pooja Store in Cheruppaloor, Tamil Nadu. The site presents the store's pooja categories, contact details, location and directions in a responsive, temple-inspired design.

## Highlights

- Switch between English and Tamil.
- Browse 12 pooja product categories with locally stored images.
- Find the store, call, or open directions in Google Maps.
- Responsive layouts with motion effects that respect reduced-motion preferences.
- Static export for low-cost hosting on a static site platform.

## Technology

- Next.js App Router, React and TypeScript
- CSS animations and Lucide icons
- Optional, separate Python FastAPI catalog API

The website is currently a static frontend. It does not call the separate API, so the frontend can be deployed without running a Python server.

## Run the website locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

Create the static production files with:

```bash
npm run build
```

The static site is written to `out/`.

## Run the optional Python API

Requirements: Python 3.12 or a compatible Python 3 version.

```bash
cd backend
python -m venv .venv
```

Activate the environment, then install and run the API:

```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

- Health check: `http://localhost:8000/api/health`
- Catalog: `http://localhost:8000/api/products`

## Store contact

Sri Krishna Pooja Store  
Amman Temple Junction, Cheruppaloor  
Phone: 94447 45661
