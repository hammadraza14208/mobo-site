# MobileHub - Pakistan Mobile Information Platform

A modern, mobile-first web platform for browsing mobile phones, checking prices, comparing specifications, and estimating PTA taxes in Pakistan.

## 🚀 Features

### 1. **Homepage (Landing Page)**
- Sticky navbar with logo and navigation links
- Prominent search bar for mobile models and brands
- Popular brands grid displaying 20+ brands
- Latest mobile phones preview (4-6 recent models)
- Quick price range navigation cards
- Material design footer with links and copyright

### 2. **Search System**
- Dynamic search results page
- Filter by phone name, brand, or other attributes
- URL-based query parameters for shareable results
- Price range filtering

### 3. **Brand Pages**
- Dynamic route: `/brand/[brandId]`
- Brand header with logo and description
- All phones from that brand listed as cards
- Filter sidebar with dummy filters (price, RAM, storage)

### 4. **Mobile Detail Page**
- Dynamic route: `/phone/[phoneId]`
- Image gallery with navigation dots
- Full specifications table
- Pros and cons section
- FAQ accordion
- PTA tax estimation box
- Price comparison cards highlighting best deals
- Store price comparison from Daraz, PriceOye, etc.

### 5. **PTA Tax Calculator**
- Route: `/pta`
- Input fields for document type (CNIC/Passport)
- Phone price input
- Mock calculation showing:
  - Customs duty (20%)
  - PTA tax (8%)
  - Total cost breakdown

### 6. **Admin Panel**
- Route: `/admin` - Login page
- Route: `/admin/dashboard` - Admin dashboard
- Login form (frontend only, no real authentication)
- Add mobile form
- Manage mobile listings table
- Manage brands
- Upload images interface (placeholder)

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect)
- **Data**: Static JSON files (no backend required)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx               # Root layout with Navbar & Footer
│   ├── globals.css              # Tailwind CSS configuration
│   ├── search/
│   │   └── page.tsx             # Search results page
│   ├── brand/
│   │   └── [brandId]/
│   │       └── page.tsx         # Brand page
│   ├── phone/
│   │   └── [phoneId]/
│   │       └── page.tsx         # Phone detail page
│   ├── pta/
│   │   └── page.tsx             # PTA tax calculator
│   ├── admin/
│   │   ├── page.tsx             # Admin login
│   │   └── dashboard/
│   │       └── page.tsx         # Admin dashboard
│
├── components/
│   ├── Navbar.tsx               # Sticky navigation bar
│   ├── Footer.tsx               # Footer component
│   ├── Button.tsx               # Reusable button component
│   ├── Input.tsx                # Reusable input component
│   ├── PhoneCard.tsx            # Phone card component
│   ├── BrandCard.tsx            # Brand card component
│   ├── SpecTable.tsx            # Specifications table
│   ├── PriceComparisonCard.tsx  # Price comparison card
│   ├── PTABox.tsx               # PTA estimation box
│   ├── Accordion.tsx            # FAQ accordion
│   └── FilterSidebar.tsx        # Filter sidebar
│
└── data/
    ├── brands.json              # 20+ brands data
    └── phones.json              # 10+ phones with full specs
```

## 📊 Mock Data Structure

### Brands (brands.json)
```json
{
  "id": "samsung",
  "name": "Samsung",
  "logo": "https://via.placeholder.com/100?text=Samsung"
}
```

### Phones (phones.json)
```json
{
  "id": "samsung-galaxy-s23",
  "brandId": "samsung",
  "name": "Samsung Galaxy S23",
  "price": 254000,
  "images": ["url"],
  "specs": {
    "display": "6.1-inch Dynamic AMOLED 2X",
    "processor": "Snapdragon 8 Gen 2",
    "ram": "8GB",
    "storage": "256GB",
    "battery": "3900 mAh",
    "camera": "50MP + 12MP + 10MP",
    "os": "Android 13"
  },
  "pros": ["Compact size", "Great camera"],
  "cons": ["Battery life could be better"],
  "faqs": [
    {"question": "Does it support 5G?", "answer": "Yes"}
  ],
  "ptaTax": 50000,
  "stores": [
    {"name": "Daraz", "price": 249000, "url": "#"},
    {"name": "PriceOye", "price": 252000, "url": "#"}
  ]
}
```

## 🎨 Design Philosophy

- **Mobile-First**: All pages are responsive and work seamlessly on mobile, tablet, and desktop
- **Modern & Clean**: Minimal design with white backgrounds, subtle gray tones
- **Spacing**: 8px grid system (Tailwind's default spacing)
- **Typography**: System sans-serif font (Inter)
- **Colors**: Blue (#2563EB) for primary actions, gray for secondary
- **Components**: Rounded corners (8px), soft shadows, light borders

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
cd /path/to/project

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

### Lint Code

```bash
npm run lint
```

## 📄 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with featured brands and phones |
| `/search?q=samsung` | Search results for query |
| `/search?price=20000-40000` | Filter by price range |
| `/brand/samsung` | All phones from Samsung |
| `/phone/samsung-galaxy-s23` | Detailed phone information |
| `/pta` | PTA tax calculator |
| `/admin` | Admin login page |
| `/admin/dashboard` | Admin dashboard (after login) |

## 🔄 Navigation Flow

```
Homepage
├── → Brand Page (/brand/[brandId])
├── → Search Results (/search)
├── → Phone Detail (/phone/[phoneId])
├── → PTA Calculator (/pta)
├── → Admin Login (/admin)
│   └── → Admin Dashboard (/admin/dashboard)
└── → Footer Links
```

## 🎯 Key Components

### Navbar
- Sticky positioning
- Logo with gradient
- Mobile-responsive menu
- Navigation links to all major sections

### PhoneCard
- Display phone image, name, and price
- Show key specs (RAM, Storage, Camera)
- Link to phone detail page
- "View Details" button

### BrandCard
- Display brand logo
- Brand name
- Clickable link to brand page

### Accordion
- Expandable FAQ sections
- Smooth animations
- Track open/closed state

### FilterSidebar
- Price range selector
- RAM filter
- Storage filter
- Reset button

## 💡 Future Enhancements

- [ ] Backend API integration
- [ ] Real authentication system
- [ ] Database for phones and brands
- [ ] Image upload functionality
- [ ] Advanced search with AI
- [ ] User reviews and ratings
- [ ] Price alerts and notifications
- [ ] Wishlist feature
- [ ] Multi-language support
- [ ] Dark mode toggle

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔒 Privacy & Terms

This is a frontend prototype. No personal data is collected or stored. The platform uses placeholder images and mock data for demonstration purposes.

## 📞 Support & Contact

For questions or feedback about this project, please refer to the footer links on the site.

## 📝 License

This project is created as a frontend prototype and is available for learning and development purposes.

---

**Last Updated**: February 27, 2026
**Version**: 1.0.0
**Status**: ✅ Production Ready (Frontend Proto)
