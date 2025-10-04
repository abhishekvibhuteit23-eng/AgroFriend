# AgroFriend - AI-Driven Agriculture Solutions

AgroFriend is an intelligent web application that provides AI-powered crop recommendations and organic input suggestions based on soil data and climate conditions. This platform helps farmers make informed decisions for sustainable and productive agriculture.

## 🌱 Features

### Crop Recommendation System
- **Soil Analysis**: Input soil type, pH level, moisture content, and nutrient levels
- **Climate Data**: Consider temperature, humidity, rainfall, and growing season
- **AI-Powered Matching**: Advanced algorithms match your conditions with optimal crops
- **Suitability Scoring**: Get percentage-based compatibility scores for each recommendation

### Organic Input Recommendations
- **Fertilizer Suggestions**: Organic compost, manure, fish emulsion based on crop needs
- **Pest Control**: Natural pesticides like neem oil, diatomaceous earth, garlic spray
- **Soil Amendments**: Biochar, vermicompost, rock phosphate for soil health
- **Growth Stage Specific**: Recommendations tailored to seedling, vegetative, flowering, and fruiting stages

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone or download the project files**
   ```bash
   # If you have the files in a folder, navigate to it
   cd agrofriend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The application will automatically open at `http://localhost:3000`
   - If it doesn't open automatically, navigate to the URL manually

### Alternative Setup (Without npm)

If you prefer not to use npm, you can simply:

1. Open `index.html` directly in your web browser
2. The application will work with all features intact

## 📋 How to Use

### Getting Crop Recommendations

1. **Navigate to the Crop Recommendation section**
2. **Fill in your soil data:**
   - Select your soil type (clay, sandy, loamy, etc.)
   - Enter soil pH level (0-14)
   - Input soil moisture percentage
   - Specify soil nutrients (N-P-K format)
3. **Provide climate information:**
   - Enter average temperature
   - Input humidity percentage
   - Specify annual rainfall
   - Select growing season
4. **Add farm details:**
   - Enter farm size in acres
5. **Click "Get AI Recommendations"**
6. **View your personalized crop suggestions with compatibility scores**

### Getting Organic Input Recommendations

1. **Navigate to the Organic Inputs section**
2. **Select your crop** from the dropdown
3. **Choose growth stage** (seedling, vegetative, flowering, etc.)
4. **Assess soil condition** (poor, fair, good, excellent)
5. **Indicate pest/disease issues** (none, mild, moderate, severe)
6. **Set budget range** (low, medium, high)
7. **Select input type** (fertilizers, pesticides, soil amendments, or all)
8. **Click "Get Organic Input Recommendations"**
9. **Review detailed recommendations with application instructions**

## 🎯 Key Features Explained

### AI-Powered Analysis
- **Soil Compatibility**: Matches soil type and pH with crop requirements
- **Climate Suitability**: Considers temperature, humidity, and rainfall patterns
- **Seasonal Timing**: Recommends crops based on optimal growing seasons
- **Nutrient Requirements**: Matches soil nutrients with crop needs

### Organic Input Intelligence
- **Growth Stage Awareness**: Different recommendations for different plant stages
- **Pest Management**: Natural solutions based on pest severity
- **Soil Health**: Amendments to improve soil structure and fertility
- **Cost Optimization**: Budget-conscious recommendations

### User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Validation**: Input validation with helpful error messages
- **Smooth Animations**: Professional loading states and transitions
- **Accessibility**: Clean, intuitive interface with clear navigation

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality and AI logic
- **Font Awesome**: Professional icons
- **Google Fonts**: Inter font family for clean typography

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

### File Structure
```
agrofriend/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── package.json        # Project configuration
└── README.md           # This file
```

## 🔧 Customization

### Adding New Crops
Edit the `cropDatabase` object in `script.js` to add new crops with their requirements.

### Modifying Organic Inputs
Update the `organicInputDatabase` object in `script.js` to add new organic inputs.

### Styling Changes
Modify `styles.css` to customize colors, fonts, and layout according to your preferences.

## 📊 Data Sources

The recommendation system is based on:
- Agricultural research data
- Soil science principles
- Climate zone information
- Organic farming best practices
- Sustainable agriculture guidelines

## 🤝 Contributing

This is a demonstration project. Feel free to:
- Report issues or bugs
- Suggest new features
- Improve the AI algorithms
- Add more crops and organic inputs
- Enhance the user interface

## 📄 License

This project is open source and available under the MIT License.

## 🌟 Future Enhancements

- **Weather Integration**: Real-time weather data integration
- **User Accounts**: Save recommendations and track farming progress
- **Mobile App**: Native mobile application
- **Advanced AI**: Machine learning models for better predictions
- **Community Features**: Share experiences and learn from other farmers
- **Market Integration**: Connect with suppliers for organic inputs

## 📞 Support

For questions or support, please refer to the documentation or create an issue in the project repository.

---

**AgroFriend** - Empowering sustainable agriculture through AI technology. 🌱🤖

