// Script để gửi thông báo bài viết mới cho subscribers
// File: send_newsletter_notification.js

// Cấu hình EmailJS (sử dụng cùng config với blog.js)
const EMAILJS_CONFIG = {
    publicKey: 'YOUR_PUBLIC_KEY',              // Thay bằng Public Key của bạn
    serviceId: 'YOUR_SERVICE_ID',              // Thay bằng Service ID của bạn  
    newsletterTemplateId: 'YOUR_NEWSLETTER_TEMPLATE_ID'  // Thay bằng Template ID cho newsletter
};

// Danh sách subscribers (trong thực tế sẽ lưu trong database)
let subscribers = [];

// Hàm lấy danh sách subscribers từ localStorage (demo)
function getSubscribers() {
    const stored = localStorage.getItem('newsletter_subscribers');
    return stored ? JSON.parse(stored) : [];
}

// Hàm gửi thông báo bài viết mới
async function sendNewPostNotification(postData) {
    try {
        // Initialize EmailJS
        emailjs.init(EMAILJS_CONFIG.publicKey);
        
        // Lấy danh sách subscribers
        subscribers = getSubscribers();
        
        if (subscribers.length === 0) {
            console.log('Không có subscribers nào để gửi thông báo');
            return;
        }
        
        console.log(`Bắt đầu gửi thông báo cho ${subscribers.length} subscribers...`);
        
        // Gửi email cho từng subscriber
        const promises = subscribers.map(async (subscriberEmail) => {
            const templateParams = {
                subscriber_email: subscriberEmail,
                post_title: postData.title,
                post_excerpt: postData.excerpt,
                post_url: postData.url,
                post_date: postData.date,
                blog_url: window.location.origin + '/blog.html',
                unsubscribe_url: window.location.origin + '/unsubscribe.html?email=' + encodeURIComponent(subscriberEmail)
            };
            
            try {
                const response = await emailjs.send(
                    EMAILJS_CONFIG.serviceId, 
                    EMAILJS_CONFIG.newsletterTemplateId, 
                    templateParams
                );
                console.log(`✅ Gửi thành công cho ${subscriberEmail}:`, response.status);
                return { email: subscriberEmail, success: true, response };
            } catch (error) {
                console.error(`❌ Gửi thất bại cho ${subscriberEmail}:`, error);
                return { email: subscriberEmail, success: false, error };
            }
        });
        
        // Chờ tất cả email được gửi
        const results = await Promise.all(promises);
        
        // Thống kê kết quả
        const successful = results.filter(r => r.success).length;
        const failed = results.filter(r => !r.success).length;
        
        console.log(`📊 Kết quả gửi thông báo:`);
        console.log(`✅ Thành công: ${successful}/${subscribers.length}`);
        console.log(`❌ Thất bại: ${failed}/${subscribers.length}`);
        
        return {
            total: subscribers.length,
            successful,
            failed,
            results
        };
        
    } catch (error) {
        console.error('Lỗi khi gửi thông báo bài viết mới:', error);
        throw error;
    }
}

// Hàm tạo dữ liệu bài viết mới (ví dụ)
function createNewPostData() {
    return {
        title: "Load Balancing và High Availability - Phần 2",
        excerpt: "Tìm hiểu sâu hơn về các thuật toán load balancing và cách triển khai high availability trong hệ thống thực tế.",
        url: window.location.origin + '/blog.html#post-10',
        date: new Date().toLocaleString('vi-VN')
    };
}

// Hàm demo gửi thông báo (có thể gọi từ console)
function demoSendNotification() {
    const postData = createNewPostData();
    console.log('🚀 Bắt đầu demo gửi thông báo bài viết mới...');
    console.log('📝 Bài viết:', postData);
    
    sendNewPostNotification(postData)
        .then(result => {
            console.log('🎉 Hoàn thành gửi thông báo!', result);
        })
        .catch(error => {
            console.error('💥 Lỗi:', error);
        });
}

// Hàm thêm subscriber mới (để test)
function addTestSubscriber(email) {
    let subscribers = getSubscribers();
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
        console.log(`✅ Đã thêm subscriber: ${email}`);
        console.log(`📊 Tổng số subscribers: ${subscribers.length}`);
    } else {
        console.log(`⚠️ Subscriber ${email} đã tồn tại`);
    }
}

// Hàm xem danh sách subscribers
function viewSubscribers() {
    const subscribers = getSubscribers();
    console.log(`📋 Danh sách subscribers (${subscribers.length}):`);
    subscribers.forEach((email, index) => {
        console.log(`${index + 1}. ${email}`);
    });
    return subscribers;
}

// Hàm xóa subscriber
function removeSubscriber(email) {
    let subscribers = getSubscribers();
    const index = subscribers.indexOf(email);
    if (index > -1) {
        subscribers.splice(index, 1);
        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
        console.log(`✅ Đã xóa subscriber: ${email}`);
        console.log(`📊 Còn lại: ${subscribers.length} subscribers`);
    } else {
        console.log(`⚠️ Không tìm thấy subscriber: ${email}`);
    }
}

// Export functions để sử dụng từ console hoặc script khác
window.NewsletterNotification = {
    sendNewPostNotification,
    createNewPostData,
    demoSendNotification,
    addTestSubscriber,
    viewSubscribers,
    removeSubscriber,
    getSubscribers
};

// Hướng dẫn sử dụng
console.log(`
📧 Newsletter Notification System đã sẵn sàng!

🔧 Các lệnh có thể sử dụng:
• NewsletterNotification.demoSendNotification() - Demo gửi thông báo
• NewsletterNotification.addTestSubscriber('email@example.com') - Thêm subscriber test
• NewsletterNotification.viewSubscribers() - Xem danh sách subscribers
• NewsletterNotification.removeSubscriber('email@example.com') - Xóa subscriber

📝 Ví dụ sử dụng:
1. NewsletterNotification.addTestSubscriber('test@gmail.com')
2. NewsletterNotification.demoSendNotification()
`);

// Auto-run demo nếu có subscribers
if (getSubscribers().length > 0) {
    console.log('🎯 Phát hiện có subscribers, sẵn sàng gửi thông báo!');
}
