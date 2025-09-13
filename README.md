# Mini Profile Manager

A sophisticated profile management system built with React and TypeScript, featuring tabbed navigation, dynamic theming, and comprehensive form validation.

## 🚀 Features

### Core Components
- **ProfileCard**: Main component orchestrating the entire profile management experience
- **InfoTab**: Personal information management with real-time validation
- **ThemesTab**: Dynamic theme selection with API integration
- **AddressesTab**: Collapsible address management with smart auto-fill
- **JSONPreview**: Beautiful modal for viewing generated JSON payload

### Key Capabilities
- ✅ **Real-time Validation**: Email and phone validation with immediate feedback
- 🎨 **Dynamic Theming**: Blue, Dark, and API-driven Dynamic themes
- 📍 **Smart Addresses**: Collapsible sections with "Use same as Home" functionality
- 📱 **Responsive Design**: Works perfectly on desktop and mobile
- ♿ **Accessibility**: ARIA labels, keyboard navigation, and focus management
- 🎯 **Type Safety**: Full TypeScript implementation with strict typing

## 🛠 Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Custom Design System** with HSL color tokens
- **SOLID Principles** - Modular, reusable components
- **Modern Hooks** - useState, useEffect, custom validation hooks

## 📋 Requirements Fulfilled

### 1. ProfileCard Component ✅
- Tabbed interface (Info, Themes, Addresses)
- Only one tab visible at a time
- Beautiful visual indicators and animations

### 2. Info Tab ✅
- Editable fields: First Name, Last Name, Email, Phone
- Email validation: Proper email format checking
- Phone validation: International format (+XX-XXX-XXXXXXXX)
- Real-time validation feedback

### 3. Themes Tab ✅
- Three options: Blue, Dark, Dynamic
- Dynamic theme fetches colors from mock API
- Visual theme previews and smooth transitions
- Automatic CSS custom property updates

### 4. Addresses Tab ✅
- Collapsible sections: Home, Work, Other
- Only one section open at a time
- Address fields: Street, City, Country
- "Use same as Home" checkbox functionality
- Smart auto-filling between addresses

### 5. Save Button ✅
- Constructs typed JSON payload
- Console logging and visual preview
- Form completion validation
- Disabled state when form incomplete

## 🎨 Design System

The application uses a comprehensive design system with:
- **HSL Color Tokens**: Semantic color variables for consistency
- **Smooth Animations**: CSS transitions and keyframe animations
- **Responsive Grid**: Mobile-first responsive design
- **Modern Shadows**: Layered shadow system for depth
- **Custom Gradients**: Beautiful gradient backgrounds

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mini-profile-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/
│   ├── profile/
│   │   ├── ProfileCard.tsx      # Main component
│   │   ├── InfoTab.tsx          # Personal info tab
│   │   ├── ThemesTab.tsx        # Theme selection tab
│   │   ├── AddressesTab.tsx     # Address management tab
│   │   └── JSONPreview.tsx      # JSON payload modal
│   └── ui/
│       ├── form-input.tsx       # Reusable form input
│       └── theme-button.tsx     # Themed button component
├── types/
│   └── profile.ts               # TypeScript interfaces
├── utils/
│   └── validation.ts            # Validation utilities
└── pages/
    └── Index.tsx                # Main page
```

## 🔧 Component Architecture

### SOLID Principles Implementation

1. **Single Responsibility**: Each component has one clear purpose
2. **Open/Closed**: Components are extensible without modification
3. **Liskov Substitution**: Proper interface inheritance
4. **Interface Segregation**: Focused, minimal interfaces
5. **Dependency Inversion**: Components depend on abstractions

### Key Design Patterns

- **Composition over Inheritance**: Reusable UI components
- **Controlled Components**: Centralized state management
- **Custom Hooks**: Validation and state logic separation
- **Type Guards**: Runtime type checking for API responses

## 📊 JSON Payload Example

```json
{
  "info": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@doe.com",
    "phone": "+91-9876-543210"
  },
  "theme": "dynamic",
  "addresses": {
    "home": {
      "street": "123 Main Street",
      "city": "Mumbai",
      "country": "India"
    },
    "work": {
      "street": "456 Business Ave",
      "city": "Mumbai", 
      "country": "India"
    },
    "other": null
  }
}
```

## 🎯 Validation Rules

### Email Validation
- Required field
- Must match email format (xxx@xxx.xxx)
- Real-time validation feedback

### Phone Validation
- Required field
- Must match international format: +XX-XXX-XXXXXXXX
- Supports various country codes

### Address Validation
- All fields required when address section is used
- Smart validation only for active addresses
- Visual error indicators

## 🌟 Accessibility Features

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Logical tab order
- **Error Announcements**: Screen reader compatible error messages
- **High Contrast**: Color combinations meet WCAG guidelines

## 🎨 Theme System

### Available Themes
1. **Ocean Blue**: Professional blue theme
2. **Midnight Dark**: Elegant dark theme  
3. **Dynamic Colors**: API-driven brand colors

### Dynamic Theme API
The dynamic theme fetches colors from a mock API endpoint and applies them to CSS custom properties in real-time.

## 📱 Mobile Responsiveness

- **Adaptive Grid**: Responsive grid system
- **Touch-Friendly**: Large touch targets
- **Collapsible Navigation**: Mobile-optimized tabs
- **Fluid Typography**: Scalable text sizes

## 🔍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is part of a coding assessment and is for demonstration purposes.

---

Built with ❤️ using React, TypeScript, and modern web technologies.# Persona-Canvas
