# BAF Mobile Automation

Mobile application test automation project for **Bussan Auto Finance (BAF)** using [Mobilewright](https://github.com/mobile-next/mobilewright), TypeScript, and the Page Object Model (POM) design pattern.

## Overview

This project is designed to automate mobile application testing on Android devices using Mobilewright.

The test scripts are organized using the Page Object Model (POM) to separate element locators from test actions, making the automation code easier to maintain, reuse, and extend.

## Tech Stack

- **Mobile Automation:** Mobilewright
- **Test Framework:** @mobilewright/test
- **Programming Language:** TypeScript
- **Runtime:** Node.js
- **Design Pattern:** Page Object Model (POM)
- **Environment Configuration:** dotenv
- **Platform:** Android

## Prerequisites

Before running the automation tests, make sure you have:

- Node.js and npm installed.
- Android device with USB debugging enabled.
- Android Debug Bridge (ADB) installed and accessible from the terminal.
- Mobilewright-compatible Android device connection.

Check your Node.js and npm versions:

```bash
node -v
npm -v
```

Check the connected Android device:

```bash
adb devices
```

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/Zulfahmp/BAFMobileWright.git
```

### 2. Navigate to Project Directory

```bash
cd BAFMobileWright
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install dotenv

Install dotenv to manage environment variables:

```bash
npm install dotenv
```

### 5. Install pdfkit

```bash
npm install pdfkit
```

## Environment Configuration

### 1. Create .env File

Create a `.env` file in the project root directory:

```env
import dotenv from 'dotenv';

dotenv.config()

export const env = {
No_HP: process.env.NOHP || your_phone_number,
Password: process.env.PASSWORD || your_password
}
```

### 2. Configure dotenv

Load environment variables in `config
"Isi Env Bisa ditanyakan"

## Project Structure

```projectStructure
BAFMobileWright/
├── config/
│ └── env.ts
├── tests/
│ ├── pages/
│ ├── utils/
│ └── Login.spec.ts(and another TC)
├── .gitignore
├── mobilewright.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```
