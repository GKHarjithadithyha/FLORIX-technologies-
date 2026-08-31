# Florix Technologies Website — Installation & Setup Requirements

**Document Version:** 1.0  
**Project:** Florix Technologies Corporate Website  

---

## 1. System & Runtime Requirements

- **Node.js:** `v20.x` or `v22.x` or `v26.x` (Detected runtime: `v26.2.0`)
- **Package Manager:** `npm` (Detected version: `11.13.0`)
- **Operating System:** Windows 10/11, macOS, Linux

---

## 2. Core Dependencies

```json
{
  "dependencies": {
    "next": "^15.2.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "framer-motion": "^12.4.7",
    "lucide-react": "^0.475.0",
    "react-hook-form": "^7.54.2",
    "zod": "^3.24.2",
    "@hookform/resolvers": "^3.10.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.0.1"
  },
  "devDependencies": {
    "typescript": "^5.7.3",
    "@types/node": "^22.13.4",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "tailwindcss": "^4.0.7",
    "@tailwindcss/postcss": "^4.0.7",
    "postcss": "^8.5.2"
  }
}
```

---

## 3. Installation & Project Setup Commands

### Step 1: Initialize Next.js Project (Non-interactive)
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm --yes
```

### Step 2: Install Supporting UI & Animation Libraries
```bash
npm install lucide-react framer-motion react-hook-form zod @hookform/resolvers clsx tailwind-merge
```

---

## 4. Development & Build Scripts

| Command | Action | Description |
|---|---|---|
| `npm run dev` | Local Dev Server | Starts Next.js dev server at `http://localhost:3000` |
| `npm run build` | Production Build | Typechecks, compiles, and optimizes static pages |
| `npm run start` | Production Server | Starts production server on configured port |
| `npm run lint` | Code Linting | Executes ESLint validation |

---

## 5. Environment Configuration

Create `.env.local` in project root:
```env
NEXT_PUBLIC_SITE_URL=https://www.florix.in
NEXT_PUBLIC_COMPANY_NAME=Florix Technologies
NEXT_PUBLIC_SUPPORT_EMAIL=info@florix.in
NEXT_PUBLIC_PHONE_NUMBER=+918797434038
```
*(No sensitive production secrets are exposed client-side)*
