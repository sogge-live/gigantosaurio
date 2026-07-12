document.addEventListener('DOMContentLoaded', () => {
    // Add simple hover effect on the product image to make it dynamic
    const productFrame = document.querySelector('.product-frame');
    
    if (productFrame) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            productFrame.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        // Reset transform on mouse leave window
        document.addEventListener('mouseleave', () => {
            productFrame.style.transform = `rotateY(0deg) rotateX(0deg)`;
        });
    }
});
