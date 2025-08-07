# 🪙 Gold Price Dashboard

A real-time dashboard for tracking historical and current gold prices.  
Built with Vue 3, TypeScript, Vite, Tailwind CSS, and Chart.js.  
Powered by [GoldAPI](https://www.goldapi.io/).

## 📸 Features

- 📈 Real-time gold price chart (XAU/USD)
- 📆 Search historical data by date range
- 🧭 Responsive and mobile-friendly dashboard
- 🌐 Fetches live data from GoldAPI (free API key required)

---

## ⚙️ Tech Stack

- [Vue 3](https://vuejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Chart.js](https://www.chartjs.org/)
- [bun](https://bun.sh/) (as package manager)

---

## 🚀 Setup & Run

### 1. Clone the repository

```bash
git clone https://github.com/JERPz/gold-price-dashboard.git
cd gold-price-dashboard
````

### 2. Create `.env` file

Copy the example file:

```bash
cp .env.example .env
```

Then add your API key from [GoldAPI](https://www.goldapi.io/):

```env
VITE_GOLDAPI_KEY=your-goldapi-key
```

### 3. Run the project

run manually:

```bash
bun install
bun run dev
```

---

## 🧪 Sample `.env.example`

```env
VITE_GOLDAPI_KEY=your-goldapi-key
```

---

