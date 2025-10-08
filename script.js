const colorPicker = document.getElementById('colorPicker');
const colorInput = document.getElementById('colorInput');

// Function to calculate luminance and determine if color is light or dark
function isLightColor(color) {
    // Convert color to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    // Return true if light color (luminance > 0.5)
    return luminance > 0.5;
}

// Function to update text color based on background
function updateTextColor(bgColor) {
    const container = document.querySelector('.container');
    const h1 = document.querySelector('h1');
    const p = document.querySelector('p');
    
    if (isLightColor(bgColor)) {
        // Dark text for light backgrounds
        h1.style.color = '#2d3748';
        p.style.color = '#4a5568';
        colorInput.style.color = '#2d3748';
        container.style.background = 'rgba(255, 255, 255, 0.25)';
        container.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.1) inset';
        colorInput.style.background = 'rgba(255, 255, 255, 0.3)';
        colorInput.style.borderColor = 'rgba(0, 0, 0, 0.2)';
    } else {
        // Light text for dark backgrounds
        h1.style.color = '#ffffff';
        p.style.color = '#ffffff';
        colorInput.style.color = '#ffffff';
        container.style.background = 'rgba(255, 255, 255, 0.15)';
        container.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1) inset';
        colorInput.style.background = 'rgba(255, 255, 255, 0.2)';
        colorInput.style.borderColor = 'rgba(255, 255, 255, 0.3)';
    }
}

function changeBackgroundColor(color) {
    document.body.style.backgroundColor = color;
    updateTextColor(color);
}

colorPicker.addEventListener('input', (event) => {
    const selectedColor = event.target.value;
    changeBackgroundColor(selectedColor);
    colorInput.value = selectedColor;
});

colorInput.addEventListener('input', function () {
    const inputColor = colorInput.value;
    
    // Check if it's a valid color
    const tempDiv = document.createElement('div');
    tempDiv.style.color = inputColor;
    
    if (tempDiv.style.color !== '') {
        // Convert to hex if possible
        document.body.style.backgroundColor = inputColor;
        
        // Get computed color and update text
        const computedColor = window.getComputedStyle(document.body).backgroundColor;
        const rgbMatch = computedColor.match(/\d+/g);
        
        if (rgbMatch) {
            const hex = '#' + rgbMatch.map(x => {
                const hexValue = parseInt(x).toString(16);
                return hexValue.length === 1 ? '0' + hexValue : hexValue;
            }).join('');
            
            colorPicker.value = hex;
            updateTextColor(hex);
        }
    }
});

// Set initial color on page load
window.addEventListener('DOMContentLoaded', () => {
    const initialColor = '#667eea'; // Default color
    colorPicker.value = initialColor;
    colorInput.value = initialColor;
    changeBackgroundColor(initialColor);
});