export interface VideoStyleItem {
  id: string;
  name: string;
  origin: string;
  description: string;
  groups: string[];
  cost: string;
  // preview position inside the sheet: [sheet, column, row]
  cell?: number[];
  placeholder?: string;
  costLabel?: string;
  tried?: string;
  custom?: boolean;
}

export const videoStyleGroups: Record<string, string> = {
  "rec": "Đề xuất",
  "tried": "Đã dựng thử",
  "ref": "Kênh mẫu",
  "own": "Tự dạy Claude",
  "sm": "Người que",
  "c01": "Giới thiệu sản phẩm",
  "c02": "Video ngắn lan truyền",
  "c03": "AI và công nghệ",
  "c04": "Điều tra, vụ án",
  "c05": "Kinh doanh, tiền, bản đồ",
  "c06": "Cách vận hành, cắt lớp 3D",
  "c07": "Tư duy, tâm lý, sách",
  "c08": "Tiểu luận thị giác"
};

export const videoStyleCosts: Record<string, string> = {
  "free": "Không cần AI trả phí",
  "paid": "Cần AI trả phí",
  "unknown": "Chưa rõ chi phí",
  "none": ""
};

export const videoStylesList: VideoStyleItem[] = [
  {
    "id": "sm-b10",
    "name": "B10 Đời thường",
    "origin": "stickman-video-director",
    "description": "Hợp với: Thói quen dùng điện thoại, cơ hội bỏ lỡ, quyết định nhỏ. Đã chạy thử được trên máy không có card đồ họa. Hợp chuyện đời thường, thói quen.",
    "groups": [
      "sm",
      "rec",
      "tried"
    ],
    "cost": "free",
    "cell": [
      1,
      0,
      0
    ],
    "tried": "Video thử “Trì hoãn” 43 giây vẽ theo dáng kiểu này bằng mã tự viết."
  },
  {
    "id": "own-2d",
    "name": "Nhân vật 2D đầu tròn thân ống, tự dựng bằng code",
    "origin": "Tự dạy Claude · theo video của kênh Đất",
    "description": "Claude đo 12 ảnh mẫu thành bảng quy tắc có số, rồi viết mã Python vẽ nhân vật ra SVG, gắn 6 biểu cảm, cử động 24 khung hình mỗi giây và gói thành skill riêng. Nhân vật do mình tự đặt luật nên không giống kênh nào, dựng một lần dùng cho mọi tập. Chưa chạy thử.",
    "groups": [
      "own",
      "rec"
    ],
    "cost": "unknown",
    "placeholder": "2D tự dựng",
    "costLabel": "Theo video: không cần AI tạo ảnh"
  },
  {
    "id": "clean-vector-explainer",
    "name": "Giải thích bằng hình vector gọn gàng",
    "origin": "explainer-video · clean-vector-explainer",
    "description": "Bản mẫu nói đúng chuyện thói quen và bắt đầu việc khó.",
    "groups": [
      "ev",
      "c06",
      "rec",
      "tried"
    ],
    "cost": "free",
    "cell": [
      1,
      1,
      0
    ],
    "tried": "Đã chạy bản mẫu 24 giây của công cụ ngày 24/12."
  },
  {
    "id": "sm-b2",
    "name": "B2 Vẽ tay nhiều màu",
    "origin": "stickman-video-director",
    "description": "Hợp với: Giấc ngủ, thói quen, tâm lý đời thường. Bối cảnh nhiều màu, nhân vật rõ nét. Cần AI tạo ảnh nền.",
    "groups": [
      "sm",
      "rec"
    ],
    "cost": "paid",
    "cell": [
      1,
      2,
      0
    ]
  },
  {
    "id": "kurzgesagt-cosmos",
    "name": "Khoa học vũ trụ bằng hình vector phẳng",
    "origin": "explainer-video · kurzgesagt-cosmos",
    "description": "Nhân vật phẳng nhiều màu, hợp khoa học đời thường.",
    "groups": [
      "ev",
      "c06",
      "rec",
      "tried"
    ],
    "cost": "free",
    "cell": [
      1,
      3,
      0
    ],
    "tried": "Đã chạy bản mẫu 24 giây của công cụ ngày 24/12."
  },
  {
    "id": "infographics-flat-motion",
    "name": "Đồ họa thông tin phẳng, đậm",
    "origin": "explainer-video · infographics-flat-motion",
    "description": "Người vẽ phẳng, hợp giải thích có số liệu.",
    "groups": [
      "ev",
      "c02",
      "rec"
    ],
    "cost": "free",
    "cell": [
      1,
      4,
      0
    ]
  },
  {
    "id": "cgpgrey-stick-logic",
    "name": "Người que đơn sắc giảng logic",
    "origin": "explainer-video · cgpgrey-stick-logic",
    "description": "Người que tô màu. Hợp giảng giải logic, luật lệ.",
    "groups": [
      "ev",
      "c07",
      "rec",
      "tried"
    ],
    "cost": "free",
    "cell": [
      1,
      0,
      1
    ],
    "tried": "Đã chạy bản mẫu 24 giây của công cụ ngày 24/12."
  },
  {
    "id": "sm-b9",
    "name": "B9 Bảng trắng",
    "origin": "stickman-video-director",
    "description": "Hợp với: Tâm lý, thói quen, quy trình, so sánh. Không cần AI trả phí, hợp “Vì sao…”.",
    "groups": [
      "sm",
      "rec"
    ],
    "cost": "free",
    "cell": [
      1,
      1,
      1
    ]
  },
  {
    "id": "mindset-minimal-ink",
    "name": "Tiểu luận tư duy nét mực tối giản",
    "origin": "explainer-video · mindset-minimal-ink",
    "description": "Bản mẫu về chú ý và thói quen, nét phấn tối giản.",
    "groups": [
      "ev",
      "c07",
      "rec",
      "tried"
    ],
    "cost": "free",
    "cell": [
      1,
      2,
      1
    ],
    "tried": "Đã chạy bản mẫu 24 giây của công cụ ngày 24/12."
  },
  {
    "id": "satire-punch-explainer",
    "name": "Giải thích kiểu châm biếm",
    "origin": "explainer-video · satire-punch-explainer",
    "description": "Giải thích pha hài, nhân vật nét màu.",
    "groups": [
      "ev",
      "c02",
      "rec"
    ],
    "cost": "free",
    "cell": [
      1,
      3,
      1
    ]
  },
  {
    "id": "sm-a4",
    "name": "A4 Kể chuyện ấm áp",
    "origin": "stickman-video-director",
    "description": "Hợp với: Cảm xúc đời thường, các mối quan hệ. Đẹp nhất cho chuyện đời thường, nhưng dùng AI tạo video trả phí.",
    "groups": [
      "sm",
      "rec"
    ],
    "cost": "paid",
    "cell": [
      1,
      4,
      1
    ]
  },
  {
    "id": "own-blender",
    "name": "Truyện 3D “Nếu bạn…” dựng bằng Blender",
    "origin": "Tự dạy Claude · theo video của One Person Business",
    "description": "Claude điều khiển Blender dựng nhân vật và bối cảnh 3D, học phong cách từ 10–15 ảnh chụp màn hình. Hình có ánh sáng và chiều sâu, nhưng nặng máy và dựng lâu.",
    "groups": [
      "own",
      "tried"
    ],
    "cost": "unknown",
    "placeholder": "3D Blender",
    "costLabel": "Theo video: không cần AI tạo ảnh",
    "tried": "Đã dựng thử đoạn mở đầu 23 giây của tập “Cái lỗ trên nắp bút bi” bằng Blender ngày 24/12."
  },
  {
    "id": "ref-diendat",
    "name": "Khối 3D giải thích công trình",
    "origin": "Kênh mẫu: Điện Và Đất (Facebook)",
    "description": "Mô hình 3D khối đơn giản, giọng đọc, phụ đề lớn. Reel sân vận động của kênh vượt 1 triệu lượt xem. Gần nhất trong công cụ: Cắt lớp máy móc 3D, Hạ tầng đô thị tách lớp.",
    "groups": [
      "ref"
    ],
    "cost": "none",
    "placeholder": "Điện Và Đất (Facebook)"
  },
  {
    "id": "ref-cuong",
    "name": "Người thật nói, xen đồ họa động",
    "origin": "Kênh mẫu: CuongMeAI (YouTube)",
    "description": "Quay người nói trước máy quay, chèn thẻ số và chữ chạy theo lời. Cần lộ mặt hoặc dùng người đại diện ảo. Không dựng được bằng hai công cụ trong bảng này.",
    "groups": [
      "ref"
    ],
    "cost": "none",
    "placeholder": "CuongMeAI (YouTube)"
  },
  {
    "id": "ref-roblox",
    "name": "Ghép hình 2D, thoại hài",
    "origin": "Kênh mẫu: Anh Roblox (Facebook)",
    "description": "Nhân vật cắt ghép trên ảnh nền thật, tiếng cười đến từ lời thoại. Nhân vật của trang lấy từ phim có bản quyền. Gần nhất trong công cụ: Truyện meme (B6).",
    "groups": [
      "ref"
    ],
    "cost": "none",
    "placeholder": "Anh Roblox (Facebook)"
  },
  {
    "id": "ref-toi",
    "name": "Truyện “Nếu bạn…” nhân vật đầu tròn",
    "origin": "Kênh mẫu: TOI (YouTube)",
    "description": "Kể ở ngôi thứ hai, nhân vật 2D trên bối cảnh có chiều sâu, video dài 15–25 phút. Nhiều khả năng dùng AI tạo video. Gần nhất trong công cụ: Kể chuyện ấm áp (A4), Đời thường (B10).",
    "groups": [
      "ref"
    ],
    "cost": "none",
    "placeholder": "TOI (YouTube)"
  },
  {
    "id": "ref-monka",
    "name": "Công trình 3D khối thấp nhìn từ trên cao",
    "origin": "Kênh mẫu: Monka Xây Dựng (YouTube)",
    "description": "Cảnh sông, cầu, nhà dựng bằng khối 3D đơn giản có viền đậm, máy quay bay từ trên cao. Nhãn số liệu màu vàng, phụ đề chạy từng chữ, lời kể ở ngôi “bạn”. Video Cầu Cần Thơ dài 78 giây đạt 158.101 lượt xem. Gần nhất trong bảng: nhóm Cách vận hành, cắt lớp 3D, hoặc kiểu Blender ở nhóm Tự dạy Claude.",
    "groups": [
      "ref"
    ],
    "cost": "none",
    "placeholder": "Monka Xây Dựng (YouTube)"
  },
  {
    "id": "ref-bdpm",
    "name": "Nhân vật khối vuông 3D, giải thích pha hài",
    "origin": "Kênh mẫu: Bạn Đã Phát Minh (YouTube)",
    "description": "Nhân vật thân khối vuông trong cảnh 3D có bóng đổ mềm. Mỗi đoạn theo nhịp “Nhưng… Thế là bạn…”, kèm một nhân vật phụ gây cười. Video con tàu trên nóc ba tòa nhà dài 110 giây đạt 79.283 lượt xem. Mình đã tự dựng thử 49 giây kiểu này bằng code riêng. Gần nhất trong bảng: kiểu Blender ở nhóm Tự dạy Claude.",
    "groups": [
      "ref",
      "tried"
    ],
    "cost": "none",
    "placeholder": "Bạn Đã Phát Minh (YouTube)",
    "tried": "Đã tự dựng thử 49 giây kiểu này bằng mã riêng."
  },
  {
    "id": "ref-studded",
    "name": "Bản đồ có nhân vật, kể chuyện phá án",
    "origin": "Kênh mẫu: Studded Planet (YouTube), qua video của Radar Kênh",
    "description": "Các nước trên bản đồ được vẽ thành nhân vật có mắt, kèm một linh vật dẫn chuyện. Video dài 9–17 phút, bản cao nhất đạt 1,2 triệu lượt xem, hai bản mới nhất chỉ 15 nghìn và 5,7 nghìn. Mình đã tự dựng thử 16 giây kiểu này bằng code riêng. Gần nhất trong bảng: nhóm Kinh doanh, tiền, bản đồ.",
    "groups": [
      "ref",
      "tried"
    ],
    "cost": "none",
    "placeholder": "Studded Planet (YouTube), qua video của Radar Kênh",
    "tried": "Đã tự dựng thử 16 giây kiểu này bằng mã riêng."
  },
  {
    "id": "sm-a1",
    "name": "A1 Đen trắng cổ điển",
    "origin": "stickman-video-director",
    "description": "Hợp với: Khái niệm khoa học, phát triển bản thân.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      0,
      2
    ]
  },
  {
    "id": "sm-a2",
    "name": "A2 Pop hiện đại",
    "origin": "stickman-video-director",
    "description": "Hợp với: Công cụ AI, sản phẩm công nghệ.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      1,
      2
    ]
  },
  {
    "id": "sm-a3",
    "name": "A3 Hang động tiền sử",
    "origin": "stickman-video-director",
    "description": "Hợp với: Châm biếm công sở, ngụ ngôn.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      2,
      2
    ]
  },
  {
    "id": "sm-a5",
    "name": "A5 Hoạt hình lịch sử",
    "origin": "stickman-video-director",
    "description": "Hợp với: Lịch sử thế giới, đời sống xưa.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      3,
      2
    ]
  },
  {
    "id": "sm-a6",
    "name": "A6 Phim đen ánh hổ phách",
    "origin": "stickman-video-director",
    "description": "Hợp với: Chuyện giả định, ly kỳ có nút thắt.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      4,
      2
    ]
  },
  {
    "id": "sm-a7",
    "name": "A7 Hoạt hình tay chân dẻo kiểu xưa",
    "origin": "stickman-video-director",
    "description": "Hợp với: Hài phi lý, ngụ ngôn đời thường.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      0,
      3
    ]
  },
  {
    "id": "sm-a8",
    "name": "A8 Phong cảnh vẽ tay tươi sáng",
    "origin": "stickman-video-director",
    "description": "Hợp với: Hành trình, phiêu lưu đời thường. Công cụ đặt tên kiểu này theo một hãng phim Nhật.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      1,
      3
    ]
  },
  {
    "id": "sm-a9",
    "name": "A9 Thế giới khối vuông",
    "origin": "stickman-video-director",
    "description": "Hợp với: Phiêu lưu ngắn, giải đố xây dựng.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      2,
      3
    ]
  },
  {
    "id": "sm-a10",
    "name": "A10 Giấy cắt stop-motion",
    "origin": "stickman-video-director",
    "description": "Hợp với: Ngụ ngôn không lời, hài hình thể.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      3,
      3
    ]
  },
  {
    "id": "sm-b1",
    "name": "B1 Nét mảnh tối giản",
    "origin": "stickman-video-director",
    "description": "Hợp với: Giải thích kiến thức, khoa học, giới thiệu sản phẩm.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      4,
      3
    ]
  },
  {
    "id": "sm-b3",
    "name": "B3 TV cổ",
    "origin": "stickman-video-director",
    "description": "Hợp với: Chuyện lạ, tập tính động vật, bí ẩn ngắn.",
    "groups": [
      "sm"
    ],
    "cost": "free",
    "cell": [
      1,
      0,
      4
    ]
  },
  {
    "id": "sm-b4",
    "name": "B4 Kinh dị sinh tồn",
    "origin": "stickman-video-director",
    "description": "Hợp với: Quy tắc sinh tồn, truyền thuyết đô thị.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      1,
      4
    ]
  },
  {
    "id": "sm-b5",
    "name": "B5 Người dẫn hoạt hình",
    "origin": "stickman-video-director",
    "description": "Hợp với: Giải thích có người dẫn, bình luận hài.",
    "groups": [
      "sm"
    ],
    "cost": "unknown",
    "cell": [
      1,
      2,
      4
    ],
    "costLabel": "Chưa rõ chi phí"
  },
  {
    "id": "sm-b6",
    "name": "B6 Truyện meme",
    "origin": "stickman-video-director",
    "description": "Hợp với: Lịch sử lạ, chuyện lừa đảo, hài có cú lật.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      3,
      4
    ]
  },
  {
    "id": "sm-b7",
    "name": "B7 Sân khấu pixel",
    "origin": "stickman-video-director",
    "description": "Hợp với: Lựa chọn trong đời, ngụ ngôn kiểu trò chơi.",
    "groups": [
      "sm"
    ],
    "cost": "free",
    "cell": [
      1,
      4,
      4
    ]
  },
  {
    "id": "sm-b8",
    "name": "B8 Thần thoại Hy Lạp",
    "origin": "stickman-video-director",
    "description": "Hợp với: Thần thoại, truyền thuyết, ngụ ngôn quyền lực.",
    "groups": [
      "sm"
    ],
    "cost": "paid",
    "cell": [
      1,
      0,
      5
    ]
  },
  {
    "id": "macbook-3d-showcase",
    "name": "Ra mắt trên laptop 3D",
    "origin": "explainer-video · macbook-3d-showcase",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      1,
      5
    ]
  },
  {
    "id": "saas-spatial-tour",
    "name": "Tham quan giao diện kính mờ",
    "origin": "explainer-video · saas-spatial-tour",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      2,
      5
    ]
  },
  {
    "id": "iphone-spatial-reel",
    "name": "Giới thiệu ứng dụng di động",
    "origin": "explainer-video · iphone-spatial-reel",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      3,
      5
    ]
  },
  {
    "id": "spatial-command-k",
    "name": "Thanh lệnh nhanh phát sáng",
    "origin": "explainer-video · spatial-command-k",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      4,
      5
    ]
  },
  {
    "id": "github-3d-skyline",
    "name": "Đường chân trời từ lịch sử viết mã",
    "origin": "explainer-video · github-3d-skyline",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      0,
      6
    ]
  },
  {
    "id": "bento-keynote",
    "name": "Lưới thông tin kiểu ra mắt sản phẩm",
    "origin": "explainer-video · bento-keynote",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      1,
      6
    ]
  },
  {
    "id": "product-hunt-teaser",
    "name": "Video ngày ra mắt sản phẩm",
    "origin": "explainer-video · product-hunt-teaser",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      2,
      6
    ]
  },
  {
    "id": "before-after-ux-slider",
    "name": "Trước và sau, kéo thanh so sánh",
    "origin": "explainer-video · before-after-ux-slider",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      3,
      6
    ]
  },
  {
    "id": "pricing-tier-magnet",
    "name": "Bảng giá và gói nổi bật",
    "origin": "explainer-video · pricing-tier-magnet",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      4,
      6
    ]
  },
  {
    "id": "founder-mrr-milestone",
    "name": "Cột mốc doanh thu của nhà sáng lập",
    "origin": "explainer-video · founder-mrr-milestone",
    "description": "",
    "groups": [
      "ev",
      "c01"
    ],
    "cost": "free",
    "cell": [
      1,
      0,
      7
    ]
  },
  {
    "id": "kinetic-stomp-drums",
    "name": "Chữ nhảy theo nhịp trống",
    "origin": "explainer-video · kinetic-stomp-drums",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      1,
      1,
      7
    ]
  },
  {
    "id": "social-thread-viral",
    "name": "Bóc tách chuỗi bài và tin nhắn",
    "origin": "explainer-video · social-thread-viral",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      1,
      2,
      7
    ]
  },
  {
    "id": "year-wrapped-recap",
    "name": "Tổng kết năm",
    "origin": "explainer-video · year-wrapped-recap",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      1,
      3,
      7
    ]
  },
  {
    "id": "quiz-countdown-hook",
    "name": "Câu đố 5 giây",
    "origin": "explainer-video · quiz-countdown-hook",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      1,
      4,
      7
    ]
  },
  {
    "id": "receipt-expose-scroll",
    "name": "Hóa đơn bóc tách chi phí",
    "origin": "explainer-video · receipt-expose-scroll",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      0
    ]
  },
  {
    "id": "day30-challenge-tracker",
    "name": "Bảng điểm thử thách 30 ngày",
    "origin": "explainer-video · day30-challenge-tracker",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      0
    ]
  },
  {
    "id": "quote-highlighter-reel",
    "name": "Tô sáng trích dẫn sách",
    "origin": "explainer-video · quote-highlighter-reel",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      0
    ]
  },
  {
    "id": "viral-retention-hook",
    "name": "Câu mở 3 giây gây chú ý",
    "origin": "explainer-video · viral-retention-hook",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      0
    ]
  },
  {
    "id": "casually-minimal-doodle",
    "name": "Người que nguệch ngoạc hài tỉnh bơ",
    "origin": "explainer-video · casually-minimal-doodle",
    "description": "",
    "groups": [
      "ev",
      "c02"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      0
    ]
  },
  {
    "id": "agent-swarm-orch",
    "name": "Sơ đồ nhiều tác nhân AI",
    "origin": "explainer-video · agent-swarm-orch",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      1
    ]
  },
  {
    "id": "cinema-code-diff",
    "name": "So sánh mã nguồn và biểu đồ hiệu năng",
    "origin": "explainer-video · cinema-code-diff",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      1
    ]
  },
  {
    "id": "cli-terminal-launch",
    "name": "Giới thiệu công cụ dòng lệnh",
    "origin": "explainer-video · cli-terminal-launch",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      1
    ]
  },
  {
    "id": "llm-transformer-3d",
    "name": "Ma trận mạng nơ-ron 3D",
    "origin": "explainer-video · llm-transformer-3d",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      1
    ]
  },
  {
    "id": "system-arch-iso",
    "name": "Sơ đồ hệ thống góc nghiêng",
    "origin": "explainer-video · system-arch-iso",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      1
    ]
  },
  {
    "id": "algorithm-manim-canvas",
    "name": "Minh họa thuật toán",
    "origin": "explainer-video · algorithm-manim-canvas",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      2
    ]
  },
  {
    "id": "intuitive-3d-physics",
    "name": "Vật lý 3D trực quan",
    "origin": "explainer-video · intuitive-3d-physics",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      2
    ]
  },
  {
    "id": "kinetic-data-poster",
    "name": "Áp phích số liệu chuyển động",
    "origin": "explainer-video · kinetic-data-poster",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      2
    ]
  },
  {
    "id": "stat-chart-race",
    "name": "Biểu đồ cột chạy đua",
    "origin": "explainer-video · stat-chart-race",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      2
    ]
  },
  {
    "id": "ai-risk-creature-fable",
    "name": "Ngụ ngôn minh họa về thí nghiệm tư duy",
    "origin": "explainer-video · ai-risk-creature-fable",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      2
    ]
  },
  {
    "id": "ai-automation-pipeline",
    "name": "Dây chuyền tự động hóa nội dung",
    "origin": "explainer-video · ai-automation-pipeline",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      3
    ]
  },
  {
    "id": "old-vs-new-workflow",
    "name": "So cách làm tay và cách làm bằng AI",
    "origin": "explainer-video · old-vs-new-workflow",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      3
    ]
  },
  {
    "id": "prompt-to-profit-loop",
    "name": "Vòng quay nội dung đa kênh",
    "origin": "explainer-video · prompt-to-profit-loop",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      3
    ]
  },
  {
    "id": "side-hustle-scoreboard",
    "name": "Bảng xếp hạng lợi nhuận",
    "origin": "explainer-video · side-hustle-scoreboard",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      3
    ]
  },
  {
    "id": "api-cost-showdown",
    "name": "So chi phí phần mềm trả phí và mã nguồn mở",
    "origin": "explainer-video · api-cost-showdown",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      3
    ]
  },
  {
    "id": "local-vs-cloud-stack",
    "name": "So AI trên máy và trên mây",
    "origin": "explainer-video · local-vs-cloud-stack",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      4
    ]
  },
  {
    "id": "tool-stack-blueprint",
    "name": "Các tầng công cụ của người làm nội dung",
    "origin": "explainer-video · tool-stack-blueprint",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      4
    ]
  },
  {
    "id": "branch-hardware-3d",
    "name": "Cắt lớp vi mạch 3D",
    "origin": "explainer-video · branch-hardware-3d",
    "description": "",
    "groups": [
      "ev",
      "c03"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      4
    ]
  },
  {
    "id": "coldfusion-empire",
    "name": "Phim tài liệu đế chế công nghệ nền tối",
    "origin": "explainer-video · coldfusion-empire",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      4
    ]
  },
  {
    "id": "vox-halftone",
    "name": "Ảnh chấm nửa tông và bản đồ nổi",
    "origin": "explainer-video · vox-halftone",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      4
    ]
  },
  {
    "id": "magnates-corkboard",
    "name": "Bảng ghim bằng chứng điều tra",
    "origin": "explainer-video · magnates-corkboard",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      5
    ]
  },
  {
    "id": "split-timeline-heist",
    "name": "Vụ trộm kể bằng hai dòng thời gian",
    "origin": "explainer-video · split-timeline-heist",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      5
    ]
  },
  {
    "id": "sunnyv2-rise-fall",
    "name": "Phim tài liệu thăng trầm của nhà sáng tạo",
    "origin": "explainer-video · sunnyv2-rise-fall",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      5
    ]
  },
  {
    "id": "aviation-blackbox-radar",
    "name": "Radar và hộp đen chuyến bay",
    "origin": "explainer-video · aviation-blackbox-radar",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      5
    ]
  },
  {
    "id": "fern-3d-crime-room",
    "name": "Hiện trường vụ án 3D góc nghiêng",
    "origin": "explainer-video · fern-3d-crime-room",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      5
    ]
  },
  {
    "id": "ponzi-pyramid-collapse",
    "name": "Mô hình Ponzi sụp đổ 3D",
    "origin": "explainer-video · ponzi-pyramid-collapse",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      6
    ]
  },
  {
    "id": "dayone-docu-essay",
    "name": "Tiểu luận mực đen điểm đỏ",
    "origin": "explainer-video · dayone-docu-essay",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      6
    ]
  },
  {
    "id": "aviation-design-chronicle",
    "name": "Cắt lớp máy bay kiểu điện ảnh",
    "origin": "explainer-video · aviation-design-chronicle",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      6
    ]
  },
  {
    "id": "kento-bento-blueprint",
    "name": "Bản vẽ vụ trộm bằng giấy cắt",
    "origin": "explainer-video · kento-bento-blueprint",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      6
    ]
  },
  {
    "id": "lemmino-noir-dossier",
    "name": "Hồ sơ bí ẩn nền tối tối giản",
    "origin": "explainer-video · lemmino-noir-dossier",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      6
    ]
  },
  {
    "id": "epichistory-3d-campaign",
    "name": "Chiến dịch lịch sử 3D",
    "origin": "explainer-video · epichistory-3d-campaign",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      0,
      7
    ]
  },
  {
    "id": "macmave-3d-mystery",
    "name": "Cảnh đêm bí ẩn 3D",
    "origin": "explainer-video · macmave-3d-mystery",
    "description": "",
    "groups": [
      "ev",
      "c04"
    ],
    "cost": "free",
    "cell": [
      2,
      1,
      7
    ]
  },
  {
    "id": "3d-globe-network",
    "name": "Mạng cáp biển và vệ tinh 3D",
    "origin": "explainer-video · 3d-globe-network",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      2,
      2,
      7
    ]
  },
  {
    "id": "geopolitics-chokepoint",
    "name": "Bản đồ và quả địa cầu địa chính trị 3D",
    "origin": "explainer-video · geopolitics-chokepoint",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      2,
      3,
      7
    ]
  },
  {
    "id": "wealth-compounding",
    "name": "Tài chính và lãi kép kiểu tạp chí",
    "origin": "explainer-video · wealth-compounding",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      2,
      4,
      7
    ]
  },
  {
    "id": "macro-cycle-clock",
    "name": "Bộ bánh răng chu kỳ kinh tế",
    "origin": "explainer-video · macro-cycle-clock",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      0
    ]
  },
  {
    "id": "rich-vs-broke-cashflow",
    "name": "Sơ đồ dòng tiền hai ngả",
    "origin": "explainer-video · rich-vs-broke-cashflow",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      0
    ]
  },
  {
    "id": "inflation-basket-shrink",
    "name": "Sức mua và giỏ hàng teo lại",
    "origin": "explainer-video · inflation-basket-shrink",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      0
    ]
  },
  {
    "id": "spotlight-map-flyover",
    "name": "Bản đồ địa hình nền tối có đèn rọi",
    "origin": "explainer-video · spotlight-map-flyover",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      0
    ]
  },
  {
    "id": "empire-territory-timelapse",
    "name": "Bản đồ chiếm lĩnh thị trường theo thời gian",
    "origin": "explainer-video · empire-territory-timelapse",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      0
    ]
  },
  {
    "id": "battle-map-tactics",
    "name": "Bản đồ chiến thuật trận đánh",
    "origin": "explainer-video · battle-map-tactics",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      1
    ]
  },
  {
    "id": "billion-dark-cinema",
    "name": "Tiểu luận tài sản nền tối tối giản",
    "origin": "explainer-video · billion-dark-cinema",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      1
    ]
  },
  {
    "id": "metro-line-growth",
    "name": "Mạng metro lớn dần",
    "origin": "explainer-video · metro-line-growth",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      1
    ]
  },
  {
    "id": "ops-room-track",
    "name": "Radar chiến thuật và đường đi tàu",
    "origin": "explainer-video · ops-room-track",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      1
    ]
  },
  {
    "id": "military-toe-cards",
    "name": "Thẻ biên chế quân đội",
    "origin": "explainer-video · military-toe-cards",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      1
    ]
  },
  {
    "id": "siege-fortress-diagram",
    "name": "Sơ đồ vây thành",
    "origin": "explainer-video · siege-fortress-diagram",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      2
    ]
  },
  {
    "id": "naval-convoy-chart",
    "name": "Hải đồ đoàn tàu hộ tống",
    "origin": "explainer-video · naval-convoy-chart",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      2
    ]
  },
  {
    "id": "polity-year-morph",
    "name": "Bản đồ chính trị từng năm",
    "origin": "explainer-video · polity-year-morph",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      2
    ]
  },
  {
    "id": "empire-rank-timeline",
    "name": "Dòng thời gian xếp hạng đế chế",
    "origin": "explainer-video · empire-rank-timeline",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      2
    ]
  },
  {
    "id": "border-microcartography",
    "name": "Bản đồ biên giới chi tiết",
    "origin": "explainer-video · border-microcartography",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      2
    ]
  },
  {
    "id": "geo-puzzle-diagram",
    "name": "Câu đố địa lý",
    "origin": "explainer-video · geo-puzzle-diagram",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      3
    ]
  },
  {
    "id": "nation-animated-chronicle",
    "name": "Biên niên sử quốc gia bằng hoạt hình",
    "origin": "explainer-video · nation-animated-chronicle",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      3
    ]
  },
  {
    "id": "rise-fall-map-essay",
    "name": "Lịch sử bằng nhân vật phẳng và bản đồ",
    "origin": "explainer-video · rise-fall-map-essay",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      3
    ]
  },
  {
    "id": "ancient-civ-mapboard",
    "name": "Bản đồ văn minh cổ đại",
    "origin": "explainer-video · ancient-civ-mapboard",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      3
    ]
  },
  {
    "id": "token-senate-diagram",
    "name": "Sơ đồ ghế nghị viện",
    "origin": "explainer-video · token-senate-diagram",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      3
    ]
  },
  {
    "id": "flotilla-track-diagram",
    "name": "Sơ đồ đường đi của hạm đội",
    "origin": "explainer-video · flotilla-track-diagram",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      4
    ]
  },
  {
    "id": "finance-diorama-3d",
    "name": "Sa bàn lịch sử tài chính",
    "origin": "explainer-video · finance-diorama-3d",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      4
    ]
  },
  {
    "id": "polymatter-vector-econ",
    "name": "Kinh tế bằng hình vector màu nhạt",
    "origin": "explainer-video · polymatter-vector-econ",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      4
    ]
  },
  {
    "id": "realdata-3d-columns",
    "name": "So chiều cao công trình 3D",
    "origin": "explainer-video · realdata-3d-columns",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      4
    ]
  },
  {
    "id": "bazbattles-war-parchment",
    "name": "Bản đồ trận đánh trên giấy da",
    "origin": "explainer-video · bazbattles-war-parchment",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      4
    ]
  },
  {
    "id": "eastory-frontline-map",
    "name": "Bản đồ chiến tuyến động",
    "origin": "explainer-video · eastory-frontline-map",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      5
    ]
  },
  {
    "id": "geohistory-map-chronicle",
    "name": "Bản đồ phẳng và biên giới theo thời gian",
    "origin": "explainer-video · geohistory-map-chronicle",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      5
    ]
  },
  {
    "id": "oversimplified-history-stage",
    "name": "Lịch sử hài bằng nhân vật và bản đồ",
    "origin": "explainer-video · oversimplified-history-stage",
    "description": "",
    "groups": [
      "ev",
      "c05"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      5
    ]
  },
  {
    "id": "blackhole-glsl",
    "name": "Hố đen tương đối tính",
    "origin": "explainer-video · blackhole-glsl",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      5
    ]
  },
  {
    "id": "exploded-3d",
    "name": "Cắt lớp máy chủ 3D",
    "origin": "explainer-video · exploded-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      5
    ]
  },
  {
    "id": "bio-cellular-micro",
    "name": "Giải phẫu lâm sàng và tế bào",
    "origin": "explainer-video · bio-cellular-micro",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      6
    ]
  },
  {
    "id": "wealth-scale-skyscraper",
    "name": "So kích thước cỡ thành phố 3D",
    "origin": "explainer-video · wealth-scale-skyscraper",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      6
    ]
  },
  {
    "id": "dopamine-brain-spike",
    "name": "Sơ đồ đường dẫn thần kinh",
    "origin": "explainer-video · dopamine-brain-spike",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      6
    ]
  },
  {
    "id": "motorsport-crash-replay",
    "name": "Phát lại tai nạn đua xe",
    "origin": "explainer-video · motorsport-crash-replay",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      6
    ]
  },
  {
    "id": "heritage-architecture-walk",
    "name": "Dạo quanh kiến trúc di sản",
    "origin": "explainer-video · heritage-architecture-walk",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      6
    ]
  },
  {
    "id": "amerra-medical-3d",
    "name": "Cắt lớp mô y khoa 3D",
    "origin": "explainer-video · amerra-medical-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      0,
      7
    ]
  },
  {
    "id": "ancient-athens-3d",
    "name": "Dựng lại đền cổ điển 3D",
    "origin": "explainer-video · ancient-athens-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      1,
      7
    ]
  },
  {
    "id": "astrum-space-odyssey",
    "name": "Bay ngang hành tinh xa",
    "origin": "explainer-video · astrum-space-odyssey",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      2,
      7
    ]
  },
  {
    "id": "cellular-bio-3d",
    "name": "Sinh học hiển vi phát sáng 3D",
    "origin": "explainer-video · cellular-bio-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      3,
      7
    ]
  },
  {
    "id": "crash-physics-3d",
    "name": "Vật lý va chạm xe 3D",
    "origin": "explainer-video · crash-physics-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      3,
      4,
      7
    ]
  },
  {
    "id": "evolution-agent-blobs",
    "name": "Sinh vật tròn mô phỏng tiến hóa",
    "origin": "explainer-video · evolution-agent-blobs",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      0
    ]
  },
  {
    "id": "hoog-3d-monolith",
    "name": "Công trình dân dụng 3D cách điệu",
    "origin": "explainer-video · hoog-3d-monolith",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      0
    ]
  },
  {
    "id": "lesics-engineering-3d",
    "name": "Cắt lớp máy điện cơ 3D",
    "origin": "explainer-video · lesics-engineering-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      2,
      0
    ]
  },
  {
    "id": "science-scale-journeys",
    "name": "Hàng không và thang đo vũ trụ 3D",
    "origin": "explainer-video · science-scale-journeys",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      3,
      0
    ]
  },
  {
    "id": "pharma-moa-whiteboard",
    "name": "Bảng trắng cơ chế thuốc",
    "origin": "explainer-video · pharma-moa-whiteboard",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      4,
      0
    ]
  },
  {
    "id": "machine-cutaway-3d",
    "name": "Cắt lớp máy móc 3D",
    "origin": "explainer-video · machine-cutaway-3d",
    "description": "",
    "groups": [
      "ev",
      "c06",
      "tried"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      1
    ],
    "tried": "Đã dựng thử đoạn mở đầu 23 giây của tập “Cái lỗ trên nắp bút bi”."
  },
  {
    "id": "engineering-force-diagram",
    "name": "Sơ đồ lực kỹ thuật",
    "origin": "explainer-video · engineering-force-diagram",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      1
    ]
  },
  {
    "id": "civic-infra-exploded",
    "name": "Hạ tầng đô thị tách lớp",
    "origin": "explainer-video · civic-infra-exploded",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      2,
      1
    ]
  },
  {
    "id": "structural-load-sketch",
    "name": "Phác thảo tải trọng kết cấu",
    "origin": "explainer-video · structural-load-sketch",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      3,
      1
    ]
  },
  {
    "id": "industrial-flow-cutaway",
    "name": "Cắt lớp dòng chảy công nghiệp",
    "origin": "explainer-video · industrial-flow-cutaway",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      4,
      1
    ]
  },
  {
    "id": "nautical-diagram-cutaway",
    "name": "Cắt lớp kỹ thuật tàu thủy",
    "origin": "explainer-video · nautical-diagram-cutaway",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      2
    ]
  },
  {
    "id": "anatomy-orbit-tutorial",
    "name": "Giải phẫu 3D xoay quanh",
    "origin": "explainer-video · anatomy-orbit-tutorial",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      2
    ]
  },
  {
    "id": "organ-physiology-anim",
    "name": "Giải phẫu và dòng máu",
    "origin": "explainer-video · organ-physiology-anim",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      2,
      2
    ]
  },
  {
    "id": "clinical-procedure-3d",
    "name": "Thủ thuật y khoa và sinh nở 3D",
    "origin": "explainer-video · clinical-procedure-3d",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      3,
      2
    ]
  },
  {
    "id": "cosmos-ambient-odyssey",
    "name": "Du hành vũ trụ êm dịu",
    "origin": "explainer-video · cosmos-ambient-odyssey",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      4,
      2
    ]
  },
  {
    "id": "speculative-ship-systems",
    "name": "Hệ thống tàu vũ trụ giả tưởng",
    "origin": "explainer-video · speculative-ship-systems",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      3
    ]
  },
  {
    "id": "canon-ship-turntable",
    "name": "Mô hình tàu xoay kiểu điện ảnh",
    "origin": "explainer-video · canon-ship-turntable",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      3
    ]
  },
  {
    "id": "globaldata-3d-scale",
    "name": "Sân so sánh kích thước 3D nền tối",
    "origin": "explainer-video · globaldata-3d-scale",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      2,
      3
    ]
  },
  {
    "id": "nasa-cosmos-sim",
    "name": "Mô phỏng quỹ đạo và không gian",
    "origin": "explainer-video · nasa-cosmos-sim",
    "description": "",
    "groups": [
      "ev",
      "c06"
    ],
    "cost": "free",
    "cell": [
      4,
      3,
      3
    ]
  },
  {
    "id": "domino-chain-3d",
    "name": "Chuỗi domino lớn dần",
    "origin": "explainer-video · domino-chain-3d",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      4,
      3
    ]
  },
  {
    "id": "pareto-80-20-lever",
    "name": "Sơ đồ đòn bẩy 80/20",
    "origin": "explainer-video · pareto-80-20-lever",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      4
    ]
  },
  {
    "id": "desktop-stickman-studio",
    "name": "Người que trên màn hình máy tính",
    "origin": "explainer-video · desktop-stickman-studio",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      4
    ]
  },
  {
    "id": "stick-qa-history",
    "name": "Hỏi đáp lịch sử bằng người que",
    "origin": "explainer-video · stick-qa-history",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      2,
      4
    ]
  },
  {
    "id": "illustrated-civilization-story",
    "name": "Lịch sử vẽ tay trên bảng phấn",
    "origin": "explainer-video · illustrated-civilization-story",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      3,
      4
    ]
  },
  {
    "id": "domain-knowledge-poster",
    "name": "Áp phích bản đồ kiến thức",
    "origin": "explainer-video · domain-knowledge-poster",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      4,
      4
    ]
  },
  {
    "id": "schooloflife-vintage-collage",
    "name": "Tiểu luận cắt dán giấy cổ điển",
    "origin": "explainer-video · schooloflife-vintage-collage",
    "description": "",
    "groups": [
      "ev",
      "c07"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      5
    ]
  },
  {
    "id": "quantum-fluid-shader",
    "name": "Trường sóng óng ánh",
    "origin": "explainer-video · quantum-fluid-shader",
    "description": "",
    "groups": [
      "ev",
      "c08"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      5
    ]
  },
  {
    "id": "swiss-kinetic",
    "name": "Chữ theo lưới kiểu Thụy Sĩ",
    "origin": "explainer-video · swiss-kinetic",
    "description": "",
    "groups": [
      "ev",
      "c08"
    ],
    "cost": "free",
    "cell": [
      4,
      2,
      5
    ]
  },
  {
    "id": "cyberpunk-glitch",
    "name": "Màn hình công nghiệp nhiễu sóng",
    "origin": "explainer-video · cyberpunk-glitch",
    "description": "",
    "groups": [
      "ev",
      "c08"
    ],
    "cost": "free",
    "cell": [
      4,
      3,
      5
    ]
  },
  {
    "id": "liquid-glass-manifesto",
    "name": "Kính lỏng và chữ có chân",
    "origin": "explainer-video · liquid-glass-manifesto",
    "description": "",
    "groups": [
      "ev",
      "c08"
    ],
    "cost": "free",
    "cell": [
      4,
      4,
      5
    ]
  },
  {
    "id": "teded-editorial-cutout",
    "name": "Hoạt hình giấy cắt kiểu truyện tranh",
    "origin": "explainer-video · teded-editorial-cutout",
    "description": "",
    "groups": [
      "ev",
      "c08"
    ],
    "cost": "free",
    "cell": [
      4,
      0,
      6
    ]
  },
  {
    "id": "sports-telestrator",
    "name": "Bảng vẽ chiến thuật thể thao 3D",
    "origin": "explainer-video · sports-telestrator",
    "description": "",
    "groups": [
      "ev",
      "c08"
    ],
    "cost": "free",
    "cell": [
      4,
      1,
      6
    ]
  }
];
