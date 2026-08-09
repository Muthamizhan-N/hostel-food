import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { weeklyMenuData } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';
import '../styles/menu.css';

const MenuPage = () => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const [selectedDay, setSelectedDay] = useState('Sunday');

  const currentDayMenu = weeklyMenuData[selectedDay];

  return (
    <div className="menu-page">
      <PageHeader 
        tag="Hostel Dining Schedule"
        title="Weekly Food Menu Timetable"
        subtitle="Explore your official 7-day hostel food schedule from Sunday to Saturday with meal timings, descriptions, and per-dish price transparency."
      />

      <div className="app-container">
        {/* Meal Price Transparency Summary Banner */}
        <div className="price-summary-banner">
          <div className="price-summary-title">
            <span>🏷️</span> Daily Meal Rate Overview:
          </div>
          <div className="price-summary-pills">
            <div className="price-pill">
              🌅 Breakfast: <span>{formatCurrency(30)} - {formatCurrency(45)}</span>
            </div>
            <div className="price-pill">
              ☀️ Lunch: <span>{formatCurrency(50)} - {formatCurrency(85)}</span>
            </div>
            <div className="price-pill">
              🌙 Dinner: <span>{formatCurrency(45)} - {formatCurrency(65)}</span>
            </div>
          </div>
        </div>

        {/* 7-Day Day Selector Tabs */}
        <div className="day-selector-container">
          <div className="selector-label">
            <span>📅</span> Select Day of the Week:
          </div>
          <div className="day-selector-grid">
            {days.map((day) => (
              <button
                key={day}
                type="button"
                className={`day-btn ${selectedDay === day ? 'active' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Meal Cards for the Selected Day */}
        <div className="menu-grid">
          {/* Breakfast Card */}
          <div className="menu-card">
            <div className="menu-card-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Badge type="amber">🌅 Breakfast</Badge>
                  <span className="menu-item-price-tag">{formatCurrency(currentDayMenu.breakfast.price)}</span>
                </div>
                <h3 className="menu-item-name" style={{ marginTop: '0.5rem' }}>
                  {currentDayMenu.breakfast.name}
                </h3>
              </div>
              <span className="menu-item-time">{currentDayMenu.breakfast.timings}</span>
            </div>
            <p className="menu-item-desc">{currentDayMenu.breakfast.description}</p>
            <div className="menu-card-footer">
              <span className="menu-item-nutrition">✨ {currentDayMenu.breakfast.nutrition}</span>
              <span className="menu-item-type">{currentDayMenu.breakfast.type}</span>
            </div>
          </div>

          {/* Lunch Card */}
          <div className="menu-card">
            <div className="menu-card-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Badge type="blue">☀️ Lunch</Badge>
                  <span className="menu-item-price-tag">{formatCurrency(currentDayMenu.lunch.price)}</span>
                </div>
                <h3 className="menu-item-name" style={{ marginTop: '0.5rem' }}>
                  {currentDayMenu.lunch.name}
                </h3>
              </div>
              <span className="menu-item-time">{currentDayMenu.lunch.timings}</span>
            </div>
            <p className="menu-item-desc">{currentDayMenu.lunch.description}</p>
            <div className="menu-card-footer">
              <span className="menu-item-nutrition">✨ {currentDayMenu.lunch.nutrition}</span>
              <span className="menu-item-type">{currentDayMenu.lunch.type}</span>
            </div>
          </div>

          {/* Dinner Card */}
          <div className="menu-card">
            <div className="menu-card-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Badge type="emerald">🌙 Dinner</Badge>
                  <span className="menu-item-price-tag">{formatCurrency(currentDayMenu.dinner.price)}</span>
                </div>
                <h3 className="menu-item-name" style={{ marginTop: '0.5rem' }}>
                  {currentDayMenu.dinner.name}
                </h3>
              </div>
              <span className="menu-item-time">{currentDayMenu.dinner.timings}</span>
            </div>
            <p className="menu-item-desc">{currentDayMenu.dinner.description}</p>
            <div className="menu-card-footer">
              <span className="menu-item-nutrition">✨ {currentDayMenu.dinner.nutrition}</span>
              <span className="menu-item-type">{currentDayMenu.dinner.type}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
