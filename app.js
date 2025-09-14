// Application data
const stationsData = [
    {"name": "Shillong", "lat": 25.5788, "lon": 91.8933, "elevation": 1496, "temp": 18.5, "humidity": 82, "rainfall": 0.0, "wind_speed": 12.3, "pressure": 1008.2, "status": "active"},
    {"name": "Cherrapunjee", "lat": 25.2967, "lon": 91.7167, "elevation": 1484, "temp": 19.2, "humidity": 89, "rainfall": 2.1, "wind_speed": 8.7, "pressure": 1009.1, "status": "active"},
    {"name": "Tura", "lat": 25.5138, "lon": 90.2022, "elevation": 650, "temp": 23.1, "humidity": 76, "rainfall": 0.0, "wind_speed": 6.4, "pressure": 1011.3, "status": "active"},
    {"name": "Jowai", "lat": 25.4500, "lon": 92.2000, "elevation": 1380, "temp": 17.8, "humidity": 85, "rainfall": 0.5, "wind_speed": 9.2, "pressure": 1007.8, "status": "active"},
    {"name": "Nongstoin", "lat": 25.5167, "lon": 91.2667, "elevation": 1409, "temp": 18.9, "humidity": 78, "rainfall": 0.0, "wind_speed": 11.1, "pressure": 1008.9, "status": "active"},
    {"name": "Williamnagar", "lat": 25.4833, "lon": 90.1333, "elevation": 200, "temp": 26.3, "humidity": 71, "rainfall": 0.0, "wind_speed": 5.8, "pressure": 1012.1, "status": "active"},
    {"name": "Baghmara", "lat": 25.1833, "lon": 90.6500, "elevation": 200, "temp": 25.7, "humidity": 73, "rainfall": 0.0, "wind_speed": 7.2, "pressure": 1011.9, "status": "active"},
    {"name": "Mairang", "lat": 25.5667, "lon": 91.6333, "elevation": 1100, "temp": 20.4, "humidity": 80, "rainfall": 0.0, "wind_speed": 8.9, "pressure": 1010.2, "status": "active"},
    {"name": "Mawkyrwat", "lat": 25.3000, "lon": 91.2000, "elevation": 900, "temp": 21.8, "humidity": 77, "rainfall": 0.0, "wind_speed": 10.3, "pressure": 1009.7, "status": "active"},
    {"name": "Nongpoh", "lat": 25.8167, "lon": 91.8833, "elevation": 400, "temp": 24.2, "humidity": 74, "rainfall": 0.0, "wind_speed": 6.7, "pressure": 1011.4, "status": "active"}
];

const forecastData = [
    {"date": "2025-09-15", "temp_max": 25.3, "temp_min": 17.8, "rainfall_prob": 20, "wind_speed": 8.5, "humidity": 78},
    {"date": "2025-09-16", "temp_max": 24.8, "temp_min": 18.2, "rainfall_prob": 35, "wind_speed": 9.2, "humidity": 82},
    {"date": "2025-09-17", "temp_max": 23.1, "temp_min": 17.5, "rainfall_prob": 60, "wind_speed": 12.1, "humidity": 86},
    {"date": "2025-09-18", "temp_max": 22.7, "temp_min": 16.9, "rainfall_prob": 75, "wind_speed": 14.3, "humidity": 89},
    {"date": "2025-09-19", "temp_max": 21.4, "temp_min": 16.2, "rainfall_prob": 80, "wind_speed": 16.7, "humidity": 91},
    {"date": "2025-09-20", "temp_max": 23.6, "temp_min": 17.8, "rainfall_prob": 45, "wind_speed": 11.2, "humidity": 84},
    {"date": "2025-09-21", "temp_max": 25.9, "temp_min": 19.3, "rainfall_prob": 25, "wind_speed": 7.8, "humidity": 76}
];

const alertsData = [
    {"type": "landslide", "level": "yellow", "message": "Moderate landslide risk due to recent rainfall in hilly areas", "stations": ["Shillong", "Cherrapunjee"], "timestamp": "2025-09-15T10:30:00"},
    {"type": "drought", "level": "green", "message": "No drought conditions detected", "stations": [], "timestamp": "2025-09-15T10:30:00"},
    {"type": "forest_fire", "level": "green", "message": "Low forest fire risk due to adequate moisture", "stations": [], "timestamp": "2025-09-15T10:30:00"}
];

const modelAccuracy = [
    {"model": "LSTM+Physics", "mae": 1.8, "rmse": 2.4, "mape": 7.2},
    {"model": "Random Forest", "mae": 2.1, "rmse": 2.9, "mape": 8.5},
    {"model": "ARIMA", "mae": 2.7, "rmse": 3.6, "mape": 11.3},
    {"model": "Ensemble", "mae": 1.6, "rmse": 2.1, "mape": 6.8}
];

const noveltiesData = [
    {"title": "Hybrid AWS Integration", "description": "Added support for hybrid automatic weather stations in remote areas", "date": "2025-09-10", "status": "implemented"},
    {"title": "15-minute Nowcasting", "description": "Enhanced temporal resolution for ultra-short range forecasts", "date": "2025-09-12", "status": "active"},
    {"title": "Multi-hazard Detection", "description": "Integrated landslide, drought, and forest fire risk assessment", "date": "2025-09-14", "status": "testing"}
];

// Global variables
let map;
let tempHumidityChart;
let windPressureChart;
let forecastChart;
let refreshInterval;
let countdownInterval;
let selectedStation = 'Shillong';
let refreshCountdown = 15;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    setTimeout(() => {
        initializeApp();
    }, 100); // Small delay to ensure all resources are loaded
});

function initializeApp() {
    console.log('Initializing app...');
    try {
        setupTabNavigation();
        updateWeatherSummary();
        populateStationTable();
        displayAlerts();
        displayForecast();
        displayModelAccuracy();
        displayNovelties();
        setupEventHandlers();
        startRealTimeUpdates();
        updateClock();
        setInterval(updateClock, 1000);
        
        // Initialize map and charts after DOM is ready
        setTimeout(() => {
            initializeMap();
            initializeCharts();
        }, 500);
        
        console.log('App initialization complete');
    } catch (error) {
        console.error('Error initializing app:', error);
    }
}

// Tab navigation - Fixed implementation
function setupTabNavigation() {
    console.log('Setting up tab navigation...');
    const tabs = document.querySelectorAll('.nav-tab');
    const contents = document.querySelectorAll('.tab-content');
    
    if (!tabs.length || !contents.length) {
        console.error('Tab elements not found');
        return;
    }
    
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Tab clicked:', tab.dataset.tab);
            
            const targetTab = tab.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                console.log('Activated tab:', targetTab);
                
                // Handle specific tab initialization
                if (targetTab === 'overview' && map) {
                    setTimeout(() => map.invalidateSize(), 200);
                } else if (targetTab === 'realtime' && !tempHumidityChart) {
                    setTimeout(initializeCharts, 200);
                } else if (targetTab === 'forecasting' && !forecastChart) {
                    setTimeout(initializeForecastChart, 200);
                }
            } else {
                console.error('Target content not found:', targetTab);
            }
        });
    });
    console.log('Tab navigation setup complete');
}

// Initialize Leaflet map - Fixed implementation
function initializeMap() {
    console.log('Initializing map...');
    try {
        const mapElement = document.getElementById('map');
        if (!mapElement) {
            console.error('Map element not found');
            return;
        }
        
        map = L.map('map').setView([25.5788, 91.8933], 8);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // Add station markers
        stationsData.forEach(station => {
            const color = getTemperatureColor(station.temp);
            const marker = L.circleMarker([station.lat, station.lon], {
                color: '#fff',
                weight: 2,
                fillColor: color,
                fillOpacity: 0.8,
                radius: 10
            });
            
            marker.bindTooltip(`${station.name}<br>Temperature: ${station.temp}°C<br>Click for details`, {
                permanent: false,
                direction: 'top'
            });
            
            marker.on('click', function() {
                console.log('Marker clicked for station:', station.name);
                showStationModal(station);
            });
            
            marker.addTo(map);
        });
        
        console.log('Map initialized successfully');
    } catch (error) {
        console.error('Error initializing map:', error);
    }
}

function getTemperatureColor(temp) {
    if (temp < 15) return '#1FB8CD';
    if (temp < 20) return '#5D878F';
    if (temp < 25) return '#FFC185';
    return '#B4413C';
}

// Initialize charts - Fixed implementation
function initializeCharts() {
    console.log('Initializing charts...');
    try {
        initializeTempHumidityChart();
        initializeWindPressureChart();
        if (document.getElementById('forecastChart')) {
            initializeForecastChart();
        }
        console.log('Charts initialized successfully');
    } catch (error) {
        console.error('Error initializing charts:', error);
    }
}

function initializeTempHumidityChart() {
    const canvas = document.getElementById('tempHumidityChart');
    if (!canvas) {
        console.log('Temperature chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    const labels = generateTimeLabels();
    
    tempHumidityChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Temperature (°C)',
                data: generateTemperatureData(selectedStation),
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.4,
                yAxisID: 'y'
            }, {
                label: 'Humidity (%)',
                data: generateHumidityData(selectedStation),
                borderColor: '#FFC185',
                backgroundColor: 'rgba(255, 193, 133, 0.1)',
                tension: 0.4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

function initializeWindPressureChart() {
    const canvas = document.getElementById('windPressureChart');
    if (!canvas) {
        console.log('Wind pressure chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    const labels = generateTimeLabels();
    
    windPressureChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Wind Speed (km/h)',
                data: generateWindSpeedData(selectedStation),
                borderColor: '#B4413C',
                backgroundColor: 'rgba(180, 65, 60, 0.1)',
                tension: 0.4,
                yAxisID: 'y'
            }, {
                label: 'Pressure (hPa)',
                data: generatePressureData(selectedStation),
                borderColor: '#5D878F',
                backgroundColor: 'rgba(93, 135, 143, 0.1)',
                tension: 0.4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

function initializeForecastChart() {
    const canvas = document.getElementById('forecastChart');
    if (!canvas) {
        console.log('Forecast chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    forecastChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: forecastData.map(d => formatDate(d.date)),
            datasets: [{
                label: 'Max Temperature (°C)',
                data: forecastData.map(d => d.temp_max),
                borderColor: '#B4413C',
                backgroundColor: 'rgba(180, 65, 60, 0.1)',
                tension: 0.4
            }, {
                label: 'Min Temperature (°C)',
                data: forecastData.map(d => d.temp_min),
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.4
            }, {
                label: 'Rainfall Probability (%)',
                data: forecastData.map(d => d.rainfall_prob),
                borderColor: '#5D878F',
                backgroundColor: 'rgba(93, 135, 143, 0.1)',
                tension: 0.4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Temperature (°C)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Rainfall Probability (%)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

// Generate sample time-series data
function generateTimeLabels() {
    const labels = [];
    const now = new Date();
    for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 15 * 60 * 1000);
        labels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    }
    return labels;
}

function generateTemperatureData(stationName) {
    const station = stationsData.find(s => s.name === stationName);
    const baseTemp = station ? station.temp : 20;
    const data = [];
    for (let i = 0; i < 24; i++) {
        data.push(baseTemp + (Math.random() - 0.5) * 4);
    }
    return data;
}

function generateHumidityData(stationName) {
    const station = stationsData.find(s => s.name === stationName);
    const baseHumidity = station ? station.humidity : 75;
    const data = [];
    for (let i = 0; i < 24; i++) {
        data.push(Math.max(0, Math.min(100, baseHumidity + (Math.random() - 0.5) * 20)));
    }
    return data;
}

function generateWindSpeedData(stationName) {
    const station = stationsData.find(s => s.name === stationName);
    const baseWind = station ? station.wind_speed : 10;
    const data = [];
    for (let i = 0; i < 24; i++) {
        data.push(Math.max(0, baseWind + (Math.random() - 0.5) * 8));
    }
    return data;
}

function generatePressureData(stationName) {
    const station = stationsData.find(s => s.name === stationName);
    const basePressure = station ? station.pressure : 1010;
    const data = [];
    for (let i = 0; i < 24; i++) {
        data.push(basePressure + (Math.random() - 0.5) * 10);
    }
    return data;
}

// Update weather summary
function updateWeatherSummary() {
    console.log('Updating weather summary...');
    try {
        const activeStations = stationsData.filter(s => s.status === 'active').length;
        const avgTemp = (stationsData.reduce((sum, s) => sum + s.temp, 0) / stationsData.length).toFixed(1);
        const rainfallStations = stationsData.filter(s => s.rainfall > 0).length;
        const activeAlerts = alertsData.filter(a => a.level !== 'green').length;
        
        const activeStationsEl = document.getElementById('activeStations');
        const avgTempEl = document.getElementById('avgTemp');
        const rainfallStationsEl = document.getElementById('rainfallStations');
        const activeAlertsEl = document.getElementById('activeAlerts');
        
        if (activeStationsEl) activeStationsEl.textContent = activeStations;
        if (avgTempEl) avgTempEl.textContent = `${avgTemp}°C`;
        if (rainfallStationsEl) rainfallStationsEl.textContent = `${rainfallStations} stations`;
        if (activeAlertsEl) activeAlertsEl.textContent = activeAlerts;
        
        console.log('Weather summary updated');
    } catch (error) {
        console.error('Error updating weather summary:', error);
    }
}

// Populate station data table
function populateStationTable() {
    console.log('Populating station table...');
    try {
        const tbody = document.querySelector('#stationDataTable tbody');
        if (!tbody) {
            console.log('Station table not found');
            return;
        }
        
        tbody.innerHTML = '';
        
        stationsData.forEach(station => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${station.name}</td>
                <td>${station.temp.toFixed(1)}°C</td>
                <td>${station.humidity}%</td>
                <td>${station.rainfall} mm</td>
                <td>${station.wind_speed.toFixed(1)} km/h</td>
                <td>${station.pressure.toFixed(1)} hPa</td>
                <td><span class="status status--success">${station.status}</span></td>
            `;
        });
        
        console.log('Station table populated');
    } catch (error) {
        console.error('Error populating station table:', error);
    }
}

// Display alerts
function displayAlerts() {
    console.log('Displaying alerts...');
    try {
        displayQuickAlerts();
        displayWarnings();
        displayAlertsTimeline();
        console.log('Alerts displayed');
    } catch (error) {
        console.error('Error displaying alerts:', error);
    }
}

function displayQuickAlerts() {
    const container = document.getElementById('quickAlerts');
    if (!container) return;
    
    container.innerHTML = '';
    
    alertsData.forEach(alert => {
        if (alert.level !== 'green') {
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert-item ${alert.level}`;
            alertDiv.textContent = alert.message;
            container.appendChild(alertDiv);
        }
    });
    
    if (container.children.length === 0) {
        container.innerHTML = '<p class="alert-item green">All systems normal - no active alerts</p>';
    }
}

function displayWarnings() {
    alertsData.forEach(alert => {
        const riskLevel = alert.level === 'green' ? 'LOW' : alert.level === 'yellow' ? 'MODERATE' : 'HIGH';
        const elementId = alert.type === 'landslide' ? 'landslide' : alert.type === 'drought' ? 'drought' : 'fire';
        
        const riskEl = document.getElementById(`${elementId}Risk`);
        const messageEl = document.getElementById(`${elementId}Message`);
        
        if (riskEl) {
            riskEl.textContent = riskLevel;
            riskEl.className = `risk-level ${riskLevel}`;
        }
        if (messageEl) {
            messageEl.textContent = alert.message;
        }
    });
}

function displayAlertsTimeline() {
    const container = document.getElementById('alertsTimeline');
    if (!container) return;
    
    container.innerHTML = '';
    
    alertsData.forEach(alert => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${alert.level}`;
        
        const time = new Date(alert.timestamp).toLocaleString();
        timelineItem.innerHTML = `
            <div class="timeline-time">${time}</div>
            <div class="timeline-message">${alert.message}</div>
        `;
        
        container.appendChild(timelineItem);
    });
}

// Display forecast
function displayForecast() {
    console.log('Displaying forecast...');
    try {
        const container = document.getElementById('forecastSummary');
        if (!container) return;
        
        container.innerHTML = '';
        
        forecastData.forEach(day => {
            const forecastCard = document.createElement('div');
            forecastCard.className = 'forecast-card';
            
            forecastCard.innerHTML = `
                <div class="forecast-date">${formatDate(day.date)}</div>
                <div class="forecast-temp">
                    <span class="temp-high">${day.temp_max}°C</span>
                    <span class="temp-low">${day.temp_min}°C</span>
                </div>
                <div class="forecast-details">
                    <div>Rain: ${day.rainfall_prob}%</div>
                    <div>Wind: ${day.wind_speed} km/h</div>
                    <div>Humidity: ${day.humidity}%</div>
                </div>
            `;
            
            container.appendChild(forecastCard);
        });
        
        console.log('Forecast displayed');
    } catch (error) {
        console.error('Error displaying forecast:', error);
    }
}

// Display model accuracy
function displayModelAccuracy() {
    console.log('Displaying model accuracy...');
    try {
        const container = document.getElementById('metricsCards');
        if (!container) return;
        
        container.innerHTML = '';
        
        // Find best performing model (lowest MAE)
        const bestModel = modelAccuracy.reduce((best, current) => 
            current.mae < best.mae ? current : best
        );
        
        const metrics = [
            { label: 'Best MAE', value: bestModel.mae.toFixed(1), model: bestModel.model },
            { label: 'Best RMSE', value: bestModel.rmse.toFixed(1), model: bestModel.model },
            { label: 'Best MAPE', value: `${bestModel.mape.toFixed(1)}%`, model: bestModel.model },
            { label: 'Models Active', value: '4', model: 'Ensemble System' }
        ];
        
        metrics.forEach(metric => {
            const metricCard = document.createElement('div');
            metricCard.className = 'metric-card';
            
            metricCard.innerHTML = `
                <div class="metric-label">${metric.label}</div>
                <div class="metric-value">${metric.value}</div>
                <div class="metric-model">${metric.model}</div>
            `;
            
            container.appendChild(metricCard);
        });
        
        console.log('Model accuracy displayed');
    } catch (error) {
        console.error('Error displaying model accuracy:', error);
    }
}

// Display novelties
function displayNovelties() {
    console.log('Displaying novelties...');
    try {
        const container = document.getElementById('innovationsList');
        if (!container) return;
        
        container.innerHTML = '';
        
        noveltiesData.forEach(novelty => {
            const innovationItem = document.createElement('div');
            innovationItem.className = 'innovation-item';
            
            innovationItem.innerHTML = `
                <div class="innovation-header">
                    <h4 class="innovation-title">${novelty.title}</h4>
                    <span class="innovation-status ${novelty.status}">${novelty.status.toUpperCase()}</span>
                </div>
                <p class="innovation-description">${novelty.description}</p>
                <div class="innovation-date">${formatDate(novelty.date)}</div>
            `;
            
            container.appendChild(innovationItem);
        });
        
        console.log('Novelties displayed');
    } catch (error) {
        console.error('Error displaying novelties:', error);
    }
}

// Event handlers - Fixed implementation
function setupEventHandlers() {
    console.log('Setting up event handlers...');
    try {
        // Station selection
        const stationSelect = document.getElementById('stationSelect');
        if (stationSelect) {
            stationSelect.addEventListener('change', (e) => {
                selectedStation = e.target.value;
                console.log('Station changed to:', selectedStation);
                updateChartsForStation();
            });
        }
        
        // Download forecast data
        const downloadBtn = document.getElementById('downloadForecast');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', downloadForecastData);
        }
        
        // Modal handlers
        const closeModal = document.getElementById('closeModal');
        const modal = document.getElementById('stationModal');
        
        if (closeModal) {
            closeModal.addEventListener('click', hideStationModal);
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target.id === 'stationModal') {
                    hideStationModal();
                }
            });
        }
        
        console.log('Event handlers setup complete');
    } catch (error) {
        console.error('Error setting up event handlers:', error);
    }
}

function updateChartsForStation() {
    console.log('Updating charts for station:', selectedStation);
    if (tempHumidityChart) {
        tempHumidityChart.data.datasets[0].data = generateTemperatureData(selectedStation);
        tempHumidityChart.data.datasets[1].data = generateHumidityData(selectedStation);
        tempHumidityChart.update('none');
    }
    
    if (windPressureChart) {
        windPressureChart.data.datasets[0].data = generateWindSpeedData(selectedStation);
        windPressureChart.data.datasets[1].data = generatePressureData(selectedStation);
        windPressureChart.update('none');
    }
}

// Station modal - Fixed implementation
function showStationModal(station) {
    console.log('Showing modal for station:', station.name);
    try {
        const modal = document.getElementById('stationModal');
        const modalName = document.getElementById('modalStationName');
        const modalDetails = document.getElementById('modalStationDetails');
        
        if (!modal || !modalName || !modalDetails) {
            console.error('Modal elements not found');
            return;
        }
        
        modalName.textContent = `${station.name} Weather Station`;
        modalDetails.innerHTML = `
            <div class="station-detail">
                <div class="detail-item">
                    <span class="detail-label">Temperature</span>
                    <span class="detail-value">${station.temp.toFixed(1)}°C</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Humidity</span>
                    <span class="detail-value">${station.humidity}%</span>
                </div>
            </div>
            <div class="station-detail">
                <div class="detail-item">
                    <span class="detail-label">Rainfall</span>
                    <span class="detail-value">${station.rainfall} mm</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Wind Speed</span>
                    <span class="detail-value">${station.wind_speed.toFixed(1)} km/h</span>
                </div>
            </div>
            <div class="station-detail">
                <div class="detail-item">
                    <span class="detail-label">Pressure</span>
                    <span class="detail-value">${station.pressure.toFixed(1)} hPa</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Elevation</span>
                    <span class="detail-value">${station.elevation} m</span>
                </div>
            </div>
            <div class="station-detail">
                <div class="detail-item">
                    <span class="detail-label">Coordinates</span>
                    <span class="detail-value">${station.lat.toFixed(4)}°N, ${station.lon.toFixed(4)}°E</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Status</span>
                    <span class="detail-value"><span class="status status--success">${station.status}</span></span>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        console.log('Modal displayed successfully');
    } catch (error) {
        console.error('Error showing station modal:', error);
    }
}

function hideStationModal() {
    console.log('Hiding station modal');
    const modal = document.getElementById('stationModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Real-time updates
function startRealTimeUpdates() {
    console.log('Starting real-time updates...');
    try {
        refreshInterval = setInterval(simulateDataUpdate, 15000);
        startCountdown();
        updateLastUpdateTime();
        console.log('Real-time updates started');
    } catch (error) {
        console.error('Error starting real-time updates:', error);
    }
}

function startCountdown() {
    refreshCountdown = 15;
    const countdownEl = document.getElementById('refreshCountdown');
    
    countdownInterval = setInterval(() => {
        refreshCountdown--;
        if (countdownEl) {
            countdownEl.textContent = `Next update in: ${refreshCountdown}s`;
        }
        
        if (refreshCountdown <= 0) {
            refreshCountdown = 15;
        }
    }, 1000);
}

function simulateDataUpdate() {
    console.log('Simulating data update...');
    // Simulate small changes in weather data
    stationsData.forEach(station => {
        station.temp += (Math.random() - 0.5) * 0.5;
        station.humidity += (Math.random() - 0.5) * 2;
        station.humidity = Math.max(0, Math.min(100, station.humidity));
        station.wind_speed += (Math.random() - 0.5) * 1;
        station.wind_speed = Math.max(0, station.wind_speed);
        station.pressure += (Math.random() - 0.5) * 1;
    });
    
    // Update displays
    updateWeatherSummary();
    populateStationTable();
    updateChartsForStation();
    updateLastUpdateTime();
    
    // Update map markers if map exists
    if (map) {
        map.eachLayer(layer => {
            if (layer instanceof L.CircleMarker) {
                map.removeLayer(layer);
            }
        });
        
        stationsData.forEach(station => {
            const color = getTemperatureColor(station.temp);
            const marker = L.circleMarker([station.lat, station.lon], {
                color: '#fff',
                weight: 2,
                fillColor: color,
                fillOpacity: 0.8,
                radius: 10
            });
            
            marker.bindTooltip(`${station.name}<br>Temperature: ${station.temp.toFixed(1)}°C<br>Click for details`, {
                permanent: false,
                direction: 'top'
            });
            
            marker.on('click', () => showStationModal(station));
            marker.addTo(map);
        });
    }
    console.log('Data update complete');
}

function updateLastUpdateTime() {
    const now = new Date();
    const lastUpdateEl = document.getElementById('lastUpdate');
    if (lastUpdateEl) {
        lastUpdateEl.textContent = now.toLocaleTimeString();
    }
}

// Clock update
function updateClock() {
    const now = new Date();
    const options = {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    const clockEl = document.getElementById('realtimeClock');
    if (clockEl) {
        clockEl.textContent = now.toLocaleString('en-US', options);
    }
}

// Download forecast data
function downloadForecastData() {
    console.log('Downloading forecast data...');
    try {
        const csvContent = "data:text/csv;charset=utf-8," + 
            "Date,Max Temp (°C),Min Temp (°C),Rainfall Prob (%),Wind Speed (km/h),Humidity (%)\n" +
            forecastData.map(row => `${row.date},${row.temp_max},${row.temp_min},${row.rainfall_prob},${row.wind_speed},${row.humidity}`).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "meghalaya_weather_forecast.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        console.log('Forecast data download initiated');
    } catch (error) {
        console.error('Error downloading forecast data:', error);
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
    });
}