# React Card App with Dynamic Routing & Dashboard

A comprehensive React application featuring a card-based layout with dynamic routing and a complete admin dashboard. Users can browse through technology articles, manage products and users, and search GitHub profiles.

## Features

### Main Application
- **Card Grid Layout**: Beautiful responsive grid displaying article cards
- **Dynamic Routing**: Click on any card to navigate to its detailed view
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, modern design with hover effects and smooth transitions
- **Error Handling**: Graceful handling of missing images and invalid routes

### Admin Dashboard
- **Nested Routing**: Complete dashboard with nested route structure
- **Products Management**: View product inventory with detailed specifications
- **User Management**: Browse and manage user accounts with profiles
- **GitHub Finder**: Search and explore GitHub users with API integration
- **Dynamic Navigation**: Seamless navigation between dashboard sections

## Project Structure

```
src/
├── components/
│   ├── Card.js              # Individual card component
│   ├── CardDetail.js        # Detailed view component
│   ├── CardsList.js         # Grid of cards component
│   ├── Dashboard.js         # Main dashboard component
│   ├── Products.js          # Products list component
│   ├── ProductDetail.js     # Product detail component
│   ├── Users.js             # Users list component
│   ├── UserDetail.js        # User detail component
│   └── GitHubFinder.js      # GitHub user search component
├── data/
│   ├── cardsData.js         # Sample data for cards
│   ├── productsData.js      # Sample data for products
│   └── usersData.js         # Sample data for users
├── App.js                   # Main app component with routing
├── index.js                 # App entry point
└── index.css                # Global styles
```

## Installation & Setup

1. Navigate to the project directory:
   ```bash
   cd React-Card-App
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

## How It Works

### Main Application
1. **Home Page**: Displays a grid of cards with article previews
2. **Card Click**: Clicking on any card navigates to `/card/:id` route
3. **Detail View**: Shows full article content with metadata
4. **Navigation**: Use the back button to return to the card grid

### Dashboard Features
1. **Dashboard Home**: Navigate to `/dashboard` to access the admin panel
2. **Products Section**: 
   - View all products in a grid layout
   - Click any product to see detailed specifications
   - Dynamic routing to `/dashboard/products/:id`
3. **Users Section**:
   - Browse user accounts with avatars and status
   - Click any user to view their complete profile
   - Dynamic routing to `/dashboard/users/:id`
4. **GitHub Finder**:
   - Search for GitHub users by username
   - View user profiles, repositories, and statistics
   - Real-time API integration with GitHub API

## Technologies Used

- React 18
- React Router DOM 6
- Modern CSS with Grid and Flexbox
- Responsive design principles

## Customization

- **Add New Cards**: Edit `src/data/cardsData.js` to add more articles
- **Styling**: Modify `src/index.css` to change the appearance
- **Routing**: Add new routes in `src/App.js`

## Sample Data

### Technology Articles (6 articles)
- Web Development
- Mobile App Design
- Data Science
- Cloud Computing
- Cybersecurity
- AI and Machine Learning

### Products (6 products)
- MacBook Pro 16-inch
- Samsung Galaxy S24 Ultra
- Nike Air Max 270
- Sony WH-1000XM5
- Levi's 501 Original Jeans
- Dyson V15 Detect

### Users (6 users)
- John Smith (Admin)
- Sarah Johnson (Manager)
- Mike Chen (Developer)
- Emily Davis (Designer)
- David Wilson (Analyst)
- Lisa Brown (HR Specialist)

## API Integration

The GitHub Finder component integrates with the GitHub API to:
- Search for users by username
- Fetch user profile information
- Retrieve user repositories
- Display repository statistics and metadata
- Handle API errors gracefully

