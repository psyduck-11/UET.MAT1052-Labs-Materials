/* ==========================================================================
   UET.MAT1052 — Structured Formula Handbook & 3 Decision Trees
   Source: pdf_tong_hop/MAT1052_TongHopCongThuc.pdf (100% offline data)
   ========================================================================== */
window.MAT1052_DATA = (function () {
  const weekLinks = {
    W01: "w01_cau_hoi_du_lieu.html",
    W02: "w02_tom_tat_du_lieu.html",
    W03: "w03_do_hoa_dieu_kien_hoa.html",
    W04: "w04_tuong_quan_hoi_quy.html",
    W05: "w05_xac_suat.html",
    W06: "w06_phan_phoi_bien_ngau_nhien.html",
    W07: "w07_ky_vong_clt.html",
    W09: "w09_mau_va_khoang_tin_cay.html",
    W10: "w10_bootstrap_va_kiem_dinh.html",
    W11: "w11_kiem_dinh_hai_mau_chi2.html",
    W12: "w12_quan_he_nhan_qua.html",
    W13: "w13_thiet_ke_thi_nghiem.html",
    W14: "w14_danh_gia_du_doan.html",
    W15: "w15_qua_khop_logistic.html"
  };

  const roadmap = [
    {
      block: "Khối 1 · W01–W04",
      title: "Khám phá Dữ liệu, Đồ họa & Hồi quy Mô tả",
      weeks: [
        { id: "W01", title: "Câu hỏi & Dữ liệu", desc: "Phân loại câu hỏi nghiên cứu, khung dữ liệu, phân loại biến số và biến phân loại.", status: "ready", href: "w01_cau_hoi_du_lieu.html", totalChecks: 5, totalProblems: 6 },
        { id: "W02", title: "Tóm tắt Dữ liệu", desc: "Histogram mật độ, trung bình vs trung vị, phương sai mẫu, IQR, Boxplot và đổi thang đo.", status: "ready", href: "w02_tom_tat_du_lieu.html", totalChecks: 5, totalProblems: 6 },
        { id: "W03", title: "Ngữ pháp Đồ họa & Điều kiện hóa", desc: "Bảng liên hợp, biến đổi log, phân tầng facet và Nghịch lý Simpson.", status: "ready", href: "w03_do_hoa_dieu_kien_hoa.html", totalChecks: 5, totalProblems: 6 },
        { id: "W04", title: "Tương quan & Hồi quy Tuyến tính", desc: "Chuẩn hóa z, Pearson r, nghiệm OLS, phần dư, biến chỉ báo và đẳng thức biến bỏ sót.", status: "ready", href: "w04_tuong_quan_hoi_quy.html", totalChecks: 5, totalProblems: 6 }
      ]
    },
    {
      block: "Khối 2 · W05–W07",
      title: "Nền tảng Xác suất, Biến Ngẫu nhiên & Định lý Giới hạn",
      weeks: [
        { id: "W05", title: "Nền tảng và Tính toán Xác suất", desc: "De Méré, Venn & De Morgan, 3 tiên đề Kolmogorov, xác suất có điều kiện, độc lập vs xung khắc (Sally Clark) và Bayes.", status: "ready", href: "w05_xac_suat.html", totalChecks: 6, totalProblems: 6 },
        { id: "W06", title: "Phân phối & Biến Ngẫu nhiên Rời rạc", desc: "4 quy tắc đếm, PMF/CDF rời rạc, Bernoulli, Nhị thức, Siêu bội và Poisson.", status: "ready", href: "w06_phan_phoi_bien_ngau_nhien.html", totalChecks: 5, totalProblems: 6 },
        { id: "W07", title: "Kỳ vọng, Phương sai, Biến Liên tục & CLT", desc: "Trọng tâm bập bênh E(X), LOTUS, phương sai, quy luật √n, Chebyshev, WLLN, PDF/CDF, Đều/Mũ/Chuẩn & Phòng thí nghiệm CLT.", status: "ready", href: "w07_ky_vong_clt.html", totalChecks: 7, totalProblems: 6 }
      ]
    },
    {
      block: "Khối 3 · W09–W11",
      title: "Suy diễn Thống kê, Bootstrap & Kiểm định Giả thuyết",
      weeks: [
        { id: "W09", title: "Từ Mẫu đến Tổng thể & Khoảng tin cậy", desc: "Phân phối mẫu, FPC, 3 tiêu chí ước lượng, KTC trung bình (z/t), tỉ lệ (Wald/Wilson) và cỡ mẫu.", status: "ready", href: "w09_mau_va_khoang_tin_cay.html", totalChecks: 5, totalProblems: 6 },
        { id: "W10", title: "Bootstrap & Mở đầu Kiểm định", desc: "Bootstrap SE, KTC phân vị, kiểm định 1 tỉ lệ, ngẫu nhiên hóa 2 nhóm và p-value.", status: "ready", href: "w10_bootstrap_va_kiem_dinh.html", totalChecks: 5, totalProblems: 6 },
        { id: "W11", title: "Kiểm định Hai mẫu & Chi-bình phương", desc: "Welch t, Pooled t, Ghép cặp, 2 tỉ lệ, χ² độ phù hợp & độc lập, lực kiểm định và Bonferroni.", status: "ready", href: "w11_kiem_dinh_hai_mau_chi2.html", totalChecks: 5, totalProblems: 6 }
      ]
    },
    {
      block: "Khối 4 · W12–W15",
      title: "Suy luận Nhân quả, Dự đoán & Phân loại",
      weeks: [
        { id: "W12", title: "Quan hệ Nhân quả", desc: "Kết quả tiềm năng, ATE/ATT/ATC, chệch chọn mẫu, SUTVA/Ignorability/Positivity và G-formula.", status: "ready", href: "w12_quan_he_nhan_qua.html", totalChecks: 6, totalProblems: 6 },
        { id: "W13", title: "Thiết kế Thí nghiệm & Quan sát", desc: "CRD, RBD, Cluster (DE), Matching (SMD), DiD, ITS và nghiên cứu Bệnh–chứng / Đoàn hệ.", status: "ready", href: "w13_thiet_ke_thi_nghiem.html", totalChecks: 6, totalProblems: 6 },
        { id: "W14", title: "Đánh giá & Cải thiện Dự đoán", desc: "Gradient Descent, kiểm định t cho ρ/β₁, R²_adj, RSE/RMSE, Leverage, Cook và VIF.", status: "ready", href: "w14_danh_gia_du_doan.html", totalChecks: 6, totalProblems: 6 },
        { id: "W15", title: "Quá khớp & Hồi quy Logistic", desc: "Train/Validation/Test, Sigmoid & Odds, Precision/Recall/F₁, tối ưu ngưỡng theo chi phí và Calibration.", status: "ready", href: "w15_qua_khop_logistic.html", totalChecks: 6, totalProblems: 6 }
      ]
    }
  ];

  const formulas = [
    /* --- Nhóm 1: W01-W03 --- */
    { id: "f1-hist", group: 1, groupName: "Nhóm 1 [W1–W3] · Thống kê mô tả", week: "W02", name: "Mật độ Histogram", latex: "\\text{mật độ} = \\frac{q}{w}", meaning: "q: tỉ lệ quan sát rơi vào khoảng; w: độ rộng khoảng.", condition: "Dùng cho Histogram thang mật độ: diện tích cột = q, tổng diện tích = 1.", trap: "Không đọc chiều cao cột làm xác suất/tỉ lệ khi các khoảng có độ rộng khác nhau." },
    { id: "f1-mean", group: 1, groupName: "Nhóm 1 [W1–W3] · Thống kê mô tả", week: "W02", name: "Trung bình mẫu & Hàm mất mát L(c), A(c)", latex: "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i, \\quad L(c) = \\sum (x_i - c)^2, \\quad A(c) = \\sum |x_i - c|", meaning: "L(c) đạt nhỏ nhất tại trung bình x̄; A(c) đạt nhỏ nhất tại trung vị Med.", condition: "Dùng x̄ khi dữ liệu gần đối xứng, ít ngoại lai; dùng Med khi lệch mạnh.", trap: "x̄ rất nhạy với ngoại lai cực đoan." },
    { id: "f1-var", group: 1, groupName: "Nhóm 1 [W1–W3] · Thống kê mô tả", week: "W02", name: "Phương sai & Độ lệch chuẩn mẫu", latex: "s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2, \\quad s = \\sqrt{s^2}", meaning: "s có cùng đơn vị với dữ liệu gốc; chia n − 1 để ước lượng không chệch σ².", condition: "Áp dụng với cỡ mẫu n ≥ 2.", trap: "Nhầm chia n (tổng thể) với chia n − 1 (mẫu)." },
    { id: "f1-iqr", group: 1, groupName: "Nhóm 1 [W1–W3] · Thống kê mô tả", week: "W02", name: "IQR & Ngưỡng ngoại lai Boxplot", latex: "\\mathrm{IQR} = Q_3 - Q_1, \\quad [Q_1 - 1{,}5\\,\\mathrm{IQR},\\; Q_3 + 1{,}5\\,\\mathrm{IQR}]", meaning: "Q₁, Q₃ là tứ phân vị 25% và 75%. Bền vững trước ngoại lai.", condition: "Đầu râu Boxplot dừng ở điểm quan sát xa nhất còn nằm trong ngưỡng.", trap: "Đầu râu không nhất thiết nằm đúng tại Q₁ − 1,5 IQR hay Q₃ + 1,5 IQR." },
    { id: "f1-scale", group: 1, groupName: "Nhóm 1 [W1–W3] · Thống kê mô tả", week: "W02", name: "Đổi thang đo tuyến tính", latex: "Y = aX + b \\Rightarrow \\bar{y} = a\\bar{x} + b,\\; s_Y = |a|s_X,\\; s_Y^2 = a^2 s_X^2", meaning: "a: hệ số co giãn; b: hằng số dịch chuyển (không ảnh hưởng độ phân tán).", condition: "Đổi đơn vị đo (vd. °C → °F). Với a < 0 cần lấy trị tuyệt đối |a|.", trap: "Quên bình phương a trong phương sai hoặc cộng thêm b vào SD/Var." },
    { id: "f1-simp", group: 1, groupName: "Nhóm 1 [W1–W3] · Thống kê mô tả", week: "W03", name: "Trọng số gộp (Nghịch lý Simpson)", latex: "p_{\\text{gộp}} = w p_1 + (1-w) p_2, \\quad w = \\frac{n_1}{n_1+n_2}", meaning: "Tỉ lệ gộp là trung bình có trọng số theo kích cỡ nhóm con.", condition: "Kiểm tra phân tầng khi nghi ngờ có biến trộn lẫn (confounder).", trap: "So sánh tỉ lệ gộp giữa hai nhóm có cấu trúc kích cỡ tầng rất khác nhau có thể đảo dấu kết luận." },

    /* --- Nhóm 2: W04 --- */
    { id: "f2-z", group: 2, groupName: "Nhóm 2 [W4] · Tương quan & OLS", week: "W04", name: "Chuẩn hóa z-score", latex: "z_{x,i} = \\frac{x_i - \\bar{x}}{s_x} \\quad (\\bar{z}=0,\\; s_z=1)", meaning: "Số độ lệch chuẩn mà quan sát cách trung bình; loại bỏ đơn vị đo.", condition: "Cần s_x > 0.", trap: "Không đổi được hình dạng phân phối lệch thành chuẩn chỉ bằng z-score." },
    { id: "f2-r", group: 2, groupName: "Nhóm 2 [W4] · Tương quan & OLS", week: "W04", name: "Hệ số tương quan Pearson", latex: "r = \\frac{1}{n-1}\\sum z_{x,i} z_{y,i} = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}", meaning: "−1 ≤ r ≤ 1, không đơn vị, đối xứng giữa x và y.", condition: "Chỉ đo mức độ liên hệ tuyến tính.", trap: "r ≈ 0 không có nghĩa là không có liên hệ (có thể phi tuyến) và r cao không suy ra nhân quả." },
    { id: "f2-ols", group: 2, groupName: "Nhóm 2 [W4] · Tương quan & OLS", week: "W04", name: "Nghiệm đóng Hồi quy Tuyến tính (OLS)", latex: "b_1 = \\frac{S_{xy}}{S_{xx}} = r\\frac{s_y}{s_x}, \\quad b_0 = \\bar{y} - b_1\\bar{x}", meaning: "Đường ŷ = b₀ + b₁x tối thiểu hóa SSE = ∑(yᵢ − ŷᵢ)² và luôn đi qua (x̄, ȳ).", condition: "Cần S_xx > 0.", trap: "Đường y~x và x~y là khác nhau trừ khi |r| = 1." },
    { id: "f2-ovb", group: 2, groupName: "Nhóm 2 [W4] · Tương quan & OLS", week: "W04", name: "Đẳng thức biến bỏ sót (OVB)", latex: "\\beta = b_1 + b_2\\, d, \\quad d = \\frac{S_{12}}{S_{11}}", meaning: "Liên hệ giữa độ dốc mô hình ngắn (y~x₁) và mô hình dài (y~x₁+x₂).", condition: "Giải thích vì sao hệ số thay đổi hoặc đảo dấu khi thêm biến.", trap: "Bỏ sót biến liên quan tới cả X₁ và Y làm chệch ước lượng độ dốc." },

    /* --- Nhóm 3: W05-W06 --- */
    { id: "f3-ax", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W05", link: weekLinks.W05, name: "3 Tiên đề Kolmogorov & Phần bù", latex: "P(A) \\ge 0,\\; P(\\Omega) = 1,\\; P(\\bar{A}) = 1 - P(A)", meaning: "Khi các Aᵢ đôi một xung khắc thì P(⋃Aᵢ) = ∑P(Aᵢ).", condition: "Đúng cho mọi không gian xác suất.", trap: "Đừng áp dụng công thức cổ điển |A|/|Ω| nếu các kết quả sơ cấp không đồng khả năng." },
    { id: "f3-dm", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W05", link: weekLinks.W05, name: "Luật De Morgan", latex: "\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}, \\quad \\overline{A \\cap B} = \\bar{A} \\cup \\bar{B}", meaning: "Phủ định của 'ít nhất một' là 'không cái nào'.", condition: "Dùng rút gọn biến cố hệ thống nối tiếp / song song.", trap: "Quên đảo dấu ∪ ↔ ∩ khi phủ định." },
    { id: "f3-add", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W05", link: weekLinks.W05, name: "Quy tắc cộng bù trừ (2 & 3 biến cố)", latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)", meaning: "3 biến cố: +∑P(Aᵢ) − ∑P(Aᵢ∩Aⱼ) + P(A₁∩A₂∩A₃).", condition: "Trừ lại phần giao bị đếm lặp.", trap: "Cộng trực tiếp P(A)+P(B) khi hai biến cố không xung khắc." },
    { id: "f3-cond", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W05", link: weekLinks.W05, name: "Xác suất có điều kiện & Quy tắc nhân", latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(A \\cap B) = P(A)P(B \\mid A)", meaning: "Thu hẹp không gian mẫu về biến cố B ở mẫu số.", condition: "Cần P(B) > 0. Chuỗi 3 biến cố: P(A)P(B|A)P(C|A∩B).", trap: "Nhầm P(A|B) với P(B|A) (ngụy biện công tố viên)." },
    { id: "f3-ind", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W05", link: weekLinks.W05, name: "Độc lập & Biến cố 'Ít nhất 1'", latex: "P(A \\cap B) = P(A)P(B), \\quad P(\\ge 1) = 1 - (1-p)^n", meaning: "Biết A xảy ra không làm thay đổi xác suất của B (và ngược lại).", condition: "Với n phép thử độc lập cùng xác suất thành công p.", trap: "Hai biến cố xung khắc có P(A)>0, P(B)>0 thì KHÔNG BAO GIỜ độc lập!" },
    { id: "f3-bayes", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W05", link: weekLinks.W05, name: "Xác suất Toàn phần & Định lý Bayes", latex: "P(B) = \\sum_i P(B \\mid A_i)P(A_i), \\quad P(A_j \\mid B) = \\frac{P(B \\mid A_j)P(A_j)}{P(B)}", meaning: "{Aᵢ} là phân hoạch của Ω; P(Aⱼ) là tiên nghiệm; P(Aⱼ|B) là hậu nghiệm sau bằng chứng B.", condition: "P(Aᵢ) > 0 và P(B) > 0.", trap: "Bỏ qua tỉ lệ nền P(Aⱼ) (base-rate neglect) khi diễn giải xét nghiệm hiếm." },
    { id: "f3-count", group: 3, groupName: "Nhóm 3 [W5–W6] · Xác suất & Bayes", week: "W06", name: "4 Quy tắc đếm tổ hợp", latex: "k_1\\cdots k_r \\;|\\; n^k \\;|\\; A_n^k = \\frac{n!}{(n-k)!} \\;|\\; \\binom{n}{k} = \\frac{n!}{k!(n-k)!}", meaning: "nᵏ: có hoàn lại + thứ tự; Aₙᵏ: không hoàn lại + thứ tự; C(n,k): không hoàn lại + không thứ tự.", condition: "Tử và mẫu phải đếm theo cùng một quy ước.", trap: "Trộn lẫn mẫu đếm có thứ tự với tử đếm không thứ tự." },

    /* --- Nhóm 4a: W06-W07 Rời rạc --- */
    { id: "f4-pmf", group: 4, groupName: "Nhóm 4a [W6–W7] · Phân phối rời rạc", week: "W06", name: "PMF & CDF rời rạc", latex: "p_X(x) = P(X=x), \\quad F_X(t) = P(X \\le t) = \\sum_{x \\le t} p_X(x)", meaning: "CDF dạng bậc thang liên tục phải, bước nhảy tại x là p_X(x).", condition: "Với biến nguyên: P(a ≤ X ≤ b) = F(b) − F(a − 1).", trap: "Nhầm P(X < a) với F(a) — với biến rời rạc P(X < a) = F(a − 1)." },
    { id: "f4-bern", group: 4, groupName: "Nhóm 4a [W6–W7] · Phân phối rời rạc", week: "W06", name: "Bernoulli(p) & Nhị thức Bin(n, p)", latex: "P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\quad E=np,\\; \\mathrm{Var}=np(1-p)", meaning: "Đếm số thành công trong n phép thử độc lập, xác suất mỗi lần p.", condition: "4 điều kiện: n cố định, kết cục 0/1, độc lập, p không đổi.", trap: "Dùng Nhị thức khi rút không hoàn lại từ tổng thể nhỏ (cần Siêu bội)." },
    { id: "f4-hyp", group: 4, groupName: "Nhóm 4a [W6–W7] · Phân phối rời rạc", week: "W06", name: "Siêu bội Hypergeom(N, K, n)", latex: "P(X=k) = \\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}, \\quad \\mathrm{Var} = np(1-p)\\frac{N-n}{N-1}", meaning: "p = K/N; hệ số (N−n)/(N−1) điều chỉnh giảm phương sai do rút không hoàn lại.", condition: "Xấp xỉ tốt bằng Bin(n, K/N) khi n ≤ 10% N.", trap: "Quên hệ số FPC khi mẫu chiếm tỷ trọng lớn tổng thể." },
    { id: "f4-pois", group: 4, groupName: "Nhóm 4a [W6–W7] · Phân phối rời rạc", week: "W06", name: "Poisson(λ)", latex: "P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}, \\quad E = \\lambda,\\; \\mathrm{Var} = \\lambda", meaning: "Đếm số sự kiện trong khoảng thời gian/không gian với tốc độ trung bình λ = r·t.", condition: "Tốc độ ổn định, khoảng rời nhau độc lập. Xấp xỉ Bin(n,p) khi n lớn, p nhỏ.", trap: "Quên quy đổi λ theo độ dài khoảng mới." },

    /* --- Nhóm 4b: W07 Liên tục --- */
    { id: "f4b-pdf", group: 5, groupName: "Nhóm 4b [W7] · Phân phối liên tục", week: "W07", link: weekLinks.W07, name: "PDF & CDF liên tục", latex: "P(a < X < b) = \\int_a^b f_X(x)\\,dx = F_X(b) - F_X(a), \\quad F_X'(x)=f_X(x)", meaning: "Xác suất là diện tích dưới đường mật độ; P(X = a) = 0.", condition: "f_X(x) ≥ 0 và ∫ f_X(x) dx = 1. Mật độ f_X(x) có thể lớn hơn 1!", trap: "Hiểu nhầm giá trị f(x) tại một điểm là xác suất tại điểm đó." },
    { id: "f4b-unif", group: 5, groupName: "Nhóm 4b [W7] · Phân phối liên tục", week: "W07", link: weekLinks.W07, name: "Đều liên tục U(a, b)", latex: "f(x) = \\frac{1}{b-a}, \\quad E = \\frac{a+b}{2}, \\quad \\mathrm{Var} = \\frac{(b-a)^2}{12}", meaning: "Mật độ không đổi trên [a, b]; xác suất tỉ lệ với độ dài khoảng con.", condition: "a < x < b; bằng 0 ngoài [a, b].", trap: "Đưa phần khoảng nằm ngoài miền [a, b] vào tính độ dài." },
    { id: "f4b-exp", group: 5, groupName: "Nhóm 4b [W7] · Phân phối liên tục", week: "W07", link: weekLinks.W07, name: "Phân phối Mũ Exp(λ)", latex: "f(x) = \\lambda e^{-\\lambda x},\\; P(X>t)=e^{-\\lambda t},\\; E=\\frac{1}{\\lambda},\\; \\mathrm{Var}=\\frac{1}{\\lambda^2}", meaning: "Thời gian chờ giữa hai sự kiện Poisson. Có tính không nhớ: P(X>s+t|X>s)=P(X>t).", condition: "x ≥ 0, tốc độ λ > 0.", trap: "Nhầm tham số tốc độ λ với trung bình μ = 1/λ." },
    { id: "f4b-norm", group: 5, groupName: "Nhóm 4b [W7] · Phân phối liên tục", week: "W07", link: weekLinks.W07, name: "Phân phối Chuẩn N(μ, σ²)", latex: "Z = \\frac{X-\\mu}{\\sigma} \\sim \\mathcal{N}(0,1), \\quad P(X\\le x)=\\Phi\\!\\left(\\frac{x-\\mu}{\\sigma}\\right)", meaning: "Quy tắc 68–95–99,7% ứng với ±1σ, ±2σ, ±3σ. Φ(−z) = 1 − Φ(z).", condition: "Tham số thứ hai là phương sai σ² (không phải σ).", trap: "Thay σ² vào mẫu số của z-score thay vì σ = √σ²." },
    { id: "f4b-chi-t", group: 5, groupName: "Nhóm 4b [W7] · Phân phối liên tục", week: "W07", link: weekLinks.W07, name: "Khi-bình phương χ²_ν & Student t_ν", latex: "V = \\sum_{i=1}^\\nu Z_i^2 \\sim \\chi^2_\\nu, \\quad T = \\frac{Z}{\\sqrt{V/\\nu}} \\sim t_\\nu", meaning: "χ²_ν không âm, lệch phải (E=ν, Var=2ν). t_ν đối xứng, đuôi dày hơn chuẩn (Var=ν/(ν−2) khi ν>2).", condition: "Zᵢ ~ i.i.d. N(0,1); Z độc lập V.", trap: "Xem t_ν giống hệt chuẩn tắc khi ν nhỏ." },

    /* --- Nhóm 5: W07 Kỳ vọng, Var, CLT --- */
    { id: "f5-ev", group: 6, groupName: "Nhóm 5 [W7] · Kỳ vọng, Luật √n & CLT", week: "W07", link: weekLinks.W07, name: "Kỳ vọng, Tính tuyến tính & LOTUS", latex: "E(aX+bY) = aE(X)+bE(Y), \\quad E[g(X)] = \\sum g(x)p(x)", meaning: "Trọng tâm vật lý của phân phối; tuyến tính luôn đúng mà không cần độc lập.", condition: "Nói chung E[g(X)] ≠ g(E(X)) khi g phi tuyến (bất đẳng thức Jensen).", trap: "Tự ý tính g(E(X)) thay vì E[g(X)]." },
    { id: "f5-var", group: 6, groupName: "Nhóm 5 [W7] · Kỳ vọng, Luật √n & CLT", week: "W07", link: weekLinks.W07, name: "Phương sai & Hiệp phương sai", latex: "\\mathrm{Var}(X)=E(X^2)-[E(X)]^2, \\quad \\mathrm{Var}(X\\pm Y)=\\mathrm{Var}(X)+\\mathrm{Var}(Y)\\pm 2\\mathrm{Cov}(X,Y)", meaning: "Khi X, Y độc lập (hoặc Cov=0), phương sai của cả tổng và hiệu đều CỘNG.", condition: "Biến đổi tuyến tính: Var(aX+b) = a²Var(X), SD(aX+b) = |a|SD(X).", trap: "Trừ phương sai khi tính Var(X − Y)!" },
    { id: "f5-sqrt", group: 6, groupName: "Nhóm 5 [W7] · Kỳ vọng, Luật √n & CLT", week: "W07", link: weekLinks.W07, name: "Tổng & Trung bình i.i.d. (Luật √n)", latex: "E(S_n)=n\\mu,\\; \\mathrm{SD}(S_n)=\\sigma\\sqrt{n} \\quad|\\quad E(\\bar{X}_n)=\\mu,\\; \\mathrm{SD}(\\bar{X}_n)=\\frac{\\sigma}{\\sqrt{n}}", meaning: "Tăng n lên 4 lần → SD tổng tăng gấp đôi, SD trung bình giảm một nửa.", condition: "Đúng cho mọi n ≥ 1 khi i.i.d., không cần phân phối chuẩn hay CLT.", trap: "Nhầm tốc độ hội tụ sai số chuẩn là 1/n thay vì 1/√n." },
    { id: "f5-cheb", group: 6, groupName: "Nhóm 5 [W7] · Kỳ vọng, Luật √n & CLT", week: "W07", link: weekLinks.W07, name: "Bất đẳng thức Markov & Chebyshev", latex: "P(X\\ge a)\\le \\frac{E(X)}{a}, \\quad P(|X-\\mu|\\ge k\\sigma)\\le \\frac{1}{k^2}", meaning: "Cận trên an toàn không cần biết dạng phân phối. Cho X̄ₙ: P(|X̄ₙ−μ|≥ε) ≤ σ²/(nε²).", condition: "Markov cần X ≥ 0, a > 0; Chebyshev cần σ² hữu hạn, k > 0.", trap: "Nhầm cận Chebyshev là xác suất chính xác (nó rất rộng so với chuẩn)." },
    { id: "f5-clt", group: 6, groupName: "Nhóm 5 [W7] · Kỳ vọng, Luật √n & CLT", week: "W07", link: weekLinks.W07, name: "Định lý Giới hạn Trung tâm (CLT)", latex: "Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} = \\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1)", meaning: "Khi n đủ lớn, phân phối của tổng/trung bình i.i.d. hội tụ về hình chuông chuẩn.", condition: "i.i.d., 0 < σ² < ∞, n đủ lớn (gốc lệch mạnh cần n > 30).", trap: "Nhầm CLT với WLLN (WLLN nói về điểm tiến tới μ; CLT nói về hình dạng quanh μ)." },
    { id: "f5-cc", group: 6, groupName: "Nhóm 5 [W7] · Kỳ vọng, Luật √n & CLT", week: "W07", link: weekLinks.W07, name: "Xấp xỉ chuẩn cho Nhị thức (+CC)", latex: "P(X \\le k) \\approx \\Phi\\!\\left(\\frac{k + 0{,}5 - np}{\\sqrt{np(1-p)}}\\right)", meaning: "Hiệu chỉnh liên tục ±0,5 bù cho việc lấy diện tích liên tục xấp xỉ cột rời rạc.", condition: "Cần np ≥ 10 và n(1−p) ≥ 10.", trap: "Quên cộng/trừ 0,5 (hoặc ±1 khi bước nhảy giá trị là 2)." },

    /* --- Nhóm 6: W09 --- */
    { id: "f6-ci-mu", group: 7, groupName: "Nhóm 6 [W9] · Ước lượng & KTC", week: "W09", name: "Khoảng tin cậy cho trung bình μ", latex: "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\quad\\text{hoặc}\\quad \\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\frac{s}{\\sqrt{n}}", meaning: "Dùng z khi biết σ hoặc n rất lớn; dùng t (df=n−1) khi chưa biết σ.", condition: "Khoảng t luôn rộng hơn khoảng z cùng mức tin cậy.", trap: "Diễn giải sai '95% xác suất μ nằm trong khoảng này' thay vì độ tin cậy của quy trình." },
    { id: "f6-ci-p", group: 7, groupName: "Nhóm 6 [W9] · Ước lượng & KTC", week: "W09", name: "Khoảng tin cậy tỉ lệ (Wald) & Cỡ mẫu", latex: "\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}, \\quad n \\ge \\frac{z_{\\alpha/2}^2\\, p_0(1-p_0)}{E^2}", meaning: "Chưa biết p₀ thì chọn p₀ = 0,5 (tối đa hóa cỡ mẫu). Giảm biên E đi nửa → n tăng 4 lần.", condition: "Wald cần n·p̂ ≥ 10 và n(1−p̂) ≥ 10 (không đạt → Wilson).", trap: "Làm tròn xuống khi tính cỡ mẫu n (luôn làm tròn LÊN)." },

    /* --- Nhóm 7: W10-W11 --- */
    { id: "f7-boot", group: 8, groupName: "Nhóm 7 [W10–W11] · Bootstrap & Kiểm định", week: "W10", name: "Bootstrap SE & KTC phân vị", latex: "\\mathrm{SE}_{\\text{boot}} = \\sqrt{\\frac{1}{B-1}\\sum (T_b^* - \\bar{T}^*)^2}, \\quad [q_{0{,}025}^*,\\; q_{0{,}975}^*]", meaning: "Lấy mẫu lại cỡ n có hoàn lại B lần từ mẫu gốc.", condition: "Tâm Bootstrap là thống kê mẫu; không sửa được chệch chọn mẫu.", trap: "Nghĩ Bootstrap tạo thêm dữ liệu mới hoặc khắc phục mẫu quá nhỏ." },
    { id: "f7-z1", group: 8, groupName: "Nhóm 7 [W10–W11] · Bootstrap & Kiểm định", week: "W10", name: "Kiểm định 1 tỉ lệ (H₀: p = p₀)", latex: "Z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}", meaning: "Dùng p₀ trong SE dưới giả thuyết không H₀.", condition: "np₀ ≥ 10 và n(1−p₀) ≥ 10.", trap: "Thay nhầm p̂ vào công thức SE khi kiểm định." },
    { id: "f7-welch", group: 8, groupName: "Nhóm 7 [W10–W11] · Bootstrap & Kiểm định", week: "W11", name: "Kiểm định 2 trung bình: Welch t & Ghép cặp", latex: "T_{\\text{Welch}} = \\frac{(\\bar{X}_1-\\bar{X}_2)-\\Delta_0}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}, \\quad T_{\\text{pair}} = \\frac{\\bar{D}-\\Delta_0}{s_D/\\sqrt{n}}", meaning: "Độc lập mặc định dùng Welch t; đo lặp cùng đơn vị dùng ghép cặp (Dᵢ = X₁ᵢ−X₂ᵢ).", condition: "Kiểm tra tính độc lập vs ghép cặp trước khi chọn.", trap: "Dùng t độc lập cho dữ liệu trước–sau trên cùng một người." },

    /* --- Nhóm 8: W11 Chi2 --- */
    { id: "f8-chi2", group: 9, groupName: "Nhóm 8 [W11] · χ², Lực & Bonferroni", week: "W11", name: "Kiểm định χ² (GoF & Độc lập)", latex: "Q = \\sum \\frac{(O - E)^2}{E} \\approx \\chi^2_{\\text{df}}, \\quad E_{ij} = \\frac{H_i \\cdot C_j}{n}", meaning: "GoF: df = k − 1; Độc lập bảng r×c: df = (r−1)(c−1).", condition: "Mọi tần số kỳ vọng E ≥ 5 (không kiểm tra O ≥ 5). Luôn kiểm định 1 phía phải.", trap: "Kiểm tra điều kiện trên tần số quan sát O thay vì kỳ vọng E." },
    { id: "f8-bonf", group: 9, groupName: "Nhóm 8 [W11] · χ², Lực & Bonferroni", week: "W11", name: "Lạm phát Sai lầm Loại I & Bonferroni", latex: "P(\\ge 1\\text{ báo giả}) = 1-(1-\\alpha)^m, \\quad \\alpha_{\\text{Bonf}} = \\frac{\\alpha}{m}", meaning: "Chạy m kiểm định làm tăng nhanh xác suất báo động giả.", condition: "Bonferroni không cần giả định độc lập nhưng làm giảm lực kiểm định.", trap: "Chạy 20 kiểm định ở α = 0,05 và báo cáo 1 kết quả 'có ý nghĩa' như khám phá chắc chắn." },

    /* --- Nhóm 9: W12-W13 --- */
    { id: "f9-bias", group: 10, groupName: "Nhóm 9 [W12–W13] · Nhân quả & Thiết kế", week: "W12", name: "Phân tích Chệch chọn mẫu", latex: "E[Y\\mid Z=1] - E[Y\\mid Z=0] = \\mathrm{ATT} + \\underbrace{\\big(E[Y(0)\\mid Z=1]-E[Y(0)\\mid Z=0]\\big)}_{\\text{Chệch chọn}}", meaning: "Hiệu thô quan sát bằng tác động điều trị cộng chệch chọn.", condition: "Gán ngẫu nhiên (RCT) làm chệch chọn = 0.", trap: "Đồng nhất hiệu thô quan sát với ATE trong nghiên cứu quan sát." },
    { id: "f9-did", group: 10, groupName: "Nhóm 9 [W12–W13] · Nhân quả & Thiết kế", week: "W13", name: "Khác biệt trong khác biệt (DiD) & Hiệu ứng cụm (DE)", latex: "\\mathrm{DiD} = (\\bar{Y}_{T,1}-\\bar{Y}_{T,0})-(\\bar{Y}_{C,1}-\\bar{Y}_{C,0}), \\quad \\mathrm{DE} = 1+(m-1)\\rho", meaning: "DiD loại bỏ khác biệt nền cố định; DE phóng đại phương sai khi lấy mẫu theo cụm.", condition: "DiD đòi hỏi giả định xu hướng song song.", trap: "Phân tích thí nghiệm gán theo cụm như gán cá nhân (SE bị ước lượng thấp giả tạo)." },

    /* --- Nhóm 10: W14-W15 --- */
    { id: "f10-vif", group: 11, groupName: "Nhóm 10 [W14–W15] · Dự đoán & Logistic", week: "W14", name: "R² hiệu chỉnh, RMSE & VIF", latex: "R^2_{\\text{adj}} = 1-(1-R^2)\\frac{n-1}{n-p-1}, \\quad \\mathrm{VIF}_j = \\frac{1}{1-R_j^2}", meaning: "VIF > 5 cảnh báo đa cộng tuyến làm phình SE(bⱼ) lên √VIF lần.", condition: "Chốt mô hình bằng k-fold CV / Validation RMSE.", trap: "Dùng R² thô để so sánh mô hình có số lượng biến khác nhau." },
    { id: "f10-logit", group: 11, groupName: "Nhóm 10 [W14–W15] · Dự đoán & Logistic", week: "W15", name: "Hồi quy Logistic, Odds & F₁", latex: "\\hat{p} = \\frac{1}{1+e^{-\\eta}}, \\quad \\mathrm{odds} = e^{\\eta}, \\quad F_1 = \\frac{2PR}{P+R}", meaning: "Tăng xⱼ thêm 1 đơn vị nhân Odds lên exp(bⱼ); F₁ cân bằng Precision và Recall.", condition: "Chọn ngưỡng t trên tập Validation; Test chỉ mở đúng 1 lần.", trap: "Dùng Accuracy khi dữ liệu mất cân bằng lớp nghiêm trọng." }
  ];

  const decisionTrees = {
    tree1: {
      title: "Cây 1 · Tóm tắt & Phân phối (W01–W07)",
      subtitle: "Chọn công cụ mô tả dữ liệu hoặc mô hình phân phối xác suất phù hợp.",
      start: "q0",
      nodes: {
        q0: {
          q: "Bạn đang cần tóm tắt dữ liệu có sẵn hay chọn phân phối xác suất cho biến ngẫu nhiên X?",
          options: [
            { label: "Tóm tắt dữ liệu (W01–W04)", desc: "Histogram, Boxplot, trung bình, hồi quy mô tả", next: "q_sum" },
            { label: "Chọn phân phối xác suất (W06–W07)", desc: "Tìm P(X=k), P(a<X<b), E(X), Var(X)", next: "q_dist" }
          ]
        },
        q_sum: {
          q: "Loại biến đang phân tích là gì?",
          options: [
            { label: "Biến phân loại (Categorical)", desc: "Nhóm, nhãn, màu sắc, trạng thái", next: "r_cat" },
            { label: "1 biến số (Numerical)", desc: "Cân nặng, điểm thi, thu nhập", next: "q_num1" },
            { label: "2+ biến số", desc: "Tìm mối liên hệ, dự đoán đường thẳng", next: "r_ols" }
          ]
        },
        r_cat: {
          result: true, week: "W01–W03",
          name: "Tần suất, Mốt & Bảng liên hợp 100%",
          latex: "p_{\\text{gộp}} = w p_1 + (1-w) p_2",
          condition: "1 biến: đếm tần suất, biểu đồ cột. 2 biến: bảng liên hợp & cột chồng 100%.",
          trap: "Cảnh giác Nghịch lý Simpson khi gộp các nhóm con có cỡ mẫu rất lệch nhau."
        },
        q_num1: {
          q: "Hình dạng phân phối của biến số như thế nào?",
          options: [
            { label: "Gần đối xứng, ít ngoại lai", desc: "Cần tổng hoặc làm việc với mô hình tuyến tính", next: "r_mean" },
            { label: "Lệch mạnh / Có ngoại lai cực đoan", desc: "Ví dụ thu nhập, khối lượng trải nhiều bậc", next: "r_med" }
          ]
        },
        r_mean: {
          result: true, week: "W02",
          name: "Trung bình (x̄) & Độ lệch chuẩn (s)",
          latex: "\\bar{x} = \\frac{1}{n}\\sum x_i,\\quad s = \\sqrt{\\frac{1}{n-1}\\sum(x_i-\\bar{x})^2}",
          condition: "Tối thiểu hóa sai số bình phương L(c) = ∑(xᵢ − c)².",
          trap: "Rất nhạy với điểm ngoại lai."
        },
        r_med: {
          result: true, week: "W02–W03",
          name: "Trung vị (Med), IQR & Biến đổi Log",
          latex: "\\mathrm{IQR} = Q_3 - Q_1,\\quad y = \\ln(x)",
          condition: "Bền vững trước ngoại lai; tối thiểu hóa A(c) = ∑|xᵢ − c|.",
          trap: "Nếu dữ liệu dương trải nhiều bậc độ lớn, nên xét thang ln(x) để nhìn tỉ lệ nhân."
        },
        r_ols: {
          result: true, week: "W04",
          name: "Scatter + Pearson r + OLS",
          latex: "b_1 = r\\frac{s_y}{s_x},\\quad b_0 = \\bar{y} - b_1\\bar{x}",
          condition: "Dùng khi quan hệ gần tuyến tính; luôn vẽ phần dư kiểm tra.",
          trap: "Không diễn giải r cao là nhân quả; đường y~x và x~y khác nhau khi |r|<1."
        },
        q_dist: {
          q: "Biến ngẫu nhiên X là Rời rạc (đếm) hay Liên tục (đo đạc)?",
          options: [
            { label: "Rời rạc (W06)", desc: "X nhận giá trị nguyên 0, 1, 2, ...", next: "q_disc" },
            { label: "Liên tục (W07)", desc: "X đo trên khoảng thực, P = diện tích", next: "q_cont" }
          ]
        },
        q_disc: {
          q: "Cơ chế sinh ra giá trị đếm của X là gì?",
          options: [
            { label: "Đồng khả năng {1..m}", desc: "Gieo xúc xắc, rút thăm đều", next: "r_d_unif" },
            { label: "n lần thử cố định, độc lập / có hoàn lại", desc: "Xác suất thành công p không đổi", next: "r_bin" },
            { label: "Rút không hoàn lại từ N phần tử nhỏ", desc: "Có K phần tử mang đặc tính", next: "r_hyp" },
            { label: "Đếm sự kiện theo tốc độ trung bình r", desc: "Không có cận trên cứng", next: "r_pois" }
          ]
        },
        r_d_unif: { result: true, week: "W06", name: "Đều rời rạc {1..m}", latex: "P(X=k)=\\frac{1}{m},\\; E=\\frac{m+1}{2}", condition: "Tất cả m giá trị đều có cùng xác suất.", trap: "Tổng 2 xúc xắc KHÔNG đều (phân phối tam giác)." },
        r_bin: { result: true, week: "W06", name: "Nhị thức Binomial(n, p)", latex: "P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k},\\; E=np,\\; \\mathrm{Var}=np(1-p)", condition: "n cố định, kết cục 0/1, độc lập, p không đổi. Nếu np, n(1−p) ≥ 10 có thể xấp xỉ Chuẩn (+CC ±0,5).", trap: "Đừng quên kiểm tra tính độc lập." },
        r_hyp: { result: true, week: "W06", name: "Siêu bội Hypergeom(N, K, n)", latex: "P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}", condition: "Rút không hoàn lại; khi n ≤ 10%N có thể xấp xỉ bằng Bin(n, K/N).", trap: "Dùng phương sai Bin cho mẫu không hoàn lại lớn sẽ bị ước lượng cao." },
        r_pois: { result: true, week: "W06", name: "Poisson(λ = r·t)", latex: "P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!},\\; E=\\mathrm{Var}=\\lambda", condition: "Tốc độ ổn định, khoảng rời nhau độc lập.", trap: "Luôn đổi λ khớp đúng đơn vị độ dài khoảng cần tính." },
        q_cont: {
          q: "Bài toán liên tục mô tả hiện tượng nào?",
          options: [
            { label: "Mật độ phẳng trên đoạn [a, b]", desc: "Thời gian đến ngẫu nhiên trong khung giờ", next: "r_c_unif" },
            { label: "Thời gian chờ sự kiện Poisson", desc: "Có tính không nhớ", next: "r_exp" },
            { label: "Hình chuông / Tổng-TB i.i.d. (CLT)", desc: "Sai số đo, chiều cao, trung bình mẫu", next: "r_norm" }
          ]
        },
        r_c_unif: { result: true, week: "W07", link: weekLinks.W07, name: "Đều liên tục U(a, b)", latex: "f(x)=\\frac{1}{b-a},\\; E=\\frac{a+b}{2},\\; \\mathrm{Var}=\\frac{(b-a)^2}{12}", condition: "P tỉ lệ thuận với độ dài phần giao bên trong [a, b].", trap: "Phần khoảng vượt ra ngoài [a, b] có xác suất 0." },
        r_exp: { result: true, week: "W07", link: weekLinks.W07, name: "Mũ Exp(λ)", latex: "P(X>t)=e^{-\\lambda t},\\; E=\\frac{1}{\\lambda},\\; P(X>s+t\\mid X>s)=P(X>t)", condition: "λ > 0 là tốc độ sự kiện.", trap: "Đừng nhầm trung bình μ = 1/λ với tham số tốc độ λ." },
        r_norm: { result: true, week: "W07", link: weekLinks.W07, name: "Chuẩn N(μ, σ²) & Xấp xỉ CLT", latex: "Z = \\frac{X-\\mu}{\\sigma} \\sim \\mathcal{N}(0,1),\\quad Z_n = \\frac{\\bar{X}_n-\\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1)", condition: "Dùng quy tắc 68–95–99,7%. Nhị thức xấp xỉ Chuẩn khi np, n(1−p) ≥ 10.", trap: "Tham số thứ 2 là phương sai σ², nhưng chia z-score bằng độ lệch chuẩn σ!" }
      }
    },
    tree2: {
      title: "Cây 2 · Khoảng tin cậy & Kiểm định (W09–W11)",
      subtitle: "Chọn đúng công thức ước lượng khoảng tin cậy hoặc kiểm định giả thuyết.",
      start: "q0",
      nodes: {
        q0: {
          q: "Mục tiêu suy diễn thống kê của bạn là gì?",
          options: [
            { label: "Ước lượng khoảng tin cậy / Cỡ mẫu (W09)", desc: "Bao phủ tham số chưa biết μ hoặc p", next: "q_ci" },
            { label: "Kiểm định giả thuyết (W10–W11)", desc: "Bác bỏ hay chưa đủ bằng chứng bác bỏ H₀", next: "q_test" }
          ]
        },
        q_ci: {
          q: "Bạn đang ước lượng tham số nào?",
          options: [
            { label: "Trung bình μ", desc: "Biết σ / n lớn hay chưa biết σ?", next: "q_ci_mu" },
            { label: "Tỉ lệ p", desc: "Thành công / tổng số quan sát", next: "r_ci_p" },
            { label: "Thống kê phức tạp (không có SE)", desc: "Trung vị, độ dốc, IQR...", next: "r_boot" }
          ]
        },
        q_ci_mu: {
          q: "Bạn có biết độ lệch chuẩn tổng thể σ không?",
          options: [
            { label: "Biết σ (hoặc n rất lớn)", desc: "Dùng phân phối chuẩn tắc z", next: "r_ci_z" },
            { label: "Chưa biết σ, tổng thể gần chuẩn", desc: "Dùng Student t với df = n − 1", next: "r_ci_t" }
          ]
        },
        r_ci_z: { result: true, week: "W09", name: "KTC z cho trung bình μ", latex: "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}", condition: "Mốc z: 90%=1,645 · 95%=1,960 · 99%=2,576.", trap: "Biết σ rất hiếm ngoài thực tế." },
        r_ci_t: { result: true, week: "W09", name: "KTC t cho trung bình μ", latex: "\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\frac{s}{\\sqrt{n}}", condition: "df = n − 1; khoảng t luôn rộng hơn khoảng z.", trap: "Không dùng khi mẫu rất nhỏ và phân phối lệch cực mạnh." },
        r_ci_p: { result: true, week: "W09", name: "KTC tỉ lệ (Wald / Wilson)", latex: "\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}", condition: "Wald khi n·p̂ ≥ 10 và n(1−p̂) ≥ 10; ngược lại dùng Wilson.", trap: "Tính cỡ mẫu phải làm tròn LÊN, chưa biết p₀ lấy p₀ = 0,5." },
        r_boot: { result: true, week: "W10", name: "Bootstrap (rút có hoàn lại B lần)", latex: "[q_{0{,}025}^*,\\; q_{0{,}975}^*]", condition: "Hồi quy: rút cả cặp (xᵢ, yᵢ) đi liền nhau.", trap: "Không sửa được chệch chọn mẫu hoặc mẫu quá nhỏ." },
        q_test: {
          q: "Dạng dữ liệu và giả thuyết H₀ bạn đang kiểm định là gì?",
          options: [
            { label: "1 tỉ lệ (H₀: p = p₀)", desc: "Kiểm tra đồng xu cân đối, tỉ lệ lỗi", next: "r_t_p1" },
            { label: "So sánh 2 trung bình (μ₁ − μ₂ = Δ₀)", desc: "Độc lập hay ghép cặp?", next: "q_t_2mu" },
            { label: "Bảng tần số / Phân loại (χ²)", desc: "Độ phù hợp GoF hoặc độc lập r×c", next: "r_chi2" }
          ]
        },
        r_t_p1: { result: true, week: "W10", name: "Kiểm định 1 tỉ lệ (Binomial / z)", latex: "Z = \\frac{\\hat{p}-p_0}{\\sqrt{p_0(1-p_0)/n}}", condition: "Ưu tiên chính xác Bin(n,p₀); xấp xỉ khi np₀, n(1−p₀) ≥ 10.", trap: "Luôn dùng p₀ (KHÔNG dùng p̂) trong mẫu số SE!" },
        q_t_2mu: {
          q: "Hai mẫu có độc lập với nhau không?",
          options: [
            { label: "Ghép cặp (đo trước–sau trên cùng đơn vị)", desc: "Tính hiệu Dᵢ = X₁ᵢ − X₂ᵢ", next: "r_t_pair" },
            { label: "Độc lập (hai nhóm khác nhau)", desc: "Mặc định chọn Welch t", next: "r_t_welch" }
          ]
        },
        r_t_pair: { result: true, week: "W11", name: "Paired t-test (Ghép cặp)", latex: "T = \\frac{\\bar{D}-\\Delta_0}{s_D/\\sqrt{n}} \\sim t_{n-1}", condition: "n là số cặp; df = n − 1.", trap: "Dùng t 2 mẫu độc lập sẽ làm mất lợi ích khử nhiễu theo từng người." },
        r_t_welch: { result: true, week: "W11", name: "Welch t-test (mặc định 2 mẫu độc lập)", latex: "T = \\frac{(\\bar{X}_1-\\bar{X}_2)-\\Delta_0}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}", condition: "Không cần giả định σ₁ = σ₂; phương sai hai mẫu luôn CỘNG.", trap: "Tránh dùng kiểm định F để 'chọn' giữa Pooled t và Welch t." },
        r_chi2: { result: true, week: "W11", name: "Kiểm định Chi-bình phương χ²", latex: "Q = \\sum \\frac{(O-E)^2}{E} \\approx \\chi^2_{\\text{df}}", condition: "GoF: df=k−1; Độc lập: df=(r−1)(c−1). Mọi E ≥ 5.", trap: "Luôn kiểm định 1 phía phải; kiểm tra E ≥ 5 chứ không phải O ≥ 5." }
      }
    },
    tree3: {
      title: "Cây 3 · Nhân quả, Dự đoán & Phân loại (W12–W15)",
      subtitle: "Chọn chiến lược thiết kế nghiên cứu nhân quả hoặc mô hình dự đoán / phân loại.",
      start: "q0",
      nodes: {
        q0: {
          q: "Câu hỏi của bạn thuộc nhóm Nhân quả hay Dự đoán?",
          options: [
            { label: "Suy luận Nhân quả (W12–W13)", desc: "Tác động của can thiệp Z lên kết cục Y", next: "q_causal" },
            { label: "Dự đoán / Phân loại (W14–W15)", desc: "Dự đoán Y mới từ các đặc trưng X", next: "q_pred" }
          ]
        },
        q_causal: {
          q: "Bạn có thể gán ngẫu nhiên can thiệp (RCT / A/B test) không?",
          options: [
            { label: "Có → Thí nghiệm ngẫu nhiên (W13)", desc: "CRD, RBD hoặc Cluster", next: "r_rct" },
            { label: "Không → Nghiên cứu quan sát (W12–W13)", desc: "Phải xử lý biến nhiễu / chệch chọn", next: "q_obs" }
          ]
        },
        r_rct: { result: true, week: "W13", name: "Thiết kế RCT (CRD / RBD / Cluster)", latex: "\\mathrm{DE} = 1 + (m-1)\\rho,\\quad n_{\\text{eff}} \\approx \\frac{N}{\\mathrm{DE}}", condition: "Gán ngẫu nhiên làm Chệch chọn = 0 → hiệu thô không chệch cho ATE.", trap: "Nếu gán theo cụm (lớp/trường) thì bắt buộc phân tích ở cấp cụm!" },
        q_obs: {
          q: "Dữ liệu quan sát của bạn có cấu trúc nào?",
          options: [
            { label: "Đã đo đủ biến nhiễu X (+ Positivity)", desc: "Chuẩn hóa tầng hoặc ghép cặp", next: "r_gform" },
            { label: "Có trước/sau + nhóm đối chứng", desc: "Giả định xu hướng song song", next: "r_did" }
          ]
        },
        r_gform: { result: true, week: "W12", name: "G-formula (ATE) / Matching (ATT)", latex: "\\mathrm{ATE} = \\sum_x (\\bar{Y}_{1,x}-\\bar{Y}_{0,x})\\hat{P}(X=x)", condition: "Cần SUTVA, Ignorability và Positivity.", trap: "Không thể kiểm chứng giả định 'không có nhiễu ẩn chưa đo' chỉ từ dữ liệu." },
        r_did: { result: true, week: "W13", name: "Khác biệt trong khác biệt (DiD)", latex: "\\mathrm{DiD} = (\\bar{Y}_{T,1}-\\bar{Y}_{T,0})-(\\bar{Y}_{C,1}-\\bar{Y}_{C,0})", condition: "Cần xu hướng song song giữa nhóm can thiệp và đối chứng.", trap: "Bị chệch nếu có cú sốc riêng tác động lên một nhóm tại thời điểm can thiệp." },
        q_pred: {
          q: "Biến kết cục Y là số liên tục hay nhị phân {0, 1}?",
          options: [
            { label: "Số liên tục → Hồi quy Tuyến tính (W14)", desc: "Dự đoán giá nhà, điểm số, nhiệt độ", next: "r_reg" },
            { label: "Nhị phân {0,1} → Hồi quy Logistic (W15)", desc: "Phân loại bệnh/lành, lỗi/không lỗi", next: "r_logit" }
          ]
        },
        r_reg: { result: true, week: "W14", name: "Hồi quy Tuyến tính + CV RMSE + VIF", latex: "\\mathrm{RMSE}=\\sqrt{\\frac{1}{m}\\sum(y_i-\\hat{y}_i)^2},\\quad \\mathrm{VIF}_j=\\frac{1}{1-R_j^2}", condition: "Kiểm tra phần dư, đòn bẩy, Cook's D; VIF > 5 cảnh báo đa cộng tuyến.", trap: "Không dùng R² thô để so sánh các mô hình khác số biến." },
        r_logit: { result: true, week: "W15", name: "Hồi quy Logistic & Chọn ngưỡng t", latex: "\\hat{p}=\\frac{1}{1+e^{-\\eta}},\\quad F_1=\\frac{2PR}{P+R}", condition: "FN đắt → ưu tiên Recall (hạ t); FP đắt → ưu tiên Precision (nâng t). Kiểm tra Calibration.", trap: "Tuyệt đối không nhìn Accuracy khi lớp mất cân bằng; Test cuối chỉ mở 1 lần!" }
      }
    }
  };

  formulas.forEach(function (f) {
    if (!f.link && weekLinks[f.week]) {
      f.link = weekLinks[f.week];
    }
  });

  Object.keys(decisionTrees).forEach(function (tk) {
    const nodes = decisionTrees[tk].nodes || {};
    Object.keys(nodes).forEach(function (nk) {
      const node = nodes[nk];
      if (node && node.result && !node.link) {
        const m = String(node.week || "").match(/W\d{2}/);
        if (m && weekLinks[m[0]]) node.link = weekLinks[m[0]];
      }
    });
  });

  return { roadmap, formulas, decisionTrees, weekLinks };
})();
