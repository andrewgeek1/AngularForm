# Workspace Estimator

A simple Angular training project with a page layout based on the provided design.

Implemented:

- the page is split into components;
- the form is built with `ReactiveFormsModule`;
- inputs use proper `type` values: `text`, `tel`, `email`, `date`;
- after `Submit`, all form data is logged to the console as one object;
- button and input are extracted into reusable custom UI components.

## Structure

- `src/app/app.component.*` - page shell;
- `src/app/components/estimate-form/*` - form block and submit logic;
- `src/app/components/ui/custom-input/*` - reusable input component;
- `src/app/components/ui/custom-button/*` - reusable button component.

## Run locally

```bash
npm install
npm start
```

After start, the app will be available at `http://localhost:4200/`.

## Build

```bash
npm run build
```

The production build will be created in `dist/workspace-estimator`.
