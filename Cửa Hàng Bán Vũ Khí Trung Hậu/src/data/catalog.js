export const categories = [
  {id: 'history', title: 'Lịch sử & khái niệm', icon: '📚'},
  {id: 'optics', title: 'Thiết bị quang học', icon: '🔭'},
  {id: 'protection', title: 'Trang bị bảo hộ', icon: '🛡️'},
  {id: 'melee', title: 'Hiện vật có lưỡi', icon: '🏛️'},
  {id: 'ammunition', title: 'Đạn dược: kiến thức chung', icon: '⚠️'},
  {id: 'heavy', title: 'Vũ khí hạng nặng: bối cảnh', icon: '🚫'},
];

export const articles = [
  {
    id: 'austrian-knife',
    category: 'melee',
    title: 'Austrian Knife Melee Weapon',
    subtitle: 'Dao dã chiến Áo – góc nhìn lịch sử',
    description:
      'Tên gọi mô tả nhóm dao dã chiến có liên hệ với Áo. Tài liệu seminar nêu Glock Feldmesser FM78/FM81 và Sturmmesser M1917 như ví dụ lịch sử.',
    facts: [
      'Glock Feldmesser FM78/FM81 được giới thiệu như dòng dao dã chiến của Áo.',
      'Sturmmesser M1917 được đặt trong bối cảnh quân đội Áo–Hung thời Thế chiến I.',
      'Việc tiếp xúc, trưng bày và lưu giữ hiện vật phải tuân thủ quy định an toàn và pháp luật.',
    ],
    safety: 'Nội dung chỉ phục vụ nhận diện và học tập; không hướng dẫn sử dụng hoặc cải biến.',
  },
  {
    id: 'optics',
    category: 'optics',
    title: 'Thiết bị quang học',
    subtitle: 'Ống nhòm, kính thiên văn và kính quan sát',
    description:
      'Thiết bị quang học thu nhận và hội tụ ánh sáng để tạo ảnh. Nguyên lý liên quan cũng được ứng dụng trong nhiếp ảnh, thiên văn và đo đạc.',
    facts: [
      'Độ phóng đại, trường nhìn, độ sáng và độ phân giải là các thuật ngữ quan sát phổ thông.',
      'Chất lượng ảnh chịu ảnh hưởng bởi độ truyền sáng, tương phản và sai lệch quang học.',
      'Không nhìn trực tiếp vào Mặt Trời qua thiết bị quang học.',
    ],
    safety: 'Ưu tiên thiết bị dân dụng và làm theo hướng dẫn an toàn của nhà sản xuất.',
  },
  {
    id: 'body-armor',
    category: 'protection',
    title: 'Áo giáp và trang bị bảo hộ',
    subtitle: 'Vai trò bảo vệ và giới hạn',
    description:
      'Trang bị bảo hộ được thiết kế cho các môi trường nguy cơ khác nhau. Mỗi loại có tiêu chuẩn, giới hạn và mục đích sử dụng riêng.',
    facts: [
      'Áo bảo hộ lao động, áo chống va đập và trang bị bảo vệ cá nhân không thể thay thế tùy tiện.',
      'Không có trang bị nào bảo vệ tuyệt đối.',
      'Việc đánh giá cần dựa trên tiêu chuẩn chứng nhận và tư vấn chuyên môn.',
    ],
    safety: 'Không thử nghiệm khả năng chống đạn hoặc chống va đập bằng cách tự tạo nguy hiểm.',
  },
  {
    id: 'ammunition',
    category: 'ammunition',
    title: 'Đạn dược – nhận biết nguy cơ',
    subtitle: 'Thông tin an toàn ở mức khái quát',
    description:
      'Đạn dược là nhóm vật thể nguy hiểm được kiểm soát nghiêm ngặt. Ứng dụng này không cung cấp thông số, cấu tạo chi tiết hay hướng dẫn thao tác.',
    facts: [
      'Không chạm, di chuyển, tháo lắp hoặc kiểm tra vật thể nghi là đạn dược.',
      'Giữ khoảng cách và ngăn người khác tiếp cận.',
      'Báo ngay cho người có trách nhiệm hoặc cơ quan chức năng.',
    ],
    safety: 'Không dựa vào màu sắc hoặc hình dáng để kết luận một vật thể đã an toàn.',
  },
  {
    id: 'heavy-weapons',
    category: 'heavy',
    title: 'Vũ khí hạng nặng',
    subtitle: 'Bối cảnh lịch sử và tác động xã hội',
    description:
      'Pháo, tên lửa và các hệ thống hạng nặng được đề cập trong lịch sử quân sự, chính sách an ninh và nghiên cứu tác động nhân đạo.',
    facts: [
      'Nghiên cứu cần đặt hiện vật trong bối cảnh lịch sử và xã hội.',
      'Không sử dụng phim ảnh hoặc trò chơi làm nguồn kỹ thuật.',
      'Cần phân biệt hình ảnh minh họa với thiết bị có khả năng gây nguy hiểm ngoài đời thực.',
    ],
    safety: 'Không có hướng dẫn vận hành, chế tạo, mua bán hoặc sử dụng trong ứng dụng.',
  },
  {
    id: 'overview',
    category: 'history',
    title: 'Tổng quan về các nhóm thiết bị',
    subtitle: 'Phân loại phục vụ học tập',
    description:
      'Có thể khảo sát theo nhóm vũ khí cá nhân, thiết bị quan sát, phương tiện phòng hộ và công cụ mô phỏng hoặc trưng bày.',
    facts: [
      'Cách phân nhóm trong tài liệu chỉ hỗ trợ học tập.',
      'Phân loại không thay thế định nghĩa pháp lý hoặc phân loại chuyên ngành.',
      'Cần kiểm chứng nguồn và quy định pháp luật hiện hành tại Việt Nam.',
    ],
    safety: 'Không phải mọi vật dụng có hình dáng tương tự vũ khí đều có cùng địa vị pháp lý.',
  },
];

export const categoryName = id =>
  categories.find(item => item.id === id)?.title ?? 'Tài liệu';
