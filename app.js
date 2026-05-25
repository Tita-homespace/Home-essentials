// Chờ cho đến khi toàn bộ HTML được tải xong
document.addEventListener("DOMContentLoaded", () => {
  // --- TRUY XUẤT CÁC THÀNH PHẦN DOM ---
  const profileContainer = document.getElementById("profile-container");
  const spotlightSlider = document.getElementById("spotlight-slider");
  const productGrid = document.getElementById("product-grid");
  const searchInput = document.getElementById("search-input");
  const categoriesContainer = document.getElementById("categories-container");
  const themeToggle = document.getElementById("theme-toggle");
  const shareBtn = document.getElementById("share-btn");
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  // Trạng thái hiện tại của ứng dụng
  let currentCategory = "all";
  let searchQuery = "";

  // --- 1. HIỂN THỊ THÔNG TIN CÁ NHÂN (PROFILE RENDER) ---
  function renderProfile() {
    if (!PROFILE) return;

    // Tạo HTML cho các biểu tượng mạng xã hội
    const socialsHtml = PROFILE.socials
      .map(social => {
        // Ánh xạ icon đẹp hơn tùy thuộc mạng xã hội
        let iconClass = "fa-solid fa-link";
        if (social.name === "tiktok") iconClass = "fa-brands fa-tiktok";
        else if (social.name === "youtube") iconClass = "fa-brands fa-youtube";
        else if (social.name === "facebook") iconClass = "fa-brands fa-facebook-f";
        else if (social.name === "instagram") iconClass = "fa-brands fa-instagram";

        return `<a href="${social.url}" target="_blank" class="social-icon" aria-label="${social.name}">
                  <i class="${iconClass}"></i>
                </a>`;
      })
      .join("");

    profileContainer.innerHTML = `
      <div class="avatar-wrapper">
        <img src="${PROFILE.avatar}" alt="${PROFILE.name}" class="avatar-image" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'">
        <div class="verified-badge" title="Tài khoản uy tín">
          <i class="fa-solid fa-check"></i>
        </div>
      </div>
      <h1 class="profile-name">${PROFILE.name}</h1>
      <p class="profile-username">${PROFILE.username}</p>
      <p class="profile-bio">${PROFILE.bio}</p>
      <div class="social-links">
        ${socialsHtml}
      </div>
    `;
  }

  // --- 2. HIỂN THỊ SẢN PHẨM NỔI BẬT (SPOTLIGHT RENDER) ---
  function renderSpotlight() {
    if (!PRODUCTS || PRODUCTS.length === 0) return;

    // Lọc ra các sản phẩm nổi bật (có đánh giá >= 4.9 hoặc số lượt click cao)
    const hotProducts = PRODUCTS.filter(p => p.rating >= 4.9).slice(0, 3);
    
    // Nếu không có sản phẩm nào đạt 4.9, lấy đại diện 3 sản phẩm đầu tiên
    const itemsToDisplay = hotProducts.length > 0 ? hotProducts : PRODUCTS.slice(0, 3);

    spotlightSlider.innerHTML = itemsToDisplay
      .map(product => {
        return `
          <a href="${product.shopeeUrl}" target="_blank" class="spotlight-card" onclick="trackClick(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="spotlight-img" onerror="this.src='https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=150'">
            <div class="spotlight-info">
              <div>
                <h3 class="spotlight-name" style="-webkit-line-clamp: 3; margin-bottom: 8px; font-size: 0.9rem;">${product.name}</h3>
              </div>
              <div class="spotlight-pricing">
                <span class="spotlight-price" style="font-size: 0.85rem; font-weight: 600;"><i class="fa-solid fa-tag"></i> Click xem giá</span>
              </div>
            </div>
          </a>
        `;
      })
      .join("");
  }

  // --- 3. HIỂN THỊ DANH SÁCH SẢN PHẨM CHÍNH (PRODUCT GRID RENDER) ---
  function renderProducts() {
    if (!PRODUCTS) return;

    // Lọc sản phẩm theo danh mục và từ khóa tìm kiếm
    const filteredProducts = PRODUCTS.filter(product => {
      const matchCategory = currentCategory === "all" || product.category === currentCategory;
      
      const searchLower = searchQuery.toLowerCase().trim();
      const matchSearch = product.name.toLowerCase().includes(searchLower) || 
                          (product.description && product.description.toLowerCase().includes(searchLower)) ||
                          product.category.toLowerCase().includes(searchLower);

      return matchCategory && matchSearch;
    });

    // Nếu không tìm thấy sản phẩm nào
    if (filteredProducts.length === 0) {
      productGrid.innerHTML = `
        <div class="no-results">
          <i class="fa-regular fa-face-frown-open"></i>
          <h3>Không tìm thấy sản phẩm</h3>
          <p>Thử tìm kiếm với từ khóa khác xem sao nhé!</p>
        </div>
      `;
      return;
    }

    // Hiển thị danh sách thẻ sản phẩm
    productGrid.innerHTML = filteredProducts
      .map(product => {
        return `
          <article class="product-card">
            <div class="product-image-container">
              <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=150'">
            </div>
            <div class="product-details">
              <div>
                <h3 class="product-name" style="-webkit-line-clamp: 2; margin-top: 4px;">${product.name}</h3>
                <p class="product-description" style="-webkit-line-clamp: 2; margin-bottom: 8px;">${product.description || ""}</p>
              </div>
              <div class="product-footer">
                <div class="price-container">
                  <span class="price-new" style="font-size: 0.95rem; font-weight: 700; color: var(--accent);"><i class="fa-solid fa-tags"></i> Click xem giá tốt</span>
                </div>
                <a href="${product.shopeeUrl}" target="_blank" class="buy-btn" onclick="trackClick(${product.id})">
                  Mua Ngay <i class="fa-solid fa-angle-right"></i>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // --- CÁC HÀM TIỆN ÍCH (HELPERS) ---

  // Hàm định dạng tiền tệ VNĐ (ví dụ: 189000 -> 189.000đ)
  function formatVND(value) {
    return value.toLocaleString("vi-VN") + "đ";
  }

  // Tạo cấu trúc sao đánh giá
  function getRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHtml = "";

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += '<i class="fa-solid fa-star"></i>';
      } else if (i === fullStars && hasHalfStar) {
        starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
      } else {
        starsHtml += '<i class="fa-regular fa-star"></i>';
      }
    }
    return starsHtml;
  }

  // Giả lập tăng lượt click khi người dùng bấm mua để tạo hiệu ứng tương tác động
  window.trackClick = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) {
      product.clicks += 1;
      // Render lại danh sách sau khi click để cập nhật số lượt xem tức thì
      setTimeout(renderProducts, 300);
    }
  };

  // --- 4. BỘ LỌC DANH MỤC (CATEGORY SELECTOR) ---
  categoriesContainer.addEventListener("click", (e) => {
    const targetTab = e.target.closest(".category-tab");
    if (!targetTab) return;

    // Cập nhật lớp hoạt động cho Tab
    document.querySelectorAll(".category-tab").forEach(tab => tab.classList.remove("active"));
    targetTab.classList.add("active");

    // Lọc sản phẩm
    currentCategory = targetTab.dataset.category;
    renderProducts();
  });

  // --- 5. TÌM KIẾM SẢN PHẨM (SEARCH FILTER) ---
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // --- 6. CHẾ ĐỘ SÁNG / TỐI (LIGHT/DARK THEME TOGGLE) ---
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
    
    showToast(newTheme === "dark" ? "🌙 Đã chuyển sang giao diện Tối" : "☀️ Đã chuyển sang giao diện Sáng");
  });

  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector("i");
    if (theme === "dark") {
      icon.className = "fa-solid fa-sun";
    } else {
      icon.className = "fa-regular fa-moon";
    }
  }

  // --- 7. CHIA SẺ TRANG (COPY LINK TO CLIPBOARD) ---
  shareBtn.addEventListener("click", () => {
    const dummyUrl = window.location.href;
    
    navigator.clipboard.writeText(dummyUrl)
      .then(() => {
        showToast("🔗 Đã sao chép đường dẫn trang cá nhân!");
      })
      .catch(() => {
        // Fallback cho trình duyệt không hỗ trợ clipboard API trực tiếp
        const textarea = document.createElement("textarea");
        textarea.value = dummyUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast("🔗 Đã sao chép đường dẫn trang cá nhân!");
      });
  });

  // Hiển thị toast thông báo
  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add("show");
    
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  // --- KHỞI CHẠY LẦN ĐẦU ---
  renderProfile();
  renderSpotlight();
  renderProducts();
});
