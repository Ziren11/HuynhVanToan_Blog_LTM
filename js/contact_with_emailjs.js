// Contact Page JavaScript - Version with EmailJS Integration
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen
    const loading = document.getElementById('loading');
    if (loading) {
        setTimeout(() => {
            loading.classList.add('hidden');
        }, 1000);
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Form handling
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.querySelector('.submit-btn');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Form validation and submission
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name').trim();
        const email = formData.get('email').trim();
        const subject = formData.get('subject').trim();
        const message = formData.get('message').trim();
        
        // Validate form
        let isValid = true;
        
        if (!name) {
            showError('nameError', 'Please enter your full name');
            isValid = false;
        } else if (name.length < 2) {
            showError('nameError', 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        if (!email) {
            showError('emailError', 'Please enter your email address');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        if (!subject) {
            showError('subjectError', 'Please enter a subject');
            isValid = false;
        } else if (subject.length < 3) {
            showError('subjectError', 'Subject must be at least 3 characters long');
            isValid = false;
        }
        
        if (!message) {
            showError('messageError', 'Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        if (isValid) {
            submitForm(name, email, subject, message);
        }
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show error message
    function showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        const formGroup = errorElement.closest('.form-group');
        
        if (errorElement && formGroup) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
            formGroup.classList.add('error');
        }
    }

    // Clear all errors
    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const formGroups = document.querySelectorAll('.form-group');
        
        errorElements.forEach(error => {
            error.classList.remove('show');
            error.textContent = '';
        });
        
        formGroups.forEach(group => {
            group.classList.remove('error');
        });
    }

    // Submit form with EmailJS integration
    function submitForm(name, email, subject, message) {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Check if EmailJS is available and configured
        if (typeof emailjs !== 'undefined' && 
            window.emailjsConfig && 
            window.emailjsConfig.publicKey && 
            window.emailjsConfig.serviceId && 
            window.emailjsConfig.templateId) {
            
            // Initialize EmailJS with config
            emailjs.init(window.emailjsConfig.publicKey);
            
            // EmailJS template parameters
            const templateParams = {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message,
                to_email: 'huynhvantoan2k4@gmail.com',
                reply_to: email,
                date: new Date().toLocaleString('vi-VN')
            };
            
            // Send email using EmailJS
            emailjs.send(window.emailjsConfig.serviceId, window.emailjsConfig.templateId, templateParams)
                .then(function(response) {
                    console.log('Email sent successfully!', response.status, response.text);
                    showSuccessMessage();
                }, function(error) {
                    console.error('Failed to send email:', error);
                    showFallbackSuccess();
                });
        } else {
            // Fallback: Show success message without actually sending email
            console.log('EmailJS not configured, showing fallback success message');
            showFallbackSuccess();
        }
    }

    // Show success message
    function showSuccessMessage() {
        // Hide form and show success message
        contactForm.style.display = 'none';
        successMessage.classList.add('show');
        
        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Scroll to success message
        successMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Log success
        console.log('Form submitted successfully via EmailJS');
    }

    // Show fallback success message (for demo purposes)
    function showFallbackSuccess() {
        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success message anyway (for demo)
        contactForm.style.display = 'none';
        successMessage.classList.add('show');
        successMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Log fallback
        console.log('Form submitted (fallback mode - EmailJS not configured)');
        
        // Optional: Show a notice that this is demo mode
        const notice = document.createElement('div');
        notice.style.cssText = `
            background: #fef3cd;
            color: #856404;
            padding: 10px;
            border-radius: 5px;
            margin-top: 10px;
            font-size: 14px;
            text-align: center;
        `;
        notice.textContent = 'Demo mode: EmailJS chưa được cấu hình. Vui lòng thiết lập EmailJS để gửi email thật.';
        successMessage.appendChild(notice);
    }

    // Music Player functionality
    const audioPlayer = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('playBtn');
    const progressFill = document.getElementById('progressFill');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const volumeSlider = document.getElementById('volumeSlider');
    const vinylDisc = document.querySelector('.vinyl-disc');

    let isPlaying = false;

    if (audioPlayer && playBtn) {
        // Force auto-play with multiple techniques
        const forceAutoPlay = () => {
            console.log('🚀 Contact page: Force attempting auto-play...');
            
            // Technique 1: Try muted first, then unmute
            const tryMutedPlay = () => {
                audioPlayer.muted = true;
                audioPlayer.volume = 0;
                
                return audioPlayer.play().then(() => {
                    console.log('✅ Contact page: Muted play successful, unmuting...');
                    audioPlayer.muted = false;
                    audioPlayer.volume = volumeSlider.value / 100;
                    isPlaying = true;
                    playBtn.innerHTML = '⏸';
                    if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
                    console.log('🎵 Contact page: Music playing with sound!');
                });
            };
            
            // Technique 2: Try immediate play
            const tryImmediatePlay = () => {
                audioPlayer.muted = false;
                audioPlayer.volume = volumeSlider.value / 100;
                
                return audioPlayer.play().then(() => {
                    isPlaying = true;
                    playBtn.innerHTML = '⏸';
                    if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
                    console.log('✅ Contact page: Direct auto-play successful!');
                });
            };
            
            // Technique 3: Try with very low volume first
            const tryLowVolumePlay = () => {
                audioPlayer.volume = 0.01;
                
                return audioPlayer.play().then(() => {
                    setTimeout(() => {
                        audioPlayer.volume = volumeSlider.value / 100;
                    }, 100);
                    isPlaying = true;
                    playBtn.innerHTML = '⏸';
                    if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
                    console.log('✅ Contact page: Low volume auto-play successful!');
                });
            };
            
            // Technique 4: Web Audio API bypass
            const tryWebAudioBypass = () => {
                return new Promise((resolve, reject) => {
                    try {
                        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                        const source = audioContext.createMediaElementSource(audioPlayer);
                        const gainNode = audioContext.createGain();
                        
                        source.connect(gainNode);
                        gainNode.connect(audioContext.destination);
                        
                        // Resume context if suspended
                        if (audioContext.state === 'suspended') {
                            audioContext.resume();
                        }
                        
                        audioPlayer.play().then(() => {
                            isPlaying = true;
                            playBtn.innerHTML = '⏸';
                            if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
                            console.log('✅ Contact page: Web Audio API bypass successful!');
                            resolve();
                        }).catch(reject);
                    } catch (error) {
                        reject(error);
                    }
                });
            };
            
            // Try all techniques in sequence
            tryMutedPlay()
                .catch(() => tryImmediatePlay())
                .catch(() => tryLowVolumePlay())
                .catch(() => tryWebAudioBypass())
                .catch(error => {
                    console.log('❌ Contact page: All auto-play attempts failed:', error.message);
                    playBtn.innerHTML = '▶';
                    
                    // Last resort: try again immediately
                    setTimeout(() => {
                        audioPlayer.play().catch(() => {
                            console.log('Contact page: Final attempt failed, user interaction required');
                        });
                    }, 50);
                });
        };

        // Multiple aggressive attempts for force auto-play
        audioPlayer.addEventListener('canplay', () => {
            console.log('Contact page: Audio can play, force attempting auto-play...');
            forceAutoPlay();
        }, { once: true });
        
        audioPlayer.addEventListener('loadeddata', () => {
            console.log('Contact page: Audio data loaded, force attempting auto-play...');
            forceAutoPlay();
        }, { once: true });
        
        // Aggressive fallback attempts
        setTimeout(forceAutoPlay, 100);
        setTimeout(forceAutoPlay, 300);
        setTimeout(forceAutoPlay, 800);
        setTimeout(forceAutoPlay, 1500);

        // Play/Pause functionality
        playBtn.addEventListener('click', togglePlayPause);
        
        // Progress bar functionality
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => {
                const rect = progressBar.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const percentage = clickX / rect.width;
                const newTime = percentage * audioPlayer.duration;
                audioPlayer.currentTime = newTime;
            });
        }
        
        // Volume control
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                audioPlayer.volume = e.target.value / 100;
            });
        }
        
        // Update progress bar
        audioPlayer.addEventListener('timeupdate', updateProgress);
        
        // Update time display
        audioPlayer.addEventListener('loadedmetadata', updateTimeDisplay);
        audioPlayer.addEventListener('timeupdate', updateTimeDisplay);
        
        // Vinyl animation control
        audioPlayer.addEventListener('play', () => {
            if (vinylDisc) {
                vinylDisc.style.animationPlayState = 'running';
            }
        });
        
        audioPlayer.addEventListener('pause', () => {
            if (vinylDisc) {
                vinylDisc.style.animationPlayState = 'paused';
            }
        });
    }

    function togglePlayPause() {
        if (isPlaying) {
            audioPlayer.pause();
            playBtn.innerHTML = '▶';
            isPlaying = false;
            if (vinylDisc) vinylDisc.style.animationPlayState = 'paused';
        } else {
            audioPlayer.play();
            playBtn.innerHTML = '⏸';
            isPlaying = true;
            if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
        }
    }

    function updateProgress() {
        if (audioPlayer.duration) {
            const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressFill.style.width = `${progress}%`;
        }
    }

    function updateTimeDisplay() {
        if (audioPlayer.duration) {
            const currentMinutes = Math.floor(audioPlayer.currentTime / 60);
            const currentSeconds = Math.floor(audioPlayer.currentTime % 60);
            const totalMinutes = Math.floor(audioPlayer.duration / 60);
            const totalSeconds = Math.floor(audioPlayer.duration % 60);
            
            currentTimeEl.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
            totalTimeEl.textContent = `${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}`;
        }
    }

    // Smooth scrolling for anchor links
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

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Form input animations
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });

    // Social links hover effects
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Contact info cards hover effects
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Response info items hover effects
    const responseItems = document.querySelectorAll('.response-item');
    responseItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Space bar to play/pause music
        if (e.code === 'Space' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            if (audioPlayer) {
                togglePlayPause();
            }
        }
        
        // Escape to close any open modals or reset form
        if (e.code === 'Escape') {
            if (successMessage.classList.contains('show')) {
                // Reset form
                contactForm.style.display = 'block';
                successMessage.classList.remove('show');
                contactForm.reset();
                clearErrors();
            }
        }
    });

    // Add form reset functionality
    const resetForm = () => {
        contactForm.reset();
        clearErrors();
        contactForm.style.display = 'block';
        successMessage.classList.remove('show');
    };

    // Add click handler to success message to reset form
    if (successMessage) {
        successMessage.addEventListener('click', resetForm);
    }

    // Preload audio for better user experience
    if (audioPlayer) {
        audioPlayer.preload = 'metadata';
    }

    // Add error handling for audio
    if (audioPlayer) {
        audioPlayer.addEventListener('error', function(e) {
            console.warn('Audio loading error:', e);
            // Hide music player if audio fails to load
            const musicPlayerSection = document.querySelector('.music-player-section');
            if (musicPlayerSection) {
                musicPlayerSection.style.display = 'none';
            }
        });
    }

    // Add loading states for better UX
    const addLoadingState = (element, text = 'Loading...') => {
        const originalText = element.textContent;
        element.textContent = text;
        element.disabled = true;
        
        return () => {
            element.textContent = originalText;
            element.disabled = false;
        };
    };

    // Initialize tooltips for social links
    const socialLinksWithTooltips = document.querySelectorAll('.social-link[title]');
    socialLinksWithTooltips.forEach(link => {
        link.addEventListener('mouseenter', function() {
            // Add custom tooltip if needed
            this.style.position = 'relative';
        });
    });

    // Add CSS for fadeInOut animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
            20% { opacity: 1; transform: translateX(-50%) translateY(0); }
            80% { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        }
    `;
    document.head.appendChild(style);

    console.log('Contact page JavaScript loaded successfully!');
});

// EmailJS Configuration - Thêm vào cuối file hoặc trong HTML
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',      // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',      // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID'     // Thay bằng Template ID của bạn
};
