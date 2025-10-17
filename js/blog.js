// Blog JavaScript functionality
// @ts-nocheck
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen
    const loading = document.getElementById('loading');
    setTimeout(() => {
        loading.classList.add('hidden');
    }, 1000);

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogPosts = document.querySelectorAll('.blog-post');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            let visiblePostsCount = 0;

            blogPosts.forEach(post => {
                const categories = post.getAttribute('data-category').split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    post.style.display = 'block';
                    post.style.animation = 'fadeInUp 0.5s ease-out';
                    visiblePostsCount++;
                } else {
                    post.style.display = 'none';
                }
            });

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};            // Thêm class single-post nếu chỉ có 1 bài hiển thị
            const blogGrid = document.querySelector('.blog-grid');
            if (visiblePostsCount === 1) {
                blogGrid.classList.add('single-post');
            } else {
                blogGrid.classList.remove('single-post');
            }
        });
    });

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};    // Newsletter form with EmailJS integration
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterBtn = document.querySelector('.newsletter-btn');
    const newsletterSuccess = document.getElementById('newsletterSuccess');
    const newsletterError = document.getElementById('newsletterError');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    function handleNewsletterSubmit(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearNewsletterErrors();
        
        const email = document.getElementById('newsletterEmail').value.trim();
        
        // Validate email
        if (!email) {
            showNewsletterError('Vui lòng nhập email của bạn');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNewsletterError('Vui lòng nhập email hợp lệ');
            return;
        }
        
        // Show loading state
        newsletterBtn.classList.add('loading');
        newsletterBtn.disabled = true;
        
        // Check if EmailJS is available and configured
        if (typeof emailjs !== 'undefined' && 
            window.emailjsConfig && 
            window.emailjsConfig.publicKey && 
            window.emailjsConfig.serviceId && 
            window.emailjsConfig.newsletterTemplateId) {
            
            // Initialize EmailJS
            emailjs.init(window.emailjsConfig.publicKey);
            
            // EmailJS template parameters for newsletter subscription
            const templateParams = {
                subscriber_email: email,
                subscription_date: new Date().toLocaleString('vi-VN'),
                blog_url: window.location.origin + '/blog.html',
                unsubscribe_url: window.location.origin + '/unsubscribe.html?email=' + encodeURIComponent(email)
            };
            
            // Send subscription email
            emailjs.send(window.emailjsConfig.serviceId, window.emailjsConfig.newsletterTemplateId, templateParams)
                .then(function(response) {
                    console.log('Newsletter subscription email sent successfully!', response.status, response.text);
                    showNewsletterSuccess();
                    
                    // Store subscriber email in localStorage for demo purposes
                    storeSubscriber(email);
                    
                }, function(error) {
                    console.error('Failed to send newsletter subscription email:', error);
                    showNewsletterFallbackSuccess();
                });
        } else {
            // Fallback: Show success message without actually sending email
            console.log('EmailJS not configured, showing fallback success message');
            showNewsletterFallbackSuccess();
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showNewsletterError(message) {
        newsletterError.textContent = message;
        newsletterError.classList.add('show');
        document.querySelector('.newsletter-form .form-group').classList.add('error');
    }

    function clearNewsletterErrors() {
        newsletterError.classList.remove('show');
        newsletterError.textContent = '';
        document.querySelector('.newsletter-form .form-group').classList.remove('error');
    }

    function showNewsletterSuccess() {
        // Reset button state
        newsletterBtn.classList.remove('loading');
        newsletterBtn.disabled = false;
        
        // Hide form and show success message
        newsletterForm.style.display = 'none';
        newsletterSuccess.classList.add('show');
        
        // Scroll to success message
        newsletterSuccess.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        console.log('Newsletter subscription successful via EmailJS');
    }

    function showNewsletterFallbackSuccess() {
        // Reset button state
        newsletterBtn.classList.remove('loading');
        newsletterBtn.disabled = false;
        
        // Show success message anyway (for demo)
        newsletterForm.style.display = 'none';
        newsletterSuccess.classList.add('show');
        newsletterSuccess.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Store subscriber email in localStorage for demo purposes
        const email = document.getElementById('newsletterEmail').value.trim();
        storeSubscriber(email);
        
        console.log('Newsletter subscription (fallback mode - EmailJS not configured)');
        
        // Show demo notice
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
        newsletterSuccess.appendChild(notice);
    }

    function storeSubscriber(email) {
        // Store subscriber in localStorage for demo purposes
        let subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
            console.log('Subscriber stored:', email);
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

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};    // Add hover effects to blog posts
    blogPosts.forEach(post => {
        post.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        post.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};    // Check initial state for single post layout
    function checkSinglePostLayout() {
        const visiblePosts = Array.from(blogPosts).filter(post => 
            post.style.display !== 'none' && getComputedStyle(post).display !== 'none'
        );
        const blogGrid = document.querySelector('.blog-grid');
        
        if (visiblePosts.length === 1) {
            blogGrid.classList.add('single-post');
        } else {
            blogGrid.classList.remove('single-post');
        }
    }

    // Check on page load
    checkSinglePostLayout();
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};// Post content data
const postContents = {
    1: {
        title: "Hiểu về Internet như một lập trình viên",
        content: `
            <div class="post-header">
                <h1>🧩 CHỦ ĐỀ 1: NỀN TẢNG MẠNG – TỪ GÓC NHÌN LẬP TRÌNH VIÊN</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 6 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h2>1️⃣ Hiểu về Internet như một lập trình viên</h2>
                <h3>🧠 Giải thích đơn giản</h3>
                <p>Internet là mạng lưới các máy tính “nói chuyện” với nhau bằng ngôn ngữ riêng. 
                <strong>IP</strong> giống địa chỉ nhà; <strong>DNS</strong> giống danh bạ điện thoại.</p>
                <h3>🌍 Liên hệ thực tế</h3>
                <p>Khi bạn gõ “google.com”, máy bạn thật ra đang hỏi: “Địa chỉ IP của Google là gì?” rồi mới kết nối.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Hiểu về Internet như một lập trình viên.jpg" alt="Hiểu về Internet như một lập trình viên" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Minh họa: Trình duyệt hỏi DNS để tìm IP</p>
                </div>
                <h3>💻 Ứng dụng lập trình</h3>
                <p>Khi viết backend, hiểu đường đi của <em>request</em> giúp bạn cấu hình DNS, reverse proxy và bảo mật đúng.</p>
                <h3>❓ Tự phản biện</h3>
                <ul>
                    <li><strong>Câu hỏi:</strong> Nếu DNS bị tấn công hoặc trả sai IP thì chuyện gì xảy ra?</li>
                    <li><strong>Trả lời theo Feynman:</strong> 
                        <br/>• <em>Giải thích đơn giản:</em> DNS giống như "danh bạ điện thoại bị giả mạo" - bạn muốn gọi Google nhưng lại bị dẫn đến trang web độc hại.
                        <br/>• <em>Liên hệ thực tế:</em> Giống như bạn hỏi đường một người lạ và họ chỉ sai đường để lừa bạn vào chỗ nguy hiểm.
                        <br/>• <em>Ứng dụng lập trình:</em> Cần kiểm tra SSL certificate, sử dụng DNS over HTTPS, và có backup DNS servers.
                        <br/>• <em>Giải pháp:</em> Sử dụng DNSSEC để xác thực, hoặc hardcode IP addresses cho các service quan trọng.
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Internet = địa chỉ (IP) + danh bạ (DNS)</li>
                    <li><strong>Liên hệ thực tế</strong>: Gõ tên miền → hỏi DNS → nhận IP → kết nối</li>
                    <li><strong>Ứng dụng lập trình</strong>: Cấu hình DNS/Proxy, hiểu đường đi request</li>
                    <li><strong>Tự phản biện</strong>: Nếu DNS spoofing thì người dùng bị dẫn đi đâu?</li>
                </ul>
            </div>
        `
    },
    2: {
        title: "Từ gói tin đến request: Khi JavaScript gửi thư qua mạng",
        content: `
            <div class="post-header">
                <h1>2️⃣ Từ gói tin đến request: Khi JavaScript ‘gửi thư’ qua mạng</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 7 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p>Gói tin giống như bưu kiện: dữ liệu được chia nhỏ và gửi qua mạng.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Từ gói tin đến request Khi JavaScript gửi thư qua mạng.jpg" alt="Từ gói tin đến request: Khi JavaScript gửi thư qua mạng" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Minh họa fetch(): gửi thư có địa chỉ và nội dung</p>
                </div>
                <h3>📬 Liên hệ thực tế</h3>
                <p>Khi JS gọi <code>fetch()</code>, nó như gửi lá thư có địa chỉ, nội dung và chờ phản hồi.</p>
                <h3>💻 Ứng dụng lập trình</h3>
                <pre><code>fetch("https://api.example.com/data")
  .then(r => r.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));</code></pre>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Nếu server trả về lỗi <strong>404</strong> hoặc <strong>500</strong>, chuyện gì xảy ra ở "bưu điện" Internet?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• <strong>404</strong> = "Không tìm thấy địa chỉ" (như gửi thư đến nhà không tồn tại)
                        <br/>• <strong>500</strong> = "Lỗi nội bộ server" (như bưu điện bị hỏng máy)
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• 404: Giống như bạn hỏi đường đến một cửa hàng đã đóng cửa
                        <br/>• 500: Giống như cửa hàng có vấn đề nội bộ, không thể phục vụ
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• Cần xử lý từng loại lỗi khác nhau trong code
                        <br/>• 404: Redirect hoặc hiển thị trang "Not Found"
                        <br/>• 500: Log lỗi và hiển thị thông báo thân thiện
                    </li>
                    <li><em>Giải pháp:</em> Luôn có error handling và fallback UI cho mọi trường hợp.</li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Chia nhỏ dữ liệu thành gói tin để gửi</li>
                    <li><strong>Liên hệ thực tế</strong>: fetch() = gửi thư có địa chỉ, nội dung</li>
                    <li><strong>Ứng dụng lập trình</strong>: Minh họa fetch API và xử lý lỗi</li>
                    <li><strong>Tự phản biện</strong>: 404 vs 500 khác nhau thế nào ở phía server?</li>
                </ul>
            </div>
        `
    },
    3: {
        title: "Kết nối mạng trong Java – Xây dựng Socket nhỏ đầu tiên",
        content: `
            <div class="post-header">
                <h1>3️⃣ Kết nối mạng trong Java – Xây dựng Socket nhỏ đầu tiên</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 9 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p><strong>Socket</strong> là “điện thoại” giữa hai chương trình – một bên gọi, bên kia nghe.</p>
                <h3>📞 Liên hệ thực tế</h3>
                <p>Giống như cuộc gọi: <em>client</em> là người gọi, <em>server</em> là người nghe.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Kết nối mạng trong Java – Xây dựng Socket nhỏ đầu tiên.jpg" alt="Java Socket – Chat nhỏ" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Minh họa socket: một đường dây cho hai chiều dữ liệu</p>
                </div>
                <h3>💻 Ứng dụng lập trình</h3>
                <pre><code>// ServerSocket và Socket (rút gọn ý tưởng)
// Server: new ServerSocket(port).accept()
// Client: new Socket(host, port)
// Hai bên đọc/ghi stream để chat nhỏ</code></pre>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Nếu hai người gọi cùng lúc thì sao? Cần "<strong>port</strong>" để phân biệt giống số máy lẻ.</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• Server giống như tổng đài có nhiều máy lẻ (ports)
                        <br/>• Mỗi port là một "đường dây" riêng cho từng dịch vụ
                        <br/>• Thread pool như có nhiều nhân viên trực tổng đài
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như công ty có nhiều số điện thoại: 01-123-4567 (sales), 01-123-4568 (support)
                        <br/>• Mỗi cuộc gọi được chuyển đến nhân viên có sẵn
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• Sử dụng ThreadPoolExecutor để quản lý nhiều connections
                        <br/>• Mỗi client connection chạy trên thread riêng
                        <br/>• NIO (Non-blocking I/O) để xử lý nhiều connections hiệu quả hơn
                    </li>
                    <li><em>Giải pháp:</em> 
                        <br/>• Port 8080 cho web server, 3306 cho database
                        <br/>• Thread pool size = CPU cores × 2
                        <br/>• Sử dụng async/await hoặc CompletableFuture
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Socket = đường dây điện thoại giữa chương trình</li>
                    <li><strong>Liên hệ thực tế</strong>: Client gọi, server nghe theo số máy (port)</li>
                    <li><strong>Ứng dụng lập trình</strong>: Tạo ServerSocket/Socket, gửi- nhận stream</li>
                    <li><strong>Tự phản biện</strong>: Đồng thời nhiều client thì quản lý thread/IO ra sao?</li>
                </ul>
            </div>
        `
    },
    4: {
        title: "Từ code chạy trên trình duyệt đến gọi API thật",
        content: `
            <div class="post-header">
                <h1>4️⃣ Từ code chạy trên trình duyệt đến gọi API thật</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 6 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <div class="blog-image">
                    <img src="images/Ficture_blog/Từ code chạy trên trình duyệt đến gọi API thật.jpg" alt="Từ code chạy trên trình duyệt đến gọi API thật" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">fetch() như gọi món: JS gửi yêu cầu, API trả món</p>
                </div>
                <h3>🧠 Giải thích đơn giản</h3>
                <p><strong>API</strong> là “người phục vụ” – JS gửi yêu cầu, API trả dữ liệu.</p>
                <h3>🍽️ Liên hệ thực tế</h3>
                <p><code>fetch()</code> như gọi món: “Cho tôi dữ liệu người dùng nhé!”.</p>
                <h3>💻 Ứng dụng lập trình</h3>
                <pre><code>fetch('https://jsonplaceholder.typicode.com/users')
  .then(r => r.json())
  .then(users => render(users));</code></pre>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Nếu API chậm hoặc không trả lời thì giao diện xử lý sao?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• API chậm = nhà hàng phục vụ lâu, khách hàng phải chờ
                        <br/>• API không trả lời = nhà hàng đóng cửa, khách phải tìm chỗ khác
                        <br/>• UI cần có "loading" và "error" states
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như bạn gọi điện đặt món, nhưng nhà hàng bận hoặc không nghe máy
                        <br/>• Bạn sẽ thử lại hoặc tìm nhà hàng khác
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• <strong>Timeout:</strong> Đặt thời gian chờ tối đa (5-10 giây)
                        <br/>• <strong>Retry:</strong> Thử lại 2-3 lần với exponential backoff
                        <br/>• <strong>Fallback:</strong> Hiển thị dữ liệu cache hoặc thông báo lỗi
                        <br/>• <strong>Loading UI:</strong> Spinner, skeleton screen
                    </li>
                    <li><em>Giải pháp:</em>
                        <pre><code>// Ví dụ timeout và retry
const fetchWithRetry = async (url, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, { timeout: 5000 });
      return response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
    }
  }
};</code></pre>
                        <p><strong>Giải thích code:</strong></p>
                        <ul>
                            <li><strong>fetchWithRetry(url, retries = 3):</strong> Hàm nhận URL và số lần thử lại (mặc định 3 lần)</li>
                            <li><strong>for (let i = 0; i < retries; i++):</strong> Vòng lặp thử lại tối đa 3 lần</li>
                            <li><strong>fetch(url, { timeout: 5000 }):</strong> Gọi API với timeout 5 giây</li>
                            <li><strong>if (i === retries - 1) throw error:</strong> Nếu đã thử hết lần cuối thì báo lỗi</li>
                            <li><strong>setTimeout(resolve, 1000 * Math.pow(2, i)):</strong> Chờ 1s, 2s, 4s trước khi thử lại (exponential backoff)</li>
                        </ul>
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: API là người phục vụ – trả món là dữ liệu</li>
                    <li><strong>Liên hệ thực tế</strong>: fetch() gọi món; UI chờ và hiển thị</li>
                    <li><strong>Ứng dụng lập trình</strong>: Demo fetch users và render HTML</li>
                    <li><strong>Tự phản biện</strong>: Timeout/retry/backoff xử lý thế nào?</li>
                </ul>
            </div>
        `
    },
    5: {
        title: "Làm backend với JavaScript – Khi Node.js trở thành cầu nối mạng",
        content: `
            <div class="post-header">
                <h1>5️⃣ Làm backend với JavaScript – Khi Node.js trở thành cầu nối mạng</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 8 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p>Node.js cho phép JS làm việc ở “phía sau màn hình” – không chỉ trong trình duyệt.</p>
                <h3>⚙️ Liên hệ thực tế</h3>
                <p>JS giờ giống nhân viên kho, không chỉ lễ tân nữa.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Làm backend với JavaScript – Khi Node.js trở thành cầu nối mạng.jpg" alt="Node.js cầu nối mạng" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Node.js đứng giữa frontend và database</p>
                </div>
                <h3>💻 Ứng dụng lập trình</h3>
                <pre><code>// Express.js trả JSON
const express = require('express');
const app = express();
app.get('/api/hello', (req,res) => res.json({ message: 'hi' }));
app.listen(3000);</code></pre>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Vì sao Node.js xử lý nhiều request cùng lúc mà không "treo máy"?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• <strong>Event Loop</strong> = một người phục vụ rất nhanh, nhận order rồi chuyển cho bếp
                        <br/>• <strong>Non-blocking</strong> = không chờ món nấu xong mới nhận order tiếp
                        <br/>• <strong>CPU-bound</strong> = món cần nấu lâu, làm chậm cả nhà hàng
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như lễ tân nhận order, ghi vào sổ, rồi nhận order tiếp
                        <br/>• Bếp nấu song song nhiều món, khi xong thì báo lễ tân
                        <br/>• Nếu có món cần nấu 2 tiếng thì làm chậm cả hệ thống
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• <strong>I/O operations:</strong> Đọc file, gọi API → không block
                        <br/>• <strong>CPU operations:</strong> Tính toán phức tạp → block event loop
                        <br/>• <strong>Worker threads:</strong> Chuyển CPU-intensive tasks ra ngoài
                    </li>
                    <li><em>Giải pháp:</em>
                        <pre><code>// Ví dụ: CPU-bound task cần worker
const { Worker, isMainThread, parentPort } = require('worker_threads');

if (isMainThread) {
  // Main thread - nhận requests
  const worker = new Worker(__filename);
  worker.postMessage({ data: heavyData });
} else {
  // Worker thread - xử lý CPU-intensive
  parentPort.on('message', (data) => {
    const result = heavyComputation(data);
    parentPort.postMessage(result);
  });
}</code></pre>
                        <p><strong>Giải thích code:</strong></p>
                        <ul>
                            <li><strong>const { Worker, isMainThread, parentPort }:</strong> Import các module cần thiết từ worker_threads</li>
                            <li><strong>isMainThread:</strong> Kiểm tra xem code đang chạy ở main thread hay worker thread</li>
                            <li><strong>if (isMainThread):</strong> Nếu là main thread (nhận requests từ client)</li>
                            <li><strong>new Worker(__filename):</strong> Tạo worker thread mới chạy cùng file này</li>
                            <li><strong>worker.postMessage({ data: heavyData }):</strong> Gửi dữ liệu nặng cho worker xử lý</li>
                            <li><strong>parentPort.on('message', ...):</strong> Worker nhận dữ liệu từ main thread</li>
                            <li><strong>heavyComputation(data):</strong> Xử lý tính toán phức tạp ở worker thread</li>
                            <li><strong>parentPort.postMessage(result):</strong> Gửi kết quả về main thread</li>
                        </ul>
                        <p><strong>Tại sao cần Worker Threads?</strong></p>
                        <ul>
                            <li>Main thread chỉ nhận requests, không bị block bởi tính toán</li>
                            <li>Worker thread xử lý CPU-intensive tasks song song</li>
                            <li>Event loop của main thread không bị chậm</li>
                        </ul>
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Event loop điều phối IO không chặn</li>
                    <li><strong>Liên hệ thực tế</strong>: Một lễ tân nhận số thứ tự, gọi khi tới lượt</li>
                    <li><strong>Ứng dụng lập trình</strong>: Express trả JSON, middleware</li>
                    <li><strong>Tự phản biện</strong>: CPU-bound thì cần worker/caching như thế nào?</li>
                </ul>
            </div>
        `
    },
    6: {
        title: "Realtime Communication – Khi JavaScript nói chuyện qua Socket.io",
        content: `
            <div class="post-header">
                <h1>6️⃣ Realtime Communication – Khi JavaScript nói chuyện qua Socket.io</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 7 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p><strong>WebSocket</strong> giúp client & server “nói chuyện liên tục”, không phải gửi thư từng lần như HTTP.</p>
                <h3>💬 Liên hệ thực tế</h3>
                <p>Giống như gọi điện thay vì nhắn tin.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Realtime Communication – Khi JavaScript nói chuyện qua Socket.io.jpg" alt="Realtime với Socket.io" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Kết nối lâu dài cho cập nhật tức thì</p>
                </div>
                <h3>💻 Ứng dụng lập trình</h3>
                <p>Chat app nhỏ với Socket.io.</p>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Nếu mất kết nối thì cuộc gọi có được "nối lại" không?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• <strong>Reconnection</strong> = tự động gọi lại khi bị cúp điện thoại
                        <br/>• <strong>Heartbeat</strong> = định kỳ hỏi "bạn còn đó không?"
                        <br/>• <strong>Acknowledgment</strong> = xác nhận đã nhận tin nhắn
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như cuộc gọi bị cúp, điện thoại tự động gọi lại
                        <br/>• Định kỳ hỏi "Hello? Bạn còn nghe không?"
                        <br/>• Khi gửi tin nhắn quan trọng, cần xác nhận "Đã nhận"
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• <strong>Auto-reconnect:</strong> Thử kết nối lại sau 1s, 2s, 4s...
                        <br/>• <strong>Ping/Pong:</strong> Gửi ping mỗi 30s, nếu không có pong thì reconnect
                        <br/>• <strong>Message queuing:</strong> Lưu tin nhắn chưa gửi được vào queue
                    </li>
                    <li><em>Giải pháp:</em>
                        <pre><code>// Ví dụ Socket.io với auto-reconnect
const socket = io('http://localhost:3000', {
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5,
  timeout: 20000
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};socket.on('connect', () => {
  console.log('Connected!');
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};socket.on('disconnect', () => {
  console.log('Disconnected, trying to reconnect...');
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};// Heartbeat
setInterval(() => {
  socket.emit('ping');
}, 30000);</code></pre>
                        <p><strong>Giải thích code:</strong></p>
                        <ul>
                            <li><strong>const socket = io('http://localhost:3000', {...}):</strong> Tạo kết nối Socket.io với các tùy chọn</li>
                            <li><strong>reconnection: true:</strong> Bật tính năng tự động kết nối lại</li>
                            <li><strong>reconnectionDelay: 1000:</strong> Chờ 1 giây trước khi thử kết nối lại</li>
                            <li><strong>reconnectionAttempts: 5:</strong> Thử kết nối lại tối đa 5 lần</li>
                            <li><strong>timeout: 20000:</strong> Timeout 20 giây cho mỗi lần kết nối</li>
                            <li><strong>socket.on('connect', ...):</strong> Lắng nghe sự kiện kết nối thành công</li>
                            <li><strong>socket.on('disconnect', ...):</strong> Lắng nghe sự kiện mất kết nối</li>
                            <li><strong>setInterval(..., 30000):</strong> Gửi ping mỗi 30 giây để kiểm tra kết nối</li>
                            <li><strong>socket.emit('ping'):</strong> Gửi tín hiệu ping đến server</li>
                        </ul>
                        <p><strong>Cách hoạt động:</strong></p>
                        <ul>
                            <li>Khi mất kết nối → tự động thử kết nối lại sau 1s</li>
                            <li>Nếu thất bại → thử lại sau 2s, 4s, 8s... (exponential backoff)</li>
                            <li>Ping mỗi 30s để đảm bảo kết nối còn sống</li>
                            <li>Nếu ping không có phản hồi → coi như mất kết nối</li>
                        </ul>
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Kết nối hai chiều liên tục</li>
                    <li><strong>Liên hệ thực tế</strong>: Gọi điện – nói chuyện tức thì</li>
                    <li><strong>Ứng dụng lập trình</strong>: Chat realtime với Socket.io</li>
                    <li><strong>Tự phản biện</strong>: Reconnect/heartbeat/ack xử lý ra sao?</li>
                </ul>
            </div>
        `
    },
    7: {
        title: "Xây dựng hệ thống Client–Server song song bằng Java & JS",
        content: `
            <div class="post-header">
                <h1>7️⃣ Xây dựng hệ thống Client–Server song song bằng Java & JS</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 7 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p>Java và JS là hai ngôn ngữ nhưng nói chuyện qua giao thức chung.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Xây dựng hệ thống Client–Server song song bằng Java & JS.jpg" alt="Client–Server Java & JS" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Cây cầu chung: HTTP/WebSocket</p>
                </div>
                <h3>🔄 Liên hệ thực tế</h3>
                <p>Giống hai người nói khác tiếng nhưng cùng hiểu “HTTP”.</p>
                <h3>💻 Ứng dụng lập trình</h3>
                <p>Java Socket server + JS WebSocket client demo.</p>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Khi khác ngôn ngữ, làm sao đồng bộ định dạng dữ liệu (JSON, XML…)?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• <strong>JSON</strong> = "ngôn ngữ chung" mà cả Java và JS đều hiểu
                        <br/>• <strong>Schema validation</strong> = "bản mẫu" để đảm bảo dữ liệu đúng format
                        <br/>• <strong>API contract</strong> = "hợp đồng" về cách giao tiếp
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như hai người nói tiếng khác nhau nhưng cùng viết bằng tiếng Anh
                        <br/>• Có "bản mẫu" để đảm bảo ai cũng viết đúng cấu trúc
                        <br/>• Kiểm tra trước khi gửi để tránh sai sót
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• <strong>JSON Schema:</strong> Định nghĩa cấu trúc dữ liệu
                        <br/>• <strong>Validation:</strong> Kiểm tra dữ liệu trước khi gửi/nhận
                        <br/>• <strong>Versioning:</strong> Quản lý phiên bản API
                        <br/>• <strong>Error handling:</strong> Xử lý khi format không đúng
                    </li>
                    <li><em>Giải pháp:</em>
                        <pre><code>// JSON Schema example
{
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "number", "minimum": 0 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["name", "email"]
}

// Validation trong Java
@Valid @RequestBody User user

// Validation trong JS
const schema = require('./user-schema.json');
const validate = require('jsonschema').validate;
const result = validate(userData, schema);</code></pre>
                        <p><strong>Giải thích code:</strong></p>
                        <ul>
                            <li><strong>JSON Schema:</strong> Định nghĩa cấu trúc dữ liệu chuẩn</li>
                            <li><strong>"type": "object":</strong> Dữ liệu phải là object (không phải array hay string)</li>
                            <li><strong>"properties":</strong> Định nghĩa các trường trong object</li>
                            <li><strong>"name": { "type": "string" }:</strong> Trường name phải là chuỗi</li>
                            <li><strong>"age": { "type": "number", "minimum": 0 }:</strong> Trường age phải là số và ≥ 0</li>
                            <li><strong>"email": { "format": "email" }:</strong> Trường email phải đúng định dạng email</li>
                            <li><strong>"required": ["name", "email"]:</strong> Trường name và email là bắt buộc</li>
                        </ul>
                        <p><strong>Cách sử dụng:</strong></p>
                        <ul>
                            <li><strong>Java:</strong> @Valid annotation tự động validate theo schema</li>
                            <li><strong>JavaScript:</strong> jsonschema library kiểm tra dữ liệu</li>
                            <li><strong>Kết quả:</strong> Trả về lỗi chi tiết nếu dữ liệu không đúng format</li>
                        </ul>
                        <p><strong>Ví dụ lỗi:</strong></p>
                        <pre><code>// Dữ liệu sai
{ "name": 123, "age": -5, "email": "invalid-email" }

// Lỗi trả về
[
  "name: is not a string",
  "age: must be >= 0", 
  "email: must be a valid email"
]</code></pre>
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Cùng giao thức → hiểu nhau</li>
                    <li><strong>Liên hệ thực tế</strong>: Cây cầu HTTP/WebSocket</li>
                    <li><strong>Ứng dụng lập trình</strong>: Java server + JS client</li>
                    <li><strong>Tự phản biện</strong>: Schema/validation để tránh sai format</li>
                </ul>
            </div>
        `
    },
    8: {
        title: "API Gateway là gì và vì sao nó quan trọng",
        content: `
            <div class="post-header">
                <h1>8️⃣ API Gateway là gì và vì sao nó quan trọng</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 8 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p><strong>API Gateway</strong> là “người gác cổng” cho tất cả request đến hệ thống.</p>
                <h3>🚪 Liên hệ thực tế</h3>
                <p>Giống như bảo vệ tòa nhà – kiểm soát ai được vào, ai bị chặn.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/API Gateway là gì và vì sao nó quan trọng.jpg" alt="API Gateway" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Đặt giữa “Liên hệ thực tế” và “Ứng dụng lập trình”</p>
                </div>
                <h3>💻 Ứng dụng lập trình</h3>
                <p>Minh họa bằng Nginx hoặc Node proxy.</p>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Nếu "người gác cổng" bị tấn công thì điều gì xảy ra với toàn hệ thống?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• <strong>Single Point of Failure</strong> = nếu bảo vệ bị hạ gục, cả tòa nhà mất an ninh
                        <br/>• <strong>High Availability</strong> = có nhiều bảo vệ, một người nghỉ thì người khác thay
                        <br/>• <strong>Defense in Depth</strong> = nhiều lớp bảo vệ, không chỉ dựa vào một cổng
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như tòa nhà có nhiều cổng, nhiều bảo vệ
                        <br/>• Nếu cổng chính bị tấn công, vẫn có cổng phụ và bảo vệ dự phòng
                        <br/>• Có camera, hệ thống báo động ở nhiều tầng
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• <strong>Load Balancer:</strong> Phân tán traffic qua nhiều API Gateway
                        <br/>• <strong>Circuit Breaker:</strong> Tự động chuyển sang backup khi primary fail
                        <br/>• <strong>Rate Limiting:</strong> Giới hạn số request để tránh overload
                        <br/>• <strong>Monitoring:</strong> Theo dõi health của từng gateway
                    </li>
                    <li><em>Giải pháp:</em>
                        <pre><code>// Nginx Load Balancer với multiple API Gateways
upstream api_gateways {
    server gateway1:8080 weight=3 max_fails=2 fail_timeout=30s;
    server gateway2:8080 weight=3 max_fails=2 fail_timeout=30s;
    server gateway3:8080 weight=2 max_fails=2 fail_timeout=30s;
}

// Health check endpoint
location /health {
    access_log off;
    return 200 "healthy\n";
    add_header Content-Type text/plain;
}

// Rate limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req zone=api burst=20 nodelay;</code></pre>
                        <p><strong>Giải thích code:</strong></p>
                        <ul>
                            <li><strong>upstream api_gateways:</strong> Định nghĩa nhóm các API Gateway servers</li>
                            <li><strong>server gateway1:8080:</strong> Server đầu tiên chạy trên port 8080</li>
                            <li><strong>weight=3:</strong> Server này nhận 3 lần nhiều traffic hơn server có weight=1</li>
                            <li><strong>max_fails=2:</strong> Sau 2 lần fail liên tiếp thì coi server này "down"</li>
                            <li><strong>fail_timeout=30s:</strong> Sau 30 giây mới thử lại server đã fail</li>
                            <li><strong>location /health:</strong> Endpoint để kiểm tra health của server</li>
                            <li><strong>limit_req_zone:</strong> Tạo vùng giới hạn rate (10 requests/giây)</li>
                            <li><strong>burst=20:</strong> Cho phép burst tối đa 20 requests cùng lúc</li>
                        </ul>
                        <p><strong>Cách hoạt động:</strong></p>
                        <ul>
                            <li>Nginx phân phối requests theo weight (3:3:2)</li>
                            <li>Nếu gateway1 fail → tự động chuyển sang gateway2, gateway3</li>
                            <li>Health check mỗi 30s để phát hiện server down</li>
                            <li>Rate limiting ngăn chặn DDoS attacks</li>
                        </ul>
                        <p><strong>Kết quả:</strong></p>
                        <ul>
                            <li>Không có single point of failure</li>
                            <li>Traffic được phân phối đều</li>
                            <li>Tự động failover khi có server down</li>
                            <li>Bảo vệ khỏi quá tải và tấn công</li>
                        </ul>
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Một cổng kiểm soát mọi request</li>
                    <li><strong>Liên hệ thực tế</strong>: Bảo vệ tòa nhà quyết định ai vào</li>
                    <li><strong>Ứng dụng lập trình</strong>: Nginx/Node proxy, rate limit, auth</li>
                    <li><strong>Tự phản biện</strong>: Single point of failure? cần HA</li>
                </ul>
            </div>
        `
    },
    9: {
        title: "Mô phỏng quy trình thanh toán (Payment Flow) bằng lập trình mạng",
        content: `
            <div class="post-header">
                <h1>9️⃣ Mô phỏng quy trình thanh toán (Payment Flow) bằng lập trình mạng</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 16/10/2025</span>
                    <span><i class="fas fa-clock"></i> 8 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            <div class="post-body">
                <h3>🧠 Giải thích đơn giản</h3>
                <p>Thanh toán online là chuỗi các request – xác thực, gửi dữ liệu, xác nhận kết quả.</p>
                <h3>💳 Liên hệ thực tế</h3>
                <p>Giống như bạn quẹt thẻ, ngân hàng kiểm tra, rồi trả về “Thanh toán thành công”.</p>
                <h3>💻 Ứng dụng lập trình</h3>
                <p>Java server xử lý, JS gửi request giả lập giao dịch.</p>
                <div class="blog-image">
                    <img src="images/Ficture_blog/Mô phỏng quy trình thanh toán (Payment Flow) bằng lập trình mạng.jpg" alt="Payment Flow" style="width:100%;max-width:800px;height:auto;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,.1);margin:20px 0;">
                    <p class="image-caption" style="text-align:center;font-style:italic;color:#666;margin-top:10px;">Hình ảnh ở cuối phần Ứng dụng lập trình</p>
                </div>
                <h3>❓ Tự phản biện</h3>
                <p><strong>Câu hỏi:</strong> Nếu phản hồi bị chậm hoặc request bị chặn giữa đường thì sao?</p>
                <p><strong>Trả lời theo Feynman:</strong></p>
                <ul>
                    <li><em>Giải thích đơn giản:</em> 
                        <br/>• <strong>Idempotency</strong> = gửi lại cùng một giao dịch không làm tăng tiền
                        <br/>• <strong>Retry mechanism</strong> = thử lại khi bị lỗi mạng
                        <br/>• <strong>Timeout handling</strong> = không chờ mãi mãi, có giới hạn thời gian
                        <br/>• <strong>Rollback</strong> = hủy giao dịch nếu không thành công
                    </li>
                    <li><em>Liên hệ thực tế:</em> 
                        <br/>• Giống như quẹt thẻ bị lỗi, bạn thử lại nhưng không bị trừ tiền 2 lần
                        <br/>• Nếu mất kết nối, hệ thống tự động thử lại
                        <br/>• Có giới hạn thời gian chờ, không chờ mãi mãi
                        <br/>• Nếu không thành công, hoàn lại tiền
                    </li>
                    <li><em>Ứng dụng lập trình:</em>
                        <br/>• <strong>Unique transaction ID:</strong> Mỗi giao dịch có ID riêng
                        <br/>• <strong>Exponential backoff:</strong> Thử lại với khoảng cách tăng dần
                        <br/>• <strong>Circuit breaker:</strong> Tạm dừng khi service lỗi quá nhiều
                        <br/>• <strong>Compensating transactions:</strong> Hủy giao dịch khi có lỗi
                    </li>
                    <li><em>Giải pháp:</em>
                        <pre><code>// Payment flow với retry và idempotency
class PaymentService {
  async processPayment(paymentData) {
    const transactionId = generateUniqueId();
    
    try {
      // Thử giao dịch với timeout
      const result = await this.callPaymentAPI(paymentData, {
        timeout: 10000,
        transactionId: transactionId
      });
      
      return { success: true, transactionId, result };
      
    } catch (error) {
      // Retry với exponential backoff
      return await this.retryWithBackoff(transactionId, paymentData);
    }
  }
  
  async retryWithBackoff(transactionId, paymentData, attempt = 1) {
    if (attempt > 3) {
      // Rollback transaction
      await this.rollbackTransaction(transactionId);
      throw new Error('Payment failed after retries');
    }
    
    const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
    await new Promise(resolve => setTimeout(resolve, delay));
    
    return this.processPayment(paymentData);
  }
}</code></pre>
                        <p><strong>Giải thích code:</strong></p>
                        <ul>
                            <li><strong>class PaymentService:</strong> Class xử lý các giao dịch thanh toán</li>
                            <li><strong>generateUniqueId():</strong> Tạo ID duy nhất cho mỗi giao dịch</li>
                            <li><strong>callPaymentAPI(paymentData, {...}):</strong> Gọi API thanh toán với timeout và transaction ID</li>
                            <li><strong>timeout: 10000:</strong> Timeout 10 giây cho mỗi lần gọi API</li>
                            <li><strong>transactionId:</strong> ID để đảm bảo idempotency (không trùng lặp)</li>
                            <li><strong>retryWithBackoff(...):</strong> Thử lại với khoảng cách tăng dần</li>
                            <li><strong>if (attempt > 3):</strong> Nếu đã thử 3 lần thì dừng</li>
                            <li><strong>rollbackTransaction():</strong> Hủy giao dịch nếu thất bại</li>
                            <li><strong>Math.pow(2, attempt) * 1000:</strong> Tính delay: 2s, 4s, 8s</li>
                        </ul>
                        <p><strong>Cách hoạt động:</strong></p>
                        <ul>
                            <li>Mỗi giao dịch có ID riêng → không bị trùng lặp</li>
                            <li>Nếu API chậm → timeout sau 10s</li>
                            <li>Nếu fail → thử lại sau 2s, 4s, 8s</li>
                            <li>Nếu fail 3 lần → rollback và báo lỗi</li>
                        </ul>
                        <p><strong>Ví dụ thực tế:</strong></p>
                        <ul>
                            <li>User quẹt thẻ → timeout → thử lại → thành công</li>
                            <li>Không bị trừ tiền 2 lần vì có transaction ID</li>
                            <li>Nếu thất bại hoàn toàn → hoàn lại tiền</li>
                        </ul>
                    </li>
                </ul>
                <hr/>
                <h3>Feynman Flow</h3>
                <ul>
                    <li><strong>Giải thích đơn giản</strong>: Chuỗi bước: validate → authorize → capture</li>
                    <li><strong>Liên hệ thực tế</strong>: Quẹt thẻ → ngân hàng kiểm tra → xác nhận</li>
                    <li><strong>Ứng dụng lập trình</strong>: Java xử lý, JS gửi request mô phỏng</li>
                    <li><strong>Tự phản biện</strong>: Idempotency và retry để tránh trùng giao dịch</li>
                </ul>
            </div>
        `
    },
    10: {
        title: "Load Balancing và High Availability",
        content: `
            <div class="post-header">
                <h1>Load Balancing và High Availability</h1>
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> 15/02/2025</span>
                    <span><i class="fas fa-clock"></i> 12 phút đọc</span>
                    <span><i class="fas fa-user"></i> Huynh Van Toan</span>
                </div>
            </div>
            
            <div class="post-body">
                <h2>Load Balancing là gì?</h2>
                <p>Load Balancing là kỹ thuật phân phối tải công việc trên nhiều server để tối ưu hóa 
                performance và đảm bảo tính sẵn sàng của hệ thống.</p>
                
                <h3>Các thuật toán Load Balancing</h3>
                
                <h4>1. Round Robin</h4>
                <pre><code>// Round Robin - Phân phối đều theo vòng tròn
const servers = ['server1', 'server2', 'server3'];
let currentIndex = 0;

function getNextServer() {
    const server = servers[currentIndex];
    currentIndex = (currentIndex + 1) % servers.length;
    return server;
}

// Request 1 -> server1
// Request 2 -> server2
// Request 3 -> server3
// Request 4 -> server1 (quay lại)</code></pre>
                
                <h4>2. Weighted Round Robin</h4>
                <pre><code>// Weighted Round Robin - Server có weight cao nhận nhiều requests hơn
const servers = [
    { name: 'server1', weight: 3 },
    { name: 'server2', weight: 2 },
    { name: 'server3', weight: 1 }
];

function getWeightedServer() {
    const totalWeight = servers.reduce((sum, server) => sum + server.weight, 0);
    let random = Math.floor(Math.random() * totalWeight);
    
    for (const server of servers) {
        random -= server.weight;
        if (random <= 0) {
            return server.name;
        }
    }
}</code></pre>
                
                <h4>3. Least Connections</h4>
                <pre><code>// Least Connections - Chọn server có ít connections nhất
class LoadBalancer {
    constructor() {
        this.servers = [
            { name: 'server1', connections: 0 },
            { name: 'server2', connections: 0 },
            { name: 'server3', connections: 0 }
        ];
    }
    
    getLeastConnectionsServer() {
        return this.servers.reduce((min, server) => 
            server.connections < min.connections ? server : min
        );
    }
    
    assignRequest() {
        const server = this.getLeastConnectionsServer();
        server.connections++;
        return server.name;
    }
}</code></pre>
                
                <h3>Nginx Load Balancer Configuration</h3>
                <pre><code># nginx.conf
upstream backend {
    # Round Robin (default)
    server 192.168.1.10:8080;
    server 192.168.1.11:8080;
    server 192.168.1.12:8080;
    
    # Weighted Round Robin
    server 192.168.1.10:8080 weight=3;
    server 192.168.1.11:8080 weight=2;
    server 192.168.1.12:8080 weight=1;
    
    # Least Connections
    least_conn;
    
    # Health checks
    server 192.168.1.10:8080 max_fails=3 fail_timeout=30s;
}

server {
    listen 80;
    server_name example.com;
    
    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}</code></pre>
                
                <h3>Application Load Balancer (ALB)</h3>
                <pre><code>// AWS Application Load Balancer với Node.js
const express = require('express');
const app = express();

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'healthy',
        timestamp: new Date().toISOString(),
        server: process.env.HOSTNAME || 'unknown'
    });
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};// Main application
app.get('/', (req, res) => {
    res.json({
        message: 'Hello from Load Balanced Server',
        server: process.env.HOSTNAME || 'unknown',
        timestamp: new Date().toISOString()
    });
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};app.listen(8080, () => {
    console.log('Server running on port 8080');
});</code></pre>
                
                <h3>Database Load Balancing</h3>
                <pre><code>// MySQL Master-Slave Replication
-- Master Configuration
[mysqld]
server-id = 1
log-bin = mysql-bin
binlog-do-db = myapp

-- Slave Configuration
[mysqld]
server-id = 2
relay-log = mysql-relay-bin
read_only = 1

// Application Configuration
const mysql = require('mysql2/promise');

const masterConfig = {
    host: 'master-db.example.com',
    user: 'root',
    password: 'password',
    database: 'myapp'
};

const slaveConfigs = [
    {
        host: 'slave1-db.example.com',
        user: 'readonly',
        password: 'password',
        database: 'myapp'
    },
    {
        host: 'slave2-db.example.com',
        user: 'readonly',
        password: 'password',
        database: 'myapp'
    }
];

// Write to master, read from slaves
class DatabaseManager {
    constructor() {
        this.master = mysql.createConnection(masterConfig);
        this.slaves = slaveConfigs.map(config => mysql.createConnection(config));
        this.currentSlave = 0;
    }
    
    async write(query, params) {
        return await this.master.execute(query, params);
    }
    
    async read(query, params) {
        const slave = this.slaves[this.currentSlave];
        this.currentSlave = (this.currentSlave + 1) % this.slaves.length;
        return await slave.execute(query, params);
    }
}</code></pre>
                
                <h3>High Availability Patterns</h3>
                
                <h4>1. Active-Passive (Hot Standby)</h4>
                <pre><code>// Active-Passive với Heartbeat
class HighAvailabilityManager {
    constructor() {
        this.activeServer = 'server1';
        this.passiveServer = 'server2';
        this.isActiveHealthy = true;
    }
    
    async checkHealth() {
        try {
            const response = await fetch(\`http://\${this.activeServer}/health\`);
            this.isActiveHealthy = response.ok;
        } catch (error) {
            this.isActiveHealthy = false;
        }
    }
    
    async failover() {
        if (!this.isActiveHealthy) {
            console.log('Failing over to passive server');
            const temp = this.activeServer;
            this.activeServer = this.passiveServer;
            this.passiveServer = temp;
        }
    }
}</code></pre>
                
                <h4>2. Active-Active</h4>
                <pre><code>// Active-Active với Session Affinity
class SessionAffinityLoadBalancer {
    constructor() {
        this.servers = ['server1', 'server2', 'server3'];
        this.sessionMap = new Map();
    }
    
    getServerForSession(sessionId) {
        if (this.sessionMap.has(sessionId)) {
            return this.sessionMap.get(sessionId);
        }
        
        // Assign to least loaded server
        const server = this.getLeastLoadedServer();
        this.sessionMap.set(sessionId, server);
        return server;
    }
    
    getLeastLoadedServer() {
        // Implementation for least loaded server
        return this.servers[0];
    }
}</code></pre>
                
                <h3>Monitoring và Alerting</h3>
                <pre><code>// Health Check với Prometheus Metrics
const prometheus = require('prom-client');

const httpRequestDuration = new prometheus.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code']
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};const activeConnections = new prometheus.Gauge({
    name: 'active_connections',
    help: 'Number of active connections'
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};// Middleware để collect metrics
app.use((req, res, next) => {
    const start = Date.now();
    
    res.on('finish', () => {
        const duration = (Date.now() - start) / 1000;
        httpRequestDuration
            .labels(req.method, req.route?.path || req.path, res.statusCode)
            .observe(duration);
    });
    
    next();
});</code></pre>
                
                <h3>Best Practices</h3>
                <ul>
                    <li>Implement proper health checks</li>
                    <li>Use appropriate load balancing algorithm</li>
                    <li>Monitor server performance và availability</li>
                    <li>Implement graceful shutdown</li>
                    <li>Use connection pooling</li>
                    <li>Implement circuit breakers</li>
                </ul>
                
                <h3>Kết luận</h3>
                <p>Load Balancing và High Availability là những khái niệm quan trọng trong việc xây dựng 
                hệ thống mạng có khả năng chịu tải cao và đáng tin cậy. Việc hiểu và áp dụng đúng các 
                kỹ thuật này sẽ giúp hệ thống của bạn hoạt động ổn định và hiệu quả.</p>
            </div>
        `
    }
};

// Open post modal
function openPost(postId) {
    const modal = document.getElementById('postModal');
    const modalBody = document.getElementById('modalBody');
    
    if (postContents[postId]) {
        modalBody.innerHTML = postContents[postId].content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add reading progress bar
        addReadingProgressBar();
        
        // Initialize scroll tracking
        initializeScrollTracking();
        
        // Add smooth scroll behavior
        addSmoothScrollBehavior();
        
        // Add copy code functionality
        addCopyCodeFunctionality();
    }
}

// Close post modal
function closePost() {
    const modal = document.getElementById('postModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Remove reading progress bar
    const progressBar = document.querySelector('.reading-progress');
    if (progressBar) {
        progressBar.remove();
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('postModal');
    if (event.target === modal) {
        closePost();
    }
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a52)';
    } else {
        notification.style.background = 'linear-gradient(45deg, #0abde3, #0066cc)';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .post-modal .modal-content {
        max-height: 80vh;
        overflow-y: auto;
    }
    
    .post-modal .post-header {
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid #f0f0f0;
    }
    
    .post-modal .post-header h1 {
        font-size: 28px;
        color: #333;
        margin-bottom: 15px;
        line-height: 1.3;
    }
    
    .post-modal .post-meta {
        display: flex;
        gap: 20px;
        font-size: 14px;
        color: #666;
    }
    
    .post-modal .post-meta span {
        display: flex;
        align-items: center;
        gap: 5px;
    }
    
    .post-modal .post-body {
        line-height: 1.8;
    }
    
    .post-modal .post-body h2 {
        font-size: 24px;
        color: #0abde3;
        margin: 30px 0 15px 0;
        border-left: 4px solid #0abde3;
        padding-left: 15px;
    }
    
    .post-modal .post-body h3 {
        font-size: 20px;
        color: #333;
        margin: 25px 0 10px 0;
    }
    
    .post-modal .post-body h4 {
        font-size: 18px;
        color: #555;
        margin: 20px 0 10px 0;
    }
    
    .post-modal .post-body p {
        margin-bottom: 15px;
        color: #555;
    }
    
    .post-modal .post-body ul, .post-modal .post-body ol {
        margin-bottom: 15px;
        padding-left: 25px;
    }
    
    .post-modal .post-body li {
        margin-bottom: 8px;
        color: #555;
    }
    
    .post-modal .post-body pre {
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        padding: 20px;
        margin: 20px 0;
        overflow-x: auto;
        font-family: 'Courier New', monospace;
        font-size: 14px;
        line-height: 1.5;
    }
    
    .post-modal .post-body code {
        background: #f8f9fa;
        padding: 2px 6px;
        border-radius: 4px;
        font-family: 'Courier New', monospace;
        font-size: 14px;
        color: #e83e8c;
    }
    
    .post-modal .post-body pre code {
        background: none;
        padding: 0;
        color: #333;
    }
    
    .comparison-table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .comparison-table th {
        background: linear-gradient(45deg, #0abde3, #0066cc);
        color: white;
        padding: 15px;
        text-align: left;
        font-weight: 600;
    }
    
    .comparison-table td {
        padding: 12px 15px;
        border-bottom: 1px solid #e9ecef;
    }
    
    .comparison-table tr:nth-child(even) {
        background: #f8f9fa;
    }
    
    .comparison-table tr:hover {
        background: rgba(10, 189, 227, 0.1);
    }
`;

// Add reading progress bar
function addReadingProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.appendChild(progressBar);
}

// Initialize scroll tracking for reading progress
function initializeScrollTracking() {
    const modalContent = document.querySelector('.modal-content');
    const progressBar = document.querySelector('.reading-progress');
    
    if (!modalContent || !progressBar) return;
    
    modalContent.addEventListener('scroll', function() {
        const scrollTop = modalContent.scrollTop;
        const scrollHeight = modalContent.scrollHeight - modalContent.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        
        progressBar.style.width = Math.min(scrollPercent, 100) + '%';
    });
}

// Add smooth scroll behavior
function addSmoothScrollBehavior() {
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.scrollBehavior = 'smooth';
    }
}

// Add copy code functionality
function addCopyCodeFunctionality() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(block => {
        const pre = block.parentElement;
        
        // Create copy button
        const copyButton = document.createElement('button');
        copyButton.innerHTML = '<i class="fas fa-copy"></i>';
        copyButton.className = 'copy-code-btn';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 40px;
            background: rgba(10, 189, 227, 0.1);
            border: none;
            border-radius: 6px;
            padding: 8px 12px;
            cursor: pointer;
            color: #0abde3;
            font-size: 12px;
            transition: all 0.3s ease;
            z-index: 10;
        `;
        
        copyButton.addEventListener('click', function() {
            navigator.clipboard.writeText(block.textContent).then(() => {
                copyButton.innerHTML = '<i class="fas fa-check"></i>';
                copyButton.style.background = 'rgba(76, 175, 80, 0.1)';
                copyButton.style.color = '#4caf50';
                
                setTimeout(() => {
                    copyButton.innerHTML = '<i class="fas fa-copy"></i>';
                    copyButton.style.background = 'rgba(10, 189, 227, 0.1)';
                    copyButton.style.color = '#0abde3';
                }, 2000);
            });
        });
        
        copyButton.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(10, 189, 227, 0.2)';
            this.style.transform = 'scale(1.05)';
        });
        
        copyButton.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(10, 189, 227, 0.1)';
            this.style.transform = 'scale(1)';
        });
        
        pre.style.position = 'relative';
        pre.appendChild(copyButton);
    });
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        backdrop-filter: blur(10px);
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a52)';
    } else {
        notification.style.background = 'linear-gradient(45deg, #0abde3, #0066cc)';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    const modal = document.getElementById('postModal');
    
    if (modal && modal.style.display === 'block') {
        // ESC key to close modal
        if (event.key === 'Escape') {
            closePost();
        }
        
        // Ctrl/Cmd + K to search (future feature)
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
            event.preventDefault();
            showNotification('Tính năng tìm kiếm sẽ có trong phiên bản tiếp theo!', 'info');
        }
    }
});

// EmailJS Configuration for Newsletter
// Thay thế các giá trị này bằng thông tin thật từ EmailJS dashboard
window.emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    templateId: 'YOUR_TEMPLATE_ID',           // Thay bằng Template ID cho contact form
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};
