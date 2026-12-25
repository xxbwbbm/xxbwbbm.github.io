import type { ImageMetadata } from 'astro';
import type { Text } from './site';
import dwStates from '../assets/projects/dw-states.png';
import dwInfra from '../assets/projects/dw-infrastructure.png';
import khHome from '../assets/projects/kh-home.png';
import khCourses from '../assets/projects/kh-courses.png';
import emSignin from '../assets/projects/em-signin.png';
import emHome from '../assets/projects/em-home.png';
import bkPos from '../assets/projects/bk-pos.png';
import bkInventory from '../assets/projects/bk-inventory.png';

export interface Project {
  slug: string;
  name: string;
  summary: Text;
  stack: string[];
  repo: string;
  live?: string;
  problem: Text;
  steps: Text[]; // the path data takes through the system, in order
  part: Text[];
  result: Text;
  limits: Text;
  images: { src: ImageMetadata; alt: Text }[]; // empty = shown as "Not available yet"
}

export const projects: Project[] = [
  {
    slug: 'odoo-ai-agent',
    name: 'Odoo AI Agent',
    summary: {
      en: 'A Telegram bot that answers a bakery owner’s questions from live ERP data.',
      vi: 'Bot Telegram trả lời câu hỏi của chủ tiệm bánh từ dữ liệu ERP trực tiếp.',
    },
    stack: ['Python', 'Odoo 20', 'LLM tool calling', 'Docker'],
    repo: 'https://github.com/xxbwbbm/tini_aichatbox_odoo',
    problem: {
      en: 'The owner of a small bakery has the answers in Odoo, but finding which cakes expire this week or what sold best means opening several screens. The bot lets them ask in plain Vietnamese instead.',
      vi: 'Chủ một tiệm bánh nhỏ có đủ dữ liệu trong Odoo, nhưng muốn biết bánh nào sắp hết hạn hay món nào bán chạy thì phải mở nhiều màn hình. Với bot, họ chỉ cần hỏi bằng tiếng Việt thường ngày.',
    },
    steps: [
      { en: 'The owner asks a question in Telegram.', vi: 'Chủ tiệm đặt câu hỏi trên Telegram.' },
      { en: 'The LLM chooses which read-only tools it needs, such as stock, orders or cash flow.', vi: 'LLM chọn các tool chỉ đọc cần dùng, ví dụ tồn kho, đơn hàng, thu chi.' },
      { en: 'The bot runs those tools against Odoo and hands the data back.', vi: 'Bot chạy các tool đó trên Odoo rồi trả dữ liệu về.' },
      { en: 'The LLM writes the answer from that data.', vi: 'LLM viết câu trả lời dựa trên dữ liệu đó.' },
    ],
    part: [
      { en: 'Built the Telegram bot, the tool-calling loop and the read-only Odoo tools for expiry, cash flow, stock, orders, refunds, menu, customers, complaints and recipes.', vi: 'Làm bot Telegram, vòng lặp tool calling và các tool chỉ đọc từ Odoo: hạn dùng, thu chi, tồn kho, đơn hàng, hoàn trả, thực đơn, khách hàng, khiếu nại, công thức.' },
      { en: 'Made the model provider swappable, with retries, fallback models and a cooldown for overloaded ones.', vi: 'Cho phép đổi nhà cung cấp model, có retry, model dự phòng và thời gian nghỉ khi model quá tải.' },
      { en: 'Limited the risk: the AI has no write tool, only approved chats get answers, and customer phone numbers and emails are never sent to the model.', vi: 'Giới hạn rủi ro: AI không có tool ghi, chỉ chat được duyệt mới nhận câu trả lời, số điện thoại và email khách không bao giờ gửi cho model.' },
      { en: 'Packaged it with Docker for deployment on a server.', vi: 'Đóng gói bằng Docker để triển khai lên server.' },
    ],
    result: {
      en: 'The bot works and also sends a daily report. The bakery’s Odoo system is a group course project, and a teammate built the website chat and the purchasing tools.',
      vi: 'Bot đã chạy được và gửi thêm báo cáo hằng ngày. Hệ thống Odoo của tiệm là đồ án nhóm; một bạn cùng nhóm làm phần chat trên website và các tool mua hàng.',
    },
    limits: {
      en: 'Answer accuracy has not been measured. A set of 40 to 60 Vietnamese test questions is planned.',
      vi: 'Chưa đo độ chính xác của câu trả lời. Bộ 40 đến 60 câu hỏi kiểm thử tiếng Việt đang nằm trong kế hoạch.',
    },
    images: [],
  },
  {
    slug: 'us-accidents-dw',
    name: 'US Accidents Data Warehouse',
    summary: {
      en: 'A star schema and OLAP cube over about 500,000 US traffic accidents, 2016 to 2023.',
      vi: 'Star schema và cube OLAP trên khoảng 500.000 vụ tai nạn giao thông tại Mỹ, 2016 đến 2023.',
    },
    stack: ['SQL Server', 'SSIS', 'SSAS', 'MDX', 'Looker Studio', 'Power BI'],
    repo: 'https://github.com/TanVi3001/DW-OLAP',
    problem: {
      en: 'The source is one flat table of accidents. The team set 15 business questions about when, where and in what conditions accidents happen, then built a warehouse that could answer them.',
      vi: 'Dữ liệu nguồn là một bảng tai nạn dạng phẳng. Nhóm đặt ra 15 câu hỏi nghiệp vụ về thời điểm, địa điểm và điều kiện xảy ra tai nạn, rồi dựng kho dữ liệu để trả lời.',
    },
    steps: [
      { en: 'Scripts clean the CSV and keep the columns needed.', vi: 'Script làm sạch CSV và giữ lại các cột cần dùng.' },
      { en: 'SSIS loads one fact table and seven dimensions in SQL Server.', vi: 'SSIS nạp một bảng fact và bảy dimension vào SQL Server.' },
      { en: 'An SSAS cube adds hierarchies, calculated members and named sets.', vi: 'Cube SSAS bổ sung hierarchy, calculated member và named set.' },
      { en: 'MDX, Excel pivots, Looker Studio and Power BI answer the questions.', vi: 'MDX, Excel PivotTable, Looker Studio và Power BI trả lời các câu hỏi.' },
    ],
    part: [
      { en: 'Wrote the cube logic for questions 8 to 15: averages, severity ratios, night-time ratios and infrastructure counts.', vi: 'Viết phần tính toán trong cube cho câu 8 đến 15: giá trị trung bình, tỷ lệ mức nghiêm trọng, tỷ lệ ban đêm, số vụ theo hạ tầng.' },
      { en: 'Gathered the MDX for all 15 questions in one place and built the Excel pivots for questions 8 to 15.', vi: 'Gom truy vấn MDX của cả 15 câu về một chỗ và làm PivotTable cho câu 8 đến 15.' },
      { en: 'Added the Looker Studio report, its data extraction script and the CSV preparation scripts.', vi: 'Bổ sung báo cáo Looker Studio, script trích dữ liệu cho báo cáo và script tiền xử lý CSV.' },
    ],
    result: {
      en: 'All 15 questions have MDX queries. One finding: in 2021 California led the states with 22,482 accidents, while Oregon had the longest average affected distance in the top five, 1.6 miles per accident.',
      vi: 'Cả 15 câu đều có truy vấn MDX. Một phát hiện: năm 2021 California dẫn đầu với 22.482 vụ, còn Oregon có quãng đường ảnh hưởng trung bình dài nhất trong top 5, 1,6 dặm mỗi vụ.',
    },
    limits: {
      en: 'The data for 2023 covers only the first quarter, and the ETL and MDX have no automated tests yet.',
      vi: 'Dữ liệu năm 2023 chỉ có quý 1, và phần ETL, MDX chưa có kiểm thử tự động.',
    },
    images: [
      { src: dwStates, alt: { en: 'Looker Studio page comparing the top five states by affected distance in 2021', vi: 'Trang Looker Studio so sánh 5 bang có tổng quãng đường ảnh hưởng lớn nhất năm 2021' } },
      { src: dwInfra, alt: { en: 'Looker Studio page on accidents near junctions, railways, roundabouts and traffic signals', vi: 'Trang Looker Studio về tai nạn gần giao lộ, đường sắt, vòng xuyến và đèn tín hiệu' } },
    ],
  },
  {
    slug: 'knowledgehub',
    name: 'KnowledgeHub',
    summary: {
      en: 'A learning platform with curated courses, roadmaps and an AI companion.',
      vi: 'Nền tảng học tập có khóa học chọn lọc, lộ trình và trợ lý AI.',
    },
    stack: ['Next.js', 'Laravel', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/lancelotviendangkhoa710/KnowledgeHub_website',
    live: 'https://knowledgehub-vn.duckdns.org',
    problem: {
      en: 'A newcomer to a field rarely knows which course to take first. KnowledgeHub arranges courses into roadmaps, and helps people find the one that suits them.',
      vi: 'Người mới bước vào một lĩnh vực thường không biết nên học gì trước. KnowledgeHub xếp khóa học thành lộ trình và giúp mỗi người tìm lộ trình hợp với mình.',
    },
    steps: [
      { en: 'A career quiz suggests directions to a newcomer.', vi: 'Career quiz gợi ý hướng đi cho người mới.' },
      { en: 'A placement test finds the right starting level.', vi: 'Placement test xác định trình độ bắt đầu.' },
      { en: 'A roadmap puts courses in order.', vi: 'Roadmap sắp xếp khóa học theo thứ tự.' },
      { en: 'Finished courses update the roadmap and the activity heatmap.', vi: 'Khóa học đã xong sẽ cập nhật lộ trình và heatmap hoạt động.' },
    ],
    part: [
      { en: 'Built the learning roadmaps and the tracking of finished courses.', vi: 'Làm learning roadmap và phần theo dõi khóa học đã hoàn thành.' },
      { en: 'Built the placement tests, from the question bank in the authoring studio to grading.', vi: 'Làm placement test, từ ngân hàng câu hỏi trong Studio tới phần chấm điểm.' },
      { en: 'Built the career quiz and linked its results to matching roadmaps and tests.', vi: 'Làm career quiz và nối kết quả với lộ trình, bài test phù hợp.' },
      { en: 'Made 236 commits, the most on the team.', vi: 'Đóng góp 236 commit, nhiều nhất nhóm.' },
    ],
    result: { en: 'The site is online, with its interface in Vietnamese.', vi: 'Trang đã chạy trên mạng, giao diện tiếng Việt.' },
    limits: { en: 'User numbers and feedback are not available yet.', vi: 'Chưa có số liệu người dùng và phản hồi.' },
    images: [
      { src: khHome, alt: { en: 'KnowledgeHub home page', vi: 'Trang chủ KnowledgeHub' } },
      { src: khCourses, alt: { en: 'KnowledgeHub course library with search and filters', vi: 'Thư viện khóa học KnowledgeHub với tìm kiếm và bộ lọc' } },
    ],
  },
  {
    slug: 'electro-manager',
    name: 'Electro Manager',
    summary: {
      en: 'A desktop app that runs an electronics shop, for staff and customers.',
      vi: 'Ứng dụng desktop quản lý cửa hàng điện tử, cho cả nhân viên và khách.',
    },
    stack: ['Java 21', 'Swing', 'Oracle', 'JFreeChart', 'Maven'],
    repo: 'https://github.com/xxbwbbm/electro-manager',
    problem: {
      en: 'An electronics shop tracks products by variant and serial number, across branches, with warranties and repairs attached. The app keeps all of it in one place.',
      vi: 'Cửa hàng điện tử phải theo dõi sản phẩm theo biến thể và số serial, ở nhiều chi nhánh, kèm bảo hành và sửa chữa. Ứng dụng gom tất cả về một nơi.',
    },
    steps: [
      { en: 'A user signs in, and a permission service decides what they can see and change.', vi: 'Người dùng đăng nhập, permission service quyết định họ được xem và sửa gì.' },
      { en: 'Swing screens call controllers that hold the business rules.', vi: 'Màn hình Swing gọi các controller chứa nghiệp vụ.' },
      { en: 'Controllers write to Oracle in transactions, locking contested rows.', vi: 'Controller ghi vào Oracle trong transaction, khóa các dòng có tranh chấp.' },
      { en: 'Database triggers adjust stock, warranties and promotions.', vi: 'Trigger trong CSDL cập nhật tồn kho, bảo hành và khuyến mãi.' },
    ],
    part: [
      { en: 'Worked on the dashboard and on customer and employee management.', vi: 'Làm dashboard, phần quản lý khách hàng và nhân viên.' },
      { en: 'Hardened sign-in, one-time codes and permissions, which deny access when anything fails.', vi: 'Siết lại đăng nhập, mã OTP và phân quyền; khi có lỗi thì mặc định từ chối truy cập.' },
      { en: 'Set up the design system, restructured the repository, and added the build pipeline and documentation.', vi: 'Dựng design system, sắp xếp lại repo, thêm quy trình build và tài liệu.' },
    ],
    result: { en: 'A finished team course project, in Vietnamese.', vi: 'Đồ án nhóm đã hoàn thành, giao diện tiếng Việt.' },
    limits: { en: 'Running it needs an Oracle database, so there is no online demo.', vi: 'Cần có Oracle Database để chạy, nên không có bản demo trực tuyến.' },
    images: [
      { src: emSignin, alt: { en: 'Electro Manager sign-in screen', vi: 'Màn hình đăng nhập Electro Manager' } },
      { src: emHome, alt: { en: 'Electro Manager customer home screen', vi: 'Trang chủ khách hàng của Electro Manager' } },
    ],
  },
  {
    slug: '3k-bakery',
    name: '3K Bakery',
    summary: {
      en: 'Desktop software for a bakery’s sales, stock, kitchen and staff.',
      vi: 'Phần mềm desktop cho bán hàng, kho, bếp và nhân sự của tiệm bánh.',
    },
    stack: ['Java 21', 'JavaFX', 'Oracle', 'JasperReports'],
    repo: 'https://github.com/lancelotviendangkhoa710/bakery-management-desktop-SE',
    problem: {
      en: 'A bakery takes orders, collects deposits, watches ingredients and schedules the kitchen. This app brings those jobs into one workspace, with access set by role.',
      vi: 'Tiệm bánh phải nhận đơn, thu cọc, theo dõi nguyên liệu và lên việc cho bếp. Ứng dụng gom các việc đó về một chỗ, phân quyền theo vai trò.',
    },
    steps: [
      { en: 'JavaFX screens follow the Model-View-Presenter pattern.', vi: 'Màn hình JavaFX theo mô hình Model-View-Presenter.' },
      { en: 'A service layer holds the business rules.', vi: 'Lớp service chứa nghiệp vụ.' },
      { en: 'Data access objects read and write Oracle.', vi: 'Lớp DAO đọc và ghi Oracle.' },
    ],
    part: [
      { en: 'Moved database calls out of the controllers and into the service layer.', vi: 'Chuyển lời gọi cơ sở dữ liệu từ controller xuống lớp service.' },
      { en: 'Unified the VAT rate and corrected deposit records in the sample data.', vi: 'Dùng chung một hằng số thuế VAT và sửa sổ cọc trong dữ liệu mẫu.' },
      { en: 'Verified installation of the database from scratch, and updated the UML class diagrams.', vi: 'Kiểm chứng việc cài cơ sở dữ liệu từ đầu và cập nhật sơ đồ lớp UML.' },
    ],
    result: { en: 'A team course project. My share was refactoring, fixes and documentation rather than the main features.', vi: 'Đồ án nhóm. Phần của tôi là refactor, sửa lỗi và tài liệu, không phải các tính năng chính.' },
    limits: { en: 'Running it needs an Oracle database, so there is no online demo.', vi: 'Cần có Oracle Database để chạy, nên không có bản demo trực tuyến.' },
    images: [
      { src: bkPos, alt: { en: '3K Bakery point-of-sale screen', vi: 'Màn hình bán hàng của 3K Bakery' } },
      { src: bkInventory, alt: { en: '3K Bakery ingredient list', vi: 'Danh sách nguyên liệu của 3K Bakery' } },
    ],
  },
];
