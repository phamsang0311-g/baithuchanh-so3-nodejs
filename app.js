const express = require('express');
const app = express();
const path = require('path');

// 1. Cấu hình View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));

// 2. Cấu hình Thư mục tĩnh (Để nhận CSS/JS/Ảnh của Agency)
// Lưu ý: Viết hoa chữ 'Public' nếu thư mục của bạn tên là Public
app.use(express.static(path.join(__dirname, 'Public')));

// 3. Dữ liệu khớp với các ảnh mẫu của Agency (1.jpg là Coca, 2.jpg là Giày...)
const items = [
    { 
        id: 1, 
        name: 'Coca Cola Classic', 
        description: 'Hương vị giải khát huyền thoại, ngon hơn khi uống lạnh.', 
        price: '15.000', 
        image: '/assets/img/portfolio/1.jpg', 
        hot: true 
    },
    { 
        id: 2, 
        name: 'Giày Nike Air', 
        description: 'Dòng giày thể thao năng động, phù hợp cho mọi hoạt động.', 
        price: '2.500.000', 
        image: '/assets/img/portfolio/2.jpg', 
        hot: false 
    },
    { 
        id: 3, 
        name: 'Thiết bị thông minh', 
        description: 'Sản phẩm công nghệ hiện đại giúp tối ưu hóa cuộc sống.', 
        price: '5.200.000', 
        image: '/assets/img/portfolio/3.jpg', 
        hot: true 
    },
    { 
        id: 4, 
        name: 'Nước ngọt đóng chai', 
        description: 'Sự lựa chọn tuyệt vời cho các bữa tiệc ngoài trời.', 
        price: '20.000', 
        image: '/assets/img/portfolio/4.jpg', 
        hot: false 
    },
    { 
        id: 5, 
        name: 'Đồ gia dụng cao cấp', 
        description: 'Tiện lợi, bền bỉ và mang lại vẻ sang trọng cho ngôi nhà.', 
        price: '1.800.000', 
        image: '/assets/img/portfolio/5.jpg', 
        hot: true 
    },
    { 
        id: 6, 
        name: 'Phụ kiện thời trang', 
        description: 'Điểm nhấn hoàn hảo cho bộ trang phục của bạn.', 
        price: '450.000', 
        image: '/assets/img/portfolio/6.jpg', 
        hot: false 
    }
];

// 4. Các đường dẫn (Routes)

// Trang danh sách (Chạy link này: http://localhost:3000/list)
app.get('/list', (req, res) => {
    res.render('list', { 
        title: 'Danh mục sản phẩm', 
        items: items 
    });
});

// Trang chi tiết
app.get('/detail/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const item = items.find(x => x.id === itemId);
    if (item) {
        res.render('detail', { item: item });
    } else {
        res.send('Không tìm thấy sản phẩm!');
    }
});

// Trang liên hệ
app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Liên hệ' });
});

// Trang chủ (mặc định)
app.get('/', (req, res) => {
    res.redirect('/list');
});

// 5. Chạy Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server chạy tại: http://localhost:${PORT}/list`);
});