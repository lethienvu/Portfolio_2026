import bestEmp2024 from '../assets/bestEmployee/bestEmp2024.webp';
import bestEmpBanner from '../assets/bestEmployee/bestEmp_Banner.webp';

const vi = {
  // Navbar
  nav: {
    home:       'Giới thiệu',
    experience: 'Kinh nghiệm',
    technical:  'Chuyên môn',
    projects:   'Dự án',
    contact:    'Liên hệ',
    hire:       'Lưu vCard',
  },

  // Footer
  footer: {
    built: 'Xây dựng với React + Vite.',
    aiNote: 'Thiết kế và phát triển bởi Lê Thiên Vũ.',
  },

  // Clients & Products
  clientsProducts: {
    title: 'Khách hàng',
    subtitle: 'Những doanh nghiệp tôi đã có cơ hội đồng hành.',
    clients: 'Khách hàng tiêu biểu',
    products: 'Sản phẩm đã phát triển',
  },

  // Hero
  hero: {
    badge:       '#OpenToWork',
    role:        'Kỹ sư Phần mềm | Chuyên viên Triển khai ERP',
    roleSubtitle:'Phát triển & triển khai full-stack · Triển khai HR/ERP · Thiết kế UI/UX · Phát triển frontend · Phát triển backend · Phân tích nghiệp vụ · Tư vấn ERP',
    desc:        'Với gần 4 năm kinh nghiệm trong lĩnh vực phần mềm, tôi đã tham gia phát triển và triển khai các hệ thống ERP/HRM. Công việc của tôi bao gồm thiết kế giao diện, xây dựng logic nghiệp vụ, tối ưu hiệu suất hệ thống, phân tích yêu cầu và phối hợp với khách hàng triển khai giải pháp phù hợp với đặc thù từng doanh nghiệp.\n\nTôi đề cao tinh thần trách nhiệm, sự chủ động và tư duy cải tiến. Tôi thường xuyên tối ưu quy trình làm việc và ứng dụng AI để nâng cao hiệu suất và chất lượng công việc.\n\nTôi mong muốn làm việc trong một môi trường có văn hóa và định hướng phát triển phù hợp, nơi tôi có thể phát huy năng lực, đóng góp thiết thực và gắn bó lâu dài.',
    stats: {
      exp:    'năm kinh nghiệm',
      users:  'người dùng',
      faster: 'tăng năng suất nhờ AI Agent và quy trình làm việc ứng dụng AI',
    },
    cta: {
      cv:       'Tải CV',
      projects: 'Xem Case Study',
    },
    card: {
      title:      'Kỹ sư Phần mềm | Chuyên viên Triển khai ERP',
      contactBtn: 'Lưu vCard',
      about: 'Tôi sẵn sàng đón nhận cơ hội mới và trao đổi để tìm định hướng hợp tác phù hợp.',
    },
  },

  // Experience
  experience: {
    sectionLabel: 'Kinh nghiệm làm việc',
    title:        'Quá trình công tác',
    subtitle:     'Kinh nghiệm làm việc tại hai công ty phát triển sản phẩm, chuyên cung cấp giải pháp phần mềm ERP cho doanh nghiệp.',
    clientsLabel: 'Khách hàng tiêu biểu',
    jobs: [
      {
        period:  '06/2026 – 10/2026',
        role:    'Nhân viên Cố vấn & Thực thi Dự án',
        company: 'Công ty Cổ phần ASOFT',
        companyDesc: 'Tư vấn và triển khai giải pháp ERP cho doanh nghiệp sản xuất.',
        current: false,
        highlights: [
          'Dự án <strong>Saigon Wicker</strong> (sản xuất bàn ghế xuất khẩu): khảo sát, phân tích nghiệp vụ, tư vấn và thống nhất giải pháp ERP cho CRM, bán hàng, kho, mua hàng, sản xuất, kế toán và HRM.',
          'Dự án <strong>Việt Úc</strong> (sản xuất cửa nhôm và giải pháp bảo vệ theo yêu cầu): khảo sát, phân tích nghiệp vụ, tư vấn và thống nhất giải pháp ERP cho CRM, bán hàng, kho, mua hàng, sản xuất và kế toán.',
          'Hỗ trợ triển khai, tư vấn và đào tạo trực tiếp tại doanh nghiệp cho các dự án <strong>GENEPA, DBW, TRUNG THÀNH SILLWELL</strong> và các khách hàng khác.',
        ],
        kpis: [],
        tags: ['ERP Consulting', 'Project Delivery', 'Business Analysis', 'CRM', 'Sales', 'Inventory', 'Procurement', 'Manufacturing', 'Accounting', 'HRM'],
      },
      {
        period:  '07/2024 – 05/2026',
        role:    'Trưởng nhóm Phát triển & Triển khai Dự án',
        company: 'Công ty TNHH Giải pháp Phần mềm Việt Tín',
        companyDesc: 'Đơn vị phát triển hệ sinh thái Paradise HR phục vụ hàng chục nghìn nhân sự.',
        current: false,
        highlights: [
          'Điều phối triển khai: Điều phối toàn bộ vòng đời triển khai Paradise HR cho <strong>10+ doanh nghiệp lớn</strong> (Lotte ~3.000 nhân viên, Nidec ~4.000, Detmold ~3.000, Tripod ~4.000, v.v.), quản lý các hệ thống phục vụ tổng cộng <strong>14.000+ người dùng cuối</strong>.',
          'Phân tích nghiệp vụ: Chuyển đổi <strong>150+ quy trình HR phức tạp</strong> (hồ sơ nhân sự, chấm công, tính lương, bảo hiểm xã hội, cổng nhân viên, đào tạo, KPI, tuyển dụng, v.v.) thành đặc tả kỹ thuật, giảm chênh lệch giữa yêu cầu và giải pháp <strong>20–30%</strong>.',
          'Quản lý và bàn giao dự án: Tối ưu phân bổ nguồn lực để duy trì <strong>tỷ lệ thành công 90%</strong>. Bàn giao các phân hệ phức tạp trong <strong>15–20 ngày</strong> (so với tiêu chuẩn 20–25 ngày), trong biên độ <strong>±5%</strong> ngân sách.',
          'Đảm bảo chất lượng và hỗ trợ khách hàng: Phối hợp theo dõi và xử lý vấn đề vận hành trong các đợt cao điểm tính lương, góp phần giảm khoảng <strong>50%</strong> công việc thủ công trong các quy trình đã triển khai và duy trì quan hệ với khách hàng trực tiếp phụ trách.',
        ],
        kpis: [
          { value: '14.000+', label: 'Người dùng cuối' },
          { value: '90%',   label: 'Tỷ lệ thành công' },
          { value: '10+',   label: 'Doanh nghiệp triển khai' },
        ],
        tags: ['Vanilla JavaScript', 'SPA Framework', 'SQL Server', 'HTML/CSS', 'Java', 'PWA', 'UI/UX', 'Design System', 'Business Analysis', 'Agile/Scrum'],
      },
      {
        period:  '2024',
        role:    'Nhân viên xuất sắc năm 2024',
        company: 'Công ty TNHH Giải pháp Phần mềm Việt Tín',
        current: false,
        highlights: [
          'Được trao danh hiệu Nhân viên xuất sắc năm 2024 nhờ những đóng góp nổi bật trong việc triển khai thành công Paradise HR cho các đối tác lớn, cải tiến quy trình làm việc và nâng cao chất lượng hệ sinh thái sản phẩm.',
        ],
        kpis: [],
        tags: ['Employee of the Year', '2024', 'Award'],
        images: [
          bestEmp2024,
          bestEmpBanner
        ]
      },
      {
        period:  '08/2023 – 06/2024',
        role:    'Nhân viên Triển khai & Phát triển Phần mềm',
        company: 'Công ty TNHH Giải pháp Phần mềm Việt Tín',
        current: false,
        highlights: [
          'Phát triển SPA Framework: Tự xây dựng framework ứng dụng đơn trang (SPA) bằng JavaScript thuần, loại bỏ các thư viện phụ thuộc nặng để đạt thời gian tải ban đầu dưới một giây và giảm <strong>40% kích thước gói</strong>.',
          'Tối ưu hiệu suất giao diện: Xây dựng các thành phần phức tạp như cuộn ảo và cây đệ quy, có khả năng hiển thị mượt mà <strong>10.000+ nút ở 60 FPS</strong> với mức sử dụng bộ nhớ thấp.',
          'Phát triển hệ sinh thái sản phẩm: Dẫn dắt phát triển Paradise HR và ứng dụng web di động Vào Ca. Tối ưu logic quản lý ca cho các yêu cầu đồng thời cao, kiểm tra dữ liệu đầu vào và trạng thái để duy trì tính nhất quán trong các luồng đã triển khai.',
          'Kiến trúc và tối ưu cơ sở dữ liệu: Thiết kế cấu trúc SQL Server để quản lý hàng triệu bản ghi nhật ký kiểm toán. Tối ưu truy vấn T-SQL và stored procedure, giảm thời gian tạo báo cáo phức tạp <strong>từ vài phút xuống còn vài giây</strong>.',
        ],
        kpis: [],
        tags: ['Vanilla JavaScript', 'SQL Server', 'Performance Optimization', 'Design System', 'PWA', 'Java'],
      },
      {
        period:  '06/2023 – 07/2023',
        role:    'Thực tập sinh Kỹ thuật Phần mềm',
        company: 'Công ty TNHH Giải pháp Phần mềm Việt Tín',
        current: false,
        highlights: [
          'Tìm hiểu kiến trúc hệ thống và quy trình phát triển phần mềm doanh nghiệp.',
          'Hỗ trợ phát triển các tính năng cơ bản và sửa lỗi cho hệ thống Paradise HR.',
        ],
        kpis: [],
        tags: ['JavaScript', 'Java', 'SQL', 'HTML/CSS'],
      },
      {
        period:  '06/2019 – 11/2024',
        role:    'Sinh viên Kỹ thuật Phần mềm',
        company: 'Trường Đại học Sài Gòn (SGU)',
        companyDesc: 'Ngành Kỹ thuật Phần mềm',
        current: false,
        highlights: [
          'Xây dựng nền tảng về khoa học máy tính, cấu trúc dữ liệu và giải thuật.',
          'Thực hiện các đồ án chuyên ngành về web, di động và hệ thống phân tán.',
        ],
        kpis: [],
        tags: ['Computer Science', 'Software Engineering', 'Algorithms'],
      },
    ],
  },

  // Tech Deep-Dive
  tech: {
    sectionLabel: 'Chuyên sâu kỹ thuật',
    title:        'Chuyên môn kỹ thuật',
    subtitle:     'Các kỹ thuật và kiến trúc đã áp dụng trong các dự án thực tế.',
    cards: [
      {
        icon:  'frontend',
        title: 'Phát triển Frontend',
        desc:  'Tự xây dựng SPA Framework bằng JavaScript thuần, đạt thời gian tải ban đầu dưới một giây và giảm <strong>40%</strong> kích thước gói. Thiết kế cơ chế cuộn ảo xử lý <strong>10.000+</strong> nút mượt mà ở <strong>60 FPS</strong>.',
        skills: ['JavaScript thuần', 'React', 'Kiến trúc SPA', 'HTML/CSS', 'Quản lý trạng thái'],
        logos: [
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg'
        ],
        metrics: [{ value: '60 FPS', label: 'Hiệu suất hiển thị' }, { value: '-40%', label: 'Kích thước gói' }, { value: '10.000+', label: 'Nút xử lý' }],
      },
      {
        icon:  'backend',
        title: 'Phát triển Backend',
        desc:  'Tối ưu SQL Server cho bảng nhật ký kiểm toán chứa hàng triệu bản ghi bằng kỹ thuật phân vùng bảng và chỉ mục bao phủ. Thiết kế REST API và logic nghiệp vụ phức tạp với cơ chế kiểm soát giao dịch và kiểm tra dữ liệu phù hợp.',
        skills: ['Java', 'SQL Server', 'REST API', 'Tối ưu cơ sở dữ liệu', 'Xử lý đồng thời cao'],
        logos: [
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg'
        ],
        metrics: [{ value: 'T-SQL', label: 'Tối ưu truy vấn' }, { value: '1.000.000+', label: 'Bản ghi kiểm toán' }, { value: 'ACID', label: 'Kiểm soát dữ liệu' }],
      },
      {
        icon:  'uiux',
        title: 'Thiết kế UI/UX',
        desc:  'Thiết kế giao diện hiện đại và tối ưu trải nghiệm người dùng cho các hệ thống ERP phức tạp, tập trung vào tính dễ sử dụng, luồng thao tác hợp lý và tiêu chuẩn PWA cho ứng dụng web di động.',
        skills: ['Figma', 'Luồng người dùng', 'Thiết kế đáp ứng', 'Wireframe', 'PWA'],
        logos: [
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg'
        ],
        metrics: [{ value: 'Responsive', label: 'Thiết kế đáp ứng' }, { value: 'PWA', label: 'Chế độ ngoại tuyến' }, { value: '3+', label: 'Hệ thống lớn' }],
      },
      {
        icon:  'techlead',
        title: 'Lãnh đạo kỹ thuật & Quản lý dự án',
        desc:  'Dẫn dắt đội ngũ triển khai Paradise HR cho <strong>10+</strong> doanh nghiệp lớn với <strong>14.000+</strong> người dùng. Quản lý yêu cầu, chuyển đổi quy trình nghiệp vụ phức tạp thành đặc tả kỹ thuật và bàn giao trước tiến độ.',
        skills: ['Agile/Scrum', 'Kiến trúc hệ thống', 'Phân tích yêu cầu', 'Lãnh đạo đội ngũ'],
        logos: [
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg',
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/confluence/confluence-original.svg'
        ],
        metrics: [{ value: '14.000+', label: 'Người dùng cuối' }, { value: '15–20%', label: 'Vượt tiến độ' }, { value: '5+', label: 'Tập đoàn đa quốc gia' }],
      },
      {
        icon:  'ai',
        title: 'Ứng dụng AI & Tối ưu hiệu suất công việc',
        desc:  'Ứng dụng mô hình ngôn ngữ lớn (LLM) để phân tích yêu cầu, soạn thảo bản nháp tài liệu kỹ thuật và chuẩn hóa ca kiểm thử, với bước rà soát của con người trước khi đưa kết quả vào quy trình làm việc.',
        skills: ['Tích hợp AI', 'Quy trình AI Agent', 'Prompt Engineering', 'Tự động hóa quy trình', 'Claude/Gemini API'],
        logos: [
          'https://cdn.simpleicons.org/googlegemini',
          'https://cdn.simpleicons.org/githubcopilot'
        ],
        metrics: [{ value: 'HITL', label: 'Rà soát thủ công' }, { value: 'LLM', label: 'Hỗ trợ công việc' }, { value: 'AI-Native', label: 'Tư duy ứng dụng AI' }],
      },
    ],
    demo: {
      title: 'Demo trực tiếp — Danh sách nhân viên với cuộn ảo',
      desc:  'Danh sách 10.000 nhân viên chỉ hiển thị khoảng <strong>20</strong> nút DOM tại mỗi thời điểm. Cuộn danh sách để trải nghiệm hiệu suất; số nút DOM không tăng theo số bản ghi.',
      badge: '10.000 bản ghi · Trực tiếp',
    },
    table: {
      id:         'Mã nhân viên',
      name:       'Họ và tên',
      department: 'Phòng ban',
      status:     'Trạng thái',
      joined:     'Ngày vào làm',
      rowsOf:     'Dòng',
      of:         'trên',
      domNodes:   'Nút DOM',
      rerenders:  'Render lại',
      statusLabels: { active: 'Đang làm việc', inactive: 'Nghỉ việc', leave: 'Nghỉ phép' },
    },
  },

  // Projects
  projects: {
    sectionLabel: 'Đối tác & Sản phẩm',
    title:        'Khách hàng & Sản phẩm',
    subtitle:     'Các doanh nghiệp tôi đã tham gia triển khai giải pháp và những sản phẩm phần mềm tôi đã tham gia phát triển.',
    clientTitle:  'Khách hàng đã triển khai',
    productTitle: 'Sản phẩm đã phát triển',
    items: [
      {
        featured: true,
        label:    'Nền tảng quản lý nhân sự doanh nghiệp',
        title:    'Paradise HR',
        emoji:    '🏢',
        bgColor:  'linear-gradient(135deg, #dbeafe, #ede9fe)',
        desc:     'Nền tảng quản lý nhân sự cho <strong>10+</strong> doanh nghiệp lớn với <strong>14.000+</strong> người dùng. Bao gồm quản lý hồ sơ nhân sự, chấm công, tính lương, phân ca, bảo hiểm xã hội và KPI.',
        bullets: [
          'Xây dựng SPA Framework bằng JavaScript thuần: tải ban đầu dưới một giây, giảm <strong>40%</strong> kích thước gói.',
          'Tối ưu cuộn ảo cho <strong>10.000+</strong> nút ở <strong>60 FPS</strong> với mức sử dụng bộ nhớ thấp.',
          'Tối ưu nhật ký kiểm toán trên SQL Server bằng phân vùng bảng và chỉ mục bao phủ: truy vấn dưới một giây.',
          'Khách hàng tiêu biểu: Lotte, Nidec Advanced Motor, Tripod Vietnam, Detmold Packaging và Haiphong Steel Flower. Bàn giao phân hệ trong <strong>15–20 ngày</strong>, vượt tiến độ 15–20%, trong biên độ <strong>±5%</strong> ngân sách.',
        ],
        tags: ['JavaScript thuần', 'SPA Framework', 'SQL Server', 'Java', 'PWA', 'UI/UX'],
      },
      {
        featured: false,
        label:    'Ứng dụng web di động',
        title:    'Vào Ca',
        emoji:    '📱',
        bgColor:  'linear-gradient(135deg, #d1fae5, #a7f3d0)',
        desc:     'Ứng dụng giúp nhân viên điểm danh ca làm việc, xem lịch phân ca và theo dõi làm thêm giờ (OT). Tôi tối ưu logic quản lý ca cho các yêu cầu đồng thời cao.',
        bullets: [
          'PWA có thể cài đặt như ứng dụng gốc và hoạt động ngoại tuyến với IndexedDB.',
          'Logic quản lý ca hỗ trợ xử lý đồng thời cao, kiểm tra dữ liệu đầu vào và trạng thái.',
          'Thông báo đẩy nhắc nhân viên về ca làm việc sắp bắt đầu.',
        ],
        tags: ['PWA', 'IndexedDB', 'Service Worker', 'Push API'],
      },
      {
        featured: false,
        label:    'Bảng điều khiển phân tích',
        title:    'Phân tích nhân sự',
        emoji:    '📊',
        bgColor:  'linear-gradient(135deg, #fef3c7, #fde68a)',
        desc:     'Bảng điều khiển phân tích nhân sự theo thời gian thực: tỷ lệ nghỉ việc, hiệu suất phòng ban, chi phí làm thêm giờ và dự báo nhân sự theo quý. Tự động hóa giúp giảm <strong>50%</strong> thời gian xử lý thủ công.',
        bullets: [
          'Tối ưu hiển thị biểu đồ bằng cách tái sử dụng ngữ cảnh Canvas.',
          'Xuất báo cáo Excel theo luồng dữ liệu XLS.',
          'Tự động hóa quy trình, giảm <strong>50%</strong> thời gian xử lý thủ công.',
        ],
        tags: ['Canvas API', 'Chart.js', 'Xuất Excel', 'REST API'],
      },
      {
        featured: false,
        label:    'Kiểm toán & Tuân thủ',
        title:    'Hệ thống nhật ký kiểm toán',
        emoji:    '🔍',
        bgColor:  'linear-gradient(135deg, #fce7f3, #fbcfe8)',
        desc:     'Hệ thống nhật ký kiểm toán hỗ trợ tìm kiếm toàn văn, lọc theo người thực hiện, hành động, thực thể và xem dòng thời gian. Cấu trúc SQL Server được tối ưu để xử lý hàng triệu bản ghi.',
        bullets: [
          'Phân vùng bảng SQL Server theo tháng: truy vấn dưới <strong>200ms</strong> trên <strong>5.000.000+</strong> bản ghi.',
          'Cuộn vô hạn kết hợp phân trang dựa trên con trỏ.',
          'Xuất báo cáo kiểm toán PDF phục vụ yêu cầu tuân thủ.',
        ],
        tags: ['SQL Server', 'Phân vùng', 'Phân trang con trỏ', 'Xuất PDF'],
      },
    ],
  },

  // Product Images
  productImages: {
    sectionLabel: 'Sản phẩm',
    title: 'Hình ảnh sản phẩm đã phát triển',
    subtitle: 'Một số hình ảnh từ các hệ thống và ứng dụng thực tế mà tôi trực tiếp tham gia phát triển và triển khai, từ lên ý tưởng, thu thập yêu cầu đến bàn giao cho người dùng.',
  },

  // Contact
  contact: {
    sectionLabel: 'Kết nối',
    title:        'Liên hệ',
    subtitle:     'Tôi sẵn sàng trao đổi về các cơ hội việc làm và hợp tác trong lĩnh vực công nghệ.',
    editorialLabel: 'CÙNG KẾT NỐI',
    editorialTitle: 'Cùng trao đổi về cơ hội hợp tác',
    editorialDescription: 'Tôi sẵn sàng trao đổi về các cơ hội phát triển phần mềm, triển khai giải pháp doanh nghiệp và ứng dụng AI trong công việc.',
    emailCta: 'Gửi email',
    linkedinCta: 'Xem LinkedIn',
    channelEmail: 'Email',
    channelPhone: 'Điện thoại / Zalo',
    portfolio: 'Portfolio',
    qrLabel: 'Kết nối qua Zalo',
    copy: 'Sao chép',
    copied: 'Đã sao chép',
    copyFeedback: 'đã được sao chép.',
    formTitle:    'Gửi tin nhắn',
    fields: {
      name:               'Họ và tên',
      namePlaceholder:    'Nguyễn Văn A',
      email:              'Email',
      emailPlaceholder:   'email@company.com',
      message:            'Nội dung',
      messagePlaceholder: 'Tôi muốn thảo luận về cơ hội hợp tác...',
      submit:             'Gửi tin nhắn',
    },
    success: '✅ Cảm ơn bạn! Tôi sẽ phản hồi sớm nhất có thể.',
  },
};

export default vi;
