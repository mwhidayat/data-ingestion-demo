# Data Ingestion Process Demo

A realistic, fully static demo for a Data Ingestion project. This version intentionally does **not** include the original architecture images. Instead, it presents an operational demo UI that reflects how a data ingestion process works.

## Features

- Source selector: API feed, FTP file, Database CDC stream
- Pipeline stages: Extract, Raw Landing, Validate, Stage, Transform, Load & Monitor
- Simulated run button
- KPI updates during the run
- Raw, staging, and curated data previews
- Validation rules and rejected row indicators
- Pipeline log stream
- Load target cards for warehouse/mart outputs

## Run locally

Open `index.html` directly, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

This is GitHub Pages-ready. Upload the folder to a static site repository and enable Pages.
