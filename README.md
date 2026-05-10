# Finance App

A full-featured mobile personal finance and investment tracking app built with React Native and Expo.

## Overview

Finance App helps users manage their money, track spending, monitor investments, and handle everyday financial tasks — all from a clean, dark-themed mobile UI.

## Features

- **Dashboard** — Total balance overview across multiple accounts (Main, Savings, Credit Card) with quick action shortcuts
- **Transactions** — Full transaction history with category icons and filtering
- **Investments** — Portfolio tracker for stocks (AAPL, TSLA, AMZN, MSFT, GOOGL, NVDA) with price changes and returns
- **Cards** — Credit and debit card management
- **Spending Analytics** — Donut chart breakdowns by category (Food, Shopping, Transport, etc.)
- **Budget** — Budget goals with progress tracking per category
- **Transfer & Add Money** — Send money and top up accounts
- **Watchlist** — Track stocks of interest
- **Profile** — User settings and account management

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Expo](https://expo.dev) (React Native) |
| Navigation | [Expo Router](https://expo.github.io/router) (file-based) |
| Language | TypeScript |
| Icons | `@expo/vector-icons` (Ionicons) |
| Gradients | `expo-linear-gradient` |
| Animations | `react-native-reanimated` |
| Charts | `react-native-svg` |
| Linting | ESLint (Expo config) |

## Project Structure

```
finance-app/
├── app/
│   ├── (tabs)/               # Bottom tab screens
│   │   ├── index.tsx         # Home dashboard
│   │   ├── transactions.tsx  # Transaction history
│   │   ├── invest.tsx        # Investment portfolio
│   │   ├── cards.tsx         # Card management
│   │   └── profile.tsx       # User profile
│   ├── index.tsx             # Landing / onboarding screen
│   ├── add-money.tsx
│   ├── transfer.tsx
│   ├── budget.tsx
│   ├── spending-analytics.tsx
│   ├── watchlist.tsx
│   └── stock/                # Stock detail screens
├── components/               # Shared UI components
├── constants/
│   ├── theme.ts              # Colors and design tokens
│   └── data.ts               # Mock data
└── assets/                   # Images and fonts
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS recommended)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) — `npm install -g expo-cli`
- iOS Simulator (macOS) or Android Emulator, or the [Expo Go](https://expo.dev/client) app on a physical device

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd finance-app

# Install dependencies
npm install
```

### Running the App

```bash
# Start the Expo development server
npx expo start
```

Then press:
- `i` to open in iOS Simulator
- `a` to open in Android Emulator
- Scan the QR code with Expo Go on a physical device

## Design

The app uses a dark theme with purple/blue/green gradient accents, defined in [constants/theme.ts](constants/theme.ts). All screens are built with React Native's `StyleSheet` and use `expo-linear-gradient` for card and background gradients.
