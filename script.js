class SIPCalculator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.chart = null;
        this.chartCanvas = document.getElementById('investmentChart');
    }

    initializeElements() {
        // Input elements
        this.monthlyInvestment = document.getElementById('monthlyInvestment');
        this.investmentPeriod = document.getElementById('investmentPeriod');
        this.expectedReturn = document.getElementById('expectedReturn');
        this.stepUpToggle = document.getElementById('stepUpToggle');
        this.toggleThumb = document.getElementById('toggleThumb');
        this.stepUpAmount = document.getElementById('stepUpAmount');
        this.stepUpOptions = document.getElementById('stepUpOptions');
        this.stepUpAmountGroup = document.getElementById('stepUpAmountGroup');
        this.stepUpTypeFixed = document.querySelector('input[value="fixed"]');
        this.stepUpTypePercentage = document.querySelector('input[value="percentage"]');
        this.stepUpHelp = document.getElementById('stepUpHelp');
        this.calculateBtn = document.getElementById('calculateBtn');

        // Result elements
        this.totalInvestment = document.getElementById('totalInvestment');
        this.totalReturns = document.getElementById('totalReturns');
        this.maturityAmount = document.getElementById('maturityAmount');
        this.yearlyTableBody = document.getElementById('yearlyTableBody');
    }

    bindEvents() {
        // Input change events
        [this.monthlyInvestment, this.investmentPeriod, this.expectedReturn, this.stepUpAmount].forEach(input => {
            input.addEventListener('input', () => this.calculateSIP());
        });

        // Step-up toggle
        this.stepUpToggle.addEventListener('click', () => this.toggleStepUp());

        // Step-up type selection
        [this.stepUpTypeFixed, this.stepUpTypePercentage].forEach(radio => {
            radio.addEventListener('change', () => this.updateStepUpHelp());
        });

        // Calculate button
        this.calculateBtn.addEventListener('click', () => this.calculateSIP());
    }

    toggleStepUp() {
        console.log('Toggle clicked!');
        console.log('Current toggle element:', this.stepUpToggle);
        console.log('Current toggle thumb:', this.toggleThumb);
        
        // Check if step-up is enabled by looking for the primary color class
        const isEnabled = this.stepUpToggle.classList.contains('bg-primary-500');
        console.log('Is currently enabled:', isEnabled);
        
        if (isEnabled) {
            // Disable step-up
            console.log('Disabling step-up...');
            this.stepUpToggle.classList.remove('bg-primary-500');
            this.stepUpToggle.classList.add('bg-gray-200', 'dark:bg-gray-600');
            this.toggleThumb.classList.remove('translate-x-6');
            this.toggleThumb.classList.add('translate-x-1');
            
            this.stepUpOptions.classList.add('opacity-50', 'pointer-events-none');
            this.stepUpAmountGroup.classList.add('opacity-50', 'pointer-events-none');
            this.stepUpAmount.value = '0';
        } else {
            // Enable step-up
            console.log('Enabling step-up...');
            this.stepUpToggle.classList.add('bg-primary-500');
            this.stepUpToggle.classList.remove('bg-gray-200', 'dark:bg-gray-600');
            this.toggleThumb.classList.add('translate-x-6');
            this.toggleThumb.classList.remove('translate-x-1');
            
            this.stepUpOptions.classList.remove('opacity-50', 'pointer-events-none');
            this.stepUpAmountGroup.classList.remove('opacity-50', 'pointer-events-none');
        }
        
        console.log('Toggle classes after change:', this.stepUpToggle.classList.toString());
        console.log('Thumb classes after change:', this.toggleThumb.classList.toString());
        
        this.calculateSIP();
    }

    updateStepUpHelp() {
        const isPercentage = this.stepUpTypePercentage.checked;
        
        if (isPercentage) {
            this.stepUpHelp.textContent = 'Increase monthly investment by this percentage every year';
            this.stepUpAmount.min = '0';
            this.stepUpAmount.max = '100';
            this.stepUpAmount.step = '0.1';
            this.stepUpAmount.value = '10';
        } else {
            this.stepUpHelp.textContent = 'Increase monthly investment by this amount every year';
            this.stepUpAmount.min = '0';
            this.stepUpAmount.max = '100000';
            this.stepUpAmount.step = '100';
            this.stepUpAmount.value = '500';
        }
        
        this.calculateSIP();
    }

    calculateSIP() {
        const monthlyInvestment = parseFloat(this.monthlyInvestment.value);
        const years = parseInt(this.investmentPeriod.value);
        const annualReturn = parseFloat(this.expectedReturn.value);
        const stepUpAmount = parseFloat(this.stepUpAmount.value);
        // Check if step-up is enabled by looking for the primary color class
        const isStepUpEnabled = this.stepUpToggle.classList.contains('bg-primary-500');
        const isPercentage = this.stepUpTypePercentage.checked;

        if (!monthlyInvestment || !years || !annualReturn) {
            return;
        }

        const results = this.calculateSIPReturns(monthlyInvestment, stepUpAmount, years, annualReturn, isStepUpEnabled, isPercentage);
        this.updateResults(results);
        this.updateChart(results);
        this.updateYearlyTable(results);
    }

    calculateSIPReturns(monthlyInvestment, stepUpAmount, years, annualReturn, isStepUpEnabled, isPercentage) {
        const monthlyReturn = annualReturn / 100 / 12;
        const results = {
            years: [],
            investments: [],
            returns: [],
            totalValues: [],
            yearlyData: []
        };

        let totalInvestment = 0;
        let totalValue = 0;
        let currentMonthlyInvestment = monthlyInvestment;

        for (let year = 1; year <= years; year++) {
            let yearInvestment = 0;
            
            for (let month = 1; month <= 12; month++) {
                yearInvestment += currentMonthlyInvestment;
                totalValue = (totalValue + currentMonthlyInvestment) * (1 + monthlyReturn);
            }

            if (isStepUpEnabled && stepUpAmount > 0 && year < years) {
                if (isPercentage) {
                    const percentageIncrease = stepUpAmount / 100;
                    currentMonthlyInvestment = currentMonthlyInvestment * (1 + percentageIncrease);
                } else {
                    currentMonthlyInvestment += stepUpAmount;
                }
            }

            totalInvestment += yearInvestment;
            const yearReturns = totalValue - totalInvestment;

            results.years.push(year);
            results.investments.push(totalInvestment);
            results.returns.push(yearReturns);
            results.totalValues.push(totalValue);
            results.yearlyData.push({
                year,
                investment: yearInvestment,
                returns: yearReturns,
                totalValue,
                monthlyInvestment: currentMonthlyInvestment
            });
        }

        return results;
    }

    updateResults(results) {
        if (results.totalValues.length > 0) {
            const finalInvestment = results.investments[results.investments.length - 1];
            const finalReturns = results.returns[results.returns.length - 1];
            const finalValue = results.totalValues[results.totalValues.length - 1];

            this.totalInvestment.textContent = this.formatCurrency(finalInvestment);
            this.totalReturns.textContent = this.formatCurrency(finalReturns);
            this.maturityAmount.textContent = this.formatCurrency(finalValue);
        }
    }

    updateChart(results) {
        if (this.chart) {
            this.chart.destroy();
        }

        if (!results || !results.years || results.years.length === 0) {
            return;
        }

        const ctx = this.chartCanvas.getContext('2d');
        const isMobile = window.innerWidth <= 768;
        
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: results.years.map(year => `Year ${year}`),
                datasets: [
                    {
                        label: 'Total Investment',
                        data: results.investments,
                        backgroundColor: 'rgba(102, 126, 234, 0.9)',
                        borderColor: '#667eea',
                        borderWidth: isMobile ? 1 : 2,
                        borderRadius: isMobile ? 2 : 4,
                        categoryPercentage: isMobile ? 0.8 : 0.6,
                        barPercentage: isMobile ? 0.9 : 0.8
                    },
                    {
                        label: 'Total Value',
                        data: results.totalValues,
                        backgroundColor: 'rgba(16, 185, 129, 0.9)',
                        borderColor: '#10b981',
                        borderWidth: isMobile ? 1 : 2,
                        borderRadius: isMobile ? 2 : 4,
                        categoryPercentage: isMobile ? 0.8 : 0.6,
                        barPercentage: isMobile ? 0.9 : 0.8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: isMobile ? 500 : 1000
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Investment Growth Over Time',
                        font: { size: isMobile ? 16 : 18, weight: '600' },
                        color: document.body.classList.contains('dark-theme') ? '#e2e8f0' : '#374151'
                    },
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: isMobile ? 20 : 25,
                            font: { size: isMobile ? 12 : 13, weight: '500' },
                            color: document.body.classList.contains('dark-theme') ? '#cbd5e1' : '#374151'
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: '#667eea',
                        borderWidth: 2,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                const label = context.dataset.label || '';
                                const value = context.parsed.y;
                                return `${label}: ₹${value.toLocaleString('en-IN')}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        type: 'category',
                        title: {
                            display: true,
                            text: 'Investment Period (Years)',
                            font: { size: isMobile ? 13 : 14, weight: '600' },
                            color: document.body.classList.contains('dark-theme') ? '#e2e8f0' : '#374151'
                        },
                        grid: { display: false },
                        ticks: {
                            maxRotation: 0,
                            autoSkip: true,
                            font: { size: isMobile ? 10 : 11 },
                            maxTicksLimit: isMobile ? 8 : 12,
                            color: document.body.classList.contains('dark-theme') ? '#cbd5e1' : '#374151'
                        }
                    },
                    y: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'Amount (₹)',
                            font: { size: isMobile ? 13 : 14, weight: '600' },
                            color: document.body.classList.contains('dark-theme') ? '#e2e8f0' : '#374151'
                        },
                        grid: {
                            color: document.body.classList.contains('dark-theme') ? '#475569' : '#e2e8f0',
                            lineWidth: 1
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString('en-IN');
                            },
                            font: { size: isMobile ? 10 : 11 },
                            padding: 6,
                            maxTicksLimit: isMobile ? 6 : 8,
                            color: document.body.classList.contains('dark-theme') ? '#cbd5e1' : '#374151'
                        }
                    }
                },
                interaction: {
                    mode: 'index',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }

    updateYearlyTable(results) {
        this.yearlyTableBody.innerHTML = '';
        
        results.yearlyData.forEach(data => {
            const row = document.createElement('tr');
            row.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200';
            
            row.innerHTML = `
                <td class="px-4 py-3 text-sm text-gray-900 dark:text-white font-medium">${data.year}</td>
                <td class="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">${this.formatCurrency(data.investment)}</td>
                <td class="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">${this.formatCurrency(data.returns)}</td>
                <td class="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">${this.formatCurrency(data.totalValue)}</td>
                <td class="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">${this.formatCurrency(data.monthlyInvestment)}</td>
            `;
            
            this.yearlyTableBody.appendChild(row);
        });
    }

    formatCurrency(amount) {
        if (amount >= 10000000) {
            return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
        } else if (amount >= 100000) {
            return '₹' + (amount / 100000).toFixed(2) + ' L';
        } else if (amount >= 1000) {
            return '₹' + (amount / 1000).toFixed(2) + ' K';
        } else {
            return '₹' + amount.toFixed(2);
        }
    }
}

// Theme toggler functionality
document.addEventListener('DOMContentLoaded', () => {
    // Initialize calculator and store globally for theme updates
    window.sipCalculator = new SIPCalculator();
    
    // Theme toggle elements
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        // Update theme toggle button appearance for dark theme
        if (themeToggle) {
            themeToggle.classList.add('dark:from-yellow-500', 'dark:to-orange-500');
        }
    }
    
    // Theme toggle handler
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            console.log('Theme toggle clicked!'); // Debug log
            
            if (body.classList.contains('dark-theme')) {
                // Switch to light theme
                body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
                
                // Update theme toggle button appearance
                themeToggle.classList.remove('dark:from-yellow-500', 'dark:to-orange-500');
                themeToggle.classList.add('from-secondary-500', 'to-secondary-600');
                
                console.log('Switched to light theme');
            } else {
                // Switch to dark theme
                body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
                
                // Update theme toggle button appearance
                themeToggle.classList.add('dark:from-yellow-500', 'dark:to-orange-500');
                themeToggle.classList.remove('from-secondary-500', 'to-secondary-600');
                
                console.log('Switched to dark theme');
            }
            
            // Force chart update to apply new theme colors
            if (window.sipCalculator && window.sipCalculator.chart) {
                window.sipCalculator.chart.update();
            }
        });
        
        console.log('Theme toggle event listener added successfully');
    } else {
        console.error('Theme toggle button not found!');
    }
    
    // Initial calculation
    setTimeout(() => {
        document.querySelector('#calculateBtn').click();
    }, 100);
});
