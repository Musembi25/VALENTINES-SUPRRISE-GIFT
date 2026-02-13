/**
 * Modern Valentine Surprise Web App
 * Script for interactive features and animations
 */

// DOM Elements
const splashScreen = document.getElementById('splashScreen');
const mainContent = document.getElementById('mainContent');
const revealButton = document.getElementById('revealButton');
const messageCard = document.getElementById('messageCard');
const typedMessage = document.getElementById('typedMessage');
const signatureButton = document.getElementById('signatureButton');
const finalMessage = document.getElementById('finalMessage');
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

// Romantic message from Musembi to Domitilah
const romanticMessage = `My dearest Domitilah,

From the moment our paths intertwined, my world has been painted with colors I never knew existed. Your presence in my life is the greatest gift I could ever receive.

I cherish the way your laughter fills a room, the depth of your kindness that touches everyone around you, and the strength of your spirit that inspires me daily. You are not just my love; you are my sanctuary, my inspiration, and my greatest adventure.

With you, I've discovered a love that is both gentle and fierce, calming yet exhilarating. It's in the quiet moments we share and in the dreams we build together. You've shown me what it means to love without conditions and to be loved in return with such pure intensity.

I promise to stand by your side through all seasons of life, to celebrate your joys as if they were my own, to hold you through challenges, and to nurture the beautiful connection we share. My commitment to you is unwavering, my gratitude endless.

You are the melody in my silence, the light in my darkness, and the answer to prayers I didn't even know how to utter. Today and every day, I choose you, I cherish you, I love you so much.
 ❤️

With every beat of my heart,
Your lover, Musembi`;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Simulate splash screen loading
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        mainContent.style.opacity = '1';
    }, 2000);
    
    // Create floating particles
    createParticles();
    
    // Set up event listeners
    setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
    // Reveal button click
    revealButton.addEventListener('click', revealMessage);
    
    // Signature button click
    signatureButton.addEventListener('click', showFinalMessage);
    
    // Add hover effect to main button
    revealButton.addEventListener('mouseenter', () => {
        revealButton.style.animation = 'pulse 1.5s infinite, glow 2s infinite';
    });
    
    revealButton.addEventListener('mouseleave', () => {
        revealButton.style.animation = 'glow 2s infinite';
    });
}

// Initialize Valentine's Day countdown
function initializeCountdown() {
    function updateCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        
        // Set Valentine's Day to February 14 of the current or next year
        let valentineDate = new Date(currentYear, 1, 14); // February is month 1 (0-indexed)
        
        // If Valentine's Day has already passed this year, use next year's
        if (now > valentineDate) {
            valentineDate = new Date(currentYear + 1, 1, 14);
        }
        
        const timeDifference = valentineDate - now;
        
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
        
        // Update display
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        // Add animation to changing numbers
        animateCountdownChange(daysElement, days);
        animateCountdownChange(hoursElement, hours);
        animateCountdownChange(minutesElement, minutes);
        animateCountdownChange(secondsElement, seconds);
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Animate countdown number changes
function animateCountdownChange(element, newValue) {
    if (element.textContent !== newValue.toString().padStart(2, '0')) {
        element.style.transform = 'scale(1.2)';
        element.style.color = '#ff4081';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.color = '#ffffff';
        }, 300);
    }
}

// Create floating particles in background
function createParticles() {
    const particlesContainer = document.querySelector('.particles-container');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 4 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = Math.random() * 10 + 10;
        const color = Math.random() > 0.5 ? 'rgba(100, 181, 246, 0.6)' : 'rgba(77, 182, 172, 0.6)';
        
        // Apply styles
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            box-shadow: 0 0 10px ${color};
            animation: floatParticle ${duration}s linear ${delay}s infinite;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 0.8;
            }
            90% {
                opacity: 0.8;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 100}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Reveal the romantic message with typing effect
function revealMessage() {
    // Hide the reveal button with animation
    revealButton.style.opacity = '0';
    revealButton.style.transform = 'translateY(20px)';
    setTimeout(() => {
        revealButton.style.display = 'none';
    }, 500);
    
    // Show the message card with animation
    messageCard.classList.remove('hidden');
    setTimeout(() => {
        messageCard.classList.add('visible');
        
        // Start typing effect after card appears
        setTimeout(startTypingEffect, 500);
    }, 100);
}

// Create typing effect for the message
function startTypingEffect() {
    let index = 0;
    const speed = 30; // Typing speed in milliseconds
    
    function typeWriter() {
        if (index < romanticMessage.length) {
            // Add next character
            typedMessage.textContent += romanticMessage.charAt(index);
            index++;
            
            // Scroll to keep text in view
            typedMessage.parentElement.scrollTop = typedMessage.parentElement.scrollHeight;
            
            // Continue typing
            setTimeout(typeWriter, speed);
        } else {
            // Typing complete - show signature button
            signatureButton.style.opacity = '0';
            signatureButton.style.display = 'flex';
            
            setTimeout(() => {
                signatureButton.style.opacity = '1';
                signatureButton.style.transform = 'translateY(0)';
            }, 100);
        }
    }
    
    // Clear any existing text and start typing
    typedMessage.textContent = '';
    typeWriter();
}

// Show final message with animation
function showFinalMessage() {
    // Animate signature button click
    signatureButton.style.transform = 'scale(1.1) rotate(5deg)';
    signatureButton.style.boxShadow = '0 0 30px rgba(255, 64, 129, 0.8)';
    
    // Create burst animation from button
    createButtonBurst();
    
    setTimeout(() => {
        // Hide message card with animation
        messageCard.style.transform = 'translateY(-20px)';
        messageCard.style.opacity = '0';
        
        setTimeout(() => {
            messageCard.classList.remove('visible');
            messageCard.classList.add('hidden');
            
            // Show final message with animation
            finalMessage.classList.remove('hidden');
            
            setTimeout(() => {
                finalMessage.classList.add('visible');
                
                // Add floating hearts animation
                createFloatingHearts();
                
                // Create confetti effect
                createConfetti();
                
                // Add sparkle effects
                createSparkles();
                
                // Scroll to final message
                finalMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }, 500);
    }, 300);
}

// Create burst animation from the signature button
function createButtonBurst() {
    const buttonRect = signatureButton.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        const angle = (i / 12) * Math.PI * 2;
        const distance = 100;
        
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 10px;
            height: 10px;
            background: #ff4081;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: burstParticle 0.8s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 800);
    }
}

// Create confetti effect
function createConfetti() {
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 2 + 2;
        const delay = Math.random() * 0.5;
        const color = ['#ff4081', '#1e88e5', '#2E8B57', '#ffd700'][Math.floor(Math.random() * 4)];
        const size = Math.random() * 8 + 4;
        
        confetti.style.cssText = `
            position: fixed;
            left: ${startX}px;
            top: -20px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            pointer-events: none;
            z-index: 1000;
            animation: confettiFall ${duration}s linear ${delay}s forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000);
    }
}

// Create sparkle effects
function createSparkles() {
    const finalContent = document.querySelector('.final-content');
    const sparkleCount = 20;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        const duration = Math.random() * 1.5 + 1;
        const delay = Math.random() * 0.5;
        
        sparkle.style.cssText = `
            position: absolute;
            left: ${randomX}%;
            top: ${randomY}%;
            font-size: 20px;
            opacity: 0;
            z-index: -1;
            animation: sparkleAnim ${duration}s ease-in-out ${delay}s forwards;
        `;
        
        finalContent.appendChild(sparkle);
    }
}

// Create floating hearts animation for final message
function createFloatingHearts() {
    const finalContent = document.querySelector('.final-content');
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        
        // Random properties
        const size = Math.random() * 20 + 10;
        const startX = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 2;
        const color = i % 3 === 0 ? '#ff4081' : (i % 3 === 1 ? '#1e88e5' : '#2E8B57');
        
        // Apply styles
        heart.style.cssText = `
            position: absolute;
            font-size: ${size}px;
            color: ${color};
            left: ${startX}%;
            bottom: -20px;
            opacity: 0;
            z-index: -1;
            animation: floatHeartUp ${duration}s ease ${delay}s forwards;
        `;
        
        finalContent.appendChild(heart);
    }
    
    // Add CSS for heart animation
    if (!document.querySelector('#heartAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartAnimation';
        style.textContent = `
            @keyframes floatHeartUp {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0.8;
                }
                100% {
                    transform: translateY(-100px) rotate(20deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Register service worker for PWA functionality
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('service-worker.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful');
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
}

// Call service worker registration
registerServiceWorker();