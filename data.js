// Dữ liệu danh sách sản phẩm tiếp thị liên kết (Shopee Affiliate)
// Bạn có thể dễ dàng sửa đổi, thêm hoặc bớt sản phẩm tại đây.

const PRODUCTS = [
  {
    id: 1,
    name: "Ghế Thang Ghế Đẩu Ghế Gỗ Ghế Gấp Đa Năng Kiểu Bậc Thang Thiết Kế Ổn Định Tiết Kiệm Không Gian",
    category: "bedroom", // Các danh mục: bedroom (phòng ngủ), livingroom (phòng khách), kitchen (nhà bếp), gadgets (tiện ích)
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80",
    price: 350000,
    discountPrice: 189000,
    rating: 4.9,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409", // Thay thế bằng link affiliate Shopee của bạn
    badge: "Hot Deal -46%",
    description: "Ghế Thang Ghế Đẩu Ghế Gỗ Ghế Gấp Đa Năng Kiểu Bậc Thang Thiết Kế Ổn Định Tiết Kiệm Không Gian",
    clicks: 1240
  },
  {
    id: 2,
    name: "Kệ đựng gia vị nhà bếp xoay 360 độ thông minh",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1596790011558-b13d6a454d4f?auto=format&fit=crop&w=600&q=80",
    price: 250000,
    discountPrice: 145000,
    rating: 4.8,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Bán Chạy",
    description: "Kệ chất liệu thép carbon chống gỉ, xoay tròn giúp lấy gia vị dễ dàng, tiết kiệm không gian.",
    clicks: 850
  },
  {
    id: 3,
    name: "Đồng hồ LED 3D để bàn thông minh phong cách Hàn Quốc",
    category: "livingroom",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600&q=80",
    price: 180000,
    discountPrice: 99000,
    rating: 4.7,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Mã GIẢM 15K",
    description: "Hiển thị giờ, ngày tháng, nhiệt độ và báo thức. Có chế độ cảm biến ánh sáng ban đêm.",
    clicks: 2105
  },
  {
    id: 4,
    name: "Máy xay tỏi ớt, thịt mini bằng điện sạc USB",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80",
    price: 120000,
    discountPrice: 69000,
    rating: 4.6,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Được Yêu Thích",
    description: "Xay tỏi, ớt, hành, rau củ chỉ trong 5 giây. Lưỡi dao inox sắc bén, rửa nước thoải mái.",
    clicks: 1420
  },
  {
    id: 5,
    name: "Đèn LED dán tường cảm biến chuyển động thông minh",
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=600&q=80",
    price: 90000,
    discountPrice: 49000,
    rating: 4.8,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Mua 2 Giảm 5%",
    description: "Tự động sáng khi có người đi qua ban đêm. Dễ dàng dán lên cầu thang, tủ quần áo, hành lang.",
    clicks: 3100
  },
  {
    id: 6,
    name: "Gương trang điểm có đèn LED cảm ứng đổi màu",
    category: "bedroom",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
    price: 299000,
    discountPrice: 179000,
    rating: 4.9,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Hot Trend",
    description: "Gương siêu nét, có dải đèn LED 3 chế độ sáng điều chỉnh cảm ứng tiện lợi.",
    clicks: 980
  },
  {
    id: 7,
    name: "Thảm đá siêu thấm nước Nhật Bản diatomite",
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80",
    price: 150000,
    discountPrice: 85000,
    rating: 4.7,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Đánh Giá Cao",
    description: "Thấm hút nước tức thì chỉ trong 3 giây, tự động bay hơi khô ráo nhanh chóng, chống trơn trượt.",
    clicks: 1750
  },
  {
    id: 8,
    name: "Cốc giữ nhiệt cao cấp 900ml chất liệu Inox 316",
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&q=80",
    price: 320000,
    discountPrice: 195000,
    rating: 4.9,
    shopeeUrl: "https://s.shopee.vn/2qRgVz1409",
    badge: "Bán Chạy",
    description: "Giữ lạnh đến 12h, giữ nóng đến 6h. Tặng kèm ống hút inox và sticker trang trí siêu xinh.",
    clicks: 2310
  }
];

// Cấu hình thông tin cá nhân hiển thị trên trang Link-in-Bio
const PROFILE = {
  name: "Góc Decor & Tiện Ích",
  username: "@homedecor.smartliving",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80", // Thay bằng ảnh của bạn
  bio: "✨ Chia sẻ review chân thực những món đồ decor xinh xắn và gia dụng tiện ích thông minh cho ngôi nhà của bạn. 🏠👇 Link mua đồ chính hãng bên dưới nhé!",
  socials: [
    { name: "tiktok", url: "https://tiktok.com/@your_username", icon: "fab fa-tiktok" },
    { name: "youtube", url: "https://youtube.com/@your_username", icon: "fab fa-youtube" },
    { name: "facebook", url: "https://facebook.com/your_username", icon: "fab fa-facebook" },
    { name: "instagram", url: "https://instagram.com/your_username", icon: "fab fa-instagram" }
  ]
};
