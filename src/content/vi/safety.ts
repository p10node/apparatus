import type { SafetyText } from '../types.ts';

export const safety: SafetyText = {
  intro: 'Nhiều tai nạn trong phòng thí nghiệm lặp lại theo vài kiểu quen thuộc: ống thủy tinh gãy khi luồn qua nút, đun một hệ kín, pha axit sai thứ tự, không đeo kính. Trang này gom các quy tắc phòng tránh theo từng loại nguy cơ, và cách xử lý khi sự cố đã xảy ra.',
  disclaimer: 'Đây là tài liệu tham khảo chung. Nội quy của phòng thí nghiệm, phiếu an toàn hóa chất (SDS) và hướng dẫn của người phụ trách luôn được ưu tiên.',
  emergency: 'Ở Việt Nam: cấp cứu 115, cứu hỏa 114.',
  before: [
    'Đọc trước toàn bộ quy trình; biết mình sẽ dùng chất gì, sinh ra chất gì, nguy cơ ở bước nào.',
    'Biết vị trí lối thoát, bình chữa cháy, chăn dập lửa, vòi rửa mắt, vòi tắm khẩn cấp và tủ sơ cứu.',
    'Mặc áo blouse cài kín, đeo kính bảo hộ, đi giày kín mũi; buộc tóc dài, tháo trang sức lủng lẳng.',
    'Không làm thí nghiệm một mình và không làm thí nghiệm ngoài nội dung được giao.',
    'Không ăn, uống, trang điểm trong phòng thí nghiệm; không dùng dụng cụ thí nghiệm để đựng đồ ăn.',
    'Dọn bàn: chỉ để lại thứ cần dùng; cặp sách, áo khoác để đúng nơi quy định.',
  ],
  after: [
    'Tắt nguồn nhiệt, khóa gas, khóa nước, ngắt điện.',
    'Để dụng cụ nóng nguội hẳn trên lưới hoặc tấm chịu nhiệt rồi mới rửa.',
    'Thải hóa chất vào đúng bình thu gom (axit – bazơ, dung môi hữu cơ có và không có halogen, kim loại nặng, chất rắn); không đổ xuống bồn rửa nếu chưa được phép.',
    'Thủy tinh vỡ bỏ vào thùng riêng; vật sắc nhọn bỏ vào hộp cứng.',
    'Tháo rời khớp nhám, rửa, tráng nước cất và để ráo; trả dụng cụ về đúng chỗ.',
    'Lau bàn, tháo găng đúng cách và rửa tay bằng xà phòng trước khi ra khỏi phòng.',
  ],
  hazards: {
    glass: {
      title: 'Thủy tinh',
      rules: [
        'Soi vết nứt, vết sứt trước khi dùng; dụng cụ hỏng phải loại bỏ, không "dùng tạm".',
        'Khi luồn ống thủy tinh hoặc nhiệt kế qua nút: bôi trơn, quấn khăn, cầm sát nút, vừa xoay vừa đẩy.',
        'Thủy tinh nóng trông hệt thủy tinh nguội: đặt lên lưới để nguội, dùng kẹp khi cầm.',
        'Không đun dụng cụ thành dày và dụng cụ đo thể tích (ống đong, bình định mức, buret).',
        'Không bao giờ đun một hệ kín: luôn có một lối thông với khí quyển.',
      ],
    },
    heat: {
      title: 'Nhiệt và lửa',
      rules: [
        'Đưa dung môi dễ cháy ra khỏi khu vực trước khi châm lửa; đun chúng bằng bếp cách thủy hoặc bếp bọc.',
        'Không rời ngọn lửa đang cháy; khóa van gas khi chưa dùng tới.',
        'Đun ống nghiệm: kẹp ở một phần ba phía trên, nghiêng ống, hơ đều rồi mới đun tập trung; miệng ống không hướng vào ai.',
        'Cho đá bọt hoặc bật khuấy từ trước khi đun chất lỏng, không thêm khi đã nóng.',
        'Không thổi tắt đèn cồn: đậy nắp. Không châm đèn cồn bằng một đèn cồn khác.',
      ],
    },
    chemicals: {
      title: 'Hóa chất',
      rules: [
        'Đọc nhãn hai lần và xem phiếu an toàn hóa chất (SDS) của chất chưa quen.',
        'Pha loãng axit: rót từ từ axit vào nước và khuấy. Không rót nước vào axit đặc.',
        'Không nếm. Khi cần ngửi, phẩy nhẹ hơi về phía mũi, không ghé mũi vào miệng bình.',
        'Không hút pipet bằng miệng: dùng quả bóp hoặc dụng cụ trợ pipet.',
        'Chất bay hơi, chất độc, chất ăn mòn đặc: làm trong tủ hút, cửa kính kéo thấp.',
        'Không trả hóa chất thừa về chai gốc; ghi nhãn mọi bình chứa, kể cả nước cất.',
      ],
    },
    gas: {
      title: 'Khí, áp suất và chân không',
      rules: [
        'Chỉ hút chân không với dụng cụ thành dày hoặc đáy tròn (bình lọc hút, bình cầu); không hút chân không bình tam giác thường.',
        'Khi thu khí qua nước lúc đang đun: rút ống dẫn khí khỏi chậu nước trước rồi mới tắt đèn, nếu không nước bị hút ngược vào ống nóng.',
        'Hiđro: thử độ tinh khiết với lượng nhỏ trước khi đốt; không châm lửa ở đầu ống nối với bình đang điều chế.',
        'Ngắt chân không ở phía dụng cụ trước rồi mới tắt bơm.',
        'Khí độc hoặc có mùi hắc (clo, SO₂, NO₂, H₂S, NH₃): làm trong tủ hút và có bình hấp thụ khí thừa.',
      ],
    },
    electricity: {
      title: 'Điện',
      rules: [
        'Thí nghiệm mạch hở chỉ dùng nguồn hạ áp; không lấy điện lưới trực tiếp.',
        'Lắp và sửa mạch khi khóa mở, nguồn tắt; tay và mặt bàn khô.',
        'Ampe kế mắc nối tiếp, vôn kế mắc song song; bắt đầu từ thang đo lớn nhất.',
        'Không nối tắt pin, acquy; xả tụ điện qua điện trở trước khi chạm vào.',
        'Không dùng dây sờn, phích nứt, ổ cắm lỏng.',
      ],
    },
    light: {
      title: 'Ánh sáng và laser',
      rules: [
        'Không nhìn vào chùm laser hay tia phản xạ của nó, kể cả laser công suất nhỏ.',
        'Đặt đường tia nằm ngang, thấp hoặc cao hơn tầm mắt người ngồi; chặn cuối đường tia bằng màn không bóng.',
        'Tháo đồng hồ, nhẫn và cất các vật phản chiếu khỏi đường tia.',
        'Không nhìn Mặt Trời qua thấu kính, kính lúp, ống nhòm.',
        'Vỏ đèn chiếu rất nóng sau vài phút: để nguội rồi mới cất.',
      ],
    },
    biology: {
      title: 'Sinh học',
      rules: [
        'Rửa tay trước và sau khi làm; che vết xước trên tay bằng băng dán không thấm nước.',
        'Khử trùng que cấy trên lửa tới nóng đỏ trước và sau mỗi lần cấy; để nguội rồi mới chạm vào mẫu.',
        'Dán kín đĩa đã cấy; không mở đĩa đã mọc khuẩn lạc; hấp tiệt trùng trước khi thải.',
        'Dao mổ: cắt theo hướng ra xa cơ thể và xa tay giữ mẫu; lưỡi dao bỏ vào hộp vật sắc nhọn.',
        'Lam kính và lamen vỡ rất sắc: gom bằng chổi và hót rác, không nhặt bằng tay.',
      ],
    },
  },
  incidents: [
    {
      title: 'Hóa chất bắn vào mắt',
      doNow: [
        'Tới ngay vòi rửa mắt, xả nước ít nhất 15 phút, dùng tay giữ mí mắt mở và đảo mắt.',
        'Tháo kính áp tròng nếu tháo được dễ dàng, tiếp tục rửa.',
        'Đi khám ngay sau khi rửa, mang theo tên hóa chất.',
      ],
      never: ['Dụi mắt.', 'Nhỏ chất trung hòa vào mắt.'],
    },
    {
      title: 'Hóa chất dính lên da hoặc quần áo',
      doNow: [
        'Cởi bỏ quần áo, găng tay dính hóa chất.',
        'Xả vùng da dưới vòi nước chảy ít nhất 15 phút; diện rộng thì dùng vòi tắm khẩn cấp.',
        'Báo người phụ trách và theo dõi vết bỏng.',
      ],
      never: ['Bôi axit hay bazơ để "trung hòa" trên da.', 'Chần chừ vì ngại cởi đồ.'],
    },
    {
      title: 'Bỏng nhiệt',
      doNow: [
        'Xả hoặc ngâm vùng bỏng trong nước mát sạch khoảng 20 phút.',
        'Tháo nhẫn, đồng hồ quanh vùng bỏng trước khi sưng.',
        'Che bằng gạc sạch, không dính; bỏng rộng hoặc phồng rộp nhiều thì đi cấp cứu.',
      ],
      never: ['Chườm đá trực tiếp.', 'Bôi kem đánh răng, mỡ, nước mắm.', 'Chọc vỡ bọng nước.'],
    },
    {
      title: 'Đứt tay vì thủy tinh',
      doNow: [
        'Rửa vết cắt nông dưới vòi nước, ép gạc sạch để cầm máu rồi băng lại.',
        'Mảnh thủy tinh găm sâu: để nguyên, băng chèn xung quanh và đi cấp cứu.',
      ],
      never: ['Tự rút mảnh găm sâu.', 'Nhặt thủy tinh vỡ bằng tay trần.'],
    },
    {
      title: 'Cháy nhỏ trong cốc hoặc trên bàn',
      doNow: [
        'Khóa gas, ngắt điện, đưa chất dễ cháy khác ra xa.',
        'Đậy miệng cốc bằng mặt kính đồng hồ hoặc phủ khăn ướt, chăn dập lửa để ngắt không khí.',
        'Dùng bình chữa cháy nếu lửa không tắt: rút chốt, hướng vòi vào gốc lửa, bóp cò, quét ngang.',
        'Lửa lan nhanh: báo động, rời phòng, đóng cửa, gọi cứu hỏa.',
      ],
      never: [
        'Đổ nước vào dung môi hay dầu đang cháy, vào kim loại kiềm, vào thiết bị điện.',
        'Bê bình đang cháy đi chỗ khác.',
      ],
    },
    {
      title: 'Quần áo hoặc tóc bắt lửa',
      doNow: [
        'Dừng lại, nằm xuống và lăn để dập lửa; người bên cạnh trùm chăn dập lửa hoặc áo dày.',
        'Dùng vòi tắm khẩn cấp nếu ở gần.',
        'Làm mát vùng bỏng bằng nước và đi cấp cứu.',
      ],
      never: ['Chạy: gió làm lửa bùng to hơn.'],
    },
    {
      title: 'Đổ hóa chất',
      doNow: [
        'Báo cho mọi người xung quanh và người phụ trách; khoanh vùng không cho ai giẫm vào.',
        'Lượng nhỏ: đeo găng, kính; rắc vật liệu thấm phù hợp từ ngoài vào trong. Axit: rắc natri hiđrocacbonat tới khi hết sủi.',
        'Lượng lớn hoặc chất bay hơi độc, dễ cháy: tắt nguồn lửa, rời phòng và để người có chuyên môn xử lý.',
      ],
      never: ['Lau axit đặc hoặc chất oxi hóa mạnh bằng giấy, giẻ khô.', 'Xả thẳng xuống cống.'],
    },
    {
      title: 'Vỡ nhiệt kế thủy ngân',
      doNow: [
        'Mở cửa cho thoáng, không cho ai đi qua khu vực.',
        'Đeo găng, gom các hạt bằng hai miếng bìa cứng hoặc ống hút nhỏ vào lọ kín có nước.',
        'Rắc bột lưu huỳnh lên chỗ còn sót rồi gom lại; giao lọ cho người phụ trách.',
      ],
      never: [
        'Quét bằng chổi hoặc dùng máy hút bụi: thủy ngân vỡ nhỏ và bay hơi nhiều hơn.',
        'Đổ xuống cống hay bỏ thùng rác thường.',
      ],
    },
    {
      title: 'Hít phải khí hoặc hơi độc',
      doNow: [
        'Đưa người bị nạn ra nơi thoáng khí, nới lỏng quần áo, giữ ấm.',
        'Khó thở, ho nhiều, choáng: gọi cấp cứu, nói rõ tên khí.',
      ],
      never: ['Lao vào vùng có khí độc để cứu người khi không có bảo hộ hô hấp.'],
    },
    {
      title: 'Điện giật',
      doNow: [
        'Ngắt điện trước: cầu dao, công tắc tổng hoặc rút phích.',
        'Không ngắt được thì dùng vật khô không dẫn điện (gậy gỗ, ghế nhựa) tách nạn nhân khỏi nguồn.',
        'Kiểm tra thở và mạch, gọi cấp cứu; ép tim và thổi ngạt nếu đã được huấn luyện.',
      ],
      never: ['Chạm tay trần vào người bị nạn khi chưa ngắt điện.'],
    },
  ],
};
