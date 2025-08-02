# 💅✨ Baddie Budget ✨💅

A stylish personal finance app designed for young women who want to manage their money like the baddies they are! 

## 📱 Features

- **👑 Avatar-Based Onboarding**: Choose your baddie avatar and personalize your experience
- **💰 Income Tracking**: Track allowance and job income with automatic persistence 
- **🎯 Smart Budgeting**: Curated budget categories for lifestyle, essentials, and fun
- **💳 Expense Logging**: Log purchases with sassy baddie commentary
- **📊 Budget Overview**: Visual dashboard showing spending vs. budget
- **✨ Speech Bubbles**: Your baddie gives encouraging and cheeky commentary
- **💾 Full Persistence**: Everything saves automatically - your baddie, budget, and data

## 🎨 Design

- **Hot Pink & Gold Theme**: Baddie-approved color palette
- **iPhone-Centric Design**: Optimized for iOS with beautiful gradients
- **Custom Avatars**: Multiple baddie options with face-focused circular crops
- **Smooth Animations**: Polished UI with speech bubbles and transitions

## 🛠️ Tech Stack

- **React Native** with Expo
- **AsyncStorage** for local data persistence
- **Custom gradient backgrounds** and styling
- **Hot reload** development environment

## � Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Expo CLI
- iOS Simulator or physical device

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/baddie-budget.git
cd baddie-budget
```

2. Install dependencies:
```bash
npm install
```

3. Install AsyncStorage:
```bash
npx expo install @react-native-async-storage/async-storage
```

4. Start the development server:
```bash
npx expo start
```

5. Open the app:
   - Scan QR code with Expo Go app, or
   - Press `i` for iOS simulator

## � Building for Production

### Android APK
```bash
npx eas build --platform android
```

### iOS App
```bash
npx eas build --platform ios
```

## 🏗️ Project Structure

```
baddie-budget/
├── App.js                 # Main app component with all screens
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── eas.json              # EAS Build configuration
├── assets/               # Images and icons
│   ├── icon.png         # App icon
│   ├── baddie1.png      # Avatar options
│   ├── baddie2.png
│   └── baddie3.png
└── README.md            # This file
```

## 🎮 App Flow

1. **Welcome Screen**: Intro with app branding
2. **Baddie Selection**: Choose your avatar
3. **Name Input**: Personalize your baddie
4. **Quiz**: Answer questions about spending habits and income
5. **Budget Builder**: Select relevant budget categories
6. **Account Setup**: Enter current spending and savings amounts
7. **Dashboard**: Main app with budget overview, expense logging, and baddie commentary

## 📊 Data Persistence

All user data is automatically saved locally using AsyncStorage:

- Selected baddie and name
- Quiz answers and preferences  
- Monthly income (allowance + job)
- Budget categories and allocations
- Account balances (spending + savings)
- Purchase history and actual spending
- Current app screen position

## 💡 Key Features Explained

### Speech Bubble System
Your baddie provides contextual commentary:
- Encouraging messages when adding income or budget
- Cheeky remarks when logging purchases
- Bill payment reminders for essentials
- 5-second display duration with smooth animations

### Budget Categories
Curated categories designed for young women:
- **Essentials**: Rent, groceries, transportation, phone
- **Lifestyle & Fun**: Shopping, dining, entertainment, beauty
- **Custom categories**: Add your own personalized categories

### Smart Budget Logic
- Visual indicators for over/under budget
- Automatic spending account deduction when logging purchases
- Essential vs. fun category distinction for different commentary

## 🎨 Customization

### Adding New Baddie Avatars
1. Add image files to `/assets/` folder
2. Update the `baddieOptions` array in `App.js`
3. Follow naming convention: `baddie1.png`, `baddie2.png`, etc.

### Modifying Color Scheme
Update the gradient and theme colors in the StyleSheet at the bottom of `App.js`.

## 🚀 Deployment Options

### Expo Go (Development)
Share via QR code for testing with friends who have Expo Go installed.

### Standalone App
Use EAS Build to create real APK/IPA files that can be installed directly on devices.

### App Stores
Submit to Apple App Store and Google Play Store for public distribution.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 💅 About

Built with love for all the baddies who want to manage their money with style! 

---

*Your money, your rules, your baddie energy! 👑✨*
├── App.js              # Main app component
├── app.json            # Expo configuration
├── assets/             # Images, icons, fonts
├── components/         # Reusable UI components (coming soon)
├── screens/            # App screens (coming soon)
└── styles/             # Global styles (coming soon)
```

## 📋 Next Steps

- [x] Set up navigation structure
- [x] Create expense tracking screens
- [x] Implement budget management
- [x] Add data persistence
- [x] Design custom icons and branding
- [x] Implement animations and transitions
- [x] Build standalone app versions

---
Made with � for all the baddies taking charge of their money! ✨
