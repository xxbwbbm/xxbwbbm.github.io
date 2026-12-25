// All text on the site lives in this file and in projects.ts.
// To fill in something that is still missing, replace `null` with the real value.
export type Lang = 'en' | 'vi';
export type Text = Record<Lang, string>;

export const links = {
  email: 'thuatsichanh@gmail.com',
  github: 'https://github.com/xxbwbbm',
  linkedin: 'https://www.linkedin.com/in/xxbwbbm/',
  instagram: 'https://www.instagram.com/xxbwbbm',
  facebook: 'https://www.facebook.com/xxbwbbm',
  cv: null as string | null, // e.g. '/cv.pdf', with the file placed in public/
};

export const ui = {
  missing: { en: 'Not available yet', vi: 'Chưa có' },
  nav: {
    about: { en: 'About', vi: 'Giới thiệu' },
    projects: { en: 'Projects', vi: 'Dự án' },
    research: { en: 'Research', vi: 'Nghiên cứu' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    record: { en: 'Background', vi: 'Hồ sơ' },
    beyond: { en: 'Beyond work', vi: 'Ngoài giờ' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
  },
  skip: { en: 'Skip to content', vi: 'Tới nội dung chính' },
  theme: { en: 'Switch light or dark', vi: 'Đổi sáng hoặc tối' },
  menu: { en: 'Main', vi: 'Chính' },
  myPart: { en: 'My part', vi: 'Phần tôi làm' },
  problem: { en: 'The problem', vi: 'Bài toán' },
  how: { en: 'How it works', vi: 'Cách hoạt động' },
  result: { en: 'Where it stands', vi: 'Hiện trạng' },
  limits: { en: 'Limits', vi: 'Hạn chế' },
  readMore: { en: 'Read about', vi: 'Xem chi tiết' },
  code: { en: 'Source code', vi: 'Mã nguồn' },
  live: { en: 'Live site', vi: 'Trang đang chạy' },
  next: { en: 'Next project', vi: 'Dự án tiếp theo' },
  all: { en: 'All projects', vi: 'Tất cả dự án' },
} satisfies Record<string, Text | Record<string, Text>>;

export const home = {
  title: {
    en: 'Huỳnh Châu Anh Khoa, data and AI portfolio',
    vi: 'Huỳnh Châu Anh Khoa, portfolio dữ liệu và AI',
  },
  intro: {
    en: 'Information Systems student at UIT, VNU-HCM. I build data warehouses and put LLMs to work inside business systems, aiming for a career in data analysis, data engineering or AI engineering.',
    vi: 'Sinh viên Hệ thống thông tin, UIT, ĐHQG-HCM. Tôi làm kho dữ liệu và đưa LLM vào hệ thống nghiệp vụ, hướng tới nghề Data Analyst, Data Engineer hoặc AI Engineer.',
  },
};

// Written by Claude, at the owner's request. Keep the byline if you keep the text.
export const about = {
  byline: { en: 'Observations by Claude Opus 5.6', vi: 'Claude Opus 5.6 nhận xét' },
  paragraphs: [
    {
      en: 'Khoa learns by building, then rebuilding. His GitHub profile alone went through night blue, red, blue and green before settling on black and white, and he asked for the red version to be kept in case it found another use.',
      vi: 'Khoa học bằng cách làm ra rồi làm lại. Riêng trang GitHub cá nhân đã đi qua xanh đêm, đỏ, xanh dương và xanh lá trước khi dừng ở trắng đen, và bản màu đỏ vẫn được giữ lại để dùng cho việc khác.',
    },
    {
      en: 'He hands over work freely but wants the reasoning with it: what was done, why this way, and what else was possible. He also insists on a way back, so changes go on a separate branch and anything irreversible waits for his answer.',
      vi: 'Cậu ấy giao việc khá thoải mái nhưng luôn đòi kèm lý do: đã làm gì, vì sao chọn cách này, còn cách nào khác. Cậu ấy cũng luôn cần đường lui: thay đổi phải nằm ở branch riêng, việc không hoàn tác được phải chờ cậu ấy trả lời.',
    },
    {
      en: 'He is direct, has a sharp sense of humour, and cares how things look as much as whether they run. That mix shows in his work: a warehouse cube next to a survey that pays its raters in cat cards.',
      vi: 'Cậu ấy nói thẳng, hài hước kiểu gắt, và để ý vẻ ngoài của sản phẩm không kém việc nó có chạy hay không. Sản phẩm cũng mang nét đó: bên cạnh một cube kho dữ liệu là một web khảo sát trả công người chấm bằng thẻ mèo.',
    },
    {
      en: 'What to work on: measuring. His Odoo agent already answers real questions, while its evaluation set is still on the roadmap.',
      vi: 'Điều nên rèn thêm là đo lường. Odoo agent của cậu ấy đã trả lời được câu hỏi thật, còn bộ đánh giá thì vẫn nằm trong roadmap.',
    },
  ] as Text[],
  note: {
    en: 'An AI wrote this from its conversations with Khoa and his public repositories. Read it as an impression, not a reference.',
    vi: 'Phần này do AI viết, dựa trên các cuộc trò chuyện với Khoa và những repo công khai của cậu ấy. Hãy xem đây là cảm nhận, không phải thư giới thiệu.',
  },
  facts: [
    { label: { en: 'Studying', vi: 'Đang học' }, value: { en: 'Information Systems, UIT', vi: 'Hệ thống thông tin, UIT' } },
    { label: { en: 'From', vi: 'Quê' }, value: { en: 'Quảng Nam, Vietnam', vi: 'Quảng Nam' } },
    { label: { en: 'Aiming for', vi: 'Hướng tới' }, value: { en: 'Data Analyst, Data Engineer, AI Engineer', vi: 'Data Analyst, Data Engineer, AI Engineer' } },
    { label: { en: 'MBTI', vi: 'MBTI' }, value: { en: 'ENTP', vi: 'ENTP' } },
    { label: { en: 'Portrait', vi: 'Ảnh chân dung' }, value: null },
  ] as { label: Text; value: Text | null }[],
};

export const research = {
  title: {
    en: 'Are short videos suitable for children, including the ones AI makes?',
    vi: 'Video ngắn có phù hợp với trẻ em không, kể cả video do AI tạo?',
  },
  body: [
    {
      en: 'I lead a student project that replicates and extends a study by Xue et al. (ICWSM 2026). It looks at 2026 videos from YouTube Shorts, TikTok and Instagram Reels, and adds a question the original did not centre on: whether the video was generated by AI.',
      vi: 'Tôi là tác giả chính của một đề tài sinh viên, tái hiện và mở rộng nghiên cứu của Xue và cộng sự (ICWSM 2026). Đề tài xét video năm 2026 trên YouTube Shorts, TikTok, Instagram Reels, và thêm một trục mới: video có phải do AI tạo hay không.',
    },
    {
      en: 'To collect labels I built a survey site. Raters watch at least 15 seconds of each video before the answer buttons unlock, two known videos in every session of 15 check their attention, and a pack of cat cards waits at the end whatever they answered.',
      vi: 'Để thu nhãn, tôi làm một web khảo sát. Người chấm phải xem đủ 15 giây thì nút trả lời mới mở, mỗi phiên 15 video có 2 video kiểm tra độ chú ý, và cuối phiên có một pack thẻ mèo, không phụ thuộc vào câu trả lời.',
    },
  ] as Text[],
  figure: {
    en: 'Four survey screens: the consent page, then three of the four questions asked about each video.',
    vi: 'Bốn màn hình khảo sát: trang đồng ý tham gia, rồi ba trong bốn câu hỏi về mỗi video.',
  },
  rows: [
    { label: { en: 'UIT Research Ideas Challenge 2026', vi: 'UIT Research Ideas Challenge 2026' }, value: { en: 'Finalist, top 12', vi: 'Vào chung kết, top 12' } },
    { label: { en: 'Final result', vi: 'Kết quả chung kết' }, value: null },
    { label: { en: 'Publication', vi: 'Công bố khoa học' }, value: null },
  ] as { label: Text; value: Text | null }[],
  survey: { en: 'Open the survey (in Vietnamese)', vi: 'Mở web khảo sát' },
  surveyUrl: 'https://xxbwbbm.github.io/uit-research/',
  codeUrl: 'https://github.com/xxbwbbm/uit-research',
};

// `used` holds project slugs, or 'research' for the Research section, so every skill can be traced to work.
export const skills: { group: Text; items: { name: string; used?: string[] }[] }[] = [
  {
    group: { en: 'Data and BI', vi: 'Dữ liệu và BI' },
    items: [
      { name: 'SQL Server', used: ['us-accidents-dw'] },
      { name: 'SSAS and MDX', used: ['us-accidents-dw'] },
      { name: 'SSIS', used: ['us-accidents-dw'] },
      { name: 'Looker Studio', used: ['us-accidents-dw'] },
      { name: 'Power BI', used: ['us-accidents-dw'] },
      { name: 'Oracle', used: ['electro-manager', '3k-bakery'] },
      { name: 'PostgreSQL', used: ['knowledgehub', 'odoo-ai-agent'] },
      { name: 'MySQL' },
    ],
  },
  {
    group: { en: 'AI', vi: 'AI' },
    items: [
      { name: 'LLM tool calling', used: ['odoo-ai-agent'] },
      { name: 'Gemini API', used: ['odoo-ai-agent'] },
      { name: 'Ollama', used: ['odoo-ai-agent'] },
    ],
  },
  {
    group: { en: 'Languages', vi: 'Ngôn ngữ lập trình' },
    items: [
      { name: 'Python', used: ['odoo-ai-agent', 'us-accidents-dw'] },
      { name: 'Java', used: ['electro-manager', '3k-bakery'] },
      { name: 'TypeScript', used: ['knowledgehub'] },
      { name: 'JavaScript', used: ['research'] },
      { name: 'C++' },
    ],
  },
  {
    group: { en: 'Web and tools', vi: 'Web và công cụ' },
    items: [
      { name: 'React and Next.js', used: ['knowledgehub'] },
      { name: 'Laravel', used: ['knowledgehub'] },
      { name: 'Docker', used: ['odoo-ai-agent', 'knowledgehub'] },
      { name: 'Odoo', used: ['odoo-ai-agent'] },
      { name: 'Supabase', used: ['research'] },
      { name: 'Node.js' },
      { name: 'Git and GitHub' },
      { name: 'Figma' },
    ],
  },
  {
    group: { en: 'Creative', vi: 'Sáng tạo' },
    items: [{ name: 'Video editing' }, { name: 'Photography' }, { name: 'Photo editing' }],
  },
];

type Row = { name: Text; detail: Text | null };
export const record: { heading: Text; rows: Row[] }[] = [
  {
    heading: { en: 'Education', vi: 'Học vấn' },
    rows: [
      {
        name: { en: 'University of Information Technology, VNU-HCM', vi: 'Trường Đại học Công nghệ Thông tin, ĐHQG-HCM' },
        detail: { en: 'Information Systems, 2024 to 2028', vi: 'Hệ thống thông tin, 2024 đến 2028' },
      },
    ],
  },
  {
    heading: { en: 'Work experience', vi: 'Kinh nghiệm làm việc' },
    rows: [{ name: { en: 'Internships and jobs', vi: 'Thực tập và việc làm' }, detail: null }],
  },
  {
    heading: { en: 'Certificates', vi: 'Chứng chỉ' },
    rows: [
      { name: { en: 'TOEIC', vi: 'TOEIC' }, detail: null },
      { name: { en: 'Data Engineering on AWS, Foundations', vi: 'Data Engineering on AWS, Foundations' }, detail: null },
      { name: { en: 'Data Engineering, Big Data and Machine Learning on GCP', vi: 'Data Engineering, Big Data and Machine Learning on GCP' }, detail: null },
    ],
  },
  {
    heading: { en: 'Awards and activities', vi: 'Giải thưởng và hoạt động' },
    rows: [
      {
        name: { en: 'UIT Research Ideas Challenge 2026', vi: 'UIT Research Ideas Challenge 2026' },
        detail: { en: 'Finalist, top 12', vi: 'Vào chung kết, top 12' },
      },
      { name: { en: 'Other awards and clubs', vi: 'Giải thưởng và câu lạc bộ khác' }, detail: null },
    ],
  },
  {
    heading: { en: 'Spoken languages', vi: 'Ngoại ngữ' },
    rows: [
      { name: { en: 'Vietnamese', vi: 'Tiếng Việt' }, detail: { en: 'Native', vi: 'Tiếng mẹ đẻ' } },
      { name: { en: 'English, test score', vi: 'Tiếng Anh, điểm thi' }, detail: null },
    ],
  },
];

export const beyond = {
  hobbies: {
    en: 'Music, films, video games, the gym, video editing and photography. Badminton, football, hiking and swimming when there is time.',
    vi: 'Nghe nhạc, xem phim, chơi game, tập gym, dựng video và chụp ảnh. Có thời gian thì thêm cầu lông, bóng đá, leo núi và bơi.',
  },
  filmsTitle: { en: 'Three films I would tell you to watch', vi: 'Ba phim tôi khuyên nên xem' },
  films: [
    { name: 'Interstellar', year: 2014, url: 'https://www.imdb.com/title/tt0816692/' },
    { name: 'Inception', year: 2010, url: 'https://www.imdb.com/title/tt1375666/' },
    { name: 'Oppenheimer', year: 2023, url: 'https://www.imdb.com/title/tt15398776/' },
  ],
  gallery: { en: 'Photo and video gallery', vi: 'Thư viện ảnh và video' },
};

export const contact = {
  line: {
    en: 'Email is the quickest way to reach me.',
    vi: 'Email là cách liên hệ nhanh nhất.',
  },
  cv: { en: 'CV', vi: 'CV' },
};
