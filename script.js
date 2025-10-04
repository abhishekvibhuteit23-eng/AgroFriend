// AgroFriend AI Recommendation System
class AgroFriendAI {
    constructor() {
        this.cropDatabase = this.initializeCropDatabase();
        this.organicInputDatabase = this.initializeOrganicInputDatabase();
        this.initEventListeners();
    }

    initEventListeners() {
        // Crop recommendation form
        const cropForm = document.getElementById('cropForm');
        if (cropForm) {
            cropForm.addEventListener('submit', (e) => this.handleCropRecommendation(e));
        }

        // Organic input form
        const organicForm = document.getElementById('organicForm');
        if (organicForm) {
            organicForm.addEventListener('submit', (e) => this.handleOrganicRecommendation(e));
        }

        // Feedback form
        const feedbackForm = document.getElementById('feedbackForm');
        if (feedbackForm) {
            feedbackForm.addEventListener('submit', (e) => this.handleFeedbackSubmission(e));
        }

        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    initializeCropDatabase() {
        return {
            'tomato': {
                name: 'Tomato',
                soilTypes: ['loamy', 'sandy'],
                phRange: [6.0, 7.0],
                temperatureRange: [18, 30],
                humidityRange: [60, 80],
                rainfallRange: [500, 1000],
                nutrients: 'High N, Medium P, High K',
                season: ['spring', 'summer'],
                suitability: 0
            },
            'wheat': {
                name: 'Wheat',
                soilTypes: ['loamy', 'clay'],
                phRange: [6.0, 7.5],
                temperatureRange: [15, 25],
                humidityRange: [50, 70],
                rainfallRange: [400, 800],
                nutrients: 'Medium N, High P, Medium K',
                season: ['autumn', 'winter'],
                suitability: 0
            },
            'rice': {
                name: 'Rice',
                soilTypes: ['clay', 'silty'],
                phRange: [5.5, 7.0],
                temperatureRange: [20, 35],
                humidityRange: [70, 90],
                rainfallRange: [1000, 2000],
                nutrients: 'High N, Medium P, Medium K',
                season: ['summer', 'autumn'],
                suitability: 0
            },
            'corn': {
                name: 'Corn',
                soilTypes: ['loamy', 'sandy'],
                phRange: [6.0, 7.0],
                temperatureRange: [18, 30],
                humidityRange: [60, 80],
                rainfallRange: [600, 1200],
                nutrients: 'High N, Medium P, High K',
                season: ['spring', 'summer'],
                suitability: 0
            },
            'potato': {
                name: 'Potato',
                soilTypes: ['loamy', 'sandy'],
                phRange: [5.0, 6.5],
                temperatureRange: [15, 25],
                humidityRange: [70, 85],
                rainfallRange: [500, 1000],
                nutrients: 'Medium N, High P, High K',
                season: ['spring', 'autumn'],
                suitability: 0
            },
            'onion': {
                name: 'Onion',
                soilTypes: ['loamy', 'sandy'],
                phRange: [6.0, 7.0],
                temperatureRange: [15, 25],
                humidityRange: [60, 75],
                rainfallRange: [400, 800],
                nutrients: 'Medium N, High P, Medium K',
                season: ['spring', 'autumn'],
                suitability: 0
            },
            'carrot': {
                name: 'Carrot',
                soilTypes: ['sandy', 'loamy'],
                phRange: [6.0, 7.0],
                temperatureRange: [15, 25],
                humidityRange: [65, 80],
                rainfallRange: [500, 900],
                nutrients: 'Medium N, High P, Medium K',
                season: ['spring', 'autumn'],
                suitability: 0
            },
            'lettuce': {
                name: 'Lettuce',
                soilTypes: ['loamy', 'silty'],
                phRange: [6.0, 7.0],
                temperatureRange: [10, 20],
                humidityRange: [70, 85],
                rainfallRange: [400, 700],
                nutrients: 'High N, Medium P, Medium K',
                season: ['spring', 'autumn', 'winter'],
                suitability: 0
            }
        };
    }

    initializeOrganicInputDatabase() {
        return {
            'fertilizers': {
                'compost': {
                    name: 'Organic Compost',
                    description: 'Rich in nutrients, improves soil structure',
                    benefits: ['Improves soil fertility', 'Enhances water retention', 'Promotes beneficial microbes'],
                    application: 'Apply 2-4 inches on soil surface',
                    timing: 'Before planting or during growing season',
                    cost: 'Low to Medium'
                },
                'manure': {
                    name: 'Well-Aged Manure',
                    description: 'High nitrogen content, excellent for leafy vegetables',
                    benefits: ['High nitrogen content', 'Improves soil structure', 'Slow-release nutrients'],
                    application: 'Mix 1-2 inches into top 6 inches of soil',
                    timing: '2-4 weeks before planting',
                    cost: 'Low'
                },
                'fish-emulsion': {
                    name: 'Fish Emulsion',
                    description: 'Quick-release organic fertilizer high in nitrogen',
                    benefits: ['Fast-acting nitrogen', 'Promotes green growth', 'Easy to apply'],
                    application: 'Dilute 1:10 with water, apply every 2-3 weeks',
                    timing: 'During active growth period',
                    cost: 'Medium'
                }
            },
            'pesticides': {
                'neem-oil': {
                    name: 'Neem Oil',
                    description: 'Natural pesticide effective against many pests',
                    benefits: ['Broad-spectrum pest control', 'Safe for beneficial insects', 'Fungal disease prevention'],
                    application: 'Mix 2-4 tbsp per gallon, spray on affected areas',
                    timing: 'Early morning or evening, every 7-14 days',
                    cost: 'Medium'
                },
                'diatomaceous-earth': {
                    name: 'Diatomaceous Earth',
                    description: 'Natural powder that kills insects by dehydration',
                    benefits: ['Effective against crawling insects', 'Safe for humans and pets', 'Long-lasting'],
                    application: 'Dust lightly on plants and soil surface',
                    timing: 'Apply when pests are present',
                    cost: 'Low'
                },
                'garlic-spray': {
                    name: 'Garlic Spray',
                    description: 'Homemade natural pesticide and fungicide',
                    benefits: ['Repels many insects', 'Antifungal properties', 'Easy to make'],
                    application: 'Spray on leaves and stems',
                    timing: 'Every 3-5 days during pest season',
                    cost: 'Very Low'
                }
            },
            'soil-amendments': {
                'biochar': {
                    name: 'Biochar',
                    description: 'Carbon-rich soil amendment that improves fertility',
                    benefits: ['Improves water retention', 'Enhances nutrient availability', 'Long-term soil health'],
                    application: 'Mix 10-20% with soil or compost',
                    timing: 'Before planting season',
                    cost: 'Medium to High'
                },
                'vermicompost': {
                    name: 'Vermicompost',
                    description: 'Worm castings rich in nutrients and beneficial microbes',
                    benefits: ['High nutrient content', 'Beneficial microorganisms', 'Improves plant immunity'],
                    application: 'Top dress or mix into soil',
                    timing: 'Throughout growing season',
                    cost: 'Medium'
                },
                'rock-phosphate': {
                    name: 'Rock Phosphate',
                    description: 'Natural source of phosphorus for root development',
                    benefits: ['Slow-release phosphorus', 'Improves root growth', 'Long-lasting'],
                    application: 'Mix into soil before planting',
                    timing: 'At planting time',
                    cost: 'Low to Medium'
                }
            }
        };
    }

    calculateCropSuitability(crop, formData) {
        let score = 0;
        const maxScore = 100;

        // Soil type compatibility (20 points)
        if (crop.soilTypes.includes(formData.soilType)) {
            score += 20;
        }

        // pH compatibility (20 points)
        const ph = parseFloat(formData.soilPh);
        if (ph >= crop.phRange[0] && ph <= crop.phRange[1]) {
            score += 20;
        } else {
            const phDiff = Math.min(Math.abs(ph - crop.phRange[0]), Math.abs(ph - crop.phRange[1]));
            score += Math.max(0, 20 - phDiff * 2);
        }

        // Temperature compatibility (20 points)
        const temp = parseFloat(formData.temperature);
        if (temp >= crop.temperatureRange[0] && temp <= crop.temperatureRange[1]) {
            score += 20;
        } else {
            const tempDiff = Math.min(Math.abs(temp - crop.temperatureRange[0]), Math.abs(temp - crop.temperatureRange[1]));
            score += Math.max(0, 20 - tempDiff);
        }

        // Humidity compatibility (15 points)
        const humidity = parseFloat(formData.humidity);
        if (humidity >= crop.humidityRange[0] && humidity <= crop.humidityRange[1]) {
            score += 15;
        } else {
            const humidityDiff = Math.min(Math.abs(humidity - crop.humidityRange[0]), Math.abs(humidity - crop.humidityRange[1]));
            score += Math.max(0, 15 - humidityDiff / 2);
        }

        // Rainfall compatibility (15 points)
        const rainfall = parseFloat(formData.rainfall);
        if (rainfall >= crop.rainfallRange[0] && rainfall <= crop.rainfallRange[1]) {
            score += 15;
        } else {
            const rainfallDiff = Math.min(Math.abs(rainfall - crop.rainfallRange[0]), Math.abs(rainfall - crop.rainfallRange[1]));
            score += Math.max(0, 15 - rainfallDiff / 50);
        }

        // Season compatibility (10 points)
        if (crop.season.includes(formData.season)) {
            score += 10;
        }

        return Math.round(score);
    }

    async handleCropRecommendation(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Analyzing...';
        submitBtn.disabled = true;

        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Calculate suitability scores for all crops
        const recommendations = [];
        for (const [cropId, crop] of Object.entries(this.cropDatabase)) {
            const suitability = this.calculateCropSuitability(crop, data);
            if (suitability > 30) { // Only show crops with reasonable suitability
                recommendations.push({
                    id: cropId,
                    ...crop,
                    suitability: suitability
                });
            }
        }

        // Sort by suitability score
        recommendations.sort((a, b) => b.suitability - a.suitability);

        // Display results
        this.displayCropResults(recommendations.slice(0, 6)); // Show top 6 recommendations

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }

    displayCropResults(recommendations) {
        const resultsContainer = document.getElementById('cropResults');
        const recommendationsGrid = document.getElementById('cropRecommendations');
        
        if (recommendations.length === 0) {
            recommendationsGrid.innerHTML = '<p>No suitable crops found for your conditions. Please adjust your inputs and try again.</p>';
        } else {
            recommendationsGrid.innerHTML = recommendations.map(crop => `
                <div class="recommendation-card">
                    <h4>${crop.name}</h4>
                    <p><strong>Soil Types:</strong> ${crop.soilTypes.join(', ')}</p>
                    <p><strong>pH Range:</strong> ${crop.phRange[0]}-${crop.phRange[1]}</p>
                    <p><strong>Temperature:</strong> ${crop.temperatureRange[0]}°C - ${crop.temperatureRange[1]}°C</p>
                    <p><strong>Nutrients:</strong> ${crop.nutrients}</p>
                    <p><strong>Best Season:</strong> ${crop.season.join(', ')}</p>
                    <div class="rating">
                        <span class="stars">${'★'.repeat(Math.floor(crop.suitability / 20))}</span>
                        <span class="score">${crop.suitability}% Match</span>
                    </div>
                </div>
            `).join('');
        }
        
        resultsContainer.style.display = 'block';
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }

    async handleOrganicRecommendation(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Analyzing...';
        submitBtn.disabled = true;

        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Get organic input recommendations
        const recommendations = this.getOrganicRecommendations(data);

        // Display results
        this.displayOrganicResults(recommendations);

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }

    getOrganicRecommendations(data) {
        const recommendations = [];
        const inputType = data.organicPreference;
        
        if (inputType === 'all' || inputType === 'fertilizers') {
            recommendations.push(...this.getFertilizerRecommendations(data));
        }
        
        if (inputType === 'all' || inputType === 'pesticides') {
            recommendations.push(...this.getPesticideRecommendations(data));
        }
        
        if (inputType === 'all' || inputType === 'soil-amendments') {
            recommendations.push(...this.getSoilAmendmentRecommendations(data));
        }

        return recommendations;
    }

    getFertilizerRecommendations(data) {
        const recommendations = [];
        const crop = data.selectedCrop;
        const growthStage = data.growthStage;
        const soilCondition = data.soilCondition;
        const budget = data.budget;

        // Compost recommendation
        if (soilCondition === 'poor' || soilCondition === 'fair') {
            recommendations.push({
                ...this.organicInputDatabase.fertilizers.compost,
                category: 'Fertilizer',
                priority: 'High',
                reason: 'Improves soil structure and fertility'
            });
        }

        // Manure recommendation
        if (growthStage === 'vegetative' && (budget === 'low' || budget === 'medium')) {
            recommendations.push({
                ...this.organicInputDatabase.fertilizers.manure,
                category: 'Fertilizer',
                priority: 'Medium',
                reason: 'High nitrogen for vegetative growth'
            });
        }

        // Fish emulsion recommendation
        if (growthStage === 'flowering' || growthStage === 'fruiting') {
            recommendations.push({
                ...this.organicInputDatabase.fertilizers['fish-emulsion'],
                category: 'Fertilizer',
                priority: 'High',
                reason: 'Quick-release nutrients for flowering/fruiting'
            });
        }

        return recommendations;
    }

    getPesticideRecommendations(data) {
        const recommendations = [];
        const pestIssues = data.pestIssues;
        const budget = data.budget;

        if (pestIssues !== 'none') {
            // Neem oil for moderate to severe issues
            if (pestIssues === 'moderate' || pestIssues === 'severe') {
                recommendations.push({
                    ...this.organicInputDatabase.pesticides['neem-oil'],
                    category: 'Pesticide',
                    priority: 'High',
                    reason: 'Broad-spectrum pest control'
                });
            }

            // Diatomaceous earth for crawling insects
            if (budget === 'low' || budget === 'medium') {
                recommendations.push({
                    ...this.organicInputDatabase.pesticides['diatomaceous-earth'],
                    category: 'Pesticide',
                    priority: 'Medium',
                    reason: 'Cost-effective pest control'
                });
            }

            // Garlic spray for mild issues
            if (pestIssues === 'mild' && budget === 'low') {
                recommendations.push({
                    ...this.organicInputDatabase.pesticides['garlic-spray'],
                    category: 'Pesticide',
                    priority: 'Low',
                    reason: 'Homemade solution for mild pest issues'
                });
            }
        }

        return recommendations;
    }

    getSoilAmendmentRecommendations(data) {
        const recommendations = [];
        const soilCondition = data.soilCondition;
        const budget = data.budget;

        // Biochar for poor soil conditions
        if (soilCondition === 'poor' && budget !== 'low') {
            recommendations.push({
                ...this.organicInputDatabase['soil-amendments'].biochar,
                category: 'Soil Amendment',
                priority: 'High',
                reason: 'Long-term soil improvement'
            });
        }

        // Vermicompost for general soil health
        if (soilCondition === 'fair' || soilCondition === 'good') {
            recommendations.push({
                ...this.organicInputDatabase['soil-amendments'].vermicompost,
                category: 'Soil Amendment',
                priority: 'Medium',
                reason: 'Enhances soil biology and nutrients'
            });
        }

        // Rock phosphate for root development
        if (budget === 'low' || budget === 'medium') {
            recommendations.push({
                ...this.organicInputDatabase['soil-amendments']['rock-phosphate'],
                category: 'Soil Amendment',
                priority: 'Medium',
                reason: 'Natural phosphorus source'
            });
        }

        return recommendations;
    }

    displayOrganicResults(recommendations) {
        const resultsContainer = document.getElementById('organicResults');
        const recommendationsGrid = document.getElementById('organicRecommendations');
        
        if (recommendations.length === 0) {
            recommendationsGrid.innerHTML = '<p>No organic input recommendations found. Please adjust your criteria and try again.</p>';
        } else {
            recommendationsGrid.innerHTML = recommendations.map(input => `
                <div class="recommendation-card">
                    <h4>${input.name}</h4>
                    <p><strong>Category:</strong> ${input.category}</p>
                    <p><strong>Priority:</strong> ${input.priority}</p>
                    <p><strong>Description:</strong> ${input.description}</p>
                    <p><strong>Benefits:</strong> ${input.benefits.join(', ')}</p>
                    <p><strong>Application:</strong> ${input.application}</p>
                    <p><strong>Timing:</strong> ${input.timing}</p>
                    <p><strong>Cost:</strong> ${input.cost}</p>
                    <p><strong>Why Recommended:</strong> ${input.reason}</p>
                </div>
            `).join('');
        }
        
        resultsContainer.style.display = 'block';
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }

    // Feedback System Methods
    async handleFeedbackSubmission(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const feedbackData = Object.fromEntries(formData.entries());
        
        // Validate required fields
        if (!feedbackData.userName || !feedbackData.feedbackType || !feedbackData.rating || !feedbackData.feedbackMessage) {
            showMessage('Please fill in all required fields', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
        submitBtn.disabled = true;

        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Create feedback object
        const feedback = {
            id: Date.now().toString(),
            name: feedbackData.userName,
            email: feedbackData.userEmail || 'Not provided',
            type: feedbackData.feedbackType,
            rating: parseInt(feedbackData.rating),
            message: feedbackData.feedbackMessage,
            accuracy: feedbackData.recommendationAccuracy || 'Not specified',
            experience: feedbackData.userExperience || 'Not specified',
            newsletter: feedbackData.newsletter === 'on',
            date: new Date().toLocaleDateString(),
            timestamp: Date.now()
        };

        // Save feedback to localStorage
        this.saveFeedback(feedback);

        // Display success message
        showMessage('Thank you for your feedback! Your input helps us improve AgroFriend.', 'success');

        // Reset form
        e.target.reset();

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Refresh feedback display
        this.loadFeedback();
    }

    saveFeedback(feedback) {
        let feedbacks = JSON.parse(localStorage.getItem('agrofriend_feedback') || '[]');
        feedbacks.unshift(feedback); // Add to beginning of array
        
        // Keep only last 50 feedbacks to prevent storage bloat
        if (feedbacks.length > 50) {
            feedbacks = feedbacks.slice(0, 50);
        }
        
        localStorage.setItem('agrofriend_feedback', JSON.stringify(feedbacks));
    }

    loadFeedback() {
        const feedbacks = JSON.parse(localStorage.getItem('agrofriend_feedback') || '[]');
        const feedbackDisplay = document.getElementById('feedbackDisplay');
        
        if (!feedbackDisplay) return;

        if (feedbacks.length === 0) {
            feedbackDisplay.innerHTML = `
                <div class="feedback-empty">
                    <i class="fas fa-comments"></i>
                    <p>No feedback yet. Be the first to share your thoughts!</p>
                </div>
            `;
        } else {
            feedbackDisplay.innerHTML = feedbacks.slice(0, 10).map(feedback => `
                <div class="feedback-item">
                    <div class="feedback-item-header">
                        <div class="feedback-item-name">${feedback.name}</div>
                        <div class="feedback-item-rating">
                            <span class="stars">${'★'.repeat(feedback.rating)}</span>
                        </div>
                    </div>
                    <div class="feedback-item-type">${feedback.type.replace('-', ' ')}</div>
                    <div class="feedback-item-message">${feedback.message}</div>
                    <div class="feedback-item-meta">
                        <span class="feedback-item-date">${feedback.date}</span>
                        <span class="feedback-item-accuracy">Accuracy: ${feedback.accuracy.replace('-', ' ')}</span>
                    </div>
                </div>
            `).join('');
        }
    }

    // Get feedback statistics
    getFeedbackStats() {
        const feedbacks = JSON.parse(localStorage.getItem('agrofriend_feedback') || '[]');
        
        if (feedbacks.length === 0) {
            return {
                total: 0,
                averageRating: 0,
                typeDistribution: {},
                accuracyDistribution: {}
            };
        }

        const total = feedbacks.length;
        const averageRating = feedbacks.reduce((sum, f) => sum + f.rating, 0) / total;
        
        const typeDistribution = feedbacks.reduce((acc, f) => {
            acc[f.type] = (acc[f.type] || 0) + 1;
            return acc;
        }, {});

        const accuracyDistribution = feedbacks.reduce((acc, f) => {
            if (f.accuracy !== 'Not specified') {
                acc[f.accuracy] = (acc[f.accuracy] || 0) + 1;
            }
            return acc;
        }, {});

        return {
            total,
            averageRating: Math.round(averageRating * 10) / 10,
            typeDistribution,
            accuracyDistribution
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AgroFriendAI();
});

// Add some utility functions
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    const formContainer = document.querySelector('.form-container');
    if (formContainer) {
        formContainer.insertBefore(messageDiv, formContainer.firstChild);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 5000);
    }
}

// Add form validation
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            field.style.borderColor = '#e2e8f0';
        }
    });
    
    return isValid;
}

// Add input validation for specific fields
document.addEventListener('DOMContentLoaded', () => {
    // pH validation
    const phInput = document.getElementById('soilPh');
    if (phInput) {
        phInput.addEventListener('input', function() {
            const value = parseFloat(this.value);
            if (value < 0 || value > 14) {
                this.style.borderColor = '#dc3545';
                showMessage('pH must be between 0 and 14', 'error');
            } else {
                this.style.borderColor = '#e2e8f0';
            }
        });
    }
    
    // Percentage validation
    const percentageInputs = ['soilMoisture', 'humidity'];
    percentageInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', function() {
                const value = parseFloat(this.value);
                if (value < 0 || value > 100) {
                    this.style.borderColor = '#dc3545';
                    showMessage('Percentage must be between 0 and 100', 'error');
                } else {
                    this.style.borderColor = '#e2e8f0';
                }
            });
        }
    });
});
