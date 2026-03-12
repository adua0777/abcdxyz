export const modules = [
  {
    id: 'wastewater',
    title: 'Xử lý nước thải',
    description: 'Tìm hiểu về các quy trình xử lý nước thải cơ học, hóa lý và sinh học.',
    content: {
      concept: 'Xử lý nước thải là quá trình loại bỏ các chất ô nhiễm từ nước thải để đạt được tiêu chuẩn xả thải môi trường.',
      principles: 'Dựa trên các nguyên lý vật lý (lắng, lọc), hóa học (keo tụ, oxy hóa) và sinh học (vi sinh vật hiếu khí/kỵ khí).',
      units: [
        { name: 'Song chắn rác', description: 'Loại bỏ rác có kích thước lớn.', principle: 'Cơ học', application: 'Giai đoạn tiền xử lý.' },
        { name: 'Bể điều hòa', description: 'Ổn định lưu lượng và nồng độ chất ô nhiễm.', principle: 'Cơ học', application: 'Giảm sốc tải trọng cho các công trình phía sau.' },
        { name: 'Bể lắng', description: 'Tách bùn và các hạt lơ lửng bằng trọng lực.', principle: 'Cơ học', application: 'Lắng sơ cấp và lắng thứ cấp.' },
        { name: 'Aerotank', description: 'Bể bùn hoạt tính hiếu khí.', principle: 'Sinh học hiếu khí', application: 'Xử lý chất hữu cơ hòa tan (BOD, COD).' },
        { name: 'UASB', description: 'Bể kỵ khí dòng chảy ngược qua tầng bùn.', principle: 'Sinh học kỵ khí', application: 'Xử lý nước thải có nồng độ hữu cơ cao.' },
        { name: 'Bể lọc sinh học', description: 'Sử dụng màng sinh học bám trên vật liệu lọc.', principle: 'Sinh học', application: 'Xử lý nitơ và chất hữu cơ.' },
        { name: 'Khử trùng', description: 'Tiêu diệt vi khuẩn, virus gây bệnh.', principle: 'Hóa học (Clo, Ozone, UV)', application: 'Giai đoạn cuối trước khi xả thải.' }
      ]
    }
  },
  {
    id: 'air',
    title: 'Xử lý khí thải',
    description: 'Các công nghệ xử lý bụi và khí độc hại (SOx, NOx, CO).',
    content: {
      concept: 'Xử lý khí thải là quá trình làm sạch các dòng khí ô nhiễm trước khi thải ra khí quyển.',
      principles: 'Hấp thụ, hấp phụ, lọc bụi tĩnh điện, lọc túi vải.',
      units: [
        { name: 'Cyclone', description: 'Thiết bị lọc bụi ly tâm.', principle: 'Cơ học', application: 'Xử lý bụi thô.' },
        { name: 'Lọc túi vải', description: 'Sử dụng vải lọc để giữ bụi.', principle: 'Cơ học', application: 'Xử lý bụi mịn hiệu suất cao.' },
        { name: 'Tháp hấp thụ', description: 'Sử dụng dung dịch hấp thụ để loại bỏ khí độc.', principle: 'Hóa học', application: 'Xử lý SO2, HCl, HF.' }
      ]
    }
  },
  {
    id: 'solid-waste',
    title: 'Quản lý chất thải rắn',
    description: 'Phân loại, thu gom, tái chế và xử lý chất thải rắn sinh hoạt và công nghiệp.',
    content: {
      concept: 'Quản lý chất thải rắn bao gồm các hoạt động kiểm soát việc phát sinh, lưu giữ, thu gom, vận chuyển và xử lý.',
      principles: '3R (Reduce, Reuse, Recycle), chôn lấp hợp vệ sinh, thiêu đốt.',
      units: []
    }
  },
  {
    id: 'sludge',
    title: 'Công nghệ xử lý bùn',
    description: 'Xử lý bùn thải từ các hệ thống xử lý nước thải.',
    content: {
      concept: 'Xử lý bùn nhằm giảm thể tích và ổn định các thành phần hữu cơ trong bùn.',
      principles: 'Nén bùn, phân hủy kỵ khí, phơi bùn, ép bùn.',
      units: []
    }
  },
  {
    id: 'regulations',
    title: 'Quy chuẩn môi trường',
    description: 'Hệ thống các quy chuẩn kỹ thuật quốc gia về môi trường (QCVN).',
    content: {
      concept: 'QCVN là các mức giới hạn của đặc tính kỹ thuật và yêu cầu quản lý bắt buộc áp dụng.',
      principles: 'Tuân thủ pháp luật bảo vệ môi trường.',
      units: [
        { name: 'QCVN 40:2011/BTNMT', description: 'Quy chuẩn kỹ thuật quốc gia về nước thải công nghiệp.' },
        { name: 'QCVN 14:2008/BTNMT', description: 'Quy chuẩn kỹ thuật quốc gia về nước thải sinh hoạt.' }
      ]
    }
  }
];
