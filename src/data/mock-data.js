export const programs = [
  'Giáo dục Mầm non','Giáo dục Tiểu học','Giáo dục Công dân','Giáo dục Chính trị','Giáo dục Thể chất','Sư phạm Toán học','Sư phạm Tin học','Sư phạm Vật lý','Sư phạm Hóa học','Sư phạm Sinh học','Sư phạm Ngữ văn','Sư phạm Lịch sử','Sư phạm Địa lý','Sư phạm Âm nhạc','Sư phạm Mỹ thuật','Sư phạm Khoa học tự nhiên','Giáo dục pháp luật','Sư phạm Lịch sử - Địa lý','Sư phạm Tin học và Công nghệ Tiểu học','Lịch sử (chuyên ngành Quan hệ quốc tế)','Văn học','Văn hóa học','Tâm lý học — Tâm lý học trường học và tổ chức','Tâm lý học — Tâm lý học lâm sàng','Địa lý học (chuyên ngành Địa lý du lịch)','Việt Nam học (chuyên ngành Văn hóa du lịch)','Báo chí','Quan hệ công chúng','Công nghệ sinh học','Hóa học (Chuyên ngành Hóa Dược)','Hóa học (Chuyên ngành Hóa phân tích - Ứng dụng)','Khoa học dữ liệu','Công nghệ thông tin','Vật lý kỹ thuật','Nông nghiệp (chuyên ngành Nông nghiệp thông minh)','Công tác xã hội','Hỗ trợ giáo dục người khuyết tật','Quản lý tài nguyên và môi trường'
];

export const seedCourses = [
  {code:'CS 201', name:'Lập trình Web', teacher:'ThS. Nguyễn Minh Quân', progress:82, color:'blue', symbol:'</>'},
  {code:'ED 305', name:'Tâm lý học giáo dục', teacher:'TS. Trần Ngọc Hà', progress:64, color:'orange', symbol:'✦'},
  {code:'MA 114', name:'Xác suất & Thống kê', teacher:'ThS. Lê Hoàng Nam', progress:71, color:'purple', symbol:'∑'},
  {code:'EN 102', name:'Tiếng Anh chuyên ngành', teacher:'Cô Phạm Thùy Linh', progress:56, color:'mint', symbol:'Aa'},
  {code:'ED 201', name:'Giáo dục học đại cương', teacher:'PGS. Nguyễn Thị Mai', progress:88, color:'orange', symbol:'◌'},
  {code:'PE 110', name:'Giáo dục thể chất', teacher:'ThS. Võ Quốc Bảo', progress:43, color:'blue', symbol:'✚'}
];

export const seedTasks = [
  {id:1,title:'Nộp bài tập Lập trình Web — Tuần 6',course:'Lập trình Web',date:'Hôm nay, 23:59',urgent:true,done:false},
  {id:2,title:'Ôn chương 3: Động lực học tập',course:'Tâm lý học giáo dục',date:'Ngày mai',urgent:false,done:false},
  {id:3,title:'Quiz giữa kỳ — Xác suất & Thống kê',course:'Xác suất & Thống kê',date:'18 Th10',urgent:false,done:false},
  {id:4,title:'Đọc tài liệu: Universal Design for Learning',course:'Giáo dục học đại cương',date:'20 Th10',urgent:false,done:true}
];

export const seedGroups = [
  {name:'Lập trình Web nâng cao', code:'CS 201', description:'Trao đổi bài tập, review code và cùng luyện đề.', members:12, color:'blue'},
  {name:'Study with me — K22', code:'Chung', description:'Cùng học tập tập trung và hoàn thành mục tiêu.', members:28, color:'mint'},
  {name:'Ôn thi Xác suất & Thống kê', code:'MA 114', description:'Chia sẻ bài tập và giải đáp thắc mắc.', members:8, color:'orange'}
];

export const seedGrades = [
  {course:'Lập trình Web', credits:3, process:9.0, letter:'A'},
  {course:'Tâm lý học giáo dục', credits:2, process:8.5, letter:'A-'},
  {course:'Xác suất & Thống kê', credits:3, process:7.8, letter:'B+'},
  {course:'Tiếng Anh chuyên ngành', credits:2, process:8.2, letter:'A-'}
];
