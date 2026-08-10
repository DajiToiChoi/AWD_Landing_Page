(() => {
  const site = window.AWD_SITE;
  if (!site) return;

  const root = "../";
  const asset = file => `${root}assets/awd-web/${file}`;
  const brand = file => `${root}assets/awd-brand/${file}`;
  const page = document.body.dataset.page;
  const priorityPhoto = key => {
    const storageKey = `awd-photo-${key}`;
    let number;
    try { number = Number(sessionStorage.getItem(storageKey)); } catch (_) { /* Session storage can be unavailable. */ }
    if (!site.photoNumbers.includes(number)) {
      // Weight the selection toward lower source numbers and retain it for this browser session.
      number = site.photoNumbers[Math.floor(Math.random() ** 2 * site.photoNumbers.length)];
      try { sessionStorage.setItem(storageKey, String(number)); } catch (_) { /* Keep the in-memory choice. */ }
    }
    return `training-${String(number).padStart(2, "0")}.jpg`;
  };
  const routes = [
    ["gioi-thieu", "Giới thiệu"],
    ["nang-luc", "Năng lực"],
    ["dich-vu", "Dịch vụ"],
    ["quy-trinh", "Quy trình tư vấn"],
    ["khach-hang", "Khách hàng"]
  ];

  const nav = routes.map(([path, label]) => `<a class="${page === path ? "active" : ""}" href="${root}${path}/index.html">${label}</a>`).join("");
  document.querySelector("#navigation").innerHTML = nav;

  const hero = (eyebrow, title, copy, image) => `
    <section class="page-hero"><img src="${asset(image || priorityPhoto(`${page}-hero`))}" alt=""><div class="container"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${copy}</p></div></section>`;

  const contact = () => `
    <section class="contact-banner detail-contact-banner" aria-label="Kết nối cùng AWD Việt Nam"><div class="container"><div><h2>Trân trọng sự kết nối &amp; hợp tác chia sẻ</h2><p>Cùng nhau phát triển hài hoà - gọi ngay ${site.phone}</p></div><a href="tel:${site.phoneLink}" aria-label="Gọi ngay ${site.phone}"><span aria-hidden="true">☎</span> ${site.phone}</a></div></section>
    <section class="detail-section alt detail-contact" id="contact"><div class="container contact-panel"><div><p class="eyebrow">Thông tin</p><h2>Liên hệ <span>tư vấn</span></h2><p class="section-copy">Hãy chia sẻ vấn đề doanh nghiệp đang gặp phải, chuyên gia AWD Việt Nam sẽ trao đổi và đề xuất lộ trình phù hợp với nguồn lực của bạn.</p><dl><div><dt>Điện thoại</dt><dd><a href="tel:${site.phoneLink}">${site.phone}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div><div><dt>Website</dt><dd>www.awdvietnam.com</dd></div><div><dt>Địa chỉ</dt><dd>${site.address}</dd></div></dl><div class="qr-contact"><img src="${brand("awd-contact-qr.png")}" alt="Mã QR liên hệ AWD Việt Nam"><span><b>Quét QR để kết nối</b>Nhận thông tin tư vấn và liên hệ trực tiếp với AWD Việt Nam.</span></div></div><form class="consultation-form" data-consult-form><h3>Gửi yêu cầu tư vấn</h3><div class="form-row"><label>Họ và tên *<input name="name" required></label><label>Số điện thoại *<input name="phone" required inputmode="tel"></label></div><label>Email<input type="email" name="email"></label><label>Nội dung quan tâm<select name="interest"><option value="">Chọn nội dung quan tâm</option>${site.services.map(service => `<option value="${service.slug}">${service.title}</option>`).join("")}<option value="cong-cu-ho-tro">Đào tạo AI / website / profile / video</option><option value="khac">Khác</option></select></label><label>Mô tả nhu cầu *<textarea name="message" rows="4" required></textarea></label><button class="button gold" type="submit">Gửi yêu cầu</button></form></div></section>`;

  const footer = `<div><a class="brand" href="${root}index.html"><img src="${brand("awd-logo-white.png")}" alt="Logo AWD Việt Nam"></a><p>CÔNG TY TNHH AWD VIỆT NAM</p><p>Value Sharing - Chia sẻ Giá trị</p><p>Tư vấn - Đào tạo - Chuyển giao các giải pháp quản lý, cải tiến năng suất chất lượng.</p></div><div><h3>Liên kết</h3>${nav}</div><div><h3>Liên hệ</h3><a href="tel:${site.phoneLink}">${site.phone}</a><a href="mailto:${site.email}">${site.email}</a><span>www.awdvietnam.com</span><span>${site.address}</span></div>`;
  document.querySelector("footer .footer-grid").innerHTML = footer;

  const cards = items => `<div class="info-grid">${items.map(([tag, title, copy]) => `<article class="info-card"><b>${tag}</b><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div>`;
  const companyGallery = `<section class="company-gallery-section"><div class="container"><p class="eyebrow">Hoạt động AWD</p><h2>Đồng hành, kết nối &amp; <span>chuyển giao giá trị</span></h2><p class="section-copy">Hình ảnh từ các hoạt động làm việc, kết nối doanh nghiệp và đào tạo thực tế của AWD Việt Nam.</p><div class="company-gallery">${site.companyPhotos.map(photo => `<article><img src="${asset(photo.image)}" alt="${photo.title}"><div><h3>${photo.title}</h3><p>${photo.copy}</p></div></article>`).join("")}</div></div></section>`;
  const standards = [
    ["Hệ thống quản lý chất lượng", "Công nghiệp, sản xuất, thương mại, dịch vụ và phòng thử nghiệm.", ["ISO 9001", "ISO 17025", "ISO 15189", "ISO 13485", "IATF 16949"]],
    ["An toàn thực phẩm", "Chuỗi chế biến, sản xuất và xuất khẩu thực phẩm.", ["ISO 22000", "HACCP", "FSSC 22000"]],
    ["Môi trường, khí nhà kính", "Đáp ứng yêu cầu phát triển bền vững và chuyển đổi xanh.", ["ISO 14001", "ISO 14064", "ISO 50001"]],
    ["An toàn sức khoẻ", "An toàn nghề nghiệp và trách nhiệm xã hội.", ["ISO 45001", "ISO 26001", "SA8000", "RBA"]],
    ["Bảo mật thông tin", "Y tế, tài chính, CNTT, cloud, AI và thanh toán.", ["ISO/IEC 27001", "ISO 27017", "ISO 27799", "HIPAA", "ISO 42001", "PCI DSS"]],
    ["Quản lý rủi ro", "Nhận diện, đánh giá và kiểm soát rủi ro vận hành.", ["ISO 31000", "FMEA"]]
  ];
  const standardGrid = `<div class="standard-grid">${standards.map(([title, copy, tags]) => `<article><h3>${title}</h3><p>${copy}</p><div class="tag-list">${tags.map(tag => `<span>${tag}</span>`).join("")}</div></article>`).join("")}</div>`;
  const experts = [
    { image: "exp-hoanglinh.jpg", name: "Ths. Trần Tuấn Anh", details: ["Giảng viên chính Chương trình Năng suất chất lượng Quốc gia, chuyên gia tư vấn cho SMEs được công nhận bởi Cục Phát triển Doanh nghiệp, Bộ KHĐT.", "Hơn 15 năm kinh nghiệm tư vấn trong lĩnh vực xây dựng các hệ thống quản lý theo tiêu chuẩn và hoạt động nâng cao năng suất chất lượng.", "Đào tạo hơn 5.000 lượt học viên về hệ thống quản lý theo các tiêu chuẩn và giải pháp nâng cao năng suất chất lượng; chuyên gia đánh giá trưởng các hệ thống quản lý theo tiêu chuẩn theo chương trình của Ủy ban Tiêu chuẩn Đo lường Chất lượng Quốc gia."] },
    { image: "exp-dangthoa.jpg", name: "TS. Nguyễn Đăng Thoả", details: ["Được công nhận là chuyên gia đánh giá phòng thử nghiệm và phòng xét nghiệm y tế, bởi APLAC/MRA thừa nhận quốc tế.", "Hơn 30 năm kinh nghiệm nghiên cứu, đánh giá năng lực hệ thống quản lý chất lượng cho các phòng thử nghiệm và phòng xét nghiệm y tế."] },
    { image: "exp-lananh.jpg", name: "Ths. Hoàng Ngọc Trinh", details: ["Chuyên gia tư vấn trưởng cải tiến sản xuất và chuyển đổi số công nhận bởi Samsung Electronic Việt Nam.", "Được công nhận là chuyên gia tư vấn cho SMEs bởi: Cục Phát triển Doanh nghiệp, Bộ KHĐT; Trung tâm Hỗ trợ Phát triển công nghiệp (IDC) – Cục Công nghiệp, Bộ Công Thương; Tổ chức Lao động Quốc tế (ILO).", "Tư vấn hệ thống quản lý theo các tiêu chuẩn của chuỗi cung ứng, cải tiến hiện trường, chất lượng, Lean, chuyển đổi số, AI, Smart Factory và cải tiến sản xuất cho doanh nghiệp ngành công nghiệp phụ trợ."] },
    { image: "exp-tuananh.jpg", name: "KS. Nguyễn Hoàng Linh", details: ["Chuyên gia tư vấn Chương trình Cải tiến sản xuất 2018 và Smart Factory 2022 công nhận bởi Samsung và Trung tâm IDC, Cục Công nghiệp, Bộ Công Thương.", "7 năm kinh nghiệm tư vấn thành công về cải tiến sản xuất và quản lý hiện trường doanh nghiệp ngành công nghiệp chế tạo.", "Hơn 15 năm kinh nghiệm quản trị sản xuất ngành thực phẩm đồ uống."] },
    { image: "exp-ngoctrinh.jpg", name: "Nguyễn Lan Anh", details: ["15 năm kinh nghiệm vị trí Giám đốc điều hành doanh nghiệp sản xuất đồ gỗ.", "5 năm cố vấn kỹ thuật quản lý, cải tiến sản xuất, đánh giá các đơn vị trong chuỗi cung ứng ngành thiết kế, sản xuất đồ xuất khẩu.", "5 năm kinh nghiệm quản trị chuỗi cung ứng xuất khẩu hàng thủ công mỹ nghệ và đồ gỗ."] },
    { image: "exp-ducchien.jpg", name: "Vũ Đức Chiến", details: ["Hơn 10 năm kinh nghiệm thực hiện các dự án số hoá và chuyển đổi số với các giải pháp kiến trúc CNTT, ERP, DMS, quản trị sản xuất, bán hàng và kênh phân phối.", "Từng đảm nhận vai trò quản lý dự án và chuyên gia cao cấp tại FPT Software, Novon Tech, IDP, Diligo Holdings và có kinh nghiệm triển khai cho những doanh nghiệp lớn."] },
    { image: "exp-ngoctan.jpg", name: "TS. Nguyễn Ngọc Tân", details: ["Kỹ sư CNTT trường ĐH Bách khoa, tiến sỹ Kỹ thuật điện tử Học viện KTQS. Hơn 15 năm kinh nghiệm làm việc về bảo mật an toàn thông tin, quản lý chất lượng tại CMC, FPT Telecom.", "Kinh nghiệm đào tạo, tư vấn áp dụng và đánh giá về hệ thống quản lý an toàn thông tin cho các ngành dịch vụ y tế, ngân hàng, công nghiệp ô tô, dịch vụ công nghệ thông tin, cloud, AI."] },
    { image: "exp-duydung.jpg", name: "Nguyễn Duy Dũng", details: ["Chuyên gia cải tiến hiện trường với 8 năm kinh nghiệm đào tạo, tư vấn về cải tiến hiện trường theo 5S3D, bố trí thiết lập tối ưu mặt bằng và phòng ngừa sai sót chủ quan của người lao động.", "Kinh nghiệm 4 năm chuyên gia đánh giá chứng nhận Thực hành tốt 5S; thành viên tích cực cộng đồng KEIEIJUKU Việt Nam.", "Kinh nghiệm 5 năm quản lý Nhà máy chế biến Chè Mỹ Lâm, Tuyên Quang."] },
    { image: "exp-tienthuy.jpg", name: "Ths. Trần Thị Tiên Thuỷ", details: ["Gần 20 năm kinh nghiệm đào tạo, tư vấn chuyên sâu về hệ thống quản lý an toàn thực phẩm theo ISO 22000, FSSC 22000, HACCP cho các doanh nghiệp chế biến thực phẩm, nhà hàng.", "Tư vấn các giải pháp truy xuất nguồn gốc sản phẩm thực phẩm.", "Thạc sỹ Công nghệ sinh học."] },
    { image: "exp-dinhquynh.jpg", name: "Nguyễn Đình Quỳnh", details: ["Hơn 12 năm kinh nghiệm đào tạo, tư vấn các hệ thống quản lý theo tiêu chuẩn ISO 9001, ISO 14001, ISO 45001 cho hơn 50 doanh nghiệp.", "10 năm kinh nghiệm đào tạo, tư vấn về các công cụ, giải pháp nâng cao năng suất chất lượng sản phẩm.", "Kinh nghiệm chuyên gia đánh giá trưởng (Lead Auditor) cho các tổ chức chứng nhận BQC, BVQA; kinh nghiệm QA tại Sun House; Đại diện lãnh đạo QMR tại The One."] }
  ];
  const expertTitles = [
    ["ThS.", "Tr\u1ea7n Tu\u1ea5n Anh"],
    ["TS.", "Nguy\u1ec5n \u0110\u0103ng Tho\u1ea3"],
    ["ThS.", "Ho\u00e0ng Ng\u1ecdc Trinh"],
    ["KS.", "Nguy\u1ec5n Ho\u00e0ng Linh"],
    ["", "Nguy\u1ec5n Lan Anh"],
    ["", "V\u0169 \u0110\u1ee9c Chi\u1ebfn"],
    ["TS.", "Nguy\u1ec5n Ng\u1ecdc T\u00e2n"],
    ["", "Nguy\u1ec5n Duy D\u0169ng"],
    ["ThS.", "Tr\u1ea7n Th\u1ecb Ti\u00ean Thu\u1ef7"],
    ["", "Nguy\u1ec5n \u0110\u00ecnh Qu\u1ef3nh"]
  ];
  const expertGrid = `<div class="expert-detail expert-profiles">${experts.map(({ image, name, details }, index) => { const [title, displayName] = expertTitles[index]; return `<article><div class="expert-identity"><img src="${root}assets/${image}" alt="Chân dung ${name}"><p class="expert-title">${title}</p><h3>${displayName}</h3></div><div class="expert-bio">${details.map(detail => `<p>${detail}</p>`).join("")}</div></article>`; }).join("")}</div>`;

  const customerGroups = {
    medical: [
      ["medical-geriatric.png", "Bệnh viện Lão khoa Trung ương"],
      ["medical-burn.png", "Bệnh viện Bỏng Quốc gia Lê Hữu Trác"],
      ["medical-qcc.png", "Trung tâm Kiểm chuẩn chất lượng xét nghiệm y học - Trường Đại học Y Hà Nội"],
      ["medical-can-tho.png", "Bệnh viện Đa khoa Trung ương Cần Thơ"],
      ["medical-ha-thanh.png", "Bệnh viện Đa khoa Hà Thành"],
      ["medical-xuyen-a.png", "Bệnh viện Đa khoa Xuyên Á"],
      ["medical-phuong-dong.png", "Bệnh viện Đa khoa Phương Đông"],
      ["medical-cdc-thai-binh.png", "Trung tâm Kiểm soát bệnh tật CDC Thái Bình"],
      ["medical-lung-qn.png", "Bệnh viện Phổi Quảng Ninh"],
      ["medical-thong-nhat.png", "Bệnh viện Thống Nhất"],
      ["medical-viet-duc.png", "Bệnh viện Việt Đức Phú Thọ"],
      ["medical-hung-yen.png", "Bệnh viện Đa khoa Hưng Yên"],
      ["medical-nam-trung.png", "Công ty Cổ phần Thiết bị Y tế Nam Trung"],
      ["medical-ba-vi.png", "Bệnh viện Đa khoa Ba Vì"],
      ["medical-cho-ray.png", "Bệnh viện Chợ Rẫy"],
      ["medical-pham-ngoc-thach.png", "Bệnh viện Phạm Ngọc Thạch"]
    ],
    industrial: [
      ["industry-evn-npc.png", "Ban Quản lý Dự án Xây dựng Điện miền Bắc - EVN NPC", "Đào tạo, tư vấn xây dựng hệ thống quản lý chất lượng ISO 9001:2015."],
      ["industry-vcci.png", "Chi nhánh Phòng Thương mại và Công nghiệp Việt Nam", "Đào tạo ISO 14001 và ISO 45001 cho các nhân sự thành viên."],
      ["industry-pv-oil.png", "PV Oil Hải Phòng và PV Oil Nam Định", "Đào tạo, tư vấn hệ thống quản lý tích hợp ISO 9001, ISO 14001 và ISO 45001."],
      ["industry-sapon.png", "Công ty Cổ phần Tập đoàn Sapon", "Đào tạo, tư vấn duy trì 5S và thiết lập hệ thống quản lý tích hợp."],
      ["industry-hoa-linh.png", "Công ty TNHH Dược phẩm Hoa Linh", "Đào tạo, tư vấn duy trì 5S tại hai nhà máy mỹ phẩm và dược phẩm."],
      ["industry-seikico.png", "Công ty TNHH Seikico Việt Nam", "Đào tạo 5S, cải tiến Lean và hoàn thiện hệ thống quản lý chất lượng."],
      ["industry-nguyen-ngoc.png", "Công ty TNHH Nguyên Ngọc CTM", "Đào tạo, tư vấn Lean và duy trì 5S tại nhà máy cơ khí chính xác."],
      ["industry-stv.png", "Công ty Cổ phần Bồn bể Công nghiệp Việt Nam", "Tư vấn tái cấu trúc, phân công chức năng nhiệm vụ và tối ưu quy trình quản lý."],
      ["industry-hoang-tien.png", "Công ty Cổ phần Hoàng Tiến", "Tập huấn quản lý môi trường, tổ chức họp hiệu quả và quản lý tổ nhóm sản xuất."],
      ["industry-in-hong-ha.png", "Công ty Cổ phần In Hồng Hà", "Tư vấn ISO 9001, TPM, quản lý hiện trường 5S và đào tạo ứng dụng AI."],
      ["industry-us-masterbatch.png", "Công ty Cổ phần US Masterbatch", "Đào tạo ứng dụng AI hỗ trợ công việc hằng ngày cho các bộ phận."],
      ["industry-dai-loi.png", "Công ty TNHH Sản xuất, Dịch vụ Thương mại Đại Lợi", "Tư vấn quản lý chất lượng, môi trường, công cụ cốt lõi IATF 16949 và hệ thống tích hợp tinh gọn."],
      ["industry-nhua-tay-ha.png", "Công ty TNHH Nhựa Tây Hà", "Đào tạo 5S, ISO 9001, TPM và ứng dụng AI trong công việc."],
      ["industry-vn-mold.png", "Công ty Cổ phần Khuôn mẫu Việt", "Tư vấn xây dựng hệ thống quản lý chất lượng và đào tạo ứng dụng AI."],
      ["industry-hp-tech.png", "Công ty TNHH Công nghiệp Phụ trợ HP Tech", "Tư vấn hoạt động quản lý chất lượng và 5S."],
      ["industry-wolfram.png", "Công ty Cổ phần Dịch vụ Công nghiệp Wolfram Việt Nam", "Đào tạo, tư vấn hệ thống quản lý chất lượng và năng lực phòng hiệu chuẩn phương tiện đo."],
      ["industry-anh-thu.png", "Công ty TNHH Nhựa Anh Thư", "Đào tạo, tư vấn hệ thống quản lý chất lượng ISO 9001:2015."]
    ],
    service: [
      ["service-vni.png", "Tổng Công ty Cổ phần Bảo hiểm Hàng không (VNI)", "Tập huấn, hướng dẫn xây dựng lại quy trình phục vụ mục tiêu số hoá và chuyển đổi số."],
      ["service-fast-clean.png", "Công ty TNHH Fast and Clean Việt Nam", "Tư vấn chiến lược dịch vụ theo mô hình BSC và chỉ số KPIs cho chuỗi giặt sấy, làm sạch."],
      ["service-sen-viet.png", "Công ty Cổ phần Kỹ thuật Thương mại Sen Việt", "Đào tạo, tư vấn quy trình tiêu chuẩn dịch vụ thiết kế, thi công lắp đặt điều hoà thông gió."],
      ["service-hiep-long.png", "Công ty Cổ phần Thực phẩm Hiệp Long - Hà Nội", "Đào tạo, tư vấn duy trì ISO 22000 cho hệ thống quản lý an toàn thực phẩm xuất khẩu."],
      ["service-duc-hung-phat.png", "Công ty TNHH Thương mại XNK Đức Hưng Phát", "Đào tạo, tư vấn duy trì ISO 22000 và xây dựng tiêu chuẩn cơ sở cho sản phẩm."],
      ["service-phuong-hue.png", "Thảo dược Dân tộc Dao Phương Huệ", "Đào tạo ISO 22000, tư vấn nhãn hàng hoá và tiêu chuẩn cơ sở cho sản phẩm thảo dược truyền thống."]
    ],
    ai: [
      ["ai-emc.png", "Công ty Cổ phần Đầu tư Công nghệ EMC"],
      ["ai-anmi.png", "Công ty TNHH Dụng cụ ANMI"],
      ["ai-quang-quan.png", "Công ty TNHH Quang Quân"],
      ["ai-us-masterbatch.png", "Công ty Cổ phần US Master Batch"],
      ["ai-nbt-plastic.png", "Công ty Cổ phần NBT Plastic"],
      ["ai-fawookidi.png", "Công ty Cổ phần Công nghệ LED Fawookidi"],
      ["ai-hiep-long.png", "Công ty Cổ phần Thực phẩm Hiệp Long - Hà Nội"],
      ["ai-smatec.png", "Công ty Cổ phần Smatec"],
      ["ai-vpm.png", "Công ty Cổ phần Công nghệ và Thiết bị VPM"],
      ["ai-dai-loi.png", "Công ty TNHH Sản xuất, Dịch vụ Thương mại Đại Lợi"],
      ["ai-sotaville.png", "Công ty Cổ phần Sotaville"],
      ["ai-seikico.png", "Công ty TNHH Seikico Việt Nam"],
      ["ai-in-hong-ha.png", "Công ty Cổ phần In Hồng Hà"],
      ["ai-nhua-tay-ha.png", "Công ty TNHH Nhựa Tây Hà"],
      ["ai-kien-vang.png", "Công ty Cổ phần Tổ chức Sự kiện Kiến Vàng"],
      ["ai-bach-viet.png", "Công ty Cổ phần Tập đoàn Bách Việt"],
      ["ai-mnt.png", "Công ty TNHH MNT Công nghiệp Việt Nam"],
      ["ai-htv.png", "Công ty Cổ phần Công nghiệp và Thương mại HTV Việt Nam"],
      ["ai-fumee.png", "Công ty Cổ phần Fumee Tech"],
      ["ai-viet-a.png", "Công ty Cổ phần Thiết bị Việt Á"]
    ]
  };
  const customerGrid = (items, compact = false) => `<div class="pdf-customer-grid">${items.map(([image, name, copy]) => `<article class="pdf-customer-card"><div class="pdf-customer-logo"><img src="${root}assets/pdf-customers/${image}" alt="Logo ${name}" loading="lazy"></div><h3>${name}</h3>${copy && !compact ? `<p>${copy}</p>` : ""}</article>`).join("")}</div>`;

  const content = {
    "gioi-thieu": {
      hero: hero("Giới thiệu", "Đồng hành cùng doanh nghiệp bằng <span>giá trị được chia sẻ</span>", "Tư vấn - Đào tạo - Chuyển giao các giải pháp quản lý, cải tiến năng suất chất lượng."),
      body: `<section class="detail-section"><div class="container split"><div><p class="eyebrow">Giới thiệu chung</p><h2>Công ty TNHH <span>AWD Việt Nam</span></h2><p class="section-copy">AWD Việt Nam đồng hành cùng doanh nghiệp thiết lập, vận hành hệ thống quản lý theo tiêu chuẩn; tối ưu hoá quy trình, nâng cao năng suất chất lượng và phát triển năng lực đội ngũ.</p><ul class="feature-list"><li>Thiết lập và vận hành hệ thống quản lý theo tiêu chuẩn</li><li>Tiêu chuẩn hoá, tối ưu hoá quy trình hoạt động</li><li>Cải tiến năng suất lao động và năng lực đội ngũ</li><li>Tối ưu chi phí, giá trị và trải nghiệm khách hàng</li></ul></div><figure class="media-card"><img src="${asset("training-22.jpg")}" alt="Hoạt động đào tạo của AWD Việt Nam"></figure></div></section><section class="detail-section dark"><div class="container"><p class="eyebrow">Thông điệp</p><h2>Kính gửi Quý Đối tác</h2><p class="section-copy">Sự chân thành, tận tâm đồng hành được định hình bởi triết lý AWD: trách nhiệm đến cùng, thành công cùng khách hàng và linh hoạt đổi mới.</p>${cards([["ACCOUNTABILITY", "Trách nhiệm đến cùng", "Biến cam kết thành kết quả đo lường được."], ["WIN - WIN", "Thành công cùng khách hàng", "Tạo ra giá trị hài hoà và bền vững cho các bên liên quan."], ["DYNAMIC", "Linh hoạt & đổi mới", "Chủ động cập nhật, đổi mới để thích ứng và cải tiến liên tục."]])}</div></section>`
    },
    "nang-luc": {
      hero: hero("Năng lực", "Năng lực tư vấn & đào tạo <span>được công nhận</span>", "Mạng lưới chuyên gia đa ngành đồng hành cùng doanh nghiệp từ hệ thống tiêu chuẩn đến cải tiến và chuyển đổi số."),
      body: `<section class="detail-section"><div class="container split reverse"><div><p class="eyebrow">Công nhận</p><h2>Đối tác đồng hành <span>đáng tin cậy</span></h2><p class="section-copy">AWD có mạng lưới hơn 30 chuyên gia với kinh nghiệm thực tiễn trong sản xuất, y tế, dịch vụ, an toàn thực phẩm, môi trường, công nghệ và an toàn thông tin.</p><div class="metric-grid"><div><b>2020</b><span>Năm thành lập</span></div><div><b>30+</b><span>Chuyên gia trong mạng lưới</span></div><div><b>5.000+</b><span>Lượt học viên được đào tạo</span></div><div><b>Top 5</b><span>Tổ chức được công nhận</span></div></div></div><figure class="media-card"><img src="${root}assets/decision.jpg" alt="Quyết định công nhận mạng lưới tổ chức tư vấn"></figure></div></section><section class="detail-section alt"><div class="container"><p class="eyebrow">Lĩnh vực tiêu chuẩn</p><h2>Đào tạo, tư vấn áp dụng <span>tiêu chuẩn hệ thống quản lý</span></h2>${standardGrid}</div></section><section class="detail-section" id="chuyen-gia"><div class="container"><p class="eyebrow">Chuyên gia</p><h2>Những người trực tiếp <span>đồng hành cùng bạn</span></h2><p class="section-copy">Mỗi dự án được kết nối với chuyên gia có kinh nghiệm đúng lĩnh vực và phương pháp triển khai phù hợp nguồn lực doanh nghiệp.</p>${expertGrid}</div></section>`
    },
    "quy-trinh": {
      hero: hero("Quy trình tư vấn", "Quy trình đào tạo & tư vấn <span>14 bước</span>", "Thiết kế giải pháp phù hợp với nguồn lực và mục tiêu của doanh nghiệp trong áp dụng tiêu chuẩn, cải tiến năng suất và nâng cao chất lượng sản phẩm dịch vụ."),
      body: `<section class="detail-section"><div class="container split"><div><p class="eyebrow">Phương pháp</p><h2>Lấy học viên làm <span>trung tâm</span></h2><p class="section-copy">Chương trình được thiết kế tuỳ biến theo mục tiêu, năng lực và đặc điểm người học. Thực tế công việc được gắn vào hoạt động học trải nghiệm để đội ngũ có thể tự vận hành sau chuyển giao.</p><ul class="feature-list"><li>Thiết kế theo mục tiêu doanh nghiệp</li><li>Gắn công việc thực tế vào hoạt động học trải nghiệm</li><li>Phát triển năng lực để đội ngũ tự vận hành</li></ul></div><figure class="media-card"><img src="${asset("training-25.jpg")}" alt="Học viên tham gia hoạt động học trải nghiệm"></figure></div></section><section class="process-flow-section"><div class="container"><p class="eyebrow">Lưu đồ từ Profile AWD</p><h2>Lộ trình triển khai <span>14 bước</span></h2><p class="section-copy">Lưu đồ được giữ nguyên nội dung từ hồ sơ giới thiệu công ty. Diễn giải từng bước sẽ được bổ sung ở giai đoạn tiếp theo.</p><div class="process-flow-frame"><img src="${asset("process-flowchart.jpg")}" alt="Lưu đồ 14 bước đào tạo và tư vấn AWD Việt Nam"></div><ol class="process-step-list">${site.processSteps.map(step => `<li>${step}</li>`).join("")}</ol></div></section>`
    },
    "khach-hang": {
      hero: hero("Khách hàng", "Khách hàng của <span>AWD Việt Nam</span>", "Danh sách đầy đủ các khách hàng được giới thiệu trong Profile công ty, từ y tế và xét nghiệm đến công nghiệp, dịch vụ, thực phẩm và ứng dụng AI."),
      body: `<section class="detail-section client-source-intro"><div class="container split"><div><p class="eyebrow">Đồng hành thực chất</p><h2>Giải pháp theo <span>lĩnh vực vận hành</span></h2><p class="section-copy">AWD Việt Nam tư vấn, đào tạo và chuyển giao phương pháp cho các tổ chức y tế, phòng thử nghiệm, doanh nghiệp sản xuất, thương mại, dịch vụ và thực phẩm.</p><div class="client-lists"><article><h3>Y tế & xét nghiệm</h3><p>16 bệnh viện, trung tâm kiểm chuẩn, CDC và đơn vị thiết bị y tế.</p></article><article><h3>Kỹ thuật, công nghiệp</h3><p>17 doanh nghiệp sản xuất, năng lượng, cơ khí, nhựa, in ấn và công nghiệp phụ trợ.</p></article><article><h3>Dịch vụ, thực phẩm & AI</h3><p>6 đơn vị dịch vụ - thực phẩm và 20 đơn vị trong nhóm đào tạo ứng dụng AI.</p></article></div></div><figure class="media-card"><img src="${asset("training-28.jpg")}" alt="Hoạt động đào tạo và đồng hành 5S cùng khách hàng doanh nghiệp"></figure></div></section>
      <section class="pdf-customer-section customer-medical"><div class="container"><p class="eyebrow">Quản lý chất lượng xét nghiệm y tế</p><h2>Khách hàng <span>y tế & xét nghiệm</span></h2><p class="section-copy">Tư vấn, đào tạo ISO 15189:2022 và nâng cao năng lực quản lý chất lượng phòng xét nghiệm y tế.</p>${customerGrid(customerGroups.medical, true)}</div></section>
      <section class="pdf-customer-section customer-industrial"><div class="container"><p class="eyebrow">Kỹ thuật & công nghiệp</p><h2>Khách hàng <span>sản xuất - công nghiệp</span></h2><p class="section-copy">Các chương trình từ ISO, 5S, Lean, TPM đến tái cấu trúc, quản lý tích hợp và cải tiến hiện trường.</p>${customerGrid(customerGroups.industrial)}</div></section>
      <section class="pdf-customer-section customer-service"><div class="container"><p class="eyebrow">Dịch vụ & chế biến thực phẩm</p><h2>Khách hàng <span>dịch vụ - thực phẩm</span></h2><p class="section-copy">Chuẩn hoá dịch vụ, chuyển đổi số, hệ thống KPIs và quản lý an toàn thực phẩm theo ISO 22000.</p>${customerGrid(customerGroups.service)}</div></section>
      <section class="pdf-customer-section customer-ai"><div class="container"><p class="eyebrow">Ứng dụng trí tuệ nhân tạo</p><h2>Khách hàng đào tạo <span>ứng dụng AI</span></h2><p class="section-copy">Đào tạo ứng dụng AI để nghiên cứu thị trường, xây dựng nội dung, quản trị nhân sự, phân tích dữ liệu và nâng cao hiệu quả công việc hằng ngày.</p>${customerGrid(customerGroups.ai, true)}</div></section>`
    }
  };

  content["gioi-thieu"].body = content["gioi-thieu"].body.replace("training-22.jpg", "company-activity-01.jpg") + companyGallery;

  const serviceCards = selected => `<div class="service-card-grid">${site.services.map(service => `<a class="service-card" href="?nhom=${service.slug}" aria-current="${selected.slug === service.slug ? "page" : "false"}"><img src="${asset(service.cardImage || service.image)}" alt="Hoạt động tư vấn ${service.title}" loading="lazy"><span class="service-number">${service.number}</span><h3>${service.title}</h3><p>${service.summary}</p><span class="service-link">Xem chi tiết →</span></a>`).join("")}</div>`;
  const bulletList = items => items.map(([title, copy]) => `<li><strong>${title}</strong><p>${copy}</p></li>`).join("");
  const servicePage = () => {
    const params = new URLSearchParams(location.search);
    const selected = site.services.find(service => service.slug === params.get("nhom")) || site.services[0];
    const gallery = selected.gallery ? `<div class="service-gallery">${selected.gallery.map(image => `<img src="${asset(image)}" alt="Hoạt động tư vấn ${selected.title}" loading="lazy">`).join("")}</div>` : "";
    return `${hero("Dịch vụ", `${selected.number}. <span>${selected.title}</span>`, selected.summary, selected.image)}<section class="service-picker"><div class="container"><b>Chọn nhóm dịch vụ</b><div class="service-tabs" role="tablist">${site.services.map(service => `<a class="service-tab" role="tab" aria-selected="${service.slug === selected.slug}" href="?nhom=${service.slug}">${service.number}</a>`).join("")}</div></div></section><section class="service-detail"><div class="container"><div class="service-detail-intro"><div><p class="service-label">Phạm vi tư vấn</p><h2>${selected.title}</h2><p class="summary">${selected.summary}</p><div class="service-standards">${selected.standards.map(standard => `<span>${standard}</span>`).join("")}</div></div><figure class="service-image"><img src="${asset(selected.image)}" alt="Hoạt động tư vấn ${selected.title}"></figure></div><div class="service-two-columns"><section class="service-panel"><p class="eyebrow">Vấn đề của tổ chức/doanh nghiệp</p><h2>Những điểm cần <span>giải quyết</span></h2><ul>${bulletList(selected.problems)}</ul></section><section class="service-panel solutions"><p class="eyebrow">Giải pháp AWD</p><h2>Thiết kế để <span>tự vận hành</span></h2><ul>${bulletList(selected.solutions)}</ul></section></div><section class="service-tools"><h3>Tiêu chuẩn &amp; công cụ liên quan</h3><div class="tag-list">${selected.tools.map(tool => `<span>${tool}</span>`).join("")}</div></section>${gallery}<section class="service-cta"><div><h3>Cần trao đổi theo thực trạng doanh nghiệp?</h3><p>Chuyên gia AWD sẽ cùng anh/chị xác định lộ trình phù hợp với mục tiêu và nguồn lực.</p></div><a class="button gold" href="#contact" data-service-interest="${selected.slug}">Nhận tư vấn</a></section><section class="detail-section service-directory"><div><p class="eyebrow">Khám phá thêm</p><h2>10 nhóm dịch vụ <span>chính</span></h2>${serviceCards(selected)}</div></section></div></section>${contact()}`;
  };

  const bindMenu = () => {
    const menu = document.querySelector(".menu-button");
    const navigation = document.querySelector("#navigation");
    menu?.addEventListener("click", () => {
      const open = menu.getAttribute("aria-expanded") !== "true";
      menu.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("open", open);
      navigation.classList.toggle("open", open);
    });
  };
  const bindForms = () => document.querySelectorAll("[data-consult-form]").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = new FormData(form).get("name");
    form.reset();
    const toast = document.querySelector(".toast");
    toast.textContent = `Cảm ơn ${name}. AWD Việt Nam sẽ liên hệ lại trong thời gian sớm nhất.`;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  }));
  const bindServiceInterest = () => document.querySelectorAll("[data-service-interest]").forEach(link => link.addEventListener("click", () => {
    const select = document.querySelector("[name=interest]");
    if (select) select.value = link.dataset.serviceInterest;
  }));

  const drawProcessFlow = () => {
    const frame = document.querySelector(".process-flow-frame");
    if (!frame || page !== "quy-trinh") return;
    const coreSteps = new Set([2, 5, 7, 8, 10, 13]);
    const rows = [];
    for (let index = 0; index < site.processSteps.length; index += 2) {
      const rowNumber = index / 2;
      const nodes = site.processSteps.slice(index, index + 2).map((step, offset) => {
        const stepIndex = index + offset;
        return `<article class="process-node${coreSteps.has(stepIndex) ? " is-core" : ""}" role="listitem"><span>${String(stepIndex + 1).padStart(2, "0")}</span><h3>${step}</h3></article>`;
      }).join("");
      rows.push(`<div class="process-flow-row${rowNumber % 2 ? " reverse" : ""}">${nodes}</div>`);
    }
    frame.classList.add("is-web-flow");
    frame.setAttribute("aria-label", "Lưu đồ 14 bước đào tạo và tư vấn AWD Việt Nam");
    frame.innerHTML = `<div class="process-web-flow" role="list">${rows.join("")}</div>`;
    document.querySelector(".process-step-list")?.remove();
  };

  const render = () => {
    const main = document.querySelector("main");
    if (page === "dich-vu") main.innerHTML = servicePage();
    else {
      const current = content[page] || content["gioi-thieu"];
      main.innerHTML = current.hero + current.body + contact();
    }
    drawProcessFlow();
    bindForms();
    bindServiceInterest();
  };

  bindMenu();
  render();

  const promoMarkup = `<div class="promo-modal" id="promo-modal" aria-hidden="true"><section class="promo-dialog" role="dialog" aria-labelledby="promo-title"><button class="promo-close" type="button" aria-label="Đóng chương trình nổi bật">×</button><img data-promo-image alt="Hoạt động đào tạo và tư vấn AWD Việt Nam"><div class="promo-copy"><p class="eyebrow" data-promo-label></p><h2 id="promo-title" data-promo-title></h2><p data-promo-copy></p><a class="button gold" href="#contact">Đăng ký tư vấn</a><div class="promo-dots" aria-hidden="true" data-promo-dots></div></div></section></div>`;
  document.querySelector("main .page-hero")?.insertAdjacentHTML("afterend", promoMarkup);
  const modal = document.querySelector("#promo-modal");
  let promoIndex = 0;
  let rotationTimer;
  const drawPromotion = () => {
    const promotion = site.promotions[promoIndex];
    modal.querySelector("[data-promo-image]").src = asset(promotion.image);
    modal.querySelector("[data-promo-label]").textContent = promotion.label;
    modal.querySelector("[data-promo-title]").textContent = promotion.title;
    modal.querySelector("[data-promo-copy]").textContent = promotion.copy;
    modal.querySelector("[data-promo-dots]").innerHTML = site.promotions.map((_, index) => `<i class="${index === promoIndex ? "active" : ""}"></i>`).join("");
  };
  const closePromotion = () => { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); clearInterval(rotationTimer); try { sessionStorage.setItem("awd-promo-seen", "1"); } catch (_) {} };
  const openPromotion = () => { drawPromotion(); modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); rotationTimer = setInterval(() => { promoIndex = (promoIndex + 1) % site.promotions.length; drawPromotion(); }, 5200); };
  modal.querySelector(".promo-close").addEventListener("click", closePromotion);
  modal.addEventListener("click", event => { if (event.target === modal) closePromotion(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closePromotion(); });
  openPromotion();
})();
