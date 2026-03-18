import { Lesson, QuizQuestion } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'mech-1',
    title: 'Song chắn rác & Lưới lọc',
    category: 'mechanical',
    theory: 'Xử lý cơ học là bước đầu tiên trong quy trình xử lý nước thải. Song chắn rác giúp loại bỏ các vật thể có kích thước lớn như cành cây, túi nilon, rác thải sinh hoạt nhằm bảo vệ các thiết bị cơ khí phía sau.',
    image: 'https://picsum.photos/seed/wastewater1/800/400',
    example: 'Tại các trạm bơm đầu vào, song chắn rác thô thường có khoảng cách khe hở từ 20-50mm.'
  },
  {
    id: 'mech-2',
    title: 'Bể lắng cát',
    category: 'mechanical',
    theory: 'Bể lắng cát dùng để loại bỏ các tạp chất vô cơ không tan (cát, sỏi, mảnh kim loại) có vận tốc lắng lớn hơn các tạp chất hữu cơ.',
    image: 'https://picsum.photos/seed/wastewater2/800/400',
    example: 'Bể lắng cát thổi khí giúp tách mỡ và dầu ra khỏi nước thải hiệu quả hơn.'
  },
  {
    id: 'bio-1',
    title: 'Bể Aeroten (Xử lý hiếu khí)',
    category: 'biological',
    theory: 'Quá trình xử lý sinh học hiếu khí sử dụng vi sinh vật để phân hủy các chất hữu cơ hòa tan trong điều kiện có oxy. Vi sinh vật sử dụng chất hữu cơ làm nguồn thức ăn để sinh trưởng.',
    image: 'https://picsum.photos/seed/wastewater3/800/400',
    example: 'Nồng độ oxy hòa tan (DO) trong bể Aeroten thường được duy trì từ 2-4 mg/L.'
  },
  {
    id: 'chem-1',
    title: 'Keo tụ & Tạo bông',
    category: 'chemical',
    theory: 'Sử dụng các hóa chất (phèn nhôm, phèn sắt, polymer) để làm mất tính ổn định của các hạt keo trong nước, khiến chúng kết cụm lại thành các bông cặn lớn dễ lắng.',
    image: 'https://picsum.photos/seed/wastewater4/800/400',
    example: 'Sử dụng PAC (Poly Aluminum Chloride) để xử lý độ đục của nước thải dệt nhuộm.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Mục đích chính của song chắn rác là gì?",
    options: ["Khử trùng nước", "Loại bỏ rác kích thước lớn", "Phân hủy chất hữu cơ", "Điều chỉnh pH"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Nồng độ DO lý tưởng trong bể Aeroten là bao nhiêu?",
    options: ["0 mg/L", "0.5 - 1 mg/L", "2 - 4 mg/L", "10 - 15 mg/L"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Hóa chất nào thường dùng trong quá trình keo tụ?",
    options: ["Clo", "Phèn nhôm (Alum)", "Cồn", "Muối ăn"],
    correctAnswer: 1
  }
];

export const INITIAL_DATA: any[] = [
  { time: '08:00', bod: 250, cod: 450, efficiency: 85 },
  { time: '10:00', bod: 280, cod: 500, efficiency: 82 },
  { time: '12:00', bod: 220, cod: 400, efficiency: 88 },
  { time: '14:00', bod: 300, cod: 550, efficiency: 80 },
  { time: '16:00', bod: 240, cod: 420, efficiency: 86 },
];
