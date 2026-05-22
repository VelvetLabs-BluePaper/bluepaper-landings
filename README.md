# bluepaper-landings

Static landing pages para clientes BluePaper. Stack: **Astro 4** + **Cloudflare Pages**.

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output -> dist/
```

## Agregar landing nueva

1. Crea `src/pages/landings/<slug>/index.astro` (copia `landings/demo` como base).
2. Edita headline, subhead, CTA, branding.
3. PR -> CI build -> review -> merge a main.
4. Auto-deploy en `https://bluepaper-landings.pages.dev/landings/<slug>/`.

## Custom domain por cliente

En Cloudflare Pages dashboard -> bluepaper-landings -> Custom Domains:
- Agrega `cliente.com` o `landing.cliente.com` (CNAME a `bluepaper-landings.pages.dev`).
- SSL emitido automatico ~60s.

## Secretos requeridos en repo

- `CLOUDFLARE_API_TOKEN` (token con permiso Pages:Edit en account 10ac6f8d...)
- `CLOUDFLARE_ACCOUNT_ID` (`10ac6f8d069b390a9b583915de5205a0`)

## Docs handoff

Playbook completo en `/opt/vault/velvet/cf-pages-landings-setup.md` (VPS).

## Owner

Setup tecnico por Velvet (VEL-78). Owner producto: Exo (post-handoff).
