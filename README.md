# TradeCal

**TradeCal** is a multi-pattern trading calculator web application built with React and Tailwind CSS. It helps traders calculate entry, stop loss, and target prices for various bullish candlestick patterns, including Engulfing, Harami, Morning Star, Piercing Pattern, and Three White Soldiers.

## Features

- 📊 Supports multiple bullish candlestick patterns
- 🧮 Calculates entry, stop loss, and multiple target prices
- 📈 Risk/reward analysis
- 🖥️ Responsive and modern UI with Tailwind CSS
- ⚡ Fast, client-side calculations

## Supported Patterns

- Bullish Engulfing
- Harami
- Morning Star
- Piercing Pattern
- Three White Soldiers

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/yourusername/tradecal.git
   cd tradecal
   ```

2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```sh
   npm start
   # or
   yarn start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```sh
npm run build
# or
yarn build
```

The production-ready files will be in the `build` or `dist` directory, depending on your build tool.

## Docker

A production-ready Dockerfile is included. To build and run with Docker:

```sh
docker build -t tradecal .
docker run -p 8080:80 tradecal
```

Then visit [http://localhost:8080](http://localhost:8080).

## Project Structure

```
src/
  App.tsx           # Main React component
  index.tsx         # Entry point
  index.css         # Tailwind CSS imports
  ...
public/
  index.html
Dockerfile
nginx.conf          # (if present, for SPA routing)
```

## Customization

- **Patterns:** Add or modify patterns in `App.tsx` and related logic.
- **Styling:** Customize Tailwind styles in `src/index.css` or Tailwind config.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](LICENSE)

---

**Disclaimer:**  
This tool is for educational purposes only and does not constitute financial advice. Always manage your risk.