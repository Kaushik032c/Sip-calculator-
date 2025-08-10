# 💰 SIP Calculator

A modern, interactive SIP (Systematic Investment Plan) calculator with step-up functionality and beautiful visualizations.

## ✨ Features

- **Regular SIP Calculator**: Calculate returns on fixed monthly investments
- **Step-up SIP Option**: Increase monthly investment amount every year
- **Interactive Charts**: Visualize investment growth using Chart.js
- **Real-time Calculations**: See results update as you type
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations

## 🚀 How to Use

1. **Open `index.html`** in your web browser
2. **Enter your investment details**:
   - Monthly Investment Amount
   - Step-up Amount (optional)
   - Investment Period in Years
   - Expected Annual Return Rate
3. **Toggle Step-up SIP** on/off to compare scenarios
4. **View Results**:
   - Summary cards showing total investment, returns, and maturity amount
   - Interactive line chart showing growth over time
   - Yearly breakdown table with detailed information

## 📊 What You'll See

- **Total Investment**: Sum of all monthly investments made
- **Total Returns**: Interest earned on your investments
- **Maturity Amount**: Final value of your investment portfolio
- **Growth Chart**: Visual representation of investment vs. total value over time
- **Yearly Breakdown**: Detailed table showing year-wise performance

## 🎯 Step-up SIP Benefits

Step-up SIP allows you to increase your monthly investment amount every year, which can significantly boost your long-term returns. For example:
- Start with ₹5,000/month
- Increase by ₹500 every year
- After 10 years, you'll be investing ₹9,500/month
- This strategy helps combat inflation and increases wealth accumulation

## 🛠️ Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js for interactive visualizations
- **Responsive**: CSS Grid and Flexbox for layout
- **Fonts**: Inter font family for modern typography
- **Animations**: CSS keyframes and transitions

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🎨 Customization

You can easily customize:
- Color schemes in `styles.css`
- Chart options in `script.js`
- Input validation rules
- Number formatting (currently set for Indian Rupees)

## 📈 Formula Used

The calculator uses compound interest formula:
```
A = P × (1 + r/n)^(nt)
```
Where:
- A = Final amount
- P = Principal investment
- r = Annual interest rate
- n = Number of times interest is compounded per year (12 for monthly)
- t = Time in years

## 🔧 Future Enhancements

- Multiple investment scenarios comparison
- Export results to PDF
- More chart types (pie chart, bar chart)
- Tax implications calculator
- Goal-based investment planning

---

**Happy Investing! 💎**
