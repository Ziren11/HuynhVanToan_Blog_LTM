// Preload critical resources
document.addEventListener('DOMContentLoaded', () => {
  // Preload images
  const images = ['images/anhtoancv.jpg'];
  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
  
  // Preload audio
  const audio = new Audio('mp3/Wake Me Up.mp3');
  audio.preload = 'metadata';
});

// Script cho hiệu ứng và tương tác
document.addEventListener("DOMContentLoaded", () => {
  console.log("Trang Home đã sẵn sàng!");
  
  // Loading Screen - Optimized
  const loading = document.getElementById('loading');
  setTimeout(() => {
    loading.classList.add('hidden');
    setTimeout(() => {
      loading.style.display = 'none';
    }, 300);
  }, 1000); // Reduced from 2000ms to 1000ms

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Slide-in effect for hero text - Optimized
  const typingText = document.getElementById('typing-text');
  
  // Ensure the text starts hidden and slides in
  setTimeout(() => {
    typingText.style.transform = 'translateX(0)';
    typingText.style.opacity = '1';
  }, 500); // Reduced from 1500ms to 500ms
  
  // Remove typing cursor class if it exists
  setTimeout(() => {
    typingText.classList.remove('typing-text');
  }, 300); // Reduced from 1000ms to 300ms

  // Smooth scroll for navigation links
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

  // Parallax effect for hero section - Optimized
  let ticking = false;
  
  function updateParallax() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
      heroImage.style.transform = `translateY(${scrolled * -0.05}px)`; // Reduced intensity
    }
    ticking = false;
  }
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });

  // Intersection Observer for fade-in animations - Optimized
  const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -20px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // Stop observing after animation
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Add hover effects to interactive elements
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('mouseenter', () => {
      logo.style.transform = 'scale(1.05) rotate(2deg)';
    });
    
    logo.addEventListener('mouseleave', () => {
      logo.style.transform = 'scale(1) rotate(0deg)';
    });
  }

  // Add click ripple effect
  document.addEventListener('click', (e) => {
    // Check if target has getBoundingClientRect method
    if (!e.target || typeof e.target.getBoundingClientRect !== 'function') {
      return;
    }
    
    const ripple = document.createElement('span');
    const rect = e.target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(10, 189, 227, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
      z-index: 1000;
    `;
    
    e.target.style.position = 'relative';
    e.target.style.overflow = 'hidden';
    e.target.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });

  // Add CSS for ripple animation and fadeInOut
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
    @keyframes fadeInOut {
      0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
      20% { opacity: 1; transform: translateX(-50%) translateY(0); }
      80% { opacity: 1; transform: translateX(-50%) translateY(0); }
      100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
  `;
  document.head.appendChild(style);

  console.log("Tất cả hiệu ứng đã được khởi tạo!");
  
  // Music Player Functionality
  const audioPlayer = document.getElementById('audioPlayer');
  const playBtn = document.getElementById('playBtn');
  const progressFill = document.getElementById('progressFill');
  const currentTimeEl = document.getElementById('currentTime');
  const totalTimeEl = document.getElementById('totalTime');
  const volumeSlider = document.getElementById('volumeSlider');
  const vinylDisc = document.querySelector('.vinyl-disc');
  
  let isPlaying = false;
  let finalResortActive = false;
  
  // ULTRA optimize audio loading
  audioPlayer.preload = 'auto';
  audioPlayer.autoplay = true;
  audioPlayer.muted = false;
  audioPlayer.load();
  
  // Force load immediately
  audioPlayer.addEventListener('loadstart', () => {
    console.log('🚀 Audio load started, forcing play...');
    forceAutoPlay();
  });
  
  // Show loading state
  const showLoadingState = () => {
    playBtn.textContent = '⏳';
    playBtn.style.opacity = '0.7';
  };
  
  const hideLoadingState = () => {
    playBtn.style.opacity = '1';
  };
  
  // ULTRA FORCE auto-play with all possible techniques
  const forceAutoPlay = () => {
    console.log('🚀 ULTRA FORCE attempting auto-play...');
    showLoadingState();
    
    // Technique 0: Immediate DOM manipulation trick
    const tryDOMTrick = () => {
      return new Promise((resolve, reject) => {
        // Create invisible button and simulate click
        const fakeButton = document.createElement('button');
        fakeButton.style.display = 'none';
        fakeButton.onclick = () => {
          audioPlayer.play().then(resolve).catch(reject);
        };
        document.body.appendChild(fakeButton);
        fakeButton.click();
        document.body.removeChild(fakeButton);
      });
    };
    
    // Technique 1: Try muted first, then unmute
    const tryMutedPlay = () => {
      audioPlayer.muted = true;
      audioPlayer.volume = 0;
      
      return audioPlayer.play().then(() => {
        console.log('✅ Muted play successful, unmuting...');
        audioPlayer.muted = false;
        audioPlayer.volume = volumeSlider.value / 100;
        isPlaying = true;
        playBtn.textContent = '⏸';
        hideLoadingState();
        if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
        console.log('🎵 Music playing with sound!');
      });
    };
    
    // Technique 2: Try immediate play
    const tryImmediatePlay = () => {
      audioPlayer.muted = false;
      audioPlayer.volume = volumeSlider.value / 100;
      
      return audioPlayer.play().then(() => {
        isPlaying = true;
        playBtn.textContent = '⏸';
        hideLoadingState();
        if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
        console.log('✅ Direct auto-play successful!');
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
        playBtn.textContent = '⏸';
        hideLoadingState();
        if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
        console.log('✅ Low volume auto-play successful!');
      });
    };
    
    // Technique 4: Web Audio API bypass (with user gesture)
    const tryWebAudioBypass = () => {
      return new Promise((resolve, reject) => {
        try {
          // Skip Web Audio API for now as it requires user gesture
          console.log('Skipping Web Audio API - requires user gesture');
          reject(new Error('Web Audio API requires user gesture'));
        } catch (error) {
          reject(error);
        }
      });
    };
    
    // Technique 5: Background tab trick
    const tryBackgroundTrick = () => {
      return new Promise((resolve, reject) => {
        // Simulate background tab behavior
        document.hidden = false;
        document.visibilityState = 'visible';
        
        // Force focus
        window.focus();
        
        audioPlayer.play().then(() => {
          isPlaying = true;
          playBtn.textContent = '⏸';
          hideLoadingState();
          if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
          console.log('✅ Background trick successful!');
          resolve();
        }).catch(reject);
      });
    };
    
    // Technique 6: User gesture simulation
    const tryUserGestureSim = () => {
      return new Promise((resolve, reject) => {
        // Simulate user interaction on play button specifically
        const playButton = document.getElementById('playBtn');
        if (playButton) {
          const clickEvent = new MouseEvent('click', { 
            bubbles: true, 
            cancelable: true,
            view: window 
          });
          playButton.dispatchEvent(clickEvent);
          
          // Try play after simulated click
          setTimeout(() => {
            audioPlayer.play().then(() => {
              isPlaying = true;
              playBtn.textContent = '⏸';
              hideLoadingState();
              if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
              console.log('✅ User gesture simulation successful!');
              resolve();
            }).catch(reject);
          }, 10);
        } else {
          reject(new Error('Play button not found'));
        }
      });
    };
    
    // Technique 7: Visibility change trick
    const tryVisibilityTrick = () => {
      return new Promise((resolve, reject) => {
        // Force visibility state
        Object.defineProperty(document, 'visibilityState', {
          value: 'visible',
          writable: true
        });
        Object.defineProperty(document, 'hidden', {
          value: false,
          writable: true
        });
        
        // Dispatch visibility change event
        const visibilityEvent = new Event('visibilitychange', { bubbles: true });
        document.dispatchEvent(visibilityEvent);
        
        // Try play after visibility change
        setTimeout(() => {
          audioPlayer.play().then(() => {
            isPlaying = true;
            playBtn.textContent = '⏸';
            hideLoadingState();
            if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
            console.log('✅ Visibility trick successful!');
            resolve();
          }).catch(reject);
        }, 10);
      });
    };
    
    // Technique 8: Iframe trick
    const tryIframeTrick = () => {
      return new Promise((resolve, reject) => {
        // Create hidden iframe with audio
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = 'data:text/html,<audio autoplay loop><source src="../mp3/Wake Me Up.mp3" type="audio/mpeg"></audio>';
        document.body.appendChild(iframe);
        
        setTimeout(() => {
          document.body.removeChild(iframe);
          // Try play after iframe trick
          audioPlayer.play().then(() => {
            isPlaying = true;
            playBtn.textContent = '⏸';
            hideLoadingState();
            if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
            console.log('✅ Iframe trick successful!');
            resolve();
          }).catch(reject);
        }, 100);
      });
    };
    
    // Technique 9: Focus trick
    const tryFocusTrick = () => {
      return new Promise((resolve, reject) => {
        // Force window focus
        window.focus();
        document.body.focus();
        
        // Dispatch focus events
        const focusEvent = new Event('focus', { bubbles: true });
        window.dispatchEvent(focusEvent);
        document.dispatchEvent(focusEvent);
        
        // Try play after focus
        setTimeout(() => {
          audioPlayer.play().then(() => {
            isPlaying = true;
            playBtn.textContent = '⏸';
            hideLoadingState();
            if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
            console.log('✅ Focus trick successful!');
            resolve();
          }).catch(reject);
        }, 10);
      });
    };
    
    // Technique 10: Mouse movement simulation
    const tryMouseSimulation = () => {
      return new Promise((resolve, reject) => {
        // Simulate mouse movement
        const mouseMoveEvent = new MouseEvent('mousemove', {
          bubbles: true,
          cancelable: true,
          clientX: 100,
          clientY: 100
        });
        document.dispatchEvent(mouseMoveEvent);
        
        // Try play after mouse movement
        setTimeout(() => {
          audioPlayer.play().then(() => {
            isPlaying = true;
            playBtn.textContent = '⏸';
            hideLoadingState();
            if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
            console.log('✅ Mouse simulation successful!');
            resolve();
          }).catch(reject);
        }, 10);
      });
    };
    
    // Technique 11: Web Worker trick
    const tryWebWorkerTrick = () => {
      return new Promise((resolve, reject) => {
        try {
          // Create Web Worker to simulate user interaction
          const workerCode = `
            self.onmessage = function(e) {
              if (e.data === 'trigger') {
                self.postMessage('success');
              }
            };
          `;
          const blob = new Blob([workerCode], { type: 'application/javascript' });
          const worker = new Worker(URL.createObjectURL(blob));
          
          worker.postMessage('trigger');
          worker.onmessage = () => {
            worker.terminate();
            // Try play after worker interaction
            audioPlayer.play().then(() => {
              isPlaying = true;
              playBtn.textContent = '⏸';
              hideLoadingState();
              if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
              console.log('✅ Web Worker trick successful!');
              resolve();
            }).catch(reject);
          };
        } catch (error) {
          reject(error);
        }
      });
    };
    
    // Try ALL techniques in sequence - ULTRA FORCE
    tryDOMTrick()
      .catch(() => tryMutedPlay())
      .catch(() => tryImmediatePlay())
      .catch(() => tryLowVolumePlay())
      .catch(() => tryWebAudioBypass())
      .catch(() => tryBackgroundTrick())
      .catch(() => tryUserGestureSim())
      .catch(() => tryVisibilityTrick())
      .catch(() => tryIframeTrick())
      .catch(() => tryFocusTrick())
      .catch(() => tryMouseSimulation())
      .catch(() => tryWebWorkerTrick())
      .catch(error => {
        console.log('❌ ALL ULTRA FORCE attempts failed:', error.message);
        playBtn.textContent = '▶';
        hideLoadingState();
        
        // FINAL RESORT: Try with random delays to bypass detection
        if (!isPlaying && !finalResortActive) {
          finalResortActive = true;
          let attempts = 0;
          const maxAttempts = 100;
          
          const tryRandomPlay = () => {
            if (isPlaying) {
              finalResortActive = false;
              return;
            }
            
            attempts++;
            const randomDelay = Math.random() * 200 + 50; // 50-250ms random delay
            
            setTimeout(() => {
              audioPlayer.play().then(() => {
                finalResortActive = false;
                isPlaying = true;
                playBtn.textContent = '⏸';
                hideLoadingState();
                if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
                console.log('🎵 FINAL RESORT SUCCESS after', attempts, 'attempts!');
              }).catch(() => {
                if (attempts < maxAttempts) {
                  tryRandomPlay();
                } else {
                  finalResortActive = false;
                  console.log('❌ All final resort attempts failed');
                }
              });
            }, randomDelay);
          };
          
          tryRandomPlay();
        }
      });
  };

  // Multiple aggressive attempts for force auto-play
  audioPlayer.addEventListener('canplay', () => {
    console.log('Audio can play, force attempting auto-play...');
    forceAutoPlay();
  }, { once: true });
  
  audioPlayer.addEventListener('loadeddata', () => {
    console.log('Audio data loaded, force attempting auto-play...');
    forceAutoPlay();
  }, { once: true });
  
  // ULTRA AGGRESSIVE fallback attempts
  setTimeout(forceAutoPlay, 50);
  setTimeout(forceAutoPlay, 100);
  setTimeout(forceAutoPlay, 200);
  setTimeout(forceAutoPlay, 500);
  setTimeout(forceAutoPlay, 1000);
  setTimeout(forceAutoPlay, 2000);
  setTimeout(forceAutoPlay, 3000);
  
  // Play/Pause functionality
  playBtn.addEventListener('click', () => {
    if (isPlaying) {
      audioPlayer.pause();
      playBtn.textContent = '▶';
      if (vinylDisc) vinylDisc.style.animationPlayState = 'paused';
      isPlaying = false;
    } else {
      audioPlayer.play();
      playBtn.textContent = '⏸';
      if (vinylDisc) vinylDisc.style.animationPlayState = 'running';
      isPlaying = true;
    }
  });
  
  // Update progress bar
  audioPlayer.addEventListener('timeupdate', () => {
    const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressFill.style.width = progress + '%';
    
    // Update time display
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
  });
  
  // Click on progress bar to seek
  const progressBar = document.querySelector('.progress-bar');
  progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const clickTime = (clickX / width) * audioPlayer.duration;
    audioPlayer.currentTime = clickTime;
  });
  
  // Volume control
  volumeSlider.addEventListener('input', () => {
    audioPlayer.volume = volumeSlider.value / 100;
  });
  
  // Format time helper function
  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  // Handle audio events for better loading
  audioPlayer.addEventListener('loadstart', () => {
    console.log('Bắt đầu load nhạc...');
  });
  
  audioPlayer.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
    console.log('Metadata đã load xong');
  });
  
  audioPlayer.addEventListener('canplay', () => {
    console.log('Có thể phát nhạc');
    hideLoadingState();
  });
  
  audioPlayer.addEventListener('waiting', () => {
    console.log('Đang chờ load nhạc...');
    showLoadingState();
  });
  
  audioPlayer.addEventListener('playing', () => {
    console.log('Đang phát nhạc');
    hideLoadingState();
  });
  
  audioPlayer.addEventListener('error', (e) => {
    console.error('Lỗi load nhạc:', e);
    playBtn.textContent = '❌';
    playBtn.style.opacity = '0.7';
  });
  
  audioPlayer.addEventListener('ended', () => {
    playBtn.textContent = '▶';
    if (vinylDisc) vinylDisc.style.animationPlayState = 'paused';
    isPlaying = false;
  });
  
  // Previous/Next functionality
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      // Go back 10 seconds
      audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 10);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      // Skip forward 10 seconds
      audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + 10);
    });
  }

  // Add visual feedback for controls
  document.querySelectorAll('.control-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
      }, 150);
    });
  });
});
