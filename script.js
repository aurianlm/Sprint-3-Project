// Shared JavaScript for the AI Sports website (Sprint #2 + Sprint #3).

document.addEventListener('DOMContentLoaded', function () {

    // --- SPRINT #2 INITIALIZATIONS ---
    var sidenavElements = document.querySelectorAll('.sidenav');
    M.Sidenav.init(sidenavElements);

    var sliderElements = document.querySelectorAll('.slider');
    M.Slider.init(sliderElements, {
        indicators: true,
        interval: 4000,
        height: 400,
        duration: 500
    });

    var collapsibleElements = document.querySelectorAll('.collapsible');
    M.Collapsible.init(collapsibleElements);

    var tabElements = document.querySelectorAll('.tabs');
    M.Tabs.init(tabElements);

    var modalElements = document.querySelectorAll('.modal');
    M.Modal.init(modalElements);

    var selectElements = document.querySelectorAll('select');
    M.FormSelect.init(selectElements);

    // --- SPRINT #3 NEW FEATURE #1: Materialize ScrollSpy (index.html) ---
    var scrollSpyElements = document.querySelectorAll('.scrollspy');
    M.ScrollSpy.init(scrollSpyElements, {
        scrollOffset: 100
    });

    // --- SPRINT #3 NEW FEATURE #2: Materialize Tooltips (information.html) ---
    var tooltipElements = document.querySelectorAll('.tooltipped');
    M.Tooltip.init(tooltipElements);

    // --- SPRINT #3 NEW FEATURE #3: Materialize Carousel (AboutUs.html) ---
    var carouselElements = document.querySelectorAll('.carousel');
    M.Carousel.init(carouselElements);

    // --- SPRINT #3 REQUIREMENT 01: Input-Process-Output JavaScript Program ---
    var analyzeBtn = document.getElementById('calculate-load-btn');

    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function () {
            // 1. INPUT: Collect 4 user inputs from dropdowns and text boxes
            var sportMultiplier = parseFloat(document.getElementById('sport-type').value);
            var weeklyHours = parseFloat(document.getElementById('training-hours').value);
            var intensityLevel = parseInt(document.getElementById('intensity-level').value, 10);
            var sleepHours = parseFloat(document.getElementById('sleep-hours').value);

            // Output text boxes
            var scoreBox = document.getElementById('output-score');
            var riskBox = document.getElementById('output-risk');
            var adviceBox = document.getElementById('output-advice');

            // Validation conditional
            if (isNaN(weeklyHours) || weeklyHours <= 0 || isNaN(sleepHours) || sleepHours <= 0) {
                scoreBox.value = "Invalid Input";
                riskBox.value = "Check Numbers";
                adviceBox.value = "Enter valid positive hours for training and sleep.";
                return;
            }

            // 2. PROCESS: Variables, Loop (7-day cumulative fatigue simulation), & Conditionals
            var dailyBaseLoad = (weeklyHours / 7) * intensityLevel * sportMultiplier * 15;
            var cumulativeLoad = 0;
            var recoveryFactor = 1.0;

            // Conditional adjustment based on sleep recovery
            if (sleepHours < 6.5) {
                recoveryFactor = 1.25; // Poor sleep compounds daily fatigue by 25%
            } else if (sleepHours >= 8.0) {
                recoveryFactor = 0.85; // Optimal sleep reduces fatigue accumulation by 15%
            } else {
                recoveryFactor = 1.0;  // Standard recovery
            }

            // Loop through 7 days of the training week to accumulate progressive fatigue
            for (var day = 1; day <= 7; day++) {
                var dayFatigueMultiplier = 1 + ((day - 1) * 0.04); // Fatigue builds across consecutive days
                cumulativeLoad += dailyBaseLoad * dayFatigueMultiplier * recoveryFactor;
            }

            var finalScore = Math.round(cumulativeLoad);
            var riskLevel = "";
            var recommendation = "";

            // Conditional classification for risk level and coaching advice
            if (finalScore < 220) {
                riskLevel = "LOW RISK (" + finalScore + " pts)";
                recommendation = "Safe to increase sprint or strength volume.";
            } else if (finalScore <= 380) {
                riskLevel = "MODERATE RISK (" + finalScore + " pts)";
                recommendation = "Optimal zone; maintain current recovery routine.";
            } else {
                riskLevel = "HIGH RISK (" + finalScore + " pts)";
                recommendation = "Schedule active rest day & prioritize 8+ hrs sleep.";
            }

            // 3. OUTPUT: Display results in the designated text boxes
            scoreBox.value = finalScore + " AI Load Units";
            riskBox.value = riskLevel;
            adviceBox.value = recommendation;
        });
    }

});