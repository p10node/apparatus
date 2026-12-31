import type { ApparatusTexts } from '../../types.ts';

export const general: ApparatusTexts = {
  'retort-stand': {
    summary:
      'Giá sắt gồm đế gang hoặc thép nặng và một trụ thẳng đứng bằng thép, dùng làm khung đỡ để gắn kẹp, vòng đỡ và dụng cụ thủy tinh.',
    uses: [
      'Giữ bình cầu, ống sinh hàn và buret ở đúng độ cao khi lắp bộ chưng cất hoặc chuẩn độ.',
      'Gắn vòng đỡ để đặt phễu lọc hoặc phễu chiết phía trên cốc hứng.',
      'Treo lực kế, lò xo hoặc con lắc trong các thí nghiệm vật lí.',
      'Giữ ống nghiệm hoặc ống dẫn khí khi điều chế và thu khí.',
    ],
    howTo: [
      'Đặt giá trên mặt bàn phẳng, chắc, cách xa mép bàn.',
      'Bắt kẹp càng cua vào trụ ở độ cao mong muốn rồi siết chặt vít hãm.',
      'Lắp dụng cụ sao cho phần nặng nhất nằm phía trên đế, không chìa ra ngoài chân đế.',
      'Kiểm tra giá không lắc, rồi mới cho hóa chất hoặc gia nhiệt.',
      'Khi tháo, nới kẹp trước, đỡ dụng cụ bằng tay rồi mới lấy ra.',
    ],
    variants: [
      { name: 'Đế chữ nhật', note: 'Đế đặc, vững hơn, hay dùng cho bộ lắp cao hoặc nặng như chưng cất.' },
      { name: 'Đế chữ A hoặc chữ V', note: 'Nhẹ, gọn, đủ dùng cho ống nghiệm và buret nhỏ.' },
      { name: 'Trụ ngắn và trụ dài', note: 'Trụ khoảng 50 cm đủ cho bài đơn giản, trụ 75 cm trở lên dùng cho chưng cất hoặc lắp nhiều tầng.' },
    ],
    alternatives: [
      'Dùng giá treo gắn vào thanh ngang của khung inox khi cần lắp nhiều bộ cạnh nhau, đổi lại tốn chỗ và ít linh hoạt khi dời.',
      'Kẹp tạm bằng giá đỡ ống nghiệm nặng cho bài rất nhẹ, nhưng không dùng được khi gia nhiệt hoặc với dụng cụ cao.',
    ],
    cautions: [
      'Không lắp lệch tải ra ngoài chân đế, vì trọng tâm ra ngoài đế sẽ làm giá đổ cùng dụng cụ thủy tinh.',
      'Không đặt giá sát mép bàn, vì va nhẹ cũng làm đổ.',
      'Không siết vít hãm quá mạnh khi kẹp đã chạm kính, vì lực vặn lớn có thể làm vỡ.',
      'Tránh để trụ dính hóa chất ăn mòn, vì gỉ làm kẹt vít và yếu trụ.',
    ],
    tips: [
      'Gắn đối trọng hoặc chằng đế bằng kẹp chữ G vào mặt bàn khi lắp bộ cao hơn khoảng 60 cm.',
      'Quay chân đế dài hướng về phía bộ lắp cồng kềnh để tăng độ vững.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Đế gang hoặc thép, trụ thép mạ hoặc sơn tĩnh điện' },
      { label: 'Đường kính trụ', value: 'Thường 10 mm hoặc 12 mm' },
    ],
    pairsWith: [
      { id: 'clamp', why: 'Kẹp càng cua gắn dụng cụ vào trụ.' },
      { id: 'ring-clamp', why: 'Vòng đỡ gắn trên trụ để đặt phễu hoặc lưới amiăng.' },
      { id: 'burette-clamp', why: 'Giữ buret thẳng đứng trên trụ khi chuẩn độ.' },
      { id: 'round-bottom-flask', why: 'Được kẹp ở cổ để gia nhiệt hoặc chưng cất.' },
    ],
  },

  clamp: {
    summary:
      'Kẹp càng cua gồm một khớp chữ thập bắt vào trụ giá và một càng kẹp có vít điều chỉnh, dùng để giữ dụng cụ thủy tinh ở độ cao mong muốn.',
    uses: [
      'Giữ cổ bình cầu, ống nghiệm hoặc ống sinh hàn khi lắp bộ chưng cất.',
      'Cố định ống nghiệm khi nung hoặc điều chế khí.',
      'Giữ cổ phễu chiết hoặc bình cầu ba cổ trong bộ phản ứng.',
      'Treo hoặc giữ ống dẫn, nhiệt kế và cảm biến trong thí nghiệm vật lí.',
    ],
    howTo: [
      'Lắp khớp chữ thập lên trụ giá sắt và siết vít hãm trụ ở độ cao cần dùng.',
      'Đặt cổ dụng cụ vào càng kẹp sao cho hàm cố định nằm phía dưới hoặc phía sau, để tải đè lên hàm cố định.',
      'Vặn vít cho hàm động ép vào cho đến khi giữ vững, không còn xoay hoặc trượt.',
      'Kẹp ở cổ hoặc khớp nhám, hướng cánh tay kẹp qua phía trên đế giá.',
      'Kiểm tra bằng cách lay nhẹ cả bộ lắp trước khi gia nhiệt.',
    ],
    variants: [
      { name: 'Hai ngón có đệm', note: 'Đệm cao su hoặc nhựa chịu nhiệt bảo vệ kính, dùng cho đa số bình thủy tinh.' },
      { name: 'Ba ngón', note: 'Ôm tròn cổ bình, giữ chắc hơn cho bình cầu nặng hoặc ống sinh hàn dài.' },
      { name: 'Kẹp nhôm hoặc thép mạ', note: 'Chịu nhiệt tốt hơn, phải có đệm bảo vệ ở hai hàm.' },
    ],
    alternatives: [
      'Dùng kẹp ống nghiệm cầm tay cho thao tác ngắn, nhưng không thay được kẹp càng cua khi cần giữ lâu hoặc gia nhiệt.',
      'Dùng vòng đỡ nếu dụng cụ có đáy phẳng hoặc đáy tròn đặt được trên vòng, đổi lại không cố định được theo phương ngang.',
    ],
    cautions: [
      'Chỉ kẹp ở cổ hoặc khớp nhám, không kẹp lên thân phình, vì kính ở đó mỏng, dễ nứt và dụng cụ dễ tuột.',
      'Không siết quá chặt, vì kính giãn nở khi nóng; hãy siết vừa đủ giữ chắc.',
      'Đặt phần nặng của bộ lắp phía trên đế giá, nếu không giá sẽ bị đổ.',
      'Kiểm tra đệm hai hàm còn nguyên, vì kim loại trần chạm kính dễ làm nứt.',
    ],
    tips: [
      'Quấn thêm một lớp băng vải chịu nhiệt khi đệm đã mòn.',
      'Nên kẹp thêm một kẹp thứ hai cho bộ lắp dài, như ống sinh hàn, để tránh võng.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thép hoặc nhôm, đệm cao su hoặc silicone' },
      { label: 'Phạm vi kẹp', value: 'Phụ thuộc loại, thường khoảng 0 đến 80 mm' },
    ],
    pairsWith: [
      { id: 'retort-stand', why: 'Giá sắt là nơi gắn kẹp lên.' },
      { id: 'round-bottom-flask', why: 'Giữ bình cầu ở cổ khi chưng cất hoặc đun hồi lưu.' },
      { id: 'liebig-condenser', why: 'Giữ ống sinh hàn nghiêng đúng góc.' },
      { id: 'separatory-funnel', why: 'Giữ phễu chiết trong vòng đỡ và kẹp ở cổ.' },
    ],
  },

  'ring-clamp': {
    summary:
      'Vòng đỡ là một vòng kim loại gắn vào khớp chữ thập trên trụ giá, dùng để đặt phễu, phễu chiết hoặc lưới đun lên cao.',
    uses: [
      'Đỡ phễu lọc phía trên cốc hoặc bình hứng.',
      'Giữ phễu chiết hoặc phễu nhỏ giọt thẳng đứng.',
      'Đỡ lưới amiăng hoặc tam giác sứ khi đun bằng đèn cồn hoặc đèn Bunsen.',
      'Giữ các bình đáy tròn trong vòng đệm khi gia nhiệt nhẹ.',
    ],
    howTo: [
      'Lắp khớp chữ thập của vòng vào trụ giá và siết sơ bộ ở độ cao gần đúng.',
      'Đặt dụng cụ lên vòng, đảm bảo cổ hoặc thân nằm gọn bên trong vòng.',
      'Chỉnh độ cao rồi siết chặt vít hãm trụ.',
      'Với phễu chiết, đặt cốc hoặc bình hứng thẳng dưới cuống phễu.',
      'Lay nhẹ để kiểm tra vòng không xoay hoặc tụt trước khi cho chất lỏng.',
    ],
    variants: [
      { name: 'Vòng đường kính 75 mm', note: 'Dùng cho phễu nhỏ và bình cầu nhỏ.' },
      { name: 'Vòng đường kính 100 đến 120 mm', note: 'Dùng cho phễu chiết 250 mL trở lên và lưới đun cỡ lớn.' },
      { name: 'Vòng có đệm hoặc phủ nhựa', note: 'Bảo vệ kính khi đặt đồ thủy tinh trực tiếp, không dùng làm vật đỡ khi đun lửa trần.' },
    ],
    alternatives: [
      'Dùng kiềng ba chân khi đun trên đèn và không cần treo cao, đổi lại không chỉnh độ cao liên tục được.',
      'Dùng vòng đỡ bình cầu bằng cao su hoặc bấc khi chỉ cần giữ bình cầu đáy tròn thẳng đứng trên mặt bàn.',
    ],
    cautions: [
      'Không để tải nặng lệch ra xa trụ, vì vòng bị xoay xuống và dụng cụ trượt đổ.',
      'Vòng kim loại nóng đỏ khi đun nên không chạm tay trần vào đến khi nguội hoàn toàn.',
      'Không đặt trực tiếp kính nóng xuống vòng lạnh ẩm, vì chênh nhiệt đột ngột dễ làm nứt.',
    ],
    tips: [
      'Đặt vòng thấp hơn miệng phễu chiết khoảng vài cm để nút phễu dễ mở và thao tác lắc.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thép mạ hoặc nhôm' },
      { label: 'Đường kính vòng', value: 'Thường 75 mm đến 120 mm' },
    ],
    pairsWith: [
      { id: 'retort-stand', why: 'Trụ giá giữ vòng đỡ ở đúng độ cao.' },
      { id: 'separatory-funnel', why: 'Vòng đỡ giữ phễu chiết thẳng đứng khi tách lớp.' },
      { id: 'funnel', why: 'Giữ phễu lọc trên cốc hứng.' },
      { id: 'wire-gauze', why: 'Lưới đun đặt lên vòng để chia đều nhiệt.' },
    ],
  },

  'burette-clamp': {
    summary:
      'Kẹp buret là một kẹp hai ngón có lò xo, giữ buret thẳng đứng trên trụ giá, thường có hai ngón đệm để ôm thân ống thủy tinh.',
    uses: [
      'Giữ buret thẳng đứng khi chuẩn độ axit bazơ hoặc oxi hóa khử.',
      'Giữ cùng lúc hai buret bằng kẹp đôi trong chuẩn độ so sánh.',
      'Giữ ống đo hoặc cột sắc kí nhỏ thẳng đứng.',
    ],
    howTo: [
      'Gắn kẹp vào trụ giá ở độ cao sao cho vạch 0 của buret nằm ngang tầm mắt hoặc thấp hơn một chút.',
      'Mở hai ngón, đặt buret vào giữa ở phần ống thẳng phía trên khóa.',
      'Thả lò xo để kẹp ôm buret, kiểm tra buret thẳng đứng bằng cách nhìn theo hai hướng vuông góc.',
      'Đặt bình tam giác hoặc cốc dưới đầu buret, để nền trắng bên dưới để dễ thấy đổi màu.',
      'Khi tháo, đỡ buret bằng tay rồi mới mở kẹp.',
    ],
    variants: [
      { name: 'Kẹp đơn', note: 'Giữ một buret, phổ biến trong phòng thí nghiệm trường học.' },
      { name: 'Kẹp đôi', note: 'Giữ hai buret song song, tiện khi chuẩn độ nhiều mẫu hoặc so sánh.' },
      { name: 'Kẹp nền trắng có sẵn', note: 'Có tấm nền trắng hoặc xanh phía sau, giúp đọc vạch và nhìn đổi màu rõ hơn.' },
    ],
    alternatives: [
      'Dùng kẹp càng cua có đệm khi không có kẹp buret, nhưng khó giữ buret thẳng đứng và dễ siết quá tay.',
    ],
    cautions: [
      'Không kẹp ở đoạn khóa hoặc đầu mút buret, vì lực kẹp làm vỡ khóa hoặc tuột.',
      'Buret phải thẳng đứng, nếu nghiêng thì thể tích đọc bị sai.',
      'Không đẩy buret mạnh vào kẹp, vì thành buret mỏng dễ nứt.',
      'Rót dung dịch vào buret khi đã cố định trên giá thấp, rồi mới nâng cao để tránh đổ.',
    ],
    tips: [
      'Nhìn thân buret song song với trụ giá để kiểm tra độ thẳng nhanh.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Nhôm hoặc thép, ngón đệm cao su hoặc nhựa' },
      { label: 'Đường kính buret phù hợp', value: 'Khoảng 10 mm đến 16 mm' },
    ],
    pairsWith: [
      { id: 'burette', why: 'Kẹp giữ buret thẳng đứng khi chuẩn độ.' },
      { id: 'retort-stand', why: 'Trụ giá nâng kẹp đến đúng độ cao.' },
      { id: 'erlenmeyer', why: 'Bình tam giác đặt dưới buret để chứa dung dịch cần chuẩn độ.' },
    ],
  },

  'lab-jack': {
    summary:
      'Bàn nâng là một mặt bàn kim loại nâng hạ được bằng cơ cấu kéo cắt có tay quay, dùng để chỉnh độ cao của nguồn nhiệt hoặc bể mà không phải nhấc dụng cụ.',
    uses: [
      'Hạ hoặc nâng bếp cách thủy hoặc bếp điện khi dụng cụ phía trên đã cố định.',
      'Kê bể làm lạnh hoặc bể dầu dưới bình phản ứng và hạ nhanh khi cần ngừng gia nhiệt.',
      'Chỉnh độ cao nguồn sáng, bình hoặc thiết bị trên băng quang học.',
    ],
    howTo: [
      'Đặt bàn nâng ở vị trí hạ thấp trên mặt bàn phẳng, chắc.',
      'Đặt thiết bị nặng ở chính giữa mặt bàn nâng.',
      'Vặn tay quay từ từ để nâng thiết bị đến vị trí cần.',
      'Khi cần dừng gia nhiệt, vặn tay quay hạ bếp hoặc bể xuống xa bình.',
      'Giữ dây điện thừa và ống nước không vướng cơ cấu cắt.',
    ],
    variants: [
      { name: 'Bàn nâng nhỏ 100 x 100 mm', note: 'Dùng cho bếp từ mini, đèn hoặc bể nhỏ.' },
      { name: 'Bàn nâng 150 x 150 mm trở lên', note: 'Dùng cho máy khuấy gia nhiệt, bể dầu hoặc mantle cỡ lớn.' },
      { name: 'Bàn nâng chạy bằng tay quay hoặc vít', note: 'Dễ chỉnh mịn; loại thủy lực hoặc điện dùng cho tải nặng.' },
    ],
    alternatives: [
      'Kê bằng khối gỗ hoặc gạch chịu nhiệt khi không có bàn nâng, nhưng chỉnh độ cao thô và không hạ nhanh được.',
      'Dùng vòng đỡ trên giá sắt nếu dụng cụ nhẹ và có đáy phù hợp, đổi lại phải nhấc dụng cụ khi chỉnh.',
    ],
    cautions: [
      'Không vượt tải định mức ghi trên thiết bị, vì cơ cấu kéo cắt biến dạng và sập.',
      'Đặt tải cân chính giữa, nếu lệch thì bàn nâng dễ nghiêng và đổ.',
      'Không để hóa chất đổ vào cơ cấu vít, vì ăn mòn làm kẹt.',
      'Không để ngón tay vào giữa các thanh kéo cắt khi vặn, vì có thể bị kẹp.',
    ],
    tips: [
      'Dán lót chịu nhiệt hoặc đặt một tấm kim loại lên mặt bàn nâng khi dùng với nguồn nhiệt.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thép sơn hoặc inox, mặt bàn phẳng' },
      { label: 'Cách chỉnh', value: 'Tay quay hoặc vít, nâng hạ liên tục' },
    ],
    pairsWith: [
      { id: 'hot-plate-stirrer', why: 'Nâng hạ máy khuấy gia nhiệt dưới bình phản ứng.' },
      { id: 'heating-mantle', why: 'Hạ mantle xuống nhanh khi cần ngừng đun.' },
      { id: 'water-bath', why: 'Chỉnh độ cao bể để bình ngập đúng mức.' },
      { id: 'retort-stand', why: 'Bình được giữ cố định trên giá, bàn nâng chỉ di chuyển nguồn nhiệt.' },
    ],
  },

  'test-tube-rack': {
    summary:
      'Giá ống nghiệm là khung gỗ, nhựa hoặc kim loại có các lỗ tròn, dùng để cắm ống nghiệm thẳng đứng và để ráo khi không cầm trên tay.',
    uses: [
      'Giữ nhiều ống nghiệm thẳng đứng khi thực hiện các thí nghiệm song song.',
      'Phân loại và sắp xếp mẫu thử theo thứ tự thí nghiệm.',
      'Để ráo ống nghiệm sau khi rửa, úp trên các cọc.',
      'Đặt ống nghiệm vào bể cách thủy khi dùng loại giá nhựa hoặc kim loại chịu nước.',
    ],
    howTo: [
      'Đặt giá trên mặt bàn phẳng, cách xa mép bàn.',
      'Cắm từng ống nghiệm vào lỗ, đáy chạm tầng dưới của giá.',
      'Đánh số hoặc dán nhãn ống theo thứ tự lỗ để không nhầm khi so sánh.',
      'Rót hóa chất vào ống khi ống đã nằm trong giá, không cầm ống trên tay khi rót.',
      'Sau khi dùng, lau khô giá và rửa hóa chất dính trên giá.',
    ],
    variants: [
      { name: 'Giá gỗ', note: 'Rẻ, bền với axit loãng, nhưng thấm nước và dễ mốc.' },
      { name: 'Giá nhựa polypropylen', note: 'Chịu hóa chất và dùng được trong bể nước, phổ biến nhất hiện nay.' },
      { name: 'Giá kim loại hoặc inox dạng dây', note: 'Chịu nhiệt, hấp tiệt trùng được, dùng cho nuôi cấy hoặc bể nước nóng.' },
      { name: 'Giá có cọc phơi', note: 'Có thanh cọc để úp ống nghiệm cho ráo.' },
    ],
    alternatives: [
      'Cắm ống nghiệm vào cốc thủy tinh cao khi không có giá, nhưng dễ đổ và không phân biệt được vị trí từng ống.',
    ],
    cautions: [
      'Chọn giá có lỗ đúng đường kính ống, vì lỗ quá rộng làm ống nghiêng và đổ.',
      'Không đặt ống nghiệm vừa đun nóng vào giá nhựa hoặc gỗ ngay, vì giá có thể biến dạng hoặc cháy xém.',
      'Không để giá ở mép bàn hoặc nơi có người đi lại, vì cả giá đổ làm vỡ nhiều ống.',
    ],
    tips: [
      'Đặt một tờ giấy trắng dưới giá để dễ nhận biết đổi màu hoặc kết tủa.',
    ],
    specs: [
      { label: 'Số lỗ phổ biến', value: '6, 12 hoặc 24 lỗ' },
      { label: 'Đường kính lỗ thường dùng', value: 'Khoảng 16 mm, 20 mm hoặc 25 mm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Giá giữ ống nghiệm thẳng đứng khi thí nghiệm.' },
      { id: 'test-tube-holder', why: 'Kẹp ống nghiệm dùng để lấy ống ra khỏi giá khi cần đun.' },
      { id: 'water-bath', why: 'Giá nhựa hoặc kim loại đặt vào bể cách thủy.' },
      { id: 'dropper', why: 'Nhỏ thuốc thử vào các ống khi ống vẫn nằm trong giá.' },
    ],
  },

  'test-tube-holder': {
    summary:
      'Kẹp ống nghiệm là một kẹp bằng gỗ, kim loại hoặc nhựa có lò xo, dùng để cầm ống nghiệm khi đun nóng hoặc di chuyển.',
    uses: [
      'Cầm ống nghiệm khi đun trực tiếp trên ngọn lửa đèn cồn hoặc đèn Bunsen.',
      'Nhấc ống nghiệm nóng ra khỏi bể cách thủy hoặc cốc nước nóng.',
      'Cầm ống nghiệm khi lắc nhẹ hoặc trộn dung dịch.',
    ],
    howTo: [
      'Bóp mở hai càng kẹp, đặt kẹp ở khoảng một phần ba ống nghiệm tính từ miệng xuống.',
      'Thả cho kẹp giữ chắc, ống không xoay hoặc trượt.',
      'Nghiêng ống khoảng 45 độ, đưa phần chất lỏng vào ngọn lửa và lắc đều.',
      'Hướng miệng ống ra xa người và xa người khác khi đun.',
      'Đặt ống nóng vào giá để nguội, không rửa bằng nước lạnh ngay.',
    ],
    variants: [
      { name: 'Kẹp gỗ', note: 'Cách nhiệt tốt, dùng phổ biến ở trường học, nhưng có thể cháy xém nếu để gần lửa lâu.' },
      { name: 'Kẹp kim loại có đệm', note: 'Bền, chịu nhiệt, nhưng truyền nhiệt nên cần tay cầm cách nhiệt.' },
      { name: 'Kẹp nhựa chịu nhiệt', note: 'Nhẹ và chịu hóa chất, dùng cho bể nước nóng.' },
    ],
    alternatives: [
      'Đun ống nghiệm trong cốc nước nóng đặt trên giá, rồi gắp bằng nhíp hoặc kẹp, khi không cần đun trực tiếp trên lửa.',
      'Dùng kẹp càng cua trên giá khi cần giữ ống cố định để đun lâu.',
    ],
    cautions: [
      'Không kẹp quá gần đáy hoặc miệng ống, vì tay gần lửa và ống dễ tuột; kẹp ở khoảng một phần ba từ miệng.',
      'Không hướng miệng ống về phía người, vì chất lỏng sôi bùng có thể phun ra.',
      'Không đun một chỗ cố định, vì sôi bùng phun chất lỏng ra ngoài; hãy lắc nhẹ liên tục.',
      'Không đun ống nghiệm quá một phần ba thể tích, vì chất lỏng dễ trào.',
    ],
    tips: [
      'Giữ ống nghiêng và lắc đều để chất lỏng được đun đều ở mọi điểm.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Gỗ, thép không gỉ hoặc nhựa chịu nhiệt' },
      { label: 'Đường kính ống phù hợp', value: 'Thường 16 mm đến 25 mm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Kẹp cầm ống nghiệm khi đun hoặc di chuyển.' },
      { id: 'alcohol-lamp', why: 'Ống nghiệm cầm bằng kẹp được hơ trên ngọn lửa đèn cồn.' },
      { id: 'bunsen-burner', why: 'Dùng khi đun ống nghiệm bằng đèn Bunsen.' },
      { id: 'test-tube-rack', why: 'Đặt ống xuống giá để nguội sau khi đun.' },
    ],
  },

  'crucible-tongs': {
    summary:
      'Kẹp gắp chén nung là một kẹp kim loại dài, hai càng cong, dùng để gắp và di chuyển chén nung hoặc vật rất nóng.',
    uses: [
      'Gắp chén nung nóng đỏ ra khỏi lò nung hoặc ngọn lửa.',
      'Di chuyển chén nung sang bình hút ẩm để nguội.',
      'Gắp các vật rắn nóng, như mẩu kim loại, khi đốt hoặc nung.',
    ],
    howTo: [
      'Làm nóng sơ bộ đầu kẹp trong vài giây gần nguồn nhiệt để tránh sốc nhiệt cho chén.',
      'Ép hai tay cầm để mở càng, kẹp chắc vào thành chén nung ở gần miệng.',
      'Nhấc chén lên thẳng, giữ phẳng để không đổ chất bên trong.',
      'Đặt chén lên tấm lót chịu nhiệt hoặc tam giác sứ để nguội, hoặc chuyển vào bình hút ẩm.',
      'Để kẹp nguội trước khi cất, không nhúng nước khi còn nóng.',
    ],
    variants: [
      { name: 'Kẹp thép không gỉ dài 25 đến 30 cm', note: 'Loại thông dụng, đủ dài để tránh nhiệt của lò hoặc đèn.' },
      { name: 'Kẹp đầu bọc platin hoặc kẹp đầu cong hẹp', note: 'Dùng với chén nung platin để tránh nhiễm bẩn, chọn khi làm phân tích chính xác.' },
      { name: 'Kẹp cho lò nung', note: 'Dài hơn, tay cầm cách nhiệt, dùng với lò nung nhiệt độ cao.' },
    ],
    alternatives: [
      'Dùng kẹp gắp thông thường hoặc kẹp ống nghiệm cho chén nhỏ ở nhiệt độ thấp, nhưng thiếu độ dài và độ chắc khi vật nóng đỏ.',
    ],
    cautions: [
      'Không dùng kẹp ẩm hoặc có nước, vì chạm vật nóng đỏ gây hơi nước và nứt chén.',
      'Không để chén nóng đỏ lên bề mặt lạnh hoặc ướt, vì chênh nhiệt đột ngột làm vỡ chén.',
      'Đeo găng chịu nhiệt khi gắp vật nóng đỏ, vì tay cầm kim loại cũng nóng lên theo.',
      'Không chạm kẹp nóng vào hóa chất, vì đầu kẹp có thể bị nhiễm bẩn hoặc bị ăn mòn.',
    ],
    tips: [
      'Giữ riêng một kẹp cho chén nung và vật nóng, tránh dùng chung với kẹp cho hóa chất ăn mòn.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thép không gỉ hoặc thép mạ niken' },
      { label: 'Chiều dài thường dùng', value: 'Khoảng 20 cm đến 30 cm' },
    ],
    pairsWith: [
      { id: 'crucible', why: 'Chén nung là vật được kẹp gắp khi còn nóng.' },
      { id: 'clay-triangle', why: 'Đặt chén nóng lên tam giác sứ để nguội một lúc.' },
      { id: 'desiccator', why: 'Chuyển chén vào bình hút ẩm để nguội mà không hút ẩm.' },
      { id: 'bunsen-burner', why: 'Nguồn nhiệt để nung chén hoặc làm nóng kẹp trước.' },
    ],
  },

  'cork-ring': {
    summary:
      'Vòng đỡ bình cầu là một vòng đệm bằng cao su, bấc hoặc mút, dùng để đặt bình đáy tròn đứng vững trên mặt bàn hoặc trong bể.',
    uses: [
      'Giữ bình cầu đáy tròn đứng thẳng khi rót hoặc đợi nguội.',
      'Kê bình đáy tròn trong bể nước hoặc bể dầu cho khỏi lăn.',
      'Đặt bình đáy tròn nguội lên mặt bàn hoặc vào cốc lớn để vận chuyển.',
    ],
    howTo: [
      'Chọn vòng có lỗ đáy vừa với đường kính bình, đáy bình nằm gọn trong lòng vòng.',
      'Đặt vòng trên mặt phẳng ổn định, khô và sạch.',
      'Đặt đáy bình vào giữa vòng, kiểm tra bình đứng thẳng.',
      'Khi bình còn nóng, để nguội một chút rồi mới đặt vào vòng cao su.',
      'Khi cần cố định lâu, kẹp thêm bình ở cổ bằng kẹp càng cua.',
    ],
    variants: [
      { name: 'Vòng cao su', note: 'Bền, chịu hóa chất vừa phải, dễ lau, dùng phổ biến nhất.' },
      { name: 'Vòng bấc', note: 'Cách nhiệt tốt, nhưng thấm hóa chất và dễ vỡ vụn.' },
      { name: 'Vòng mút hoặc silicone', note: 'Chịu nhiệt cao hơn cao su, dùng khi đặt bình còn ấm.' },
    ],
    alternatives: [
      'Đặt bình đáy tròn vào cốc thủy tinh hoặc bình tam giác lớn làm bệ tạm, nhưng không vững bằng vòng đệm.',
      'Dùng vòng đỡ trên giá sắt khi cần giữ bình ở độ cao cố định.',
    ],
    cautions: [
      'Không đặt bình nóng đỏ lên vòng cao su hoặc bấc, vì vòng có thể biến dạng hoặc cháy.',
      'Không dùng vòng đã nứt hoặc mòn, vì bình có thể trượt và đổ khi đang chứa chất lỏng.',
      'Không dùng vòng đệm này để đỡ bình đang đun trực tiếp trên lửa, vì vòng chỉ để kê bình nguội hoặc ấm.',
    ],
    tips: [
      'Giữ bình cầu cổ cao trong vòng bằng cách đặt thêm một kẹp để tránh nghiêng khi rót.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Cao su, bấc hoặc silicone' },
      { label: 'Đường kính lỗ', value: 'Chọn theo cỡ bình, thường 50 mm đến 120 mm' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Vòng giữ bình cầu đáy tròn đứng yên khi chưa kẹp.' },
      { id: 'distilling-flask', why: 'Kê bình chưng cất khi lắp hoặc tháo bộ.' },
      { id: 'water-bath', why: 'Giữ bình đáy tròn ổn định trong bể.' },
    ],
  },

  thermometer: {
    summary:
      'Nhiệt kế là ống thủy tinh mảnh chứa chất lỏng (cồn nhuộm màu hoặc thủy ngân) hoặc đầu dò điện tử, dùng để đo nhiệt độ của chất lỏng, khí hoặc chất rắn.',
    uses: [
      'Theo dõi nhiệt độ phản ứng hoặc nhiệt độ bể cách thủy.',
      'Đo điểm sôi và nhiệt độ hơi trong chưng cất.',
      'Xác định điểm nóng chảy khi nung mẫu trong ống mao quản.',
      'Đo nhiệt độ môi trường hoặc dung dịch trong thí nghiệm vật lí và sinh học.',
    ],
    howTo: [
      'Chọn nhiệt kế có thang đo bao trùm nhiệt độ cần đo, vượt tối thiểu một chút so với dự kiến.',
      'Cố định nhiệt kế bằng kẹp hoặc nút, không tựa vào thành hay đáy bình.',
      'Nhúng bầu nhiệt kế vào giữa chất lỏng, ngập đến vạch ngập quy định nếu có.',
      'Chờ số đọc ổn định vài chục giây rồi đọc ở mức ngang tầm mắt để tránh sai số thị sai.',
      'Khi chưng cất, đặt đỉnh bầu ngang miệng ống nối đi sang ống sinh hàn.',
      'Sau khi đo, để nguội trước khi lau và cất vào hộp.',
    ],
    variants: [
      { name: 'Nhiệt kế cồn nhuộm màu', note: 'An toàn hơn thủy ngân, thang thường từ -20 đến 110 °C, dùng ở trường học.' },
      { name: 'Nhiệt kế thủy ngân', note: 'Chính xác, thang rộng đến 360 °C, nhưng độc nên nhiều nơi đã thay thế.' },
      { name: 'Nhiệt kế điện tử và cặp nhiệt điện', note: 'Đọc nhanh, đo được cả nhiệt độ cao hoặc đo liên tục với bộ ghi dữ liệu.' },
    ],
    alternatives: [
      'Dùng cặp nhiệt điện hoặc cảm biến nhiệt độ kết nối máy ghi khi cần ghi liên tục hoặc đo ở nhiệt độ vượt thang thủy tinh.',
      'Dùng nhiệt kế hồng ngoại để đo nhiệt độ bề mặt từ xa, đổi lại không đo được nhiệt độ bên trong chất lỏng.',
    ],
    cautions: [
      'Không dùng nhiệt kế làm que khuấy, vì thành bầu mỏng dễ vỡ.',
      'Không để bầu chạm đáy hoặc thành bình nóng, vì số đọc sẽ cao hơn nhiệt độ thật của chất lỏng.',
      'Nếu nhiệt kế thủy ngân vỡ: không quét hoặc hút bụi, mở cửa thông gió, thu thủy ngân bằng bột lưu huỳnh hoặc bộ dụng cụ xử lí chuyên dụng, rồi báo cho giáo viên hoặc người phụ trách.',
      'Không dùng nhiệt kế quá thang đo, vì chất lỏng bên trong có thể làm vỡ ống.',
      'Không nhúng nhiệt kế nóng vào nước lạnh, vì sốc nhiệt làm nứt.',
    ],
    tips: [
      'Nếu cột chất lỏng bị đứt, báo người phụ trách thay hoặc xử lí đúng cách, không tự lắc hoặc đun nhiệt kế.',
    ],
    specs: [
      { label: 'Thang đo phổ biến', value: '-10 đến 110 °C hoặc -10 đến 360 °C' },
      { label: 'Độ chia', value: 'Thường 1 °C hoặc 0,5 °C, loại chính xác 0,1 °C' },
    ],
    pairsWith: [
      { id: 'thermometer-adapter', why: 'Giữ nhiệt kế kín khí trong khớp nhám khi chưng cất.' },
      { id: 'still-head', why: 'Nhiệt kế đo nhiệt độ hơi tại đầu nối chưng cất.' },
      { id: 'water-bath', why: 'Theo dõi nhiệt độ bể cách thủy.' },
      { id: 'clamp', why: 'Kẹp càng cua cố định nhiệt kế để không chạm đáy.' },
    ],
  },

  balance: {
    summary:
      'Cân điện tử là thiết bị đo khối lượng bằng cảm biến lực, có màn hình số, dùng để cân hóa chất và mẫu với độ chính xác từ 0,1 g đến 0,0001 g tùy loại.',
    uses: [
      'Cân hóa chất rắn để pha dung dịch có nồng độ xác định.',
      'Cân mẫu và sản phẩm để tính hiệu suất phản ứng.',
      'Xác định khối lượng chén nung, bình trước và sau khi nung hoặc sấy.',
      'Cân vật để tính khối lượng riêng hoặc làm thí nghiệm vật lí.',
    ],
    howTo: [
      'Đặt cân trên bàn phẳng, vững, không rung và tránh gió lùa, rồi chỉnh chân đến khi bọt nước nằm giữa.',
      'Bật cân và chờ ổn định theo hướng dẫn, thường vài phút với cân phân tích.',
      'Đóng cửa chắn gió của cân phân tích khi đọc số.',
      'Đặt vật chứa sạch như thuyền cân hoặc cốc lên đĩa cân rồi nhấn tare để về 0.',
      'Cho từ từ hóa chất vào vật chứa bằng thìa, đọc số khi ổn định.',
      'Dọn sạch hóa chất rơi và tắt hoặc để chế độ chờ theo quy định.',
    ],
    variants: [
      { name: 'Cân kĩ thuật', note: 'Độ chia 0,01 g hoặc 0,1 g, dùng cho pha chế thông thường và cân lượng lớn.' },
      { name: 'Cân phân tích', note: 'Độ chia 0,0001 g, có cửa chắn gió kín, dùng cho phân tích định lượng.' },
      { name: 'Cân bán vi lượng', note: 'Độ chia 0,00001 g, dùng cho lượng rất nhỏ và yêu cầu bàn chống rung.' },
    ],
    alternatives: [
      'Dùng cân cơ hoặc cân đĩa với quả cân khi không có điện hoặc cần so sánh, đổi lại chậm và độ chính xác thấp hơn.',
      'Đong thể tích chất lỏng bằng ống đong rồi quy đổi theo khối lượng riêng khi không có cân, nhưng sai số lớn hơn.',
    ],
    cautions: [
      'Không đặt hóa chất trực tiếp lên đĩa cân, vì làm bẩn và ăn mòn đĩa; luôn dùng thuyền cân hoặc giấy cân.',
      'Không cân vật còn nóng hoặc còn ấm, vì dòng đối lưu làm số đọc sai; để nguội về nhiệt độ phòng, tốt nhất trong bình hút ẩm.',
      'Không vượt tải tối đa ghi trên cân, vì làm hỏng cảm biến.',
      'Không di chuyển cân khi đã hiệu chuẩn mà không kiểm tra lại cân bằng và hiệu chuẩn.',
    ],
    tips: [
      'Dùng cân phân tích cùng một chiếc cho cả lần cân vật chứa rỗng và đầy để triệt tiêu sai số hệ thống.',
      'Dùng kẹp hoặc găng sạch cầm vật khi cân chính xác, vì dầu tay làm tăng khối lượng.',
    ],
    specs: [
      { label: 'Độ chia', value: '0,1 g, 0,01 g, 0,001 g hoặc 0,0001 g tùy loại' },
      { label: 'Tải tối đa cân kĩ thuật', value: 'Thường vài trăm gam đến vài kilôgam' },
    ],
    pairsWith: [
      { id: 'spatula', why: 'Xúc hóa chất rắn vào thuyền cân từng chút một.' },
      { id: 'watch-glass', why: 'Mặt kính đồng hồ dùng làm vật chứa khi cân lượng nhỏ.' },
      { id: 'beaker', why: 'Cân trực tiếp cốc rỗng rồi tare để cân hóa chất hoặc chất lỏng.' },
      { id: 'volumetric-flask', why: 'Cân lượng chất chính xác để pha dung dịch chuẩn.' },
      { id: 'desiccator', why: 'Để mẫu nguội và khô trước khi cân.' },
    ],
  },

  'ph-meter': {
    summary:
      'Máy đo pH gồm điện cực thủy tinh và thân máy, đo điện thế giữa điện cực và điện cực so sánh để hiển thị pH của dung dịch với độ chính xác cao hơn giấy quỳ.',
    uses: [
      'Đo pH dung dịch axit, bazơ và dung dịch đệm.',
      'Theo dõi pH trong chuẩn độ axit bazơ để vẽ đường cong chuẩn độ.',
      'Kiểm tra pH nước, đất hoặc môi trường nuôi cấy.',
      'Điều chỉnh pH của dung dịch đệm đến giá trị mong muốn.',
    ],
    howTo: [
      'Bật máy, tháo nắp bảo quản và rửa điện cực bằng nước cất, thấm nhẹ bằng giấy mềm, không chà.',
      'Hiệu chuẩn bằng dung dịch đệm chuẩn, thường pH 4, 7 và 10, bắt đầu từ pH 7.',
      'Rửa điện cực bằng nước cất giữa các dung dịch đệm và giữa các mẫu.',
      'Nhúng điện cực vào mẫu sao cho bầu thủy tinh ngập hẳn, khuấy nhẹ và chờ số đọc ổn định.',
      'Ghi nhiệt độ cùng pH nếu máy không tự bù nhiệt.',
      'Sau khi đo, rửa điện cực và đặt lại vào dung dịch bảo quản KCl, đậy nắp.',
    ],
    variants: [
      { name: 'Máy để bàn', note: 'Độ chính xác cao, có thể chọn hiệu chuẩn nhiều điểm và nối bộ ghi dữ liệu.' },
      { name: 'Máy cầm tay', note: 'Gọn, dùng ngoài hiện trường hoặc dạy học; độ chính xác thấp hơn máy để bàn.' },
      { name: 'Điện cực kết hợp hoặc điện cực riêng', note: 'Điện cực kết hợp gom điện cực thủy tinh và điện cực so sánh trong một thân, tiện hơn.' },
    ],
    alternatives: [
      'Dùng giấy chỉ thị pH hoặc chất chỉ thị màu khi chỉ cần ước lượng pH, đổi lại độ chính xác kém hơn nhiều.',
    ],
    cautions: [
      'Bảo quản điện cực trong dung dịch KCl bảo quản, không ngâm trong nước cất, vì nước cất làm cạn ion và điện cực chậm hoặc hỏng.',
      'Không để điện cực khô, vì lớp màng thủy tinh mất hoạt tính.',
      'Không dùng điện cực chạm đáy hoặc thanh khuấy từ, vì bầu thủy tinh mỏng dễ vỡ.',
      'Hiệu chuẩn trước mỗi buổi đo bằng đệm còn hạn, vì đệm cũ hoặc nhiễm bẩn cho kết quả sai.',
    ],
    tips: [
      'Chọn hai dung dịch đệm bao quanh khoảng pH cần đo để hiệu chuẩn chính xác nhất.',
      'Nếu điện cực chậm, làm sạch theo hướng dẫn của hãng bằng dung dịch làm sạch phù hợp.',
    ],
    specs: [
      { label: 'Khoảng đo', value: 'Thường pH 0 đến 14' },
      { label: 'Độ phân giải', value: '0,1 hoặc 0,01 pH tùy máy' },
      { label: 'Đệm hiệu chuẩn phổ biến', value: 'pH 4,01, 7,00 và 10,01 ở 25 °C' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Chứa mẫu và dung dịch đệm khi nhúng điện cực.' },
      { id: 'wash-bottle', why: 'Bình tia nước cất để rửa điện cực giữa các lần đo.' },
      { id: 'burette', why: 'Chuẩn độ đo pH, nhỏ từ buret rồi ghi pH theo thể tích.' },
      { id: 'hot-plate-stirrer', why: 'Khuấy dung dịch đều khi đo hoặc chuẩn độ.' },
    ],
  },

  'indicator-paper': {
    summary:
      'Giấy chỉ thị pH là giấy tẩm hỗn hợp chất chỉ thị, đổi màu theo pH của dung dịch, dùng để xác định nhanh tính axit, bazơ hoặc trung tính.',
    uses: [
      'Kiểm tra nhanh dung dịch là axit, bazơ hay trung tính.',
      'Ước lượng pH của mẫu nước, nước giải khát hoặc dung dịch thí nghiệm.',
      'Kiểm tra khí tan trong nước, như khí tạo axit hoặc bazơ, bằng giấy ẩm.',
    ],
    howTo: [
      'Dùng nhíp hoặc tay khô sạch xé một dải nhỏ.',
      'Chấm đầu dải vào dung dịch bằng đũa thủy tinh hoặc nhúng nhanh, không ngâm lâu.',
      'Đợi vài giây theo hướng dẫn của nhà sản xuất để màu ổn định.',
      'So màu dải giấy với bảng màu trên hộp, đặt dưới ánh sáng trắng.',
      'Ghi pH theo ô màu gần nhất rồi bỏ dải giấy đã dùng.',
    ],
    variants: [
      { name: 'Giấy vạn năng', note: 'Phủ toàn dải pH 1 đến 14, độ chính xác khoảng 1 đơn vị pH.' },
      { name: 'Giấy dải hẹp', note: 'Dải pH hẹp, ví dụ 5 đến 8, phân biệt được 0,5 hoặc 0,3 đơn vị.' },
      { name: 'Giấy quỳ', note: 'Chỉ cho biết axit (quỳ tím hóa đỏ) hoặc bazơ (quỳ tím hóa xanh), không cho giá trị pH.' },
    ],
    alternatives: [
      'Dùng máy đo pH khi cần giá trị chính xác đến 0,01.',
      'Dùng dung dịch chỉ thị màu như phenolphtalein hoặc metyl da cam khi quan sát đổi màu trong chuẩn độ.',
    ],
    cautions: [
      'Không nhúng cả hộp hoặc ngâm dải vào dung dịch gốc, vì chất chỉ thị hòa tan và dung dịch bị nhiễm bẩn.',
      'Không dùng giấy ẩm hoặc đã hết hạn, vì màu có thể sai.',
      'Dung dịch có màu đậm hoặc chất oxi hóa mạnh có thể tẩy màu giấy, nên kết quả không đáng tin.',
      'Giữ hộp đậy kín, tránh ánh sáng và hơi axit hoặc bazơ, vì giấy phản ứng với khí trong phòng.',
    ],
    tips: [
      'Dùng giấy dải hẹp để kiểm tra lại sau khi giấy vạn năng đã cho kết quả sơ bộ.',
    ],
    specs: [
      { label: 'Dải đo vạn năng', value: 'pH 1 đến 14' },
      { label: 'Độ chính xác', value: 'Khoảng 0,5 đến 1 đơn vị pH' },
    ],
    pairsWith: [
      { id: 'glass-rod', why: 'Dùng đũa thủy tinh lấy giọt dung dịch chấm lên giấy.' },
      { id: 'watch-glass', why: 'Đặt giấy lên mặt kính đồng hồ để chấm mẫu và quan sát màu.' },
      { id: 'forceps', why: 'Nhíp gắp dải giấy để tay không dính hóa chất.' },
      { id: 'ph-meter', why: 'Máy đo pH để xác nhận kết quả chính xác.' },
    ],
  },

  stopwatch: {
    summary:
      'Đồng hồ bấm giây đo khoảng thời gian bằng cách bấm bắt đầu và dừng, có độ chia thường 0,01 giây, dùng trong thí nghiệm cần đo thời gian.',
    uses: [
      'Đo thời gian rơi của vật hoặc chu kì dao động con lắc.',
      'Đo thời gian phản ứng, như thời gian đổi màu hoặc tạo kết tủa.',
      'Đo thời gian chuyển động của xe trên mặt phẳng nghiêng.',
      'Đo thời gian gia nhiệt khi lập đồ thị nhiệt độ theo thời gian.',
    ],
    howTo: [
      'Đặt về 0 trước khi đo.',
      'Bấm nút bắt đầu đúng lúc hiện tượng bắt đầu và nút dừng đúng lúc kết thúc.',
      'Đọc số trên màn hình và ghi ngay.',
      'Lặp lại phép đo ít nhất ba lần rồi lấy giá trị trung bình.',
      'Với dao động, đo thời gian của nhiều chu kì, ví dụ 10 hoặc 20, rồi chia cho số chu kì.',
    ],
    variants: [
      { name: 'Đồng hồ bấm giây điện tử', note: 'Độ chia 0,01 s, thông dụng nhất hiện nay.' },
      { name: 'Đồng hồ bấm giây cơ', note: 'Độ chia 0,1 s hoặc 0,2 s, không cần pin.' },
      { name: 'Bộ đếm giờ nối cổng quang', note: 'Cho thời gian chính xác hơn vì loại bỏ độ trễ phản xạ người.' },
    ],
    alternatives: [
      'Dùng cổng quang với bộ đếm giờ khi cần đo khoảng thời gian rất ngắn, vì độ trễ phản xạ của người khoảng 0,2 giây.',
      'Dùng đồng hồ điện thoại khi không có đồng hồ bấm giây, độ chính xác tương đương cho phép đo vài giây trở lên.',
    ],
    cautions: [
      'Độ trễ phản xạ của người vào khoảng 0,2 giây, nên không tin phép đo ngắn dưới vài giây bằng tay; hãy đo nhiều lần.',
      'Không bấm bắt đầu hoặc dừng sớm hoặc muộn hơn thường lệ, vì tạo sai số hệ thống; hãy bấm nhất quán.',
      'Kiểm tra pin trước khi đo, vì pin yếu làm màn hình mờ và có thể sai.',
    ],
    tips: [
      'Cử một người chỉ lo bấm đồng hồ, người khác quan sát và ra hiệu, để giảm sai sót.',
    ],
    specs: [
      { label: 'Độ chia điển hình', value: '0,01 s' },
      { label: 'Độ trễ phản xạ của người', value: 'Khoảng 0,1 đến 0,3 s' },
    ],
    pairsWith: [
      { id: 'pendulum-bob', why: 'Đo chu kì dao động của con lắc đơn.' },
      { id: 'inclined-plane', why: 'Đo thời gian xe chuyển động xuống mặt phẳng nghiêng.' },
      { id: 'dynamics-cart', why: 'Đo thời gian đi quãng đường của xe động lực.' },
      { id: 'photogate', why: 'Cổng quang thay việc bấm tay để đo thời gian chính xác hơn.' },
    ],
  },

  ruler: {
    summary:
      'Thước thẳng là thanh phẳng có vạch chia, thường dài 30 cm hoặc 1 m, dùng để đo chiều dài đến độ chia nhỏ nhất 1 mm.',
    uses: [
      'Đo chiều dài, độ cao và khoảng cách trong thí nghiệm vật lí.',
      'Đo độ giãn của lò xo hoặc độ dài con lắc đơn.',
      'Đo kích thước vật mẫu hoặc tiêu bản sinh học.',
      'Kẻ đường thẳng khi vẽ đồ thị hoặc sơ đồ.',
    ],
    howTo: [
      'Chọn thước có giới hạn đo lớn hơn chiều dài cần đo và độ chia nhỏ nhất phù hợp.',
      'Đặt thước dọc theo vật, vạch 0 trùng với một đầu của vật.',
      'Đặt mắt vuông góc với vạch cần đọc để tránh sai số thị sai.',
      'Đọc đến độ chia nhỏ nhất, rồi ước lượng thêm một nửa độ chia nếu cần.',
      'Đo nhiều lần và lấy giá trị trung bình.',
    ],
    variants: [
      { name: 'Thước nhựa 20 đến 30 cm', note: 'Rẻ, dùng cho vật nhỏ và vẽ đồ thị.' },
      { name: 'Thước gỗ hoặc nhôm 1 m', note: 'Dùng đo khoảng cách lớn hơn, như độ cao rơi hoặc chiều dài dây con lắc.' },
      { name: 'Thước thép', note: 'Bền, vạch chia mảnh và chính xác hơn, ít biến dạng.' },
    ],
    alternatives: [
      'Dùng thước kẹp hoặc panme khi cần độ chính xác tốt hơn 1 mm.',
      'Dùng thước cuộn khi đo đường cong hoặc khoảng cách dài, đổi lại độ chính xác thấp hơn.',
    ],
    cautions: [
      'Nếu đầu thước mòn, không dùng đầu thước làm vạch 0; hãy bắt đầu đo từ vạch 1 cm hoặc vạch rõ rồi trừ đi.',
      'Không đặt mắt nghiêng khi đọc, vì sai số thị sai làm số đọc lệch.',
      'Không đo bằng thước bị cong hoặc ướt, vì sai số chiều dài lớn.',
    ],
    tips: [
      'Đặt cạnh có vạch chia sát vật để tránh khe hở giữa vạch và vật.',
    ],
    specs: [
      { label: 'Độ chia nhỏ nhất', value: '1 mm' },
      { label: 'Giới hạn đo thường gặp', value: '20 cm, 30 cm hoặc 100 cm' },
    ],
    pairsWith: [
      { id: 'pendulum-bob', why: 'Đo chiều dài dây con lắc đơn.' },
      { id: 'spring', why: 'Đo độ giãn của lò xo.' },
      { id: 'inclined-plane', why: 'Đo chiều dài và độ cao của mặt phẳng nghiêng.' },
      { id: 'vernier-caliper', why: 'Dùng khi cần độ chính xác tốt hơn thước thẳng.' },
    ],
  },

  'vernier-caliper': {
    summary:
      'Thước kẹp gồm thước chính và du xích trượt, có hàm đo ngoài, hàm đo trong và thanh đo sâu, đo chiều dài với độ chia thường 0,02 mm hoặc 0,05 mm.',
    uses: [
      'Đo đường kính ngoài của ống, que hoặc viên bi.',
      'Đo đường kính trong của ống hoặc lỗ bằng hai hàm trên.',
      'Đo chiều sâu của lỗ hoặc rãnh bằng thanh đo sâu.',
      'Đo kích thước nhỏ trong thí nghiệm vật lí như đường kính dây hoặc khối hộp.',
    ],
    howTo: [
      'Khép hai hàm, kiểm tra số 0 của du xích trùng vạch 0 của thước chính, ghi sai số 0 nếu lệch.',
      'Mở hàm, đặt vật vào giữa hai hàm đo ngoài, sát sao hàm cố định.',
      'Trượt du xích cho đến khi hai hàm chạm vật nhẹ nhàng, rồi khóa vít hãm.',
      'Đọc phần nguyên mm ở thước chính ngay trước vạch 0 của du xích.',
      'Tìm vạch du xích trùng với một vạch thước chính, nhân với độ chia để được phần lẻ.',
      'Cộng hai phần, trừ sai số 0 nếu có.',
    ],
    variants: [
      { name: 'Du xích 10 độ chia', note: 'Độ chính xác 0,1 mm, thường gặp ở thước học sinh.' },
      { name: 'Du xích 20 độ chia', note: 'Độ chính xác 0,05 mm, dùng phổ biến ở phòng thí nghiệm.' },
      { name: 'Du xích 50 độ chia', note: 'Độ chính xác 0,02 mm, cho phép đo chính xác hơn.' },
      { name: 'Thước kẹp điện tử hoặc đồng hồ', note: 'Đọc trực tiếp trên màn hình hoặc mặt đồng hồ, độ chia thường 0,01 mm.' },
    ],
    alternatives: [
      'Dùng panme khi cần độ chia 0,01 mm cho vật nhỏ.',
      'Dùng thước thẳng nếu chỉ cần độ chính xác 1 mm.',
    ],
    cautions: [
      'Kiểm tra sai số 0 trước mỗi lần đo, vì sai số này cộng vào mọi kết quả.',
      'Không kẹp quá mạnh lên vật, vì làm biến dạng vật mềm và gây sai số.',
      'Không dùng thước đo vật còn nóng hoặc đang quay, vì hỏng thước và gây tai nạn.',
      'Đọc ở vuông góc với thước, vì thị sai làm lệch vạch trùng.',
    ],
    tips: [
      'Đo ba lần ở các vị trí khác nhau của vật và lấy trung bình để giảm sai số.',
    ],
    specs: [
      { label: 'Độ chia', value: '0,02 mm, 0,05 mm hoặc 0,1 mm' },
      { label: 'Giới hạn đo phổ biến', value: '0 đến 150 mm' },
    ],
    pairsWith: [
      { id: 'ruler', why: 'Thước thẳng đo sơ bộ rồi dùng thước kẹp để đo chính xác.' },
      { id: 'micrometer', why: 'Panme cho độ chính xác 0,01 mm khi vật nhỏ hơn.' },
      { id: 'pendulum-bob', why: 'Đo đường kính quả nặng của con lắc.' },
      { id: 'balance', why: 'Kết hợp đo kích thước và khối lượng để tính khối lượng riêng.' },
    ],
  },

  micrometer: {
    summary:
      'Panme gồm khung hình chữ C, đe cố định và trục vít vi cấp, đo kích thước nhỏ với độ chia 0,01 mm.',
    uses: [
      'Đo đường kính dây dẫn, sợi mảnh hoặc que nhỏ.',
      'Đo độ dày tấm kim loại, giấy hoặc màng mỏng.',
      'Đo đường kính viên bi hoặc chi tiết nhỏ cần độ chính xác cao.',
    ],
    howTo: [
      'Lau sạch hai mặt đo, vặn tang trống đến khi hai mặt đo chạm nhẹ bằng núm cóc và đọc số 0.',
      'Ghi sai số 0 nếu vạch 0 của tang trống không trùng đường chuẩn.',
      'Mở hai mặt đo bằng tang trống, đặt vật vào giữa.',
      'Vặn núm cóc (ratchet) cho đến khi nghe tiếng tách vài lần, không vặn tang trống mạnh.',
      'Đọc phần mm và nửa mm trên thân, rồi đọc phần trăm mm trên tang trống.',
      'Cộng và trừ sai số 0 nếu có.',
    ],
    variants: [
      { name: 'Panme đo ngoài 0 đến 25 mm', note: 'Loại thông dụng nhất, chọn theo dải kích thước vật.' },
      { name: 'Panme điện tử', note: 'Hiển thị số, tiện đọc, độ chia 0,001 mm với một số loại.' },
      { name: 'Panme đo trong và đo sâu', note: 'Dùng cho lỗ hoặc rãnh khi hàm ngoài không đo được.' },
    ],
    alternatives: [
      'Dùng thước kẹp với độ chia 0,02 mm nếu không đòi hỏi độ chính xác 0,01 mm.',
      'Quấn dây thành nhiều vòng sát nhau rồi đo chiều dài và chia cho số vòng, khi chỉ có thước thẳng.',
    ],
    cautions: [
      'Luôn dùng núm cóc để siết, vì vặn tang trống trực tiếp có thể ép vật và làm biến dạng hoặc hỏng trục vít.',
      'Kiểm tra sai số 0 mỗi lần đo, vì mặt đo bẩn hoặc mòn làm số lệch.',
      'Không đo vật còn nóng hoặc đang chuyển động, vì dãn nở nhiệt và mòn mặt đo.',
      'Để hở nhẹ hai mặt đo khi cất, không khóa chặt, vì giãn nở nhiệt có thể làm hỏng.',
    ],
    tips: [
      'Đo vài vị trí và theo vài hướng vuông góc để phát hiện vật không tròn đều.',
    ],
    specs: [
      { label: 'Độ chia', value: '0,01 mm' },
      { label: 'Giới hạn đo thường gặp', value: '0 đến 25 mm' },
      { label: 'Bước ren trục vít', value: '0,5 mm mỗi vòng' },
    ],
    pairsWith: [
      { id: 'vernier-caliper', why: 'Thước kẹp đo sơ bộ trước khi dùng panme.' },
      { id: 'ruler', why: 'Thước thẳng dùng cho độ dài lớn, khi panme không đo hết.' },
      { id: 'balance', why: 'Đo kích thước vật và khối lượng để tính khối lượng riêng.' },
    ],
  },

  'spring-balance': {
    summary:
      'Lực kế là lò xo có móc treo và thang chia, đo lực dựa trên độ giãn của lò xo, đơn vị thường là N hoặc gam lực.',
    uses: [
      'Đo trọng lượng của vật bằng cách treo vật vào móc.',
      'Đo lực kéo trượt hoặc lực ma sát khi kéo vật trên mặt phẳng.',
      'Đo lực đẩy Ác-si-mét khi nhúng vật vào chất lỏng.',
      'Kiểm tra định luật Húc bằng cách đo lực và độ giãn.',
    ],
    howTo: [
      'Chọn lực kế có giới hạn đo lớn hơn lực dự kiến và độ chia phù hợp.',
      'Cầm hoặc treo lực kế theo phương thẳng đứng nếu đo trọng lượng, theo phương của lực nếu đo lực kéo.',
      'Điều chỉnh vạch 0 khi chưa có lực tác dụng bằng ốc hiệu chỉnh nếu có.',
      'Móc vật vào, chờ kim đứng yên rồi đọc, mắt ngang tầm vạch.',
      'Đọc theo đơn vị của thang và đổi sang N nếu cần.',
    ],
    variants: [
      { name: 'Lực kế ống', note: 'Lò xo nằm trong ống có thang chia, giá rẻ, phổ biến ở trường học.' },
      { name: 'Lực kế đĩa hoặc lực kế đồng hồ', note: 'Kim quay trên mặt số, đọc dễ hơn với lực lớn.' },
      { name: 'Lực kế điện tử', note: 'Cảm biến lực, đọc số, nối được với bộ ghi dữ liệu.' },
    ],
    alternatives: [
      'Dùng cân điện tử rồi nhân với g khi đo trọng lượng vật nhỏ, đổi lại không đo được lực theo phương khác.',
      'Dùng lò xo đã biết độ cứng và thước để đo lực qua độ giãn, nhưng cần hiệu chuẩn.',
    ],
    cautions: [
      'Không treo vật vượt giới hạn đo, vì lò xo bị giãn vĩnh viễn và mất chính xác.',
      'Giữ lực kế đúng phương của lực khi đo, vì lực kế nghiêng làm kim ma sát với ống và số sai.',
      'Kiểm tra vạch 0 trước mỗi lần đo, vì lò xo mỏi làm lệch số 0.',
      'Kéo từ từ, không giật mạnh, vì lực động làm số đọc sai và hại lò xo.',
    ],
    tips: [
      'Đọc ở vạch mà kim đứng yên, nếu kim dao động thì lấy giá trị trung bình.',
    ],
    specs: [
      { label: 'Giới hạn đo thường gặp', value: '1 N, 5 N, 10 N' },
      { label: 'Độ chia', value: 'Thường 0,02 N đến 0,1 N tùy loại' },
    ],
    pairsWith: [
      { id: 'retort-stand', why: 'Treo lực kế thẳng đứng từ trụ giá.' },
      { id: 'slotted-masses', why: 'Quả nặng có khối lượng đã biết để đo hoặc hiệu chuẩn lực.' },
      { id: 'inclined-plane', why: 'Đo lực kéo vật lên mặt phẳng nghiêng.' },
      { id: 'beaker', why: 'Cốc nước dùng khi đo lực đẩy Ác-si-mét.' },
    ],
  },

  manometer: {
    summary:
      'Áp kế chữ U là ống thủy tinh hình chữ U chứa chất lỏng, đo chênh lệch áp suất qua hiệu mức chất lỏng giữa hai nhánh.',
    uses: [
      'Đo áp suất khí so với áp suất khí quyển.',
      'Kiểm tra độ kín và áp suất trong bộ lắp có chân không hoặc khí.',
      'Minh họa áp suất chất lỏng trong thí nghiệm vật lí.',
      'Theo dõi chênh áp nhỏ trong thí nghiệm về khí.',
    ],
    howTo: [
      'Gắn áp kế thẳng đứng trên giá, đổ chất lỏng đến giữa, cùng mức hai nhánh khi chưa nối.',
      'Dùng ống mềm nối một nhánh vào nguồn khí hoặc bình cần đo, để nhánh kia hở với khí quyển.',
      'Chờ chất lỏng ổn định rồi đọc hiệu độ cao của hai mặt thoáng, mắt ngang tầm.',
      'Tính áp suất dư: p = ρ g h, với ρ là khối lượng riêng chất lỏng và h là hiệu mức.',
      'Tháo ống mềm từ từ khi kết thúc để chất lỏng không bị hút hoặc đẩy mạnh.',
    ],
    variants: [
      { name: 'Chứa nước', note: 'Nhạy với áp suất nhỏ, vì nước nhẹ, khoảng đo thấp.' },
      { name: 'Chứa dầu', note: 'Chất lỏng nhẹ hơn nước, độ nhạy cao hơn, ít bay hơi.' },
      { name: 'Chứa thủy ngân', note: 'Dùng cho áp suất lớn nhưng độc, nay hiếm dùng trong trường học.' },
    ],
    alternatives: [
      'Dùng cảm biến áp suất điện tử khi cần đo chính xác hoặc ghi liên tục, đổi lại cần hiệu chuẩn và nguồn điện.',
      'Dùng áp kế kim loại dạng đồng hồ cho áp suất lớn hơn.',
    ],
    cautions: [
      'Không thổi mạnh vào một nhánh, vì chất lỏng bị đẩy ra ngoài và có thể văng.',
      'Không đo áp suất vượt khả năng của cột chất lỏng, vì chất lỏng bị đẩy ra khỏi ống.',
      'Dùng thủy ngân chỉ khi có quy trình xử lí tràn đổ thích hợp, vì hơi thủy ngân độc.',
      'Giữ ống thẳng đứng, vì nghiêng làm hiệu mức đọc sai.',
    ],
    tips: [
      'Nhuộm màu chất lỏng nhẹ để dễ nhìn mặt thoáng.',
    ],
    specs: [
      { label: 'Công thức', value: 'Δp = ρ g h' },
      { label: 'Cột nước 1 cm', value: 'Khoảng 98 Pa' },
    ],
    pairsWith: [
      { id: 'rubber-tubing', why: 'Ống mềm nối áp kế với bộ lắp cần đo.' },
      { id: 'vacuum-pump', why: 'Đo mức chân không khi bơm hút.' },
      { id: 'ruler', why: 'Thước đo hiệu mức giữa hai nhánh.' },
      { id: 'gas-syringe', why: 'Tạo áp suất khí nhỏ để đo.' },
    ],
  },

  hydrometer: {
    summary:
      'Tỷ trọng kế là phao thủy tinh có đầu nặng và cán chia vạch, đo khối lượng riêng hoặc tỷ trọng chất lỏng theo độ chìm của nó.',
    uses: [
      'Đo khối lượng riêng của dung dịch như axit, muối hoặc đường.',
      'Kiểm tra nồng độ dung dịch, như axit ắc quy hoặc dung dịch muối.',
      'Theo dõi quá trình lên men bằng độ giảm của tỷ trọng.',
      'Minh họa lực đẩy Ác-si-mét trong dạy học.',
    ],
    howTo: [
      'Đổ chất lỏng vào ống đong cao, đủ sâu để tỷ trọng kế nổi tự do không chạm đáy.',
      'Thả nhẹ tỷ trọng kế vào, giữ bằng tay rồi buông khi nó nổi, xoay nhẹ để loại bọt khí bám.',
      'Chờ yên tĩnh, không chạm thành ống đong.',
      'Đọc vạch ở mức mặt thoáng, mắt ngang tầm mặt chất lỏng.',
      'Ghi nhiệt độ chất lỏng và hiệu chỉnh nếu cần theo bảng.',
      'Lấy ra, rửa và lau khô trước khi cất.',
    ],
    variants: [
      { name: 'Tỷ trọng kế cho chất lỏng nặng hơn nước', note: 'Thang chia từ 1,000 trở lên, dùng cho dung dịch muối và axit.' },
      { name: 'Tỷ trọng kế cho chất lỏng nhẹ hơn nước', note: 'Thang dưới 1,000, dùng cho cồn và dầu.' },
      { name: 'Cồn kế và đường kế', note: 'Thang chia theo độ cồn hoặc độ đường, dùng trong thực phẩm.' },
    ],
    alternatives: [
      'Dùng bình tỷ trọng (pycnometer) và cân phân tích khi cần độ chính xác cao hơn.',
      'Cân một thể tích đã biết bằng bình định mức và cân điện tử để tính khối lượng riêng, khi không có tỷ trọng kế.',
    ],
    cautions: [
      'Không để tỷ trọng kế chạm đáy hoặc thành ống đong, vì số đọc sai.',
      'Đọc đúng ở mặt phẳng của chất lỏng với mắt ngang tầm, vì đọc lệch hoặc sai mặt khum gây sai số.',
      'Cầm nhẹ tay, vì thân thủy tinh mỏng dễ vỡ khi va vào đáy ống.',
      'Dùng đúng thang và nhiệt độ hiệu chuẩn ghi trên dụng cụ, vì nhiệt độ ảnh hưởng khối lượng riêng.',
    ],
    tips: [
      'Dùng ống đong có đường kính lớn hơn đáng kể so với tỷ trọng kế để giảm ảnh hưởng của thành ống.',
    ],
    specs: [
      { label: 'Thang đo', value: 'Mỗi tỷ trọng kế chỉ phủ một khoảng hẹp, cần chọn đúng khoảng' },
    ],
    pairsWith: [
      { id: 'graduated-cylinder', why: 'Ống đong cao chứa chất lỏng để tỷ trọng kế nổi tự do.' },
      { id: 'thermometer', why: 'Đo nhiệt độ để hiệu chỉnh khối lượng riêng.' },
      { id: 'beaker', why: 'Chứa mẫu trước khi rót vào ống đong.' },
    ],
  },

  microscope: {
    summary:
      'Kính hiển vi quang học dùng thấu kính vật kính và thị kính để phóng đại mẫu mỏng, trong suốt, cho phép quan sát tế bào và vi sinh vật.',
    uses: [
      'Quan sát tế bào thực vật, động vật và vi sinh vật trên tiêu bản.',
      'Quan sát hình dạng và cấu trúc của mô.',
      'Quan sát tiêu bản máu, vi khuẩn hoặc nấm men sau khi nhuộm.',
      'Quan sát chuyển động của sinh vật đơn bào trong giọt nước.',
    ],
    howTo: [
      'Dùng hai tay bưng kính: một tay giữ chân, một tay đỡ thân; đặt xuống bàn vững.',
      'Bật đèn và đặt vật kính có độ phóng đại thấp nhất vào vị trí quan sát.',
      'Đặt tiêu bản lên bàn soi, mẫu ở giữa lỗ sáng, giữ bằng kẹp.',
      'Nhìn từ bên cạnh, đưa vật kính sát tiêu bản, rồi nhìn qua thị kính và vặn ốc thô để hạ bàn soi (hoặc nâng ống kính) cho tới khi thấy ảnh.',
      'Chỉnh nét bằng ốc tinh, điều chỉnh độ sáng và màng chắn.',
      'Chuyển sang vật kính lớn hơn khi cần, chỉ dùng ốc tinh để chỉnh nét.',
      'Khi xong, đưa về vật kính nhỏ nhất, hạ bàn soi, tắt đèn, bọc kính.',
    ],
    variants: [
      { name: 'Kính hiển vi một mắt', note: 'Đơn giản, rẻ, dùng ở trường học.' },
      { name: 'Kính hiển vi hai mắt', note: 'Thoải mái hơn khi quan sát lâu, dùng ở phòng thí nghiệm.' },
      { name: 'Kính hiển vi soi nổi', note: 'Quan sát vật dày, như côn trùng, hoa, ở độ phóng đại thấp, ảnh thật nổi.' },
      { name: 'Kính hiển vi nền đen hoặc tương phản pha', note: 'Quan sát sinh vật sống không nhuộm.' },
    ],
    alternatives: [
      'Dùng kính lúp cho mẫu lớn hơn, đổi lại phóng đại thấp.',
      'Dùng ống kính hiển vi gắn điện thoại hoặc kính hiển vi USB khi cần chụp ảnh nhanh, chất lượng thấp hơn.',
    ],
    cautions: [
      'Luôn bắt đầu với vật kính nhỏ nhất, vì tiêu cự dài và dễ tìm mẫu.',
      'Lấy nét theo hướng ra xa tiêu bản (hạ bàn soi hoặc nâng ống kính), vì tiến lại gần có thể làm vỡ tiêu bản hoặc xước vật kính.',
      'Chỉ dùng ốc thô ở vật kính nhỏ nhất, vì ở độ phóng đại lớn khoảng cách làm việc rất ngắn.',
      'Chỉ dùng dầu soi với vật kính dầu 100×, vì dầu làm hỏng các vật kính khác; lau sạch dầu sau khi dùng.',
      'Lau thấu kính chỉ bằng giấy lau kính chuyên dụng, vì giấy thường làm xước.',
    ],
    tips: [
      'Giữ cả hai mắt mở khi nhìn bằng kính một mắt để đỡ mỏi.',
      'Đưa vùng cần xem vào giữa vi trường ở độ phóng đại thấp trước khi chuyển lên vật kính cao hơn.',
    ],
    specs: [
      { label: 'Vật kính phổ biến', value: '4×, 10×, 40× và 100× (dầu)' },
      { label: 'Thị kính phổ biến', value: '10×' },
      { label: 'Độ phóng đại tổng', value: 'Tích của vật kính và thị kính, ví dụ 10 × 40 = 400×' },
    ],
    pairsWith: [
      { id: 'microscope-slide', why: 'Tiêu bản đặt lên bàn soi để quan sát.' },
      { id: 'dropper', why: 'Nhỏ giọt nước hoặc thuốc nhuộm lên tiêu bản.' },
      { id: 'forceps', why: 'Nhíp đặt lamen và gắp mẫu mỏng.' },
      { id: 'dissecting-kit', why: 'Cắt lát mỏng mẫu trước khi quan sát.' },
    ],
  },

  'microscope-slide': {
    summary:
      'Lam kính là tấm kính chữ nhật dày 1 mm và lamen là tấm kính mỏng vuông hoặc tròn, dùng để đặt và che mẫu cho kính hiển vi quan sát.',
    uses: [
      'Làm tiêu bản tươi để quan sát tế bào hành, tế bào niêm mạc hoặc sinh vật nước ngọt.',
      'Làm tiêu bản nhuộm vi khuẩn hoặc máu.',
      'Giữ mẫu mỏng đã cắt lát trong nước hoặc thuốc nhuộm.',
    ],
    howTo: [
      'Lau sạch lam và lamen bằng giấy lau, tránh để vân tay.',
      'Nhỏ một giọt nước hoặc thuốc nhuộm vào giữa lam.',
      'Đặt mẫu mỏng vào giọt chất lỏng, trải phẳng.',
      'Đặt một cạnh lamen chạm giọt, hạ lamen từ từ ở góc khoảng 45 độ để không sinh bọt khí.',
      'Thấm nước thừa bằng giấy thấm ở mép, rồi đặt lên bàn soi.',
    ],
    variants: [
      { name: 'Lam trơn', note: 'Loại phổ biến, kích thước tiêu chuẩn khoảng 75 x 25 mm.' },
      { name: 'Lam có giếng', note: 'Có hố lõm để giữ giọt chất lỏng dày hoặc sinh vật sống.' },
      { name: 'Lam có vùng nhám', note: 'Có phần mờ để ghi nhãn bằng bút chì.' },
      { name: 'Lamen', note: 'Khoảng 18 x 18 mm, dày 0,13 đến 0,19 mm tùy số; số 1,5 (khoảng 0,17 mm) hợp với vật kính tiêu chuẩn.' },
    ],
    alternatives: [
      'Dùng băng dính trong suốt để lấy mẫu tế bào bề mặt khi không có lamen, đổi lại ảnh kém rõ hơn.',
      'Dùng lam có giếng khi cần giữ sinh vật sống lâu hơn, thay cho lam phẳng.',
    ],
    cautions: [
      'Cầm lam ở mép, vì vân tay làm mờ mẫu.',
      'Lamen rất mỏng và dễ vỡ, nên xử lí nhẹ nhàng, vì mảnh vỡ có thể làm đứt tay.',
      'Bỏ lam kính và lamen vỡ vào thùng đựng vật sắc nhọn, không bỏ vào rác thường.',
      'Lau sạch phần dưới lam trước khi đặt lên bàn soi, vì chất lỏng dính vào bàn soi làm bẩn kính.',
    ],
    tips: [
      'Dùng lượng chất lỏng vừa đủ để lamen không trượt hoặc để chất lỏng tràn ra ngoài.',
      'Dán nhãn bằng bút chì mờ hoặc bút đánh dấu ở phần nhám để biết mẫu.',
    ],
    specs: [
      { label: 'Kích thước lam', value: 'Khoảng 75 x 25 mm, dày khoảng 1 mm' },
      { label: 'Độ dày lamen', value: 'Số 1: 0,13–0,16 mm; số 1,5: 0,16–0,19 mm' },
    ],
    pairsWith: [
      { id: 'microscope', why: 'Tiêu bản đặt lên bàn soi để quan sát.' },
      { id: 'dropper', why: 'Nhỏ giọt chất lỏng lên lam.' },
      { id: 'forceps', why: 'Nhíp đặt lamen và gắp mẫu mỏng.' },
      { id: 'dissecting-kit', why: 'Kim mũi mác và dao cắt mẫu mỏng đặt lên lam.' },
    ],
  },

  magnifier: {
    summary:
      'Kính lúp là một thấu kính hội tụ có tiêu cự ngắn, đặt trong khung có tay cầm, dùng để phóng to vật nhỏ khi quan sát bằng mắt.',
    uses: [
      'Quan sát chi tiết hoa, lá, côn trùng hoặc khoáng vật.',
      'Quan sát tinh thể và kết tủa trong thí nghiệm hóa học.',
      'Đọc chữ nhỏ trên vạch chia hoặc nhãn.',
      'Quan sát bề mặt vật liệu, vết nứt hoặc mối hàn.',
    ],
    howTo: [
      'Cầm kính lúp ở tay cầm, giữ kính gần mắt.',
      'Đưa vật lại gần kính cho đến khi ảnh rõ nét, vật nằm trong khoảng tiêu cự.',
      'Giữ kính cố định và dịch chuyển vật hoặc đầu, không dịch cả hai.',
      'Dùng ánh sáng đủ từ phía sau mình hoặc đèn bàn.',
      'Khi dùng nhiều, chọn kính có độ phóng đại hợp, tăng dần từ thấp.',
    ],
    variants: [
      { name: 'Kính lúp cầm tay 3× đến 5×', note: 'Thông dụng, trường quan sát rộng, dùng cho mẫu vật.' },
      { name: 'Kính lúp 10× đến 20× loại gấp', note: 'Địa chất và thực vật, độ phóng đại lớn hơn nhưng trường nhỏ, đưa sát mắt.' },
      { name: 'Kính lúp có đèn LED hoặc đế', note: 'Giúp quan sát dài, rảnh tay.' },
    ],
    alternatives: [
      'Dùng kính hiển vi soi nổi khi cần phóng đại cao hơn và quan sát lâu.',
      'Dùng camera điện thoại với chế độ phóng đại khi không có kính lúp, độ rõ kém hơn.',
    ],
    cautions: [
      'Không dùng kính lúp để nhìn Mặt Trời, vì ánh sáng hội tụ làm tổn thương mắt.',
      'Không để kính lúp trên vật dễ cháy ngoài nắng, vì ánh sáng hội tụ có thể gây cháy.',
      'Lau bằng khăn mềm hoặc giấy lau kính, vì khăn thô làm xước mặt kính.',
    ],
    tips: [
      'Đặt kính sát mắt và đưa vật ra xa dần để tìm điểm nét nhanh.',
    ],
    specs: [
      { label: 'Độ phóng đại phổ biến', value: '2× đến 10× cầm tay' },
      { label: 'Loại thấu kính', value: 'Thấu kính hội tụ, vật nằm trong khoảng tiêu cự' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Kính lúp là thấu kính hội tụ, dùng để khảo sát ảnh ảo.' },
      { id: 'forceps', why: 'Nhíp gắp mẫu nhỏ để quan sát dưới kính lúp.' },
      { id: 'petri-dish', why: 'Đĩa Petri chứa mẫu như hạt hoặc côn trùng nhỏ khi quan sát.' },
    ],
  },

  'inoculating-loop': {
    summary:
      'Que cấy là một que có đầu vòng dây kim loại (nicrom hoặc platin) hoặc vòng nhựa dùng một lần, dùng để lấy và cấy vi sinh vật.',
    uses: [
      'Lấy khuẩn lạc từ đĩa thạch để cấy sang môi trường khác.',
      'Cấy vạch (streak) trên đĩa thạch để tách khuẩn lạc đơn.',
      'Lấy một giọt dịch cấy lỏng để làm tiêu bản nhuộm.',
    ],
    howTo: [
      'Hơ vòng dây trên ngọn lửa đèn cồn cho đến khi đỏ rực, làm nguội vài giây ở gần lửa.',
      'Mở nắp ống hoặc đĩa gần ngọn lửa, không đặt nắp xuống bàn.',
      'Chạm vòng vào khuẩn lạc hoặc nhúng vào dịch cấy để lấy mẫu.',
      'Cấy vạch nhẹ lên bề mặt thạch bằng các đường zích zắc, tránh làm rách thạch.',
      'Đậy nắp, rồi hơ vòng đỏ rực lần nữa để khử trùng trước khi đặt xuống.',
    ],
    variants: [
      { name: 'Que cấy kim loại', note: 'Nicrom hoặc platin, tái sử dụng bằng cách khử trùng qua lửa.' },
      { name: 'Que cấy nhựa dùng một lần', note: 'Đã tiệt trùng, tiện và tránh lây nhiễm, bỏ sau khi dùng.' },
      { name: 'Que cấy kim thẳng', note: 'Dùng để cấy đâm sâu vào thạch đứng.' },
    ],
    alternatives: [
      'Dùng tăm bông vô trùng để lấy mẫu từ bề mặt khi không có que cấy.',
      'Dùng micropipet với đầu tip vô trùng để cấy dịch lỏng chính xác.',
    ],
    cautions: [
      'Hơ vòng từ từ và không cầm que nóng đỏ gần vật dễ cháy, vì hơ quá nhanh làm mẫu khô bắn ra thành khí dung.',
      'Hơ khử trùng trước và sau mỗi lần cấy, vì vi sinh vật còn sót gây nhiễm chéo.',
      'Làm việc với vi sinh vật theo quy trình phòng thí nghiệm sinh học và rửa tay sau đó, vì một số vi sinh vật gây bệnh.',
      'Để nguội vòng trước khi chạm mẫu, vì vòng nóng giết vi khuẩn và làm cháy thạch.',
    ],
    tips: [
      'Hơ vòng từ phần cán lên dần tới đầu vòng để mẫu cũ không bắn ra.',
    ],
    specs: [
      { label: 'Vật liệu vòng', value: 'Nicrom, platin hoặc nhựa dùng một lần' },
      { label: 'Thể tích lấy được', value: 'Vòng 1 μL hoặc 10 μL với loại nhựa tiêu chuẩn' },
    ],
    pairsWith: [
      { id: 'alcohol-lamp', why: 'Khử trùng vòng dây bằng cách hơ đỏ.' },
      { id: 'bunsen-burner', why: 'Nguồn lửa khử trùng vòng dây trong phòng thí nghiệm vi sinh.' },
      { id: 'petri-dish', why: 'Cấy vạch lên thạch trong đĩa Petri.' },
      { id: 'microscope-slide', why: 'Phết mẫu lên lam kính để nhuộm và soi.' },
    ],
  },

  'dissecting-kit': {
    summary:
      'Bộ đồ mổ gồm dao mổ, kéo, nhíp, kim mũi mác và ghim, thường đặt trong hộp, dùng để mổ và quan sát cấu tạo của động vật hoặc thực vật.',
    uses: [
      'Mổ ếch, cá, giun đất hoặc mẫu vật bảo quản để quan sát cơ quan.',
      'Cắt lát mỏng thực vật để làm tiêu bản.',
      'Tách mô, giữ và căng mẫu trên khay mổ.',
      'Chuẩn bị mẫu nhỏ để quan sát bằng kính lúp hoặc kính hiển vi.',
    ],
    howTo: [
      'Đặt mẫu lên khay mổ có lớp sáp hoặc nhựa mềm, cố định bằng ghim.',
      'Dùng kéo hoặc dao mổ rạch nhẹ một đường nông theo hướng dẫn, tránh cắt sâu làm hỏng cơ quan.',
      'Dùng nhíp kéo da hoặc thành cơ sang hai bên, ghim lại để quan sát.',
      'Dùng kim mũi mác tách các cơ quan nhẹ nhàng, ngâm bớt nước nếu cần.',
      'Sau khi xong, làm sạch dụng cụ bằng nước xà phòng và lau khô.',
    ],
    variants: [
      { name: 'Bộ cơ bản cho học sinh', note: 'Kéo, nhíp, kim mũi mác, dao mổ thay lưỡi, đủ cho mổ ếch hoặc giun.' },
      { name: 'Bộ chuyên dụng thực vật', note: 'Có dao cạo hoặc lưỡi mỏng để cắt lát thật mỏng.' },
      { name: 'Bộ vi phẫu', note: 'Kéo và nhíp cực nhỏ, dùng với kính hiển vi soi nổi cho mẫu nhỏ.' },
    ],
    alternatives: [
      'Dùng dao cạo râu một lưỡi, nhíp và kim khâu khi không có bộ đồ mổ, đổi lại khó điều khiển và dễ làm đứt tay.',
      'Dùng mẫu vật mô phỏng hoặc phần mềm mổ ảo khi không thể dùng mẫu thật.',
    ],
    cautions: [
      'Luôn cắt hướng ra xa người và xa ngón tay, vì lưỡi dao trượt gây đứt tay.',
      'Chỉ dùng dao với khay mổ, không cắt trên tay hoặc bề mặt cứng.',
      'Bỏ lưỡi dao và kim vào hộp đựng vật sắc nhọn, vì lưỡi cũ có thể gây thương tích và nhiễm khuẩn.',
      'Đeo găng và rửa tay sau khi mổ, vì mẫu vật có thể mang hóa chất bảo quản hoặc mầm bệnh.',
      'Đeo kính bảo hộ khi mổ mẫu ngâm trong formalin hoặc cồn, vì hơi và giọt bắn gây kích ứng mắt.',
    ],
    tips: [
      'Giữ lưỡi dao sắc, vì dao cùn phải dùng lực lớn hơn và dễ trượt.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thép không gỉ' },
      { label: 'Dụng cụ trong bộ', value: 'Dao mổ, kéo, nhíp, kim mũi mác, ghim' },
    ],
    pairsWith: [
      { id: 'forceps', why: 'Nhíp giữ mô và gắp mẫu nhỏ.' },
      { id: 'lab-gloves', why: 'Găng bảo vệ tay khỏi hóa chất và mẫu vật.' },
      { id: 'safety-goggles', why: 'Bảo vệ mắt khỏi giọt bắn của dung dịch bảo quản.' },
      { id: 'microscope', why: 'Quan sát lát mỏng hoặc mô sau khi cắt.' },
    ],
  },

  'rotary-evaporator': {
    summary:
      'Máy cô quay chân không gồm động cơ quay bình, bể gia nhiệt, ống sinh hàn và bình hứng, dùng để loại dung môi nhẹ nhàng dưới áp suất thấp.',
    uses: [
      'Loại dung môi khỏi dịch chiết hoặc sản phẩm phản ứng.',
      'Cô đặc dung dịch mà không đun quá nóng mẫu.',
      'Thu hồi dung môi để tái sử dụng.',
      'Sấy mẫu thành màng mỏng hoặc cặn khô để cân hoặc phân tích.',
    ],
    howTo: [
      'Cho dung dịch vào bình cầu, không quá một nửa thể tích bình, và lắp qua bẫy bọt (bump trap) vào trục quay, siết kẹp khớp.',
      'Bật nước làm lạnh cho ống sinh hàn và kiểm tra bình hứng gắn chắc.',
      'Bật quay bình và bật chân không trước, đợi hệ thống kín.',
      'Hạ bình xuống bể đã gia nhiệt, bể thường ấm hơn điểm sôi ở áp suất đó, tăng chân không dần để sôi êm.',
      'Khi xong, nâng bình khỏi bể, mở thông khí để xả chân không, rồi mới dừng quay.',
      'Tháo bình, đổ dung môi thu được ở bình hứng theo quy định chất thải.',
    ],
    variants: [
      { name: 'Ống sinh hàn dạng xoắn (đứng)', note: 'Phổ biến, dùng với nước hoặc chất làm lạnh.' },
      { name: 'Ống sinh hàn băng khô', note: 'Dùng cho dung môi rất dễ bay hơi hoặc muốn thu hồi tối đa.' },
      { name: 'Loại cỡ nhỏ và cỡ lớn', note: 'Bình từ 50 mL đến vài chục lít, chọn theo lượng dung môi cần loại.' },
    ],
    alternatives: [
      'Chưng cất thường trong bộ chưng cất khi không có máy cô quay, đổi lại phải đun nóng hơn và lâu hơn.',
      'Thổi khí nitơ hoặc không khí khô trên bề mặt cho thể tích nhỏ, nhưng chậm hơn và không thu hồi được dung môi.',
    ],
    cautions: [
      'Không đổ quá một nửa bình cầu, vì chất lỏng dễ trào vào ống sinh hàn khi sôi.',
      'Bật quay và chân không trước khi hạ bình vào bể, vì bình đứng yên dễ sôi bùng cục bộ.',
      'Xả chân không trước khi dừng quay, để bình không bị tuột khỏi khớp và chất lỏng không bị hút ngược.',
      'Kiểm tra bình không nứt, rạn trước khi hút chân không, vì bình thủy tinh dưới chân không có nguy cơ nổ vào trong.',
      'Dùng bẫy bọt giữa bình và trục để mẫu sôi bùng không trào vào ống sinh hàn.',
    ],
    tips: [
      'Quy tắc 20 độ: bể khoảng 20 °C trên nhiệt độ sôi dự kiến ở áp suất chọn, và nước làm lạnh thấp hơn hơi khoảng 20 °C.',
      'Bôi mỡ chân không mỏng vào khớp nhám để kín và dễ tháo.',
    ],
    specs: [
      { label: 'Tốc độ quay thường dùng', value: 'Khoảng 100 đến 200 vòng/phút' },
      { label: 'Thể tích bình thường gặp', value: '50 mL đến 1 L, cũng có bình lớn hơn' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu chứa dung dịch lắp vào trục quay.' },
      { id: 'vacuum-pump', why: 'Tạo chân không giảm điểm sôi dung môi.' },
      { id: 'water-bath', why: 'Bể gia nhiệt cho bình quay.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ chặt khớp nhám giữa bình và trục.' },
    ],
  },

  centrifuge: {
    summary:
      'Máy ly tâm quay mẫu với tốc độ cao trong rôto, tạo gia tốc ly tâm để tách các thành phần theo khối lượng riêng, như tách kết tủa hoặc tế bào khỏi dịch.',
    uses: [
      'Tách kết tủa ra khỏi dung dịch trong phân tích hoặc tổng hợp.',
      'Tách tế bào hoặc huyết tương khỏi máu.',
      'Làm sạch mẫu sinh học, như thu cặn tế bào hoặc vi khuẩn.',
      'Phân tách hỗn hợp huyền phù mịn không lọc được.',
    ],
    howTo: [
      'Cho mẫu vào ống ly tâm phù hợp, không đầy quá mức ghi trên ống, và đậy nắp.',
      'Đặt các ống đối xứng qua tâm rôto, đảm bảo khối lượng bằng nhau từng cặp, cân lại bằng cân nếu cần.',
      'Nếu số ống lẻ, thêm ống đối trọng chứa nước có cùng khối lượng đặt đối diện.',
      'Đóng chặt nắp máy, đặt tốc độ và thời gian.',
      'Nhấn khởi động, nghe tiếng máy, và dừng ngay nếu có rung hoặc tiếng lạ.',
      'Chờ rôto dừng hẳn rồi mới mở nắp và lấy ống, thao tác nhẹ để không làm xáo trộn cặn.',
    ],
    variants: [
      { name: 'Ly tâm để bàn', note: 'Tốc độ đến vài nghìn vòng/phút, dùng cho ống 15 mL hoặc 50 mL.' },
      { name: 'Micro ly tâm', note: 'Cho ống 1,5 mL và 2 mL, tốc độ cao đến khoảng 15 000 vòng/phút.' },
      { name: 'Ly tâm lạnh', note: 'Có làm lạnh để bảo vệ mẫu sinh học nhạy nhiệt.' },
      { name: 'Rôto góc cố định và rôto lắc ngang', note: 'Rôto góc tạo cặn ở thành nghiêng, rôto lắc ngang cho cặn ở đáy ống.' },
    ],
    alternatives: [
      'Để lắng tự nhiên rồi gạn hoặc lọc, khi không có máy ly tâm, đổi lại chậm hơn nhiều và kém hiệu quả với hạt mịn.',
      'Lọc qua phễu Buchner với giấy lọc khi kết tủa đủ lớn.',
    ],
    cautions: [
      'Cân bằng ống theo cặp đối xứng với khối lượng bằng nhau, vì lệch tải gây rung và có thể phá hỏng rôto.',
      'Luôn đóng nắp máy trước khi chạy, vì rôto tốc độ cao có thể văng mảnh nếu ống hoặc rôto vỡ.',
      'Không mở nắp khi rôto còn quay, và không dùng tay hãm, vì rôto đang quay gây chấn thương.',
      'Chỉ dùng ống chịu được lực ly tâm đã chọn, vì ống thủy tinh mỏng hoặc có vết nứt dễ vỡ.',
      'Nếu có ống vỡ hoặc rò, dừng máy, chờ khí dung lắng và làm sạch theo quy trình, vì mẫu có thể gây hại.',
    ],
    tips: [
      'Đánh dấu vị trí ống cắm để biết hướng cặn nằm sau khi quay ở rôto góc.',
    ],
    specs: [
      { label: 'Đơn vị lực', value: 'RCF (g), phụ thuộc cả tốc độ quay và bán kính rôto' },
      { label: 'Tốc độ ly tâm để bàn', value: 'Thường vài nghìn vòng/phút' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Ống nghiệm hoặc ống ly tâm chịu lực chứa mẫu.' },
      { id: 'balance', why: 'Cân hai ống đối nhau cho cùng khối lượng.' },
      { id: 'micropipette', why: 'Chuyển mẫu nhỏ vào ống ly tâm và hút phần nổi.' },
      { id: 'dropper', why: 'Gạn bỏ phần nổi bằng ống nhỏ giọt sau khi ly tâm.' },
    ],
  },

  'safety-goggles': {
    summary:
      'Kính bảo hộ là kính ôm kín quanh mắt, có lỗ thông khí gián tiếp, bảo vệ mắt khỏi giọt bắn hóa chất, mảnh vỡ và bụi trong phòng thí nghiệm.',
    uses: [
      'Bảo vệ mắt khi làm việc với dung dịch axit, bazơ và dung môi.',
      'Chống giọt bắn khi đun, pha loãng hoặc rót hóa chất.',
      'Bảo vệ mắt khi đập hoặc nghiền chất rắn và khi làm với thủy tinh vỡ.',
    ],
    howTo: [
      'Kiểm tra kính không nứt, trầy nặng hay ố mờ và dây còn đàn hồi.',
      'Đeo kính trước khi vào khu vực thí nghiệm, luồn dây qua đầu và chỉnh vừa khít.',
      'Đảm bảo gioăng kính ôm kín quanh mặt, không có khe hở, kể cả khi đeo kính cận bên trong nếu cần.',
      'Giữ kính trên mắt suốt thời gian làm thí nghiệm, kể cả khi quan sát.',
      'Sau khi dùng, rửa bằng nước xà phòng, lau khô và cất nơi sạch.',
    ],
    variants: [
      { name: 'Kính chống giọt bắn thông gián tiếp', note: 'Có lỗ che chắn, chặn giọt chất lỏng nhưng vẫn thoáng, dùng cho hóa chất lỏng.' },
      { name: 'Kính kín không thông khí', note: 'Chắn cả hơi và bụi mịn, dùng cho hóa chất nguy hiểm, nhưng dễ đọng sương.' },
      { name: 'Kính đeo ngoài kính cận', note: 'Rộng hơn để đeo cùng kính thuốc.' },
      { name: 'Tấm chắn mặt', note: 'Bảo vệ cả mặt, dùng thêm cùng kính, không thay thế kính.' },
    ],
    alternatives: [
      'Dùng tấm chắn mặt đeo cùng kính bảo hộ cho thao tác có nguy cơ cao như phản ứng mạnh hoặc áp suất.',
    ],
    cautions: [
      'Kính thường hoặc kính thuốc không phải là bảo hộ, vì không chắn giọt bắn từ bên cạnh và không chịu va đập.',
      'Không dùng kính xước nặng hoặc đã dính hóa chất, vì tầm nhìn kém và vật liệu có thể bị hư hại.',
      'Không đeo kính lên trán hoặc tháo khi người khác còn làm thí nghiệm, vì giọt bắn có thể đến từ mọi hướng.',
      'Kính áp tròng không thay thế kính bảo hộ, và hóa chất có thể đọng sau kính áp tròng nên cần xử lí nhanh khi bắn vào mắt.',
    ],
    tips: [
      'Dùng nước rửa kính chống sương hoặc chọn kính có lớp chống sương cho thí nghiệm kéo dài.',
    ],
    specs: [
      { label: 'Tiêu chuẩn thường gặp', value: 'ANSI Z87.1 hoặc EN 166, ghi trên kính' },
      { label: 'Vật liệu thấu kính', value: 'Polycarbonat chống va đập' },
    ],
    pairsWith: [
      { id: 'lab-coat', why: 'Cùng áo blouse tạo bộ bảo hộ cơ bản.' },
      { id: 'lab-gloves', why: 'Găng bảo vệ tay, kính bảo vệ mắt khi làm với hóa chất.' },
      { id: 'eyewash-station', why: 'Vòi rửa mắt dùng khi hóa chất vẫn bắn vào mắt dù đã đeo kính.' },
      { id: 'fume-hood', why: 'Làm việc trong tủ hút vẫn cần đeo kính.' },
    ],
  },

  'lab-coat': {
    summary:
      'Áo blouse là áo dài tay, thường bằng cotton hoặc hỗn hợp cotton polyester, che quần áo và da khỏi hóa chất, giọt bắn và vết bẩn trong phòng thí nghiệm.',
    uses: [
      'Bảo vệ quần áo và da khỏi giọt bắn hóa chất.',
      'Giữ cho mẫu sinh học và hóa chất không dính vào quần áo thường.',
      'Tạo lớp bảo vệ thêm khi làm việc gần lửa hoặc dụng cụ nóng.',
      'Phân biệt khu vực làm việc trong phòng thí nghiệm với bên ngoài.',
    ],
    howTo: [
      'Chọn áo vừa người, dài đến gần đầu gối và tay áo che hết cổ tay.',
      'Mặc áo, cài hết cúc từ cổ đến vạt.',
      'Mặc quần dài và giày kín mũi bên trong áo, buộc tóc dài.',
      'Cởi áo trước khi ra khỏi phòng thí nghiệm, không mặc đến nơi ăn uống hoặc văn phòng.',
      'Giặt riêng áo, không giặt chung với quần áo thường khi có nhiễm bẩn.',
    ],
    variants: [
      { name: 'Cotton', note: 'Thoáng, ít bắt lửa hơn sợi tổng hợp, phù hợp cho phòng hóa chung.' },
      { name: 'Cotton và polyester', note: 'Bền, nhanh khô, nhưng polyester có thể cháy chảy dính vào da nếu bắt lửa.' },
      { name: 'Áo chống cháy', note: 'Dùng khi làm với lửa lớn hoặc dung môi dễ cháy.' },
      { name: 'Áo dùng một lần', note: 'Dùng cho vi sinh hoặc làm sạch, bỏ sau khi dùng.' },
    ],
    alternatives: [
      'Dùng tạp dề chống hóa chất mặc ngoài áo blouse khi pha hoặc rót lượng lớn axit hoặc bazơ.',
    ],
    cautions: [
      'Cài kín cúc, vì giọt bắn rơi vào chỗ hở sẽ dính vào quần áo hoặc da.',
      'Không mặc đồ có sợi tổng hợp dễ cháy bên dưới khi làm việc với lửa, vì sợi nóng chảy dính vào da.',
      'Cởi ngay áo bị dính hóa chất, vì hóa chất thấm qua vải vào da.',
      'Không mang áo blouse ra ngoài, vì mang hóa chất hoặc vi sinh ra khu vực sạch.',
    ],
    tips: [
      'Gập tay áo vào trong khi bỏ áo ra, để mặt dính bẩn nằm bên trong.',
    ],
    specs: [
      { label: 'Vật liệu thường gặp', value: 'Cotton hoặc cotton và polyester' },
      { label: 'Chiều dài', value: 'Gần đầu gối, tay dài' },
    ],
    pairsWith: [
      { id: 'safety-goggles', why: 'Kính bảo hộ đi cùng áo cho bảo vệ mắt và thân.' },
      { id: 'lab-gloves', why: 'Găng bảo vệ tay, đeo trùm cổ tay áo.' },
      { id: 'fume-hood', why: 'Làm việc hóa chất bay hơi trong tủ hút khi đã mặc áo blouse.' },
    ],
  },

  'lab-gloves': {
    summary:
      'Găng tay bảo hộ là găng cao su nitrile, latex hoặc vật liệu khác, dùng để bảo vệ tay khỏi hóa chất, mẫu sinh học và bụi bẩn.',
    uses: [
      'Bảo vệ tay khi cầm hóa chất ăn mòn hoặc độc hại.',
      'Làm việc với mẫu sinh học, vi sinh và mổ mẫu.',
      'Tránh làm nhiễm bẩn mẫu hoặc dụng cụ sạch bằng tay.',
      'Xử lí dụng cụ bẩn hoặc chất thải thí nghiệm.',
    ],
    howTo: [
      'Chọn vật liệu găng theo hóa chất sử dụng, đối chiếu bảng tương thích của nhà sản xuất.',
      'Kiểm tra găng không rách, không có lỗ bằng cách nhìn và căng nhẹ.',
      'Đeo găng, trùm lên bờ tay áo blouse để hóa chất không chảy vào cổ tay.',
      'Thay găng ngay khi bị rách, dính hóa chất hoặc sau khi dùng xong.',
      'Tháo găng bằng cách lộn từ cổ tay, vứt vào thùng thích hợp, rồi rửa tay.',
    ],
    variants: [
      { name: 'Nitrile', note: 'Chọn mặc định cho đa số hóa chất và dung môi nhẹ, bền, ít gây dị ứng.' },
      { name: 'Latex', note: 'Mềm và nhạy tay, nhưng có thể gây dị ứng và kém chịu nhiều dung môi.' },
      { name: 'Neoprene hoặc butyl', note: 'Chịu axit đặc, bazơ và một số dung môi mà nitrile không chịu được.' },
      { name: 'Găng chịu nhiệt', note: 'Bảo vệ khi cầm vật nóng; găng nitrile và latex không bảo vệ khỏi nhiệt.' },
    ],
    alternatives: [
      'Dùng kẹp hoặc nhíp để tránh tiếp xúc trực tiếp khi chỉ cần gắp vật nhỏ.',
      'Đeo hai lớp găng khi làm với hóa chất độc, nhưng vẫn phải tra bảng tương thích.',
    ],
    cautions: [
      'Không có găng nào chịu được mọi hóa chất, vì dung môi như diclometan xuyên qua nitrile nhanh; hãy kiểm tra bảng tương thích.',
      'Găng nitrile và latex không bảo vệ khỏi nhiệt, vì chúng nóng chảy hoặc dính vào da.',
      'Tháo găng trước khi chạm vào tay nắm cửa, điện thoại hoặc bàn phím, vì găng có thể dính hóa chất mang ra khu vực sạch.',
      'Không dùng găng gần ngọn lửa, vì găng có thể cháy hoặc chảy.',
      'Không dùng lại găng dùng một lần, vì hóa chất có thể thấm qua vi lỗ.',
    ],
    tips: [
      'Thay găng định kì khi làm lâu với hóa chất, vì găng bị thấm dần theo thời gian.',
    ],
    specs: [
      { label: 'Độ dày găng nitrile dùng một lần', value: 'Khoảng 0,1 mm' },
      { label: 'Cỡ phổ biến', value: 'S, M, L, XL' },
    ],
    pairsWith: [
      { id: 'lab-coat', why: 'Áo blouse bảo vệ phần còn lại, găng trùm lên tay áo.' },
      { id: 'safety-goggles', why: 'Kính bảo vệ mắt cùng với găng bảo vệ tay.' },
      { id: 'fume-hood', why: 'Xử lí hóa chất độc trong tủ hút kèm theo găng.' },
      { id: 'dissecting-kit', why: 'Đeo găng khi mổ và xử lí mẫu vật.' },
    ],
  },

  'fume-hood': {
    summary:
      'Tủ hút khí độc là tủ có cửa kính trượt (sash), quạt hút không khí qua tủ ra ngoài, giữ hơi độc, bụi và khí cháy bên trong, tránh người làm việc hít phải.',
    uses: [
      'Làm việc với hóa chất bay hơi độc hoặc ăn mòn như axit đặc, brom, amoniac.',
      'Chạy phản ứng sinh khí độc, như khí clo, khí nitơ đioxit hoặc khí hiđro sunfua.',
      'Đun hoặc cô dung môi dễ bay hơi và dễ cháy.',
      'Thao tác với bột mịn độc hại để tránh hít phải.',
    ],
    howTo: [
      'Bật quạt và kiểm tra chỉ báo hướng gió hoặc lưu lượng hoạt động tốt trước khi làm việc.',
      'Đặt dụng cụ và hóa chất vào bên trong, cách mép cửa ít nhất khoảng 15 cm.',
      'Kéo cửa kính xuống mức thấp nhất có thể thao tác được, thường theo vạch đánh dấu của tủ.',
      'Thao tác qua khe cửa, đầu và mặt ở ngoài cửa kính, cửa kính nằm giữa mặt và phản ứng.',
      'Giữ thiết bị chiếm ít chỗ và tránh chặn khe hút phía sau.',
      'Sau khi xong, để quạt chạy thêm vài phút, đóng cửa kính và lau sạch bề mặt.',
    ],
    variants: [
      { name: 'Tủ hút thông thường', note: 'Hút không khí thoát ra ngoài qua ống dẫn, dùng phổ biến cho hóa chất bay hơi.' },
      { name: 'Tủ hút có lọc than hoạt tính', note: 'Không cần ống dẫn nhưng chỉ hợp một số hóa chất và phải thay lọc đúng lúc.' },
      { name: 'Tủ hút lưu lượng biến đổi', note: 'Điều chỉnh lưu lượng theo vị trí cửa, tiết kiệm năng lượng.' },
      { name: 'Tủ an toàn sinh học', note: 'Dùng cho vi sinh vật, khác tủ hút hóa chất; không thay thế cho nhau.' },
    ],
    alternatives: [
      'Dùng bẫy hấp thụ khí hoặc bình rửa khí ở đầu ra thiết bị khi phải làm ngoài tủ, nhưng chỉ cho lượng rất nhỏ và vẫn cần thông gió tốt.',
    ],
    cautions: [
      'Làm việc sâu ít nhất khoảng 15 cm trong tủ, vì gần mép cửa hơi độc dễ thoát ra do dòng khí xoáy.',
      'Giữ cửa kính thấp nhất có thể, vì cửa mở cao làm giảm tốc độ hút và tăng nguy cơ thoát khí.',
      'Không dùng tủ làm nơi cất giữ hóa chất hoặc chai lọ, vì chặn luồng khí và tăng nguy cơ cháy.',
      'Không đặt đầu vào trong tủ khi đang có phản ứng, vì hơi độc ở trong.',
      'Không dùng tủ khi quạt hỏng hoặc chỉ báo báo lỗi, vì tủ không còn giữ được hơi độc.',
    ],
    tips: [
      'Dán dải giấy nhẹ ở mép cửa để nhìn thấy luồng khí đang hút vào hay không.',
      'Nâng thiết bị lớn lên giá nhỏ cách mặt tủ vài cm để không khí đi qua phía dưới.',
    ],
    specs: [
      { label: 'Tốc độ hút qua mặt cửa', value: 'Thường khoảng 0,4 đến 0,6 m/s' },
      { label: 'Khoảng cách làm việc tối thiểu', value: 'Cách mép cửa ít nhất khoảng 15 cm' },
    ],
    pairsWith: [
      { id: 'safety-goggles', why: 'Vẫn cần đeo kính khi làm việc trong tủ.' },
      { id: 'lab-gloves', why: 'Bảo vệ tay khi thao tác trong tủ hút.' },
      { id: 'lab-coat', why: 'Áo blouse bảo vệ khi thao tác qua cửa tủ.' },
      { id: 'rotary-evaporator', why: 'Máy cô quay thường đặt trong tủ hút khi dùng dung môi độc.' },
    ],
  },

  'fire-extinguisher': {
    summary:
      'Bình chữa cháy là bình kim loại chứa chất chữa cháy nén áp, phun qua vòi để dập đám cháy nhỏ ở giai đoạn đầu.',
    uses: [
      'Dập đám cháy nhỏ từ dung môi hoặc chất lỏng dễ cháy trong phòng thí nghiệm.',
      'Dập cháy thiết bị điện đang có điện.',
      'Dập cháy chất rắn thông thường như giấy, gỗ và vải.',
    ],
    howTo: [
      'Hô báo cháy, bảo người xung quanh sơ tán, và chỉ chữa cháy khi đám cháy nhỏ và lối thoát ở sau lưng.',
      'Chọn bình đúng loại với đám cháy: CO₂ hoặc bột khô cho chất lỏng dễ cháy và điện.',
      'Giật chốt (Pull) an toàn trên tay cầm.',
      'Nhắm (Aim) vòi vào gốc ngọn lửa, không vào ngọn lửa.',
      'Bóp (Squeeze) tay cầm để phun.',
      'Quét (Sweep) vòi từ bên này sang bên kia ở gốc đám cháy, tiến từ từ đến khi lửa tắt, rồi theo dõi cháy lại.',
    ],
    variants: [
      { name: 'Bình CO₂', note: 'Không để lại cặn, dùng cho cháy điện và chất lỏng dễ cháy, hay ở phòng thí nghiệm.' },
      { name: 'Bình bột khô ABC', note: 'Dùng cho nhiều loại cháy, nhưng bột làm bẩn và ăn mòn thiết bị.' },
      { name: 'Bình nước', note: 'Chỉ dùng cho cháy chất rắn thông thường như gỗ, giấy, vải; không dùng cho cháy điện, dung môi hay kim loại hoạt động.' },
      { name: 'Bình bọt', note: 'Dùng cho cháy chất rắn và chất lỏng dễ cháy; không dùng cho thiết bị đang có điện.' },
      { name: 'Bình bột chuyên dụng cho kim loại (loại D)', note: 'Dùng riêng cho cháy kim loại hoạt động như natri, magiê.' },
    ],
    alternatives: [
      'Dùng chăn chữa cháy để trùm đám cháy nhỏ trên người hoặc trong cốc, bằng cách cắt nguồn oxi.',
      'Đậy nắp hoặc đĩa lên cốc đang cháy để dập, khi lửa chỉ ở miệng cốc nhỏ.',
    ],
    cautions: [
      'Không dùng nước lên dầu mỡ hoặc dung môi đang cháy, lên thiết bị điện đang có điện hoặc kim loại hoạt động, vì nước làm cháy lan, gây giật điện hoặc phản ứng bùng lên.',
      'Nếu đám cháy lớn, lan nhanh hoặc nhiều khói, hãy sơ tán và gọi cứu hỏa thay vì cố dập, vì bình chỉ đủ cho cháy nhỏ.',
      'Không đứng chặn lối ra, luôn giữ đường thoát phía sau lưng.',
      'Sau khi dùng, báo để nạp lại hoặc thay bình, dù chỉ dùng một ít, vì bình đã mất áp.',
      'Bình CO₂ rất lạnh ở loa phun, không cầm vào loa phun vì có thể gây bỏng lạnh.',
    ],
    tips: [
      'Biết trước vị trí và loại bình gần nơi làm việc, và kiểm tra đồng hồ áp suất nằm trong vùng xanh.',
    ],
    specs: [
      { label: 'Thời gian phun điển hình', value: 'Khoảng 10 đến 20 giây cho bình xách tay' },
      { label: 'Khoảng cách phun', value: 'Thường vài mét, theo hướng dẫn trên nhãn' },
    ],
    pairsWith: [
      { id: 'eyewash-station', why: 'Hai thiết bị ứng phó khẩn cấp thường bố trí cạnh nhau.' },
      { id: 'fume-hood', why: 'Dung môi dễ cháy thường dùng trong tủ hút, cần bình chữa cháy gần đó.' },
      { id: 'bunsen-burner', why: 'Nguồn lửa trần, nơi nguy cơ cháy cao.' },
      { id: 'alcohol-lamp', why: 'Đèn cồn có nguy cơ cháy khi đổ hoặc châm cồn.' },
    ],
  },

  'eyewash-station': {
    summary:
      'Vòi rửa mắt khẩn cấp là thiết bị cố định hoặc bình xách tay phun hai dòng nước nhẹ để rửa mắt ngay khi hóa chất bắn vào.',
    uses: [
      'Rửa mắt khi bị hóa chất như axit, bazơ hoặc dung môi bắn vào.',
      'Rửa mắt khi có bụi hoặc mảnh vật lạ nhỏ.',
      'Rửa khẩn cấp cả mặt trong trường hợp có sự cố hóa chất.',
    ],
    howTo: [
      'Đi nhanh đến vòi rửa mắt, bảo người khác dẫn nếu mắt không mở được.',
      'Bật vòi bằng cách đẩy cần hoặc mở nắp, để hai dòng nước tuôn ra.',
      'Đưa mặt vào dòng nước, dùng ngón tay giữ mi mắt mở rộng.',
      'Tháo kính áp tròng nếu có thể, và xoay tròng mắt qua mọi hướng để nước rửa khắp.',
      'Rửa liên tục ít nhất 15 phút, rồi đến cơ sở y tế dù cảm thấy đã ổn.',
      'Báo cho người phụ trách và mang theo tên hóa chất hoặc phiếu an toàn hóa chất.',
    ],
    variants: [
      { name: 'Vòi rửa mắt gắn tường hoặc đứng', note: 'Nối nước máy, dùng được ngay, loại phổ biến trong phòng thí nghiệm.' },
      { name: 'Vòi rửa mắt gắn vòi bồn', note: 'Ống mềm gắn vào vòi nước, rẻ nhưng cần đủ lưu lượng và hai tay có thể rảnh.' },
      { name: 'Bình rửa mắt xách tay', note: 'Chứa dung dịch vô trùng, cho nơi chưa có vòi cố định, dung tích nhỏ nên chỉ dùng tạm trên đường đến vòi chính.' },
      { name: 'Kết hợp vòi tắm khẩn cấp', note: 'Cho phép rửa cả cơ thể khi bị hóa chất đổ lên người.' },
    ],
    alternatives: [
      'Nếu không có vòi chuyên dụng, rửa mắt dưới vòi nước sạch với dòng nhẹ và nghiêng đầu, rồi đi cấp cứu ngay.',
    ],
    cautions: [
      'Rửa ít nhất 15 phút, vì hóa chất còn sót tiếp tục làm tổn thương mắt; không dừng sớm.',
      'Giữ mi mắt mở trong lúc rửa, vì phản xạ nhắm mắt khiến nước không rửa tới hóa chất.',
      'Không dùng dung dịch trung hòa hoặc thuốc nhỏ mắt thay cho nước, vì phản ứng sinh nhiệt có thể làm mắt tổn thương thêm.',
      'Sau khi rửa phải đi khám y tế, vì tổn thương mắt có thể xuất hiện muộn.',
      'Không đặt vật cản trước vòi rửa mắt, và kiểm tra hằng tuần để nước sạch, vì khi khẩn cấp không có thời gian dọn.',
    ],
    tips: [
      'Mở thử vòi định kì để xả nước đọng và kiểm tra dòng chảy bình thường.',
      'Ghi nhớ vị trí vòi từ chỗ ngồi của mình và tập đi đến đó nhắm mắt.',
    ],
    specs: [
      { label: 'Thời gian rửa tối thiểu', value: '15 phút' },
      { label: 'Khoảng cách đến vòi', value: 'Đến được trong khoảng 10 giây từ nơi làm việc' },
    ],
    pairsWith: [
      { id: 'safety-goggles', why: 'Kính bảo hộ giảm nguy cơ, vòi rửa mắt là lớp cuối khi vẫn bị bắn vào.' },
      { id: 'fire-extinguisher', why: 'Hai thiết bị khẩn cấp được bố trí gần nhau.' },
      { id: 'fume-hood', why: 'Làm việc hóa chất độc trong tủ hút cần có vòi rửa mắt gần.' },
      { id: 'lab-gloves', why: 'Bảo vệ tay trong khu vực có hóa chất nguy hiểm.' },
    ],
  },
};
