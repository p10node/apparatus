import type { ApparatusTexts } from '../../types.ts';

export const physics: ApparatusTexts = {
  'power-supply': {
    summary:
      'Nguồn điện một chiều có thể điều chỉnh hiệu điện thế đầu ra, cấp điện ổn định cho mạch điện thí nghiệm thay cho pin.',
    uses: [
      'Cấp hiệu điện thế thay đổi được để khảo sát định luật Ôm cho điện trở hoặc bóng đèn.',
      'Nạp và xả tụ điện qua điện trở để vẽ đường cong thời gian.',
      'Cấp dòng điện cho cuộn dây khi làm nam châm điện hoặc khảo sát từ trường.',
      'Cấp điện cho bình điện phân hoặc các điện cực trong thí nghiệm điện hóa nhỏ.',
    ],
    howTo: [
      'Đặt núm chỉnh điện áp về 0 V và tắt nguồn trước khi nối dây.',
      'Lắp mạch với công tắc mở, nối cực dương (+) tới chốt dương của mạch và cực âm (−) tới chốt âm.',
      'Nhờ giáo viên hoặc bạn cùng nhóm kiểm tra mạch, rồi mới bật nguồn.',
      'Đóng công tắc, tăng từ từ điện áp đến giá trị cần dùng và theo dõi ampe kế.',
      'Sau khi đo xong, đưa điện áp về 0 V, mở công tắc rồi mới tắt nguồn và tháo dây.',
    ],
    variants: [
      { name: 'Nguồn cố định 3–12 V', note: 'Có các nấc điện áp cố định, rẻ và bền, thích hợp cho thí nghiệm lớp học cơ bản.' },
      { name: 'Nguồn biến đổi liên tục', note: 'Có núm chỉnh điện áp và thường có giới hạn dòng, dùng khi cần khảo sát đường đặc trưng.' },
      { name: 'Nguồn xoay chiều hạ áp', note: 'Cho điện xoay chiều 6–12 V qua biến áp, dùng cho thí nghiệm cảm ứng điện từ và dao động ký.' },
    ],
    alternatives: [
      'Dùng pin hoặc đế pin khi cần dòng nhỏ, ổn định và không muốn nhiễu từ lưới điện.',
      'Dùng bộ pin ghép nối tiếp để có điện áp cao hơn, nhưng điện áp giảm dần khi pin cạn.',
    ],
    cautions: [
      'Không dùng điện lưới trực tiếp trong thí nghiệm của học sinh, chỉ dùng nguồn hạ áp an toàn khoảng 12–24 V trở xuống.',
      'Không nối trực tiếp hai cực nguồn bằng dây dẫn vì gây đoản mạch, nóng dây và hỏng nguồn.',
      'Nối đúng cực dương và âm khi mạch có ampe kế, vôn kế hoặc tụ điện phân cực, nếu sai có thể hỏng dụng cụ.',
      'Luôn đặt điện áp thấp trước rồi tăng dần, vì điện áp đột ngột cao có thể làm cháy bóng đèn hoặc điện trở.',
    ],
    tips: [
      'Chọn chế độ giới hạn dòng (nếu có) ở mức nhỏ khi thử mạch mới để bảo vệ linh kiện.',
      'Dùng dây đỏ cho cực dương và dây đen cho cực âm để dễ kiểm tra mạch bằng mắt.',
    ],
    specs: [
      { label: 'Điện áp ra điển hình', value: '0–12 V một chiều' },
      { label: 'Dòng ra cực đại điển hình', value: '1–3 A' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Mắc nối tiếp trong mạch để đo dòng điện do nguồn cung cấp.' },
      { id: 'voltmeter', why: 'Mắc song song để kiểm tra điện áp nguồn và điện áp trên từng phần tử.' },
      { id: 'switch', why: 'Đóng ngắt mạch an toàn, để mạch được kiểm tra trước khi có điện.' },
      { id: 'rheostat', why: 'Điều chỉnh dòng điện hoặc chia áp từ một nguồn cố định.' },
      { id: 'connecting-wire', why: 'Nối nguồn với các phần tử của mạch.' },
    ],
  },

  battery: {
    summary:
      'Pin đặt trong đế pin là nguồn điện một chiều nhỏ, di động, cho điện áp gần như không đổi khi dòng tải nhỏ.',
    uses: [
      'Cấp điện cho mạch đơn giản gồm bóng đèn, điện trở và công tắc.',
      'Cấp điện cho cuộn dây khi làm nam châm điện hoặc thử cảm ứng từ.',
      'Làm nguồn êm, ít nhiễu cho thí nghiệm nạp xả tụ điện.',
      'Làm nguồn điện cho thí nghiệm điện phân hoặc pin điện hóa tự chế.',
    ],
    howTo: [
      'Lắp pin vào đế đúng chiều, đối chiếu cực (+) và (−) in trên đế.',
      'Nối chốt dương (+) và chốt âm (−) của đế tới mạch bằng dây nối, với công tắc đang mở.',
      'Kiểm tra mạch rồi đóng công tắc để làm thí nghiệm.',
      'Mở công tắc ngay khi đọc xong số liệu để pin không bị hao.',
      'Tháo pin ra khỏi đế khi cất lâu ngày để tránh rỉ dịch.',
    ],
    variants: [
      { name: 'Pin 1,5 V (AA, D)', note: 'Pin khô thông dụng, ghép nối tiếp 2–4 pin để có 3–6 V.' },
      { name: 'Pin 9 V', note: 'Gọn, đủ điện áp cho nhiều mạch số, nhưng nội trở khá lớn nên dòng ra nhỏ.' },
      { name: 'Ắc quy chì 6 V hoặc 12 V', note: 'Cho dòng lớn và nạp lại được, nhưng nặng và có axit nên chỉ dùng có hướng dẫn.' },
    ],
    alternatives: [
      'Dùng nguồn điện một chiều khi cần điện áp điều chỉnh được hoặc dòng lớn hơn.',
      'Dùng pin sạc NiMH nếu thí nghiệm lặp lại nhiều lần, với điện áp danh định thấp hơn pin kiềm một chút.',
    ],
    cautions: [
      'Không nối trực tiếp hai cực pin bằng dây vì dòng đoản mạch lớn làm nóng dây và pin.',
      'Không trộn pin cũ với pin mới hoặc khác loại trong cùng một đế, vì pin yếu bị ép ngược và có thể rỉ.',
      'Không nạp lại pin khô thường và không đốt pin, vì có thể rò rỉ hoặc nổ.',
      'Không dùng pin đã phồng hoặc rỉ dịch, vì dịch pin ăn mòn da và đồng hồ đo.',
    ],
    tips: [
      'Đo điện áp pin khi có tải, vì điện áp lúc hở mạch cao hơn thực tế khi pin đã yếu.',
    ],
    specs: [
      { label: 'Điện áp danh định mỗi pin AA/D', value: '1,5 V' },
      { label: 'Điện áp pin vuông', value: '9 V' },
    ],
    pairsWith: [
      { id: 'switch', why: 'Đóng ngắt mạch để pin không bị xả khi không đo.' },
      { id: 'bulb', why: 'Tải đơn giản để quan sát dòng điện và độ sáng.' },
      { id: 'resistor', why: 'Hạn dòng và tạo mạch đo đơn giản theo định luật Ôm.' },
      { id: 'multimeter', why: 'Đo điện áp pin và dòng điện trong mạch.' },
    ],
  },

  ammeter: {
    summary:
      'Ampe kế là dụng cụ đo cường độ dòng điện, được mắc nối tiếp trong mạch và có điện trở trong rất nhỏ.',
    uses: [
      'Đo cường độ dòng điện qua điện trở hoặc bóng đèn để kiểm nghiệm định luật Ôm.',
      'Xác định đường đặc trưng vôn–ampe của bóng đèn sợi đốt hoặc điốt.',
      'Đo dòng nạp hoặc xả của tụ điện trong khoảng thời gian ngắn.',
      'Kiểm tra dòng trong các nhánh của mạch song song để nghiệm lại định luật nút.',
    ],
    howTo: [
      'Chọn thang đo lớn nhất rồi hiệu chỉnh kim về vạch 0 bằng vít chỉnh nếu kim lệch.',
      'Ngắt mạch tại điểm cần đo và mắc ampe kế nối tiếp vào chỗ đó.',
      'Nối chốt dương (+) về phía cực dương của nguồn, dòng điện đi vào chốt (+) và ra chốt (−).',
      'Kiểm tra mạch rồi đóng công tắc, sau đó giảm dần thang đo đến khi kim lệch quá nửa thang.',
      'Đọc số liệu với mắt nhìn vuông góc mặt số, dùng gương dưới kim để tránh sai số thị sai.',
    ],
    variants: [
      { name: 'Ampe kế kim (cơ điện)', note: 'Rẻ, bền, đọc trực tiếp trên mặt số và thường có nhiều thang như 0,6 A và 3 A.' },
      { name: 'Miliampe kế', note: 'Thang từ vài miliampe đến vài trăm miliampe, dùng cho mạch nhỏ.' },
      { name: 'Ampe kế hiện số', note: 'Hiển thị số, độ phân giải cao, cần nguồn nuôi riêng hoặc pin.' },
    ],
    alternatives: [
      'Dùng đồng hồ vạn năng ở chế độ đo dòng khi không có ampe kế riêng, nhớ chuyển que đo sang ổ A.',
      'Đo hiệu điện thế trên một điện trở mẫu đã biết rồi tính dòng bằng I = U/R, tránh phải cắt mạch.',
    ],
    cautions: [
      'Không mắc ampe kế song song hoặc trực tiếp lên hai cực nguồn, vì điện trở rất nhỏ gây đoản mạch và cháy.',
      'Mắc đúng cực: dòng vào chốt (+), nếu ngược kim bị đập về phía âm và có thể cong.',
      'Luôn bắt đầu từ thang lớn nhất, vì dòng vượt thang làm cháy cuộn dây hoặc hỏng kim.',
      'Không dùng ampe kế một chiều trong mạch xoay chiều, vì kim chỉ dao động quanh 0 và dễ hỏng.',
    ],
    tips: [
      'Chọn thang sao cho kim lệch khoảng hai phần ba thang để sai số tương đối nhỏ nhất.',
      'Ghi cả giá trị của một độ chia nhỏ nhất để suy ra sai số dụng cụ.',
    ],
    specs: [
      { label: 'Thang đo phổ biến', value: '0–0,6 A và 0–3 A' },
      { label: 'Cấp chính xác thường gặp', value: '1,5 hoặc 2,5' },
    ],
    pairsWith: [
      { id: 'voltmeter', why: 'Đo đồng thời U và I để tính điện trở hoặc công suất.' },
      { id: 'power-supply', why: 'Nguồn có thể điều chỉnh để thay đổi dòng cần đo.' },
      { id: 'resistor', why: 'Phần tử có dòng cần đo trong bài kiểm nghiệm định luật Ôm.' },
      { id: 'rheostat', why: 'Điều chỉnh dòng để lấy nhiều điểm đo.' },
      { id: 'switch', why: 'Giữ mạch hở cho đến khi đã kiểm tra xong.' },
    ],
  },

  voltmeter: {
    summary:
      'Vôn kế là dụng cụ đo hiệu điện thế giữa hai điểm, được mắc song song với phần tử cần đo và có điện trở trong rất lớn.',
    uses: [
      'Đo hiệu điện thế hai đầu điện trở, bóng đèn hoặc cuộn dây.',
      'Đo suất điện động của pin hoặc nguồn khi hở mạch.',
      'Xây dựng đường đặc trưng vôn–ampe cùng với ampe kế.',
      'Theo dõi điện áp trên tụ điện khi nạp hoặc xả.',
    ],
    howTo: [
      'Chọn thang đo lớn nhất, kiểm tra và chỉnh kim về vạch 0 nếu cần.',
      'Mắc vôn kế song song với phần tử cần đo, không cắt mạch.',
      'Nối chốt dương (+) về phía điểm có điện thế cao hơn và chốt âm (−) về phía điểm thấp hơn.',
      'Đóng công tắc, giảm dần thang đo đến khi kim lệch quá nửa thang.',
      'Đọc số với mắt nhìn vuông góc mặt số rồi ghi cả đơn vị.',
    ],
    variants: [
      { name: 'Vôn kế một chiều (kim)', note: 'Thang phổ biến 0–3 V, 0–15 V, đọc trực tiếp và cần chú ý cực.' },
      { name: 'Vôn kế xoay chiều', note: 'Đo giá trị hiệu dụng của điện áp xoay chiều, không phân cực.' },
      { name: 'Vôn kế hiện số', note: 'Điện trở trong rất lớn (thường 10 MΩ), ít ảnh hưởng mạch đo.' },
    ],
    alternatives: [
      'Dùng đồng hồ vạn năng ở chế độ đo điện áp, chọn đúng loại một chiều hay xoay chiều.',
      'Dùng dao động ký để đo điện áp khi tín hiệu biến thiên nhanh hoặc cần xem dạng sóng.',
    ],
    cautions: [
      'Không mắc vôn kế nối tiếp trong mạch, vì điện trở rất lớn làm dòng gần bằng 0 và số chỉ sai.',
      'Mắc đúng cực dương và âm, nếu ngược kim bị đập về phía âm và có thể cong.',
      'Bắt đầu từ thang lớn nhất, vì điện áp vượt thang làm hỏng cơ cấu đo.',
      'Không dùng vôn kế một chiều để đo điện xoay chiều và ngược lại, vì số chỉ sai và có thể hỏng dụng cụ.',
    ],
    tips: [
      'Khi đo mạch có điện trở lớn, dùng vôn kế có điện trở trong lớn hơn nhiều để sai số do mắc song song nhỏ.',
    ],
    specs: [
      { label: 'Thang đo phổ biến', value: '0–3 V và 0–15 V' },
      { label: 'Điện trở trong vôn kế hiện số', value: 'thường 10 MΩ' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Đo cùng lúc U và I để tính điện trở.' },
      { id: 'resistor', why: 'Phần tử có điện áp hai đầu cần đo.' },
      { id: 'power-supply', why: 'Cung cấp điện áp thay đổi để khảo sát.' },
      { id: 'bulb', why: 'Đo điện áp trên bóng đèn để vẽ đường đặc trưng.' },
    ],
  },

  galvanometer: {
    summary:
      'Điện kế là dụng cụ rất nhạy để phát hiện dòng điện hoặc hiệu điện thế rất nhỏ, thường có vạch 0 ở giữa để biết chiều dòng.',
    uses: [
      'Phát hiện dòng điện cảm ứng khi đưa nam châm vào hoặc ra khỏi cuộn dây.',
      'Xác định chiều của dòng điện cảm ứng và kiểm nghiệm định luật Lenz.',
      'Làm chỉ thị cân bằng (chỉ số 0) trong cầu Wheatstone.',
      'Phát hiện dòng nhỏ từ pin điện hóa tự chế hoặc cặp nhiệt điện.',
    ],
    howTo: [
      'Đặt điện kế nằm ngang, chỉnh kim về vạch 0 giữa mặt số nếu lệch.',
      'Mắc điện kế nối tiếp vào mạch, thường kèm một điện trở bảo vệ lớn cho an toàn.',
      'Khi mạch mới lắp, giữ điện trở bảo vệ ở giá trị lớn, sau đó giảm dần để tăng độ nhạy.',
      'Quan sát chiều lệch kim: lệch về phía chốt nào cho biết chiều dòng điện đi vào chốt đó.',
      'Đọc số khi kim đã ổn định, nhìn vuông góc mặt số.',
    ],
    variants: [
      { name: 'Điện kế khung quay', note: 'Vạch 0 ở giữa, độ nhạy cỡ vài chục microampe, dùng chủ yếu trong thí nghiệm cảm ứng.' },
      { name: 'Điện kế chứng minh', note: 'Mặt số lớn, nhìn được từ xa, dùng khi giảng bài cho cả lớp.' },
      { name: 'Microampe kế', note: 'Có vạch 0 ở đầu thang, dùng để đo dòng nhỏ có giá trị định lượng.' },
    ],
    alternatives: [
      'Dùng đồng hồ vạn năng ở thang microampe hoặc milivôn nếu không có điện kế nhạy.',
      'Dùng dao động ký hoặc cảm biến điện áp ghép máy tính để quan sát tín hiệu cảm ứng rất ngắn.',
    ],
    cautions: [
      'Không nối trực tiếp điện kế vào nguồn như pin, vì dòng lớn làm cháy cuộn dây hoặc làm cong kim.',
      'Luôn dùng điện trở bảo vệ khi thử mạch mới, vì độ nhạy rất cao và dòng nhỏ cũng có thể làm kim lệch hết thang.',
      'Tránh va đập hoặc rung mạnh, vì cơ cấu khung quay và dây treo dễ hỏng.',
      'Để xa nam châm mạnh khi không dùng, vì từ trường ngoài làm lệch kim và sai điểm 0.',
    ],
    tips: [
      'Di chuyển nam châm nhanh hơn thì dòng cảm ứng lớn hơn, kim lệch rõ hơn.',
      'Ghi nhận kim lệch trái hay phải trước khi đảo cực để so sánh chiều dòng.',
    ],
    specs: [
      { label: 'Vạch 0', value: 'ở giữa mặt số (loại thường dùng cho cảm ứng)' },
    ],
    pairsWith: [
      { id: 'coil', why: 'Nối với cuộn dây để phát hiện dòng cảm ứng sinh ra.' },
      { id: 'bar-magnet', why: 'Đưa vào hoặc ra khỏi cuộn dây để tạo suất điện động cảm ứng.' },
      { id: 'resistor', why: 'Điện trở bảo vệ mắc nối tiếp để tránh dòng quá lớn.' },
      { id: 'connecting-wire', why: 'Nối điện kế với cuộn dây và mạch đo.' },
    ],
  },

  multimeter: {
    summary:
      'Đồng hồ vạn năng là dụng cụ đo đa năng, đo được điện áp, dòng điện và điện trở, thường có thêm chế độ thông mạch.',
    uses: [
      'Đo điện áp một chiều hoặc xoay chiều trên các phần tử của mạch.',
      'Đo cường độ dòng điện trong mạch nối tiếp ở các thang nhỏ.',
      'Đo điện trở của điện trở, dây dẫn hoặc cuộn dây khi đã ngắt khỏi mạch.',
      'Kiểm tra thông mạch của dây nối, cầu chì và công tắc.',
    ],
    howTo: [
      'Cắm que đen vào ổ COM và que đỏ vào ổ V/Ω (hoặc ổ A khi đo dòng).',
      'Xoay núm chọn đúng đại lượng (V một chiều, V xoay chiều, A, Ω) và chọn thang lớn nhất nếu đồng hồ không tự chọn.',
      'Đo điện áp thì mắc song song với phần tử, đo dòng thì ngắt mạch và mắc nối tiếp qua ổ A.',
      'Đọc số khi ổn định rồi giảm thang đo đến khi có độ phân giải tốt nhất.',
      'Sau khi đo dòng, chuyển que đỏ về ổ V/Ω và đặt núm về thang điện áp hoặc OFF.',
    ],
    variants: [
      { name: 'Đồng hồ hiện số (DMM)', note: 'Hiển thị số, độ chính xác cao, điện trở trong lớn khi đo điện áp, phổ biến nhất hiện nay.' },
      { name: 'Đồng hồ kim (VOM)', note: 'Quan sát được xu hướng thay đổi bằng kim, nhưng điện trở trong thấp hơn và đọc kém chính xác hơn.' },
      { name: 'Loại tự chọn thang', note: 'Tự chọn thang đo, tiện cho người mới và giảm lỗi quá thang.' },
    ],
    alternatives: [
      'Dùng ampe kế và vôn kế riêng khi cần đo đồng thời dòng và điện áp.',
      'Dùng dao động ký khi cần xem dạng sóng hoặc tần số thay vì chỉ giá trị trung bình.',
    ],
    cautions: [
      'Không đo điện trở khi mạch đang có điện, vì nguồn ngoài làm sai kết quả và có thể hỏng đồng hồ.',
      'Không mắc que đo ở ổ A vào hai đầu nguồn hoặc song song với phần tử, vì tạo đoản mạch và cháy cầu chì.',
      'Chuyển que đo về ổ V/Ω sau khi đo dòng, nếu quên thì lần đo điện áp sau sẽ gây đoản mạch.',
      'Không đo điện áp vượt giá trị tối đa ghi trên đồng hồ và không đo điện lưới nếu không được hướng dẫn.',
    ],
    tips: [
      'Chạm hai que vào nhau ở thang điện trở để kiểm tra đồng hồ và dây que trước khi đo.',
      'Khi đo điện trở nhỏ, trừ điện trở của dây que đo đã đo ở bước trên.',
    ],
    specs: [
      { label: 'Điện trở trong ở thang V (hiện số)', value: 'thường 10 MΩ' },
      { label: 'Số chữ số hiển thị phổ biến', value: '3½ chữ số' },
    ],
    pairsWith: [
      { id: 'resistor', why: 'Kiểm tra giá trị điện trở khi tháo khỏi mạch.' },
      { id: 'power-supply', why: 'Đo điện áp đầu ra và dòng tiêu thụ của mạch.' },
      { id: 'connecting-wire', why: 'Kiểm tra thông mạch của dây dẫn.' },
      { id: 'battery', why: 'Đo điện áp hở mạch và điện áp khi có tải để đánh giá pin.' },
      { id: 'capacitor', why: 'Theo dõi điện áp trên tụ khi nạp và xả.' },
    ],
  },

  resistor: {
    summary:
      'Điện trở là linh kiện có giá trị điện trở xác định, dùng để hạn chế dòng điện, chia điện áp hoặc làm tải trong mạch.',
    uses: [
      'Khảo sát định luật Ôm U = I·R với giá trị R đã biết.',
      'Hạn chế dòng điện qua bóng đèn LED hoặc điện kế.',
      'Làm điện trở mẫu để xác định dòng điện từ hiệu điện thế.',
      'Ghép nối tiếp và song song để kiểm nghiệm công thức điện trở tương đương.',
    ],
    howTo: [
      'Đọc giá trị điện trở theo vạch màu hoặc nhãn ghi trên thân, và kiểm tra lại bằng đồng hồ vạn năng khi đã tháo khỏi mạch.',
      'Mắc điện trở vào mạch bằng dây nối với công tắc mở.',
      'Chọn công suất danh định của điện trở lớn hơn công suất tiêu thụ P = I²R.',
      'Đóng công tắc, đo điện áp song song và dòng nối tiếp, rồi tính R = U/I để kiểm chứng.',
    ],
    variants: [
      { name: 'Điện trở than 1/4 W', note: 'Nhỏ, rẻ, dùng cho mạch dòng bé, dung sai thường ±5 %.' },
      { name: 'Điện trở dây quấn công suất', note: 'Chịu được công suất lớn như 5–10 W, nóng khi hoạt động.' },
      { name: 'Hộp điện trở', note: 'Có nhiều giá trị chọn bằng chốt cắm, thuận tiện khi khảo sát nhiều giá trị R.' },
    ],
    alternatives: [
      'Dùng biến trở đặt ở một giá trị cố định khi không có điện trở đúng giá trị, đo lại giá trị bằng đồng hồ vạn năng.',
      'Ghép nối tiếp hoặc song song các điện trở sẵn có để tạo giá trị cần dùng.',
    ],
    cautions: [
      'Không để dòng gây công suất vượt mức danh định, vì điện trở nóng, đổi màu hoặc cháy.',
      'Không chạm vào điện trở khi vừa chạy dòng lớn, vì thân có thể rất nóng.',
      'Không đo điện trở khi linh kiện còn nằm trong mạch có điện, vì kết quả bị sai.',
      'Điện trở thay đổi theo nhiệt độ, nên đọc kết quả ngay sau khi bật để giảm sai số do nóng lên.',
    ],
    tips: [
      'Nhớ thứ tự vạch màu đen, nâu, đỏ, cam, vàng, lục, lam, tím, xám, trắng tương ứng 0 đến 9.',
    ],
    specs: [
      { label: 'Công suất danh định thường gặp', value: '1/4 W, 1/2 W, 1 W' },
      { label: 'Dung sai thường gặp', value: '±5 % hoặc ±1 %' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Đo dòng chạy qua điện trở.' },
      { id: 'voltmeter', why: 'Đo điện áp hai đầu điện trở.' },
      { id: 'power-supply', why: 'Cấp điện áp thay đổi để khảo sát U theo I.' },
      { id: 'capacitor', why: 'Tạo mạch RC với hằng số thời gian τ = RC.' },
    ],
  },

  rheostat: {
    summary:
      'Biến trở con chạy có điện trở thay đổi được nhờ dịch chuyển con chạy C trên cuộn dây, dùng để điều chỉnh dòng điện hoặc chia điện áp.',
    uses: [
      'Điều chỉnh dòng điện trong mạch để lấy nhiều điểm đo.',
      'Làm biến trở trong mạch khảo sát công suất của bóng đèn.',
      'Chia điện áp (chiết áp) để cấp điện áp thay đổi từ 0 tới giá trị nguồn.',
      'Điều chỉnh độ sáng đèn hoặc tốc độ động cơ nhỏ trong thí nghiệm.',
    ],
    howTo: [
      'Đọc giá trị điện trở toàn phần và dòng điện định mức ghi trên biến trở.',
      'Để làm điện trở biến đổi, nối một đầu cuộn dây và con chạy C vào mạch, ví dụ chốt A và chốt C.',
      'Để chia áp, nối hai đầu cuộn dây A và B vào hai cực nguồn, lấy điện áp ra giữa một đầu và con chạy C.',
      'Trước khi đóng công tắc, đặt con chạy ở vị trí có điện trở lớn nhất (với mắc nối tiếp) hoặc điện áp ra bằng 0 (với chia áp).',
      'Đóng công tắc và dịch con chạy từ từ, theo dõi ampe kế để không vượt dòng định mức.',
    ],
    variants: [
      { name: 'Biến trở con chạy dây quấn', note: 'Chịu dòng lớn cỡ 1–5 A, điện trở từ vài ôm đến vài trăm ôm, dùng nhiều trong thí nghiệm.' },
      { name: 'Biến trở than (chiết áp)', note: 'Nhỏ, dùng cho dòng bé như mạch điện tử, thường xoay tròn.' },
      { name: 'Hộp điện trở thập phân', note: 'Chọn giá trị chính xác bằng núm nhưng không thay đổi liên tục.' },
    ],
    alternatives: [
      'Dùng hộp điện trở khi cần giá trị chính xác và lặp lại được.',
      'Dùng nguồn điện biến đổi được khi chỉ cần thay đổi điện áp mà không cần chia áp.',
    ],
    cautions: [
      'Không để dòng vượt định mức ghi trên biến trở, vì cuộn dây nóng và có thể cháy lớp cách điện.',
      'Không nối cả hai chốt cố định A và B vào mạch như biến trở nếu không dùng con chạy, vì điện trở không đổi.',
      'Trước khi bật, đặt điện trở lớn nhất để tránh dòng quá lớn lúc đầu.',
      'Nối con chạy chỉ vào một đầu cuộn dây ở chế độ biến trở, vì nối con chạy và đầu kia cùng lúc gây ngắn mạch một phần cuộn.',
    ],
    tips: [
      'Thử dịch con chạy khi chưa có điện và dùng đồng hồ vạn năng để chắc chắn bạn nối đúng chiều tăng giảm.',
      'Dùng một biến trở thô và một biến trở tinh mắc nối tiếp để chỉnh dòng chính xác hơn.',
    ],
    specs: [
      { label: 'Điện trở toàn phần thường gặp', value: '10 Ω, 20 Ω, 50 Ω, 100 Ω' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Theo dõi dòng điện khi dịch chuyển con chạy.' },
      { id: 'voltmeter', why: 'Đo điện áp ra khi dùng làm chia áp.' },
      { id: 'power-supply', why: 'Nguồn được điều chỉnh dòng hoặc áp qua biến trở.' },
      { id: 'bulb', why: 'Điều chỉnh độ sáng và quan sát công suất đèn.' },
      { id: 'switch', why: 'Đóng mạch sau khi đã đặt biến trở ở vị trí an toàn.' },
    ],
  },

  switch: {
    summary:
      'Công tắc là dụng cụ đóng hoặc mở mạch điện để cho dòng điện chạy hoặc ngắt dòng điện khi cần.',
    uses: [
      'Đóng ngắt mạch để mạch chỉ có điện khi đã kiểm tra xong.',
      'Điều khiển nhanh dòng điện khi thí nghiệm nạp xả tụ điện hoặc đóng ngắt cuộn dây.',
      'Đóng ngắt từng nhánh trong mạch song song để so sánh số chỉ ampe kế.',
      'Ngắt nguồn ngay khi có sự cố trong khi làm thí nghiệm.',
    ],
    howTo: [
      'Kiểm tra công tắc ở vị trí mở trước khi nối vào mạch.',
      'Mắc công tắc nối tiếp với nguồn và phần còn lại của mạch, thường ngay gần cực dương của nguồn.',
      'Sau khi nhóm đã kiểm tra mạch, đóng công tắc để có dòng điện.',
      'Đọc số liệu nhanh rồi mở công tắc để tránh nóng dây hoặc hao pin.',
    ],
    variants: [
      { name: 'Công tắc đơn (SPST)', note: 'Hai cọc đấu, chỉ đóng hoặc ngắt một đường điện, thông dụng nhất.' },
      { name: 'Công tắc đảo chiều (SPDT)', note: 'Ba cọc đấu, chuyển dòng giữa hai nhánh, dùng cho thí nghiệm nạp xả tụ.' },
      { name: 'Nút nhấn', note: 'Chỉ đóng khi giữ tay, tiện cho đo nhanh để tránh nóng linh kiện.' },
    ],
    alternatives: [
      'Rút một đầu dây nối ra khỏi chốt để ngắt mạch khi không có công tắc, nhưng phải tắt nguồn trước.',
      'Dùng khóa K có sẵn trên bộ nguồn nếu bộ nguồn đã tích hợp công tắc.',
    ],
    cautions: [
      'Không dùng công tắc học sinh cho điện lưới, vì không đủ cách điện và có thể gây giật.',
      'Không để công tắc đóng lâu khi mạch có dòng lớn, vì tiếp điểm và dây nóng lên.',
      'Chọn công tắc có dòng định mức lớn hơn dòng trong mạch, nếu không tiếp điểm bị cháy.',
      'Luôn mở công tắc khi lắp hoặc sửa mạch, vì mạch có điện có thể gây đoản mạch tình cờ.',
    ],
    tips: [
      'Mắc công tắc ở dây dương để khi mở thì toàn bộ mạch không còn nối với cực dương.',
    ],
    specs: [
      { label: 'Điện áp học sinh dùng thường gặp', value: 'đến 24 V' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Đóng ngắt dòng từ nguồn một cách có kiểm soát.' },
      { id: 'battery', why: 'Ngắt mạch khi không đo để tiết kiệm pin.' },
      { id: 'bulb', why: 'Bật tắt đèn để quan sát hiệu ứng của mạch.' },
      { id: 'capacitor', why: 'Chọn nạp hoặc xả tụ bằng công tắc đảo chiều.' },
      { id: 'connecting-wire', why: 'Nối công tắc với các phần tử khác.' },
    ],
  },

  bulb: {
    summary:
      'Bóng đèn sợi đốt nhỏ gắn trên đui là tải trực quan trong mạch điện, vừa chỉ báo có dòng điện vừa có điện trở thay đổi theo nhiệt độ.',
    uses: [
      'Quan sát dòng điện chạy trong mạch kín qua độ sáng của đèn.',
      'So sánh độ sáng khi mắc đèn nối tiếp và song song.',
      'Vẽ đường đặc trưng vôn–ampe của dây tóc, không tuyến tính do nóng lên.',
      'Khảo sát công suất P = U·I và hiệu suất của đèn sợi đốt.',
    ],
    howTo: [
      'Đọc giá trị định mức in trên bóng, ví dụ 6 V – 3 W, và chọn nguồn không vượt quá định mức.',
      'Vặn bóng vào đui chắc chắn, rồi nối hai cọc của đui vào mạch với công tắc mở.',
      'Đặt nguồn ở điện áp thấp rồi đóng công tắc.',
      'Tăng dần điện áp đến giá trị cần dùng và ghi lại U và I tại mỗi điểm.',
    ],
    variants: [
      { name: 'Bóng 2,5 V – 0,3 A', note: 'Dùng với pin, mạch dòng nhỏ, độ sáng yếu nhưng đủ nhìn.' },
      { name: 'Bóng 6 V – 3 W', note: 'Dùng với nguồn học sinh, độ sáng rõ, đồ thị vôn–ampe dễ khảo sát.' },
      { name: 'Bóng 12 V – 21 W', note: 'Công suất lớn hơn, dùng làm tải hoặc nguồn sáng, nóng nhiều nên cần cẩn thận.' },
    ],
    alternatives: [
      'Dùng đèn LED với điện trở hạn dòng khi muốn tải tiết kiệm điện và nguội hơn.',
      'Dùng điện trở làm tải khi chỉ cần quan hệ tuyến tính mà không cần đèn sáng.',
    ],
    cautions: [
      'Không cấp điện áp vượt định mức, vì dây tóc nóng sáng quá mức và đứt.',
      'Không chạm vào bóng sau khi đã sáng một lúc, vì thủy tinh và đui rất nóng.',
      'Điện trở dây tóc khi nguội nhỏ hơn nhiều so với khi sáng, nên dòng khởi động lớn hơn dòng ổn định.',
      'Không tự ý thay bóng khi mạch còn nguồn, vì có thể chạm cọc đấu và gây đoản mạch.',
    ],
    tips: [
      'Tăng điện áp từ từ và đợi vài giây tại mỗi điểm đo để nhiệt độ dây tóc ổn định.',
    ],
    specs: [
      { label: 'Định mức phổ biến', value: '6 V – 3 W' },
      { label: 'Định mức nguồn pin', value: '2,5 V – 0,3 A' },
    ],
    pairsWith: [
      { id: 'ammeter', why: 'Đo dòng qua đèn để khảo sát công suất.' },
      { id: 'voltmeter', why: 'Đo điện áp hai đầu đèn.' },
      { id: 'rheostat', why: 'Điều chỉnh độ sáng và điểm làm việc.' },
      { id: 'power-supply', why: 'Cấp điện áp thay đổi để vẽ đồ thị.' },
      { id: 'switch', why: 'Bật tắt đèn khi đã kiểm tra mạch.' },
    ],
  },

  capacitor: {
    summary:
      'Tụ điện là linh kiện tích trữ điện tích và năng lượng điện trường giữa hai bản cực, đặc trưng bởi điện dung C.',
    uses: [
      'Khảo sát quá trình nạp và xả của tụ qua điện trở và đo hằng số thời gian τ = RC.',
      'Làm bộ lọc hoặc chặn dòng một chiều trong mạch xoay chiều.',
      'Cùng cuộn dây tạo mạch dao động LC cho thí nghiệm điện xoay chiều.',
      'Làm nguồn xung ngắn, ví dụ đèn chớp, khi nạp năng lượng rồi xả nhanh.',
    ],
    howTo: [
      'Đọc điện dung và điện áp định mức trên thân tụ, chọn nguồn thấp hơn định mức.',
      'Với tụ điện phân, xác định chân dương (+) và chân âm (−) rồi nối đúng cực vào mạch.',
      'Nạp tụ qua điện trở bằng công tắc, đo điện áp trên tụ theo thời gian.',
      'Xả tụ qua điện trở sau mỗi lần dùng, rồi mới tháo tụ ra khỏi mạch.',
    ],
    variants: [
      { name: 'Tụ điện phân', note: 'Điện dung lớn từ μF đến mF, có phân cực nên phải nối đúng cực dương và âm.' },
      { name: 'Tụ gốm', note: 'Điện dung nhỏ cỡ pF đến vài trăm nF, không phân cực, dùng cho mạch tần số cao.' },
      { name: 'Tụ màng', note: 'Điện dung vài nF đến vài μF, không phân cực, ổn định tốt.' },
    ],
    alternatives: [
      'Dùng siêu tụ khi cần điện dung rất lớn cho thí nghiệm xả chậm, với điện áp định mức thấp cỡ 2,7 V.',
      'Dùng cảm biến điện dung hoặc bộ ghi dữ liệu để vẽ đồ thị nạp xả thay cho đọc tay.',
    ],
    cautions: [
      'Tụ điện phân nối ngược cực có thể nóng, phồng hoặc nổ, nên luôn kiểm tra cực trước khi bật nguồn.',
      'Không vượt điện áp định mức ghi trên tụ, vì lớp điện môi bị đánh thủng.',
      'Xả tụ qua điện trở trước khi chạm hoặc tháo, vì tụ vẫn tích điện sau khi cắt nguồn.',
      'Không nối trực tiếp hai chân tụ đã nạp bằng dây kim loại, vì dòng xả tức thời lớn gây tia lửa và hỏng tụ.',
    ],
    tips: [
      'Dùng tụ có điện dung lớn và điện trở lớn để quá trình nạp xả đủ chậm cho đo bằng đồng hồ bấm giây.',
    ],
    specs: [
      { label: 'Điện dung thường dùng trong thí nghiệm', value: '100 μF đến 4700 μF' },
      { label: 'Điện áp định mức thường gặp', value: '10 V, 16 V, 25 V' },
    ],
    pairsWith: [
      { id: 'resistor', why: 'Tạo mạch RC và đặt hằng số thời gian nạp xả.' },
      { id: 'voltmeter', why: 'Theo dõi điện áp trên tụ khi nạp và xả.' },
      { id: 'power-supply', why: 'Cấp điện áp nạp cho tụ.' },
      { id: 'switch', why: 'Chuyển giữa nạp và xả.' },
      { id: 'coil', why: 'Kết hợp với cuộn dây thành mạch dao động LC.' },
    ],
  },

  coil: {
    summary:
      'Cuộn dây gồm nhiều vòng dây đồng quấn liền, tạo từ trường khi có dòng điện và sinh suất điện động khi từ thông biến thiên.',
    uses: [
      'Khảo sát cảm ứng điện từ khi đưa nam châm vào hoặc ra khỏi cuộn.',
      'Tạo từ trường đều trong ống dây có dòng điện để vẽ đường sức bằng la bàn.',
      'Làm nam châm điện bằng cách đặt lõi sắt non vào trong cuộn.',
      'Làm cuộn sơ cấp và thứ cấp trong thí nghiệm máy biến áp.',
    ],
    howTo: [
      'Đọc số vòng dây và dòng định mức ghi trên cuộn.',
      'Nối hai đầu cuộn vào mạch bằng dây nối qua công tắc đang mở.',
      'Để khảo sát cảm ứng, nối cuộn với điện kế rồi đưa nam châm vào hoặc ra khỏi cuộn với tốc độ khác nhau.',
      'Để tạo từ trường, cho dòng điện nhỏ chạy qua cuộn và đặt la bàn gần cuộn để quan sát chiều từ trường.',
    ],
    variants: [
      { name: 'Cuộn 300, 600, 1200 vòng', note: 'Bộ cuộn có số vòng khác nhau, dùng cho máy biến áp và khảo sát tỉ lệ số vòng.' },
      { name: 'Cuộn có lõi sắt chữ U', note: 'Lõi sắt từ tăng cường từ trường và dẫn từ thông giữa hai cuộn.' },
      { name: 'Ống dây dài (solenoid)', note: 'Số vòng nhiều trên chiều dài lớn, từ trường bên trong gần đều.' },
    ],
    alternatives: [
      'Dùng nam châm vĩnh cửu thay cuộn khi chỉ cần từ trường tĩnh, không cần bật tắt.',
      'Tự quấn dây đồng có men cách điện quanh ống nhựa nếu thiếu cuộn có sẵn.',
    ],
    cautions: [
      'Không cho dòng vượt định mức, vì cuộn nóng nhanh và cháy lớp men cách điện.',
      'Không mở công tắc đột ngột khi dòng lớn, vì suất điện động tự cảm sinh tia lửa và có thể hỏng công tắc.',
      'Không dùng cuộn dây cho điện lưới trong thí nghiệm của học sinh, vì không an toàn.',
      'Tránh để cuộn có dòng gần đồng hồ hoặc thẻ từ, vì từ trường có thể làm hỏng chúng.',
    ],
    tips: [
      'Thay đổi tốc độ nam châm chuyển động rồi so sánh độ lệch kim điện kế để thấy suất điện động phụ thuộc tốc độ biến thiên từ thông.',
    ],
    specs: [
      { label: 'Số vòng thường gặp', value: '300, 600, 1200 vòng' },
    ],
    pairsWith: [
      { id: 'galvanometer', why: 'Phát hiện dòng cảm ứng sinh ra trong cuộn.' },
      { id: 'bar-magnet', why: 'Tạo từ thông biến thiên khi di chuyển qua cuộn.' },
      { id: 'power-supply', why: 'Cấp dòng để tạo từ trường.' },
      { id: 'compass', why: 'Xác định chiều và hình dạng từ trường của cuộn.' },
    ],
  },

  'bar-magnet': {
    summary:
      'Nam châm thẳng là thanh vật liệu từ có hai cực từ Bắc và Nam, tạo từ trường dùng trong các thí nghiệm về từ.',
    uses: [
      'Quan sát đường sức từ bằng mạt sắt hoặc la bàn.',
      'Khảo sát tương tác hút và đẩy giữa các cực từ.',
      'Tạo từ thông biến thiên qua cuộn dây để quan sát cảm ứng điện từ.',
      'Xác định cực Bắc và Nam của một nam châm chưa biết cực.',
    ],
    howTo: [
      'Dùng la bàn gần nam châm để xác định cực: đầu hút cực Bắc kim la bàn là cực Nam của nam châm.',
      'Đặt tờ giấy lên nam châm, rắc mạt sắt đều rồi gõ nhẹ để thấy đường sức từ.',
      'Để làm cảm ứng điện từ, đưa một cực vào hoặc ra khỏi cuộn dây đã nối điện kế.',
      'Sau khi dùng, đặt hai nam châm ngược cực cạnh nhau với thanh sắt non nối hai đầu để giữ từ tính.',
    ],
    variants: [
      { name: 'Nam châm thẳng', note: 'Hai cực ở hai đầu, dùng khảo sát đường sức cơ bản.' },
      { name: 'Nam châm chữ U', note: 'Hai cực gần nhau tạo từ trường mạnh và gần đều ở khe giữa.' },
      { name: 'Nam châm neodymium', note: 'Rất mạnh với kích thước nhỏ nhưng giòn, cần cẩn thận kẹp tay.' },
    ],
    alternatives: [
      'Dùng cuộn dây có dòng điện làm nam châm điện khi cần bật tắt hoặc thay đổi độ mạnh từ trường.',
      'Dùng la bàn hoặc cảm biến từ trường để khảo sát từ trường khi không có mạt sắt.',
    ],
    cautions: [
      'Tránh làm rơi hoặc đập nam châm, vì va mạnh làm mất từ tính hoặc vỡ nam châm giòn.',
      'Để xa thẻ ngân hàng, đồng hồ và thiết bị điện tử, vì từ trường có thể làm hỏng dữ liệu.',
      'Không để nam châm neodymium gần nhau ở khoảng cách nhỏ, vì chúng hút mạnh có thể kẹp tay và vỡ.',
      'Không nung nam châm vì nhiệt độ cao làm mất từ tính.',
    ],
    tips: [
      'Gõ nhẹ vào giấy khi rắc mạt sắt để các hạt xoay và xếp theo đường sức rõ hơn.',
    ],
    specs: [
      { label: 'Chiều dài nam châm thẳng thường gặp', value: '10–15 cm' },
    ],
    pairsWith: [
      { id: 'compass', why: 'Xác định cực và chiều đường sức từ.' },
      { id: 'coil', why: 'Cảm ứng điện từ khi nam châm chuyển động qua cuộn.' },
      { id: 'galvanometer', why: 'Phát hiện dòng cảm ứng.' },
      { id: 'electroscope', why: 'Phân biệt từ tính với tĩnh điện bằng cách so sánh hai hiện tượng.' },
    ],
  },

  compass: {
    summary:
      'La bàn là một kim nam châm nhỏ quay tự do, luôn chỉ theo phương từ trường tại vị trí đặt, dùng để xác định hướng và vẽ đường sức từ.',
    uses: [
      'Xác định hướng Bắc–Nam địa lí gần đúng trong thí nghiệm.',
      'Vẽ đường sức từ quanh nam châm thẳng bằng cách đánh dấu đầu kim.',
      'Phát hiện từ trường của dây dẫn mang dòng điện (thí nghiệm Oersted).',
      'Xác định cực của nam châm chưa biết.',
    ],
    howTo: [
      'Đặt la bàn lên mặt bàn phẳng, xa vật bằng sắt và xa nam châm khác, đợi kim ổn định.',
      'Để vẽ đường sức, đặt la bàn gần một cực của nam châm và chấm điểm ở hai đầu kim.',
      'Dịch la bàn sao cho đầu sau kim trùng với điểm vừa chấm, lặp lại để có chuỗi điểm.',
      'Nối các điểm thành đường cong, mũi tên theo chiều từ cực Bắc sang cực Nam của nam châm.',
    ],
    variants: [
      { name: 'La bàn kim', note: 'Kim nam châm quay trên trục, đủ nhạy cho thí nghiệm vẽ đường sức.' },
      { name: 'La bàn chất lỏng', note: 'Kim ngâm trong dầu nên dừng nhanh, dùng ngoài trời.' },
      { name: 'La bàn điện tử', note: 'Cảm biến từ trường điện tử, đọc số, dùng trong thí nghiệm ghi dữ liệu.' },
    ],
    alternatives: [
      'Dùng mạt sắt rắc trên giấy để thấy nhanh hình dạng đường sức mà không cần chấm từng điểm.',
      'Treo một kim khâu đã nhiễm từ bằng sợi chỉ nếu thiếu la bàn.',
    ],
    cautions: [
      'Tránh đặt gần vật sắt, điện thoại hoặc dây có dòng điện, vì chúng làm kim lệch khỏi hướng thật.',
      'Không để la bàn gần nam châm mạnh, vì nó có thể bị đảo cực từ.',
      'Đợi kim ngừng dao động rồi mới ghi hướng, vì kim còn dao động cho kết quả sai.',
      'Đặt la bàn nằm ngang, nếu nghiêng thì kim bị ma sát và chỉ không chính xác.',
    ],
    tips: [
      'Gõ nhẹ lên mặt la bàn để kim thoát ma sát khỏi trục và về đúng hướng.',
    ],
    specs: [
      { label: 'Cực Bắc của kim', value: 'thường sơn đỏ hoặc có mũi tên' },
    ],
    pairsWith: [
      { id: 'bar-magnet', why: 'Vẽ đường sức từ quanh nam châm.' },
      { id: 'coil', why: 'Quan sát từ trường của ống dây có dòng điện.' },
      { id: 'connecting-wire', why: 'Dây thẳng có dòng điện đặt gần la bàn để thấy từ trường quanh dây.' },
      { id: 'power-supply', why: 'Cấp dòng điện tạo từ trường để quan sát.' },
    ],
  },

  'connecting-wire': {
    summary:
      'Dây nối là các đoạn dây đồng có vỏ cách điện, hai đầu có chốt chuối hoặc kẹp cá sấu, dùng để nối các dụng cụ trong mạch điện.',
    uses: [
      'Nối nguồn, công tắc, ampe kế, điện trở và các phần tử khác thành mạch kín.',
      'Nối đồng hồ đo vào mạch theo kiểu nối tiếp hoặc song song.',
      'Làm dây dẫn trong thí nghiệm từ trường của dòng điện thẳng.',
      'Nối điện cực vào nguồn trong thí nghiệm điện phân.',
    ],
    howTo: [
      'Kiểm tra dây không nứt vỏ và đầu nối không gỉ trước khi dùng.',
      'Chọn dây đỏ cho phía dương và dây đen hoặc xanh cho phía âm để dễ kiểm tra.',
      'Cắm chốt chuối vào cọc và vặn chặt hoặc kẹp cá sấu vào đầu cần nối.',
      'Giữ mạch gọn, dây không chồng chéo và nối theo thứ tự từ cực dương của nguồn đi qua các phần tử về cực âm.',
    ],
    variants: [
      { name: 'Dây chốt chuối 4 mm', note: 'Cắm vào cọc đấu 4 mm, nhanh và chắc, phổ biến trong phòng thí nghiệm.' },
      { name: 'Dây kẹp cá sấu', note: 'Kẹp vào điện cực hoặc đầu dây trần, tiện nhưng dễ trượt khi rung.' },
      { name: 'Dây có đầu xếp chồng', note: 'Cho phép cắm thêm dây vào cùng một cọc khi cần rẽ nhánh.' },
    ],
    alternatives: [
      'Dùng dây đồng trần có đầu bóc vỏ nếu thiếu dây chuyên dụng, vặn chặt vào cọc đấu.',
      'Dùng bảng cắm (breadboard) cho mạch dòng nhỏ để không cần nhiều dây dài.',
    ],
    cautions: [
      'Không để hai đầu dây trần chạm nhau khi nguồn đang bật, vì tạo đoản mạch và nóng dây.',
      'Chọn dây đủ tiết diện cho dòng lớn, nếu quá mảnh thì dây nóng và cháy vỏ.',
      'Không dùng dây có vỏ nứt hoặc lộ lõi, vì có nguy cơ chạm mạch và giật điện nhẹ.',
      'Rút dây bằng cách nắm vào đầu chốt chứ không giật phần dây, vì dây bị đứt ngầm khó phát hiện.',
    ],
    tips: [
      'Giữ dây có độ dài vừa đủ và gọn để dễ truy tìm lỗi khi mạch không hoạt động.',
    ],
    specs: [
      { label: 'Đường kính chốt chuối', value: '4 mm' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Nối nguồn vào mạch qua các cọc đấu.' },
      { id: 'switch', why: 'Nối công tắc nối tiếp với nguồn.' },
      { id: 'ammeter', why: 'Nối nối tiếp ampe kế vào nhánh cần đo.' },
      { id: 'multimeter', why: 'Dây có kẹp cá sấu giúp đo hở tay khi cần.' },
    ],
  },

  oscilloscope: {
    summary:
      'Dao động ký hiển thị điện áp theo thời gian trên màn hình, giúp quan sát dạng sóng, biên độ, chu kì và tần số của tín hiệu.',
    uses: [
      'Quan sát dạng sóng của nguồn xoay chiều hoặc máy phát tín hiệu.',
      'Đo biên độ, chu kì và tính tần số của tín hiệu điện.',
      'Hiển thị tín hiệu âm thanh từ micro khi dùng âm thoa hoặc loa.',
      'Quan sát quá trình nạp và xả của tụ điện trong mạch RC.',
    ],
    howTo: [
      'Bật máy, đặt chế độ ghép DC hoặc AC phù hợp và đặt vị trí vạch 0 ở giữa màn hình.',
      'Nối đầu dò (probe) vào kênh Y, kẹp mass (đầu đen) vào điểm có điện thế 0 của mạch.',
      'Đặt thang điện áp VOLTS/DIV và thang thời gian TIME/DIV để thấy ít nhất một chu kì lớn.',
      'Chỉnh mức kích (trigger) để dạng sóng đứng yên trên màn hình.',
      'Đếm số ô theo trục dọc và ngang, nhân với hệ số thang để tính biên độ và chu kì.',
    ],
    variants: [
      { name: 'Dao động ký số (DSO)', note: 'Lưu và hiển thị dạng sóng chính xác, có phép đo tự động, phổ biến hiện nay.' },
      { name: 'Dao động ký tương tự', note: 'Dùng ống tia điện tử, dạng sóng hiển thị liên tục, chuyển động mượt.' },
      { name: 'Dao động ký ghép máy tính (USB)', note: 'Nhỏ gọn, rẻ, dùng màn hình máy tính và tiện lưu dữ liệu.' },
    ],
    alternatives: [
      'Dùng phần mềm trên máy tính với micro khi chỉ cần xem tín hiệu âm thanh và không có dao động ký.',
      'Dùng đồng hồ vạn năng đo giá trị hiệu dụng khi không cần xem dạng sóng.',
    ],
    cautions: [
      'Mass của đầu dò nối với đất của dao động ký, nên chỉ nối vào điểm nối đất của mạch, nếu không có thể gây đoản mạch.',
      'Không đưa điện áp vượt giá trị tối đa của kênh vào đầu dò, vì có thể hỏng đầu vào.',
      'Không để vệt sáng đứng yên rất sáng trên dao động ký tương tự quá lâu, vì có thể làm cháy lớp phosphor.',
      'Không đo điện lưới trực tiếp nếu không có đầu dò vi sai và hướng dẫn, vì nguy cơ giật điện nghiêm trọng.',
    ],
    tips: [
      'Dùng cổng hiệu chuẩn CAL trên máy để kiểm tra đầu dò và thang chia trước khi đo.',
      'Đặt thang để dạng sóng chiếm khoảng một nửa đến hai phần ba màn hình giúp đọc chính xác hơn.',
    ],
    specs: [
      { label: 'Băng thông phổ biến ở trường học', value: '20–100 MHz' },
      { label: 'Số kênh phổ biến', value: '2 kênh' },
    ],
    pairsWith: [
      { id: 'tuning-fork', why: 'Quan sát dạng sóng âm khi dùng micro thu âm của âm thoa.' },
      { id: 'power-supply', why: 'Quan sát dạng sóng xoay chiều của nguồn hạ áp.' },
      { id: 'capacitor', why: 'Quan sát đường cong nạp và xả của tụ.' },
      { id: 'resistor', why: 'Tạo mạch RC hoặc đo điện áp trên điện trở mẫu.' },
      { id: 'connecting-wire', why: 'Nối tín hiệu và nối đất vào dao động ký.' },
    ],
  },

  electroscope: {
    summary:
      'Điện nghiệm là dụng cụ dùng để phát hiện vật có nhiễm điện hay không, nhờ hai lá kim loại mỏng xòe ra khi bị nhiễm điện cùng dấu.',
    uses: [
      'Kiểm tra một vật đã bị nhiễm điện hay chưa.',
      'Phân biệt điện tích dương và âm bằng cách quan sát lá xòe thêm hay cụp lại.',
      'Minh họa nhiễm điện do cọ xát, do tiếp xúc và do hưởng ứng.',
      'So sánh sơ bộ độ lớn điện tích dựa trên độ xòe của hai lá.',
    ],
    howTo: [
      'Chạm tay vào quả cầu để xả hết điện tích cũ; hai lá phải khép sát nhau.',
      'Cọ thanh nhựa hoặc thủy tinh bằng vải khô rồi đưa lại gần quả cầu mà chưa chạm: hai lá xòe ra do hưởng ứng và khép lại khi đưa thanh ra xa.',
      'Nhiễm điện do tiếp xúc: cho thanh chạm và miết dọc quả cầu rồi đưa thanh ra xa; hai lá vẫn xòe, điện nghiệm mang điện cùng dấu với thanh.',
      'Nhiễm điện do hưởng ứng: giữ thanh gần quả cầu, chạm ngón tay vào quả cầu, bỏ tay ra trước rồi mới đưa thanh ra xa; điện nghiệm mang điện trái dấu với thanh.',
      'Để xác định dấu điện tích của một vật, đưa vật lại gần điện nghiệm đã nhiễm điện biết dấu: lá xòe thêm thì vật cùng dấu; lá cụp bớt thì vật trái dấu hoặc không nhiễm điện, cần thử thêm.',
    ],
    variants: [
      { name: 'Điện nghiệm lá vàng', note: 'Lá vàng rất mỏng, rất nhạy nhưng dễ rách.' },
      { name: 'Điện nghiệm lá nhôm', note: 'Bền hơn lá vàng, nhạy vừa phải, phổ biến ở trường học.' },
      { name: 'Điện nghiệm kim', note: 'Một kim quay trên thanh kim loại, đọc được độ lệch bằng thang chia.' },
    ],
    alternatives: [
      'Dùng mẩu giấy vụn hoặc sợi chỉ nhẹ để phát hiện sơ bộ vật nhiễm điện khi không có điện nghiệm.',
      'Dùng cảm biến điện tích kết nối máy tính để đo định lượng điện tích.',
    ],
    cautions: [
      'Thí nghiệm tĩnh điện cho kết quả kém khi trời ẩm, vì điện tích rò nhanh qua không khí ẩm.',
      'Không chạm vào quả cầu bằng tay ẩm khi muốn giữ điện tích, vì điện tích sẽ rò qua người.',
      'Không dùng điện nghiệm với nguồn cao áp, vì có thể phóng điện và hỏng lá kim loại.',
      'Tránh gió hoặc luồng khí làm lay lá, vì sẽ đọc sai độ xòe.',
    ],
    tips: [
      'Dùng máy sấy tóc hoặc đặt vật khô trước khi làm thí nghiệm để giảm ảnh hưởng của hơi ẩm.',
    ],
    specs: [
      { label: 'Số lá kim loại', value: '2 lá (loại lá)' },
    ],
    pairsWith: [
      { id: 'glass-rod', why: 'Đũa thủy tinh cọ xát với lụa nhiễm điện dương, dùng làm vật thử.' },
      { id: 'connecting-wire', why: 'Nối đất điện nghiệm để xả điện tích trước khi thử.' },
    ],
  },

  electrodes: {
    summary:
      'Điện cực là cặp thanh dẫn điện (than chì, đồng, kẽm...) nhúng vào dung dịch để dẫn dòng điện vào hoặc ra khỏi chất điện li.',
    uses: [
      'Làm điện cực trong thí nghiệm điện phân dung dịch như CuSO₄.',
      'Chế tạo pin điện hóa đơn giản gồm cặp kim loại khác nhau nhúng trong chất điện li.',
      'Khảo sát độ dẫn điện của các dung dịch khác nhau.',
      'Mạ kim loại lên vật nhỏ bằng điện phân.',
    ],
    howTo: [
      'Làm sạch điện cực bằng giấy nhám mịn hoặc nước cất và lau khô.',
      'Cố định hai điện cực trên giá hoặc nắp sao cho song song và không chạm nhau.',
      'Nối điện cực với nguồn bằng dây nối, cực dương (+) nối với anot, cực âm (−) nối với catot.',
      'Nhúng điện cực vào dung dịch, đóng công tắc và theo dõi hiện tượng trên từng điện cực.',
      'Sau thí nghiệm, mở công tắc trước rồi mới nhấc điện cực ra, rửa sạch và lau khô.',
    ],
    variants: [
      { name: 'Điện cực than chì', note: 'Trơ về hóa học, thích hợp cho điện phân nhiều dung dịch.' },
      { name: 'Điện cực đồng', note: 'Dùng cho điện phân dung dịch đồng(II) sunfat hoặc làm cực dương của pin điện hóa.' },
      { name: 'Điện cực kẽm', note: 'Dùng làm cực âm của pin Daniell hoặc pin chanh.' },
    ],
    alternatives: [
      'Dùng đinh sắt hoặc thanh đồng thay thế nếu chỉ cần minh họa dẫn điện, nhưng cực có thể tan vào dung dịch.',
      'Dùng bút chì lấy ruột than chì làm điện cực tạm thời cho thí nghiệm đơn giản.',
    ],
    cautions: [
      'Đảm bảo hai điện cực không chạm nhau trong dung dịch, vì tạo đoản mạch qua nguồn.',
      'Chỉ dùng điện áp thấp, thường dưới 12 V, vì dung dịch dẫn điện và điện áp cao gây nguy hiểm.',
      'Điện phân một số dung dịch tạo khí độc như Cl₂, nên làm ở nơi thông thoáng hoặc dùng tủ hút.',
      'Tránh để phần kẹp dây chạm dung dịch, vì kẹp bị ăn mòn và làm sai dòng.',
    ],
    tips: [
      'Giữ khoảng cách điện cực không đổi giữa các lần đo để so sánh dòng điện giữa các dung dịch.',
    ],
    specs: [
      { label: 'Điện áp thường dùng cho điện phân ở trường học', value: '6–12 V một chiều' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Cấp dòng một chiều cho điện phân.' },
      { id: 'ammeter', why: 'Theo dõi dòng qua dung dịch.' },
      { id: 'beaker', why: 'Chứa dung dịch điện li.' },
      { id: 'hofmann-voltameter', why: 'Thu khí hai điện cực khi điện phân nước.' },
      { id: 'connecting-wire', why: 'Nối điện cực với nguồn.' },
    ],
  },

  'pendulum-bob': {
    summary:
      'Quả nặng con lắc là vật nhỏ, đặc, nặng treo vào sợi dây nhẹ không dãn để tạo con lắc đơn dùng khảo sát dao động.',
    uses: [
      'Đo chu kì dao động của con lắc đơn và kiểm tra T = 2π√(l/g).',
      'Xác định gia tốc trọng trường g tại nơi làm thí nghiệm.',
      'Khảo sát sự phụ thuộc của chu kì vào chiều dài dây, khối lượng quả nặng và biên độ.',
      'Minh họa sự chuyển hóa giữa thế năng và động năng.',
    ],
    howTo: [
      'Buộc quả nặng vào sợi dây nhẹ không dãn và treo đầu kia vào kẹp cố định chắc chắn.',
      'Đo chiều dài l từ điểm treo đến tâm quả nặng, bằng thước và cộng bán kính quả nặng.',
      'Kéo quả nặng lệch khỏi vị trí cân bằng góc nhỏ không quá 10° rồi thả nhẹ, không đẩy.',
      'Bấm đồng hồ khi quả nặng đi qua vị trí cân bằng và đếm 10–20 dao động rồi chia để lấy chu kì T.',
      'Lặp lại với vài chiều dài khác nhau và vẽ đồ thị T² theo l để tìm g.',
    ],
    variants: [
      { name: 'Quả cầu kim loại', note: 'Đồng hoặc thép, nhỏ gọn, ít bị ảnh hưởng của không khí.' },
      { name: 'Quả nặng có móc', note: 'Dễ treo và thay đổi khối lượng, dùng cho khảo sát ảnh hưởng của khối lượng.' },
      { name: 'Con lắc có cổng quang', note: 'Dùng cổng quang điện đo chu kì chính xác thay đồng hồ bấm giây.' },
    ],
    alternatives: [
      'Dùng một vật nhỏ nặng như đai ốc hoặc chìa khóa buộc vào sợi chỉ khi thiếu quả nặng chuẩn.',
      'Dùng cổng quang điện thay cho đồng hồ bấm giây để giảm sai số phản xạ người.',
    ],
    cautions: [
      'Giữ biên độ nhỏ (không quá 10°), vì lớn hơn thì chu kì phụ thuộc biên độ và công thức không còn đúng.',
      'Treo dây bằng kẹp cố định, không buộc lỏng, vì điểm treo lỏng làm chiều dài thay đổi trong lúc dao động.',
      'Thả quả nặng nhẹ nhàng cho dao động nằm trong một mặt phẳng, tránh con lắc nón.',
      'Đếm bắt đầu từ lúc đi qua vị trí cân bằng, vì vị trí này vận tốc lớn nên ít bị lệch thời điểm.',
    ],
    tips: [
      'Đo thời gian cho 20 dao động và lặp lại 3 lần rồi lấy trung bình để giảm sai số.',
      'Chọn dây dài khoảng 1 m, giúp chu kì khoảng 2 s dễ đo.',
    ],
    specs: [
      { label: 'Chiều dài dây thường dùng', value: '50–100 cm' },
      { label: 'Biên độ góc cho phép', value: 'không quá 10°' },
    ],
    pairsWith: [
      { id: 'stopwatch', why: 'Đo thời gian của nhiều dao động rồi chia để lấy chu kì.' },
      { id: 'ruler', why: 'Đo chiều dài dây đến tâm quả nặng.' },
      { id: 'retort-stand', why: 'Giữ điểm treo cố định ở trên cao.' },
      { id: 'photogate', why: 'Đo chu kì tự động và chính xác hơn.' },
      { id: 'clamp', why: 'Kẹp dây tại điểm treo để chiều dài không đổi.' },
    ],
  },

  spring: {
    summary:
      'Lò xo xoắn là vật đàn hồi biến dạng khi có lực tác dụng, dùng để khảo sát định luật Hooke và dao động điều hòa.',
    uses: [
      'Kiểm nghiệm định luật Hooke F = kΔl và đo độ cứng k.',
      'Khảo sát dao động của con lắc lò xo và chu kì T = 2π√(m/k).',
      'Ghép lò xo nối tiếp và song song để tìm độ cứng tương đương.',
      'Làm lực kế đơn giản để so sánh các lực nhỏ.',
    ],
    howTo: [
      'Treo lò xo thẳng đứng trên giá, đo chiều dài tự nhiên l₀ khi chưa treo vật.',
      'Treo lần lượt các quả nặng có khối lượng đã biết vào đầu dưới và đo chiều dài l tương ứng.',
      'Chờ lò xo đứng yên rồi mới đọc, tính độ dãn Δl = l − l₀ và lực F = m·g.',
      'Vẽ đồ thị F theo Δl, độ dốc của đường thẳng là độ cứng k.',
      'Để khảo sát dao động, kéo vật xuống một đoạn nhỏ, thả ra và đo thời gian của 10–20 dao động.',
    ],
    variants: [
      { name: 'Lò xo kéo', note: 'Các vòng khít nhau khi chưa kéo, dùng cho lực kéo và treo vật.' },
      { name: 'Lò xo nén', note: 'Các vòng cách xa nhau, chịu được lực nén như trong giảm xóc.' },
      { name: 'Lò xo có độ cứng khác nhau', note: 'Bộ nhiều lò xo, chẳng hạn 20 N/m và 50 N/m, để so sánh hoặc ghép.' },
    ],
    alternatives: [
      'Dùng dây chun treo vật nhỏ để minh họa khi thiếu lò xo, nhưng không tuân theo định luật Hooke chính xác.',
      'Dùng lực kế lò xo có sẵn nếu chỉ cần đo lực mà không cần khảo sát độ cứng.',
    ],
    cautions: [
      'Không kéo lò xo vượt giới hạn đàn hồi, vì sẽ bị biến dạng vĩnh viễn và k thay đổi.',
      'Giữ chắc điểm treo và không để quả nặng rơi, vì lò xo bật mạnh khi quả nặng đột ngột giật.',
      'Đo l tại cùng vị trí đánh dấu trên lò xo, vì đo khác điểm làm sai Δl.',
      'Đọc chiều dài khi vật đã đứng yên, vì vật còn dao động sẽ làm số đọc sai.',
    ],
    tips: [
      'Gắn kim chỉ nhỏ vào đầu dưới lò xo để đọc vị trí trên thước dễ hơn.',
      'Khi tính chu kì, cộng khoảng một phần ba khối lượng lò xo vào khối lượng vật cho chính xác hơn.',
    ],
    specs: [
      { label: 'Độ cứng thường gặp ở trường học', value: '10–100 N/m' },
    ],
    pairsWith: [
      { id: 'slotted-masses', why: 'Treo các quả nặng đã biết khối lượng để tạo lực.' },
      { id: 'ruler', why: 'Đo chiều dài và độ dãn của lò xo.' },
      { id: 'retort-stand', why: 'Giữ điểm treo cố định.' },
      { id: 'stopwatch', why: 'Đo chu kì dao động của con lắc lò xo.' },
      { id: 'spring-balance', why: 'Đối chiếu lực đo bằng lực kế.' },
    ],
  },

  'slotted-masses': {
    summary:
      'Bộ quả nặng có khe là các quả cân kim loại đã biết khối lượng, xếp chồng lên giá treo để tạo lực hoặc khối lượng cần thiết.',
    uses: [
      'Treo vào lò xo để khảo sát định luật Hooke.',
      'Tạo lực kéo qua ròng rọc trong thí nghiệm động lực học.',
      'Cân bằng đòn bẩy và khảo sát mômen lực.',
      'Làm khối lượng đã biết khi hiệu chuẩn lực kế.',
    ],
    howTo: [
      'Đọc khối lượng in trên từng quả nặng, thường 10 g, 50 g hoặc 100 g, và cộng với khối lượng giá treo.',
      'Xếp các quả nặng lên giá treo ở giữa để chồng cân bằng.',
      'Móc giá treo vào lò xo, dây hoặc đòn bẩy bằng móc có sẵn.',
      'Thêm hoặc bớt từng quả nặng và ghi tổng khối lượng m, tính trọng lực P = m·g với g ≈ 9,8 m/s².',
    ],
    variants: [
      { name: 'Quả nặng 10 g, 50 g, 100 g', note: 'Có khe để xếp chồng lên giá, thích hợp cho lò xo mềm và lực nhỏ.' },
      { name: 'Quả cân có móc', note: 'Có móc treo sẵn, tiện treo trực tiếp vào lò xo hoặc dây.' },
      { name: 'Quả cân hình trụ chính xác', note: 'Dùng cho cân phân tích, sai số khối lượng rất nhỏ, không dùng làm tải nặng.' },
    ],
    alternatives: [
      'Dùng chai nước hoặc túi cát đã cân bằng cân điện tử khi thiếu quả nặng chuẩn.',
      'Dùng đồng xu có khối lượng biết (kiểm tra bằng cân) cho lực rất nhỏ.',
    ],
    cautions: [
      'Không để chân dưới chồng quả nặng đang treo, vì quả nặng rơi có thể gây chấn thương hoặc hỏng mặt bàn.',
      'Không treo quá tải làm lò xo hoặc dây đứt, vì mảnh bật ra gây nguy hiểm.',
      'Dùng tay sạch và khô cầm quả nặng, vì mồ hôi làm gỉ và thay đổi khối lượng.',
      'Xếp các quả nặng sao cho rãnh quay lệch hướng nhau, vì các rãnh thẳng hàng làm quả nặng dễ trượt khỏi móc.',
    ],
    tips: [
      'Đặt một miếng xốp hoặc khăn bên dưới để đỡ khi quả nặng rơi.',
    ],
    specs: [
      { label: 'Khối lượng quả thường gặp', value: '10 g, 50 g, 100 g' },
      { label: 'Giá treo', value: 'thường 50 g hoặc 100 g' },
    ],
    pairsWith: [
      { id: 'spring', why: 'Treo quả nặng vào lò xo để khảo sát lực đàn hồi.' },
      { id: 'pulley', why: 'Tạo lực kéo qua dây vắt ròng rọc.' },
      { id: 'lever', why: 'Đặt quả nặng ở hai bên để cân bằng mômen.' },
      { id: 'dynamics-cart', why: 'Quả nặng treo kéo xe lăn qua ròng rọc.' },
      { id: 'balance', why: 'Kiểm tra khối lượng thực tế của quả nặng.' },
    ],
  },

  pulley: {
    summary:
      'Ròng rọc là bánh xe có rãnh quay quanh trục để dây vắt qua, dùng đổi hướng lực hoặc giảm lực kéo.',
    uses: [
      'Đổi hướng lực kéo của quả nặng sang phương ngang để kéo xe lăn.',
      'Khảo sát máy Atwood để đo gia tốc trọng trường.',
      'Minh họa lợi ích về lực của ròng rọc động.',
      'Tính công và hiệu suất của hệ ròng rọc.',
    ],
    howTo: [
      'Gắn ròng rọc chắc chắn vào giá hoặc mép bàn, trục quay thẳng và dây vắt qua đúng rãnh.',
      'Dùng dây nhẹ, không dãn, buộc một đầu vào quả nặng và đầu kia vào vật cần kéo.',
      'Điều chỉnh dây song song với mặt phẳng chuyển động của xe để lực không bị lệch.',
      'Thả vật từ trạng thái nghỉ và đo thời gian hoặc quãng đường để tính gia tốc.',
    ],
    variants: [
      { name: 'Ròng rọc cố định', note: 'Chỉ đổi hướng lực, không giảm độ lớn lực.' },
      { name: 'Ròng rọc động', note: 'Giảm một nửa lực kéo nhưng phải kéo dây dài gấp đôi.' },
      { name: 'Palăng', note: 'Kết hợp ròng rọc cố định và động để giảm lực kéo nhiều lần.' },
    ],
    alternatives: [
      'Dùng thanh tròn nhẵn thay ròng rọc để đổi hướng dây, nhưng ma sát lớn hơn.',
      'Dùng đòn bẩy để giảm lực khi không có ròng rọc, với ưu nhược điểm tương tự về đường đi.',
    ],
    cautions: [
      'Kiểm tra dây không bị tuột khỏi rãnh, vì dây tuột làm hỏng thí nghiệm và có thể làm rơi tải.',
      'Không treo tải nặng quá giới hạn của giá, vì giá có thể gãy hoặc đổ.',
      'Tránh để ngón tay gần rãnh ròng rọc khi quay, vì dây có thể kẹp tay.',
      'Ma sát ở trục làm sai kết quả, nên ròng rọc nên quay nhẹ và nếu cần có thể tra dầu.',
    ],
    tips: [
      'Quay thử ròng rọc bằng tay để kiểm tra có chạy êm không trước khi làm thí nghiệm.',
    ],
    specs: [
      { label: 'Đường kính ròng rọc thường gặp', value: '3–6 cm' },
    ],
    pairsWith: [
      { id: 'slotted-masses', why: 'Quả nặng treo qua dây tạo lực kéo.' },
      { id: 'dynamics-cart', why: 'Xe lăn bị kéo qua dây vắt ròng rọc.' },
      { id: 'retort-stand', why: 'Giữ ròng rọc trên cao hoặc ở mép bàn.' },
      { id: 'clamp', why: 'Gắn ròng rọc vào trụ giá.' },
      { id: 'stopwatch', why: 'Đo thời gian chuyển động để tính gia tốc.' },
    ],
  },

  'inclined-plane': {
    summary:
      'Mặt phẳng nghiêng là máng hoặc tấm phẳng đặt nghiêng một góc, dùng để khảo sát chuyển động trên dốc, ma sát và lực phân tích.',
    uses: [
      'Đo gia tốc của xe lăn hoặc vật trượt trên mặt phẳng nghiêng.',
      'Xác định hệ số ma sát trượt từ góc nghiêng làm vật bắt đầu trượt.',
      'Phân tích trọng lực thành thành phần song song và vuông góc với mặt phẳng.',
      'Chứng minh mặt phẳng nghiêng giảm lực nâng nhưng tăng quãng đường.',
    ],
    howTo: [
      'Kê một đầu mặt phẳng nghiêng lên giá hoặc chồng sách để có góc nghiêng mong muốn.',
      'Đo chiều dài l của mặt phẳng và độ cao h, tính sinα = h/l để biết góc nghiêng.',
      'Đặt xe lăn hoặc vật lên mặt phẳng ở vị trí xuất phát đã đánh dấu và thả nhẹ.',
      'Đo thời gian đi quãng đường s bằng đồng hồ bấm giây hoặc cổng quang điện rồi tính gia tốc a = 2s/t².',
      'Lặp lại với vài góc nghiêng khác nhau và so sánh a với g·sinα.',
    ],
    variants: [
      { name: 'Máng nghiêng có thước chia', note: 'Có vạch chia mm để đọc quãng đường trực tiếp.' },
      { name: 'Mặt phẳng nghiêng góc điều chỉnh', note: 'Có thước đo góc và cơ cấu nâng, đổi góc nhanh.' },
      { name: 'Đường ray khí', note: 'Gần như không ma sát, cho kết quả chính xác hơn trên mặt phẳng ngang hoặc nghiêng.' },
    ],
    alternatives: [
      'Dùng tấm gỗ phẳng nhẵn kê lên chồng sách khi thiếu mặt phẳng nghiêng chuyên dụng.',
      'Dùng cảm biến chuyển động ghép máy tính để vẽ đồ thị chuyển động thay cho đo bằng đồng hồ.',
    ],
    cautions: [
      'Cố định chân mặt phẳng để không trượt khi thả vật, vì có thể làm hỏng thí nghiệm và rơi đồ.',
      'Chặn cuối dốc bằng vật mềm, vì xe lăn chạy nhanh có thể va vào tay hoặc rơi xuống đất.',
      'Giữ góc nghiêng nhỏ (dưới khoảng 15–20°) để chuyển động đủ chậm cho việc đo thời gian.',
      'Lau sạch bụi trên mặt dốc, vì bụi làm thay đổi ma sát và sai kết quả.',
    ],
    tips: [
      'Thả xe lăn bằng cách nhấc chặn đi, không đẩy, để vận tốc đầu bằng 0.',
    ],
    specs: [
      { label: 'Chiều dài thường gặp', value: '80–120 cm' },
    ],
    pairsWith: [
      { id: 'dynamics-cart', why: 'Vật chuyển động trên mặt phẳng nghiêng.' },
      { id: 'photogate', why: 'Đo thời gian và vận tốc tức thời của xe tại một điểm.' },
      { id: 'ruler', why: 'Đo chiều dài và độ cao để tính góc nghiêng.' },
      { id: 'stopwatch', why: 'Đo thời gian chuyển động khi không có cổng quang.' },
      { id: 'retort-stand', why: 'Giữ đầu dốc ở độ cao mong muốn.' },
    ],
  },

  'dynamics-cart': {
    summary:
      'Xe lăn là xe nhỏ chạy trên bánh gần như không ma sát, dùng làm vật chuyển động trong các thí nghiệm động lực học một chiều.',
    uses: [
      'Kiểm nghiệm định luật II Newton bằng cách thay đổi lực kéo và khối lượng.',
      'Khảo sát chuyển động thẳng nhanh dần đều trên mặt phẳng nghiêng.',
      'Khảo sát va chạm và bảo toàn động lượng giữa hai xe.',
      'Đo vận tốc tức thời khi đi qua cổng quang điện với cờ chắn sáng.',
    ],
    howTo: [
      'Đặt xe lên đường ray hoặc mặt bàn phẳng, kiểm tra bánh quay nhẹ và đường ray nằm ngang.',
      'Buộc dây vào xe và vắt qua ròng rọc, treo quả nặng ở đầu dây kia để kéo xe.',
      'Gắn cờ chắn sáng lên xe nếu dùng cổng quang điện và đặt cổng quang ở vị trí đo.',
      'Thả xe từ trạng thái nghỉ rồi ghi thời gian hoặc vận tốc, thay đổi khối lượng treo và lặp lại.',
    ],
    variants: [
      { name: 'Xe có lò xo đẩy', note: 'Có lò xo nén bật ra, dùng trong thí nghiệm nổ và bảo toàn động lượng.' },
      { name: 'Xe có nam châm hoặc băng dính', note: 'Dùng cho va chạm đàn hồi (nam châm đẩy) hoặc mềm (băng dính).' },
      { name: 'Xe có thể chất thêm tải', note: 'Có chỗ đặt thêm quả nặng để thay đổi khối lượng tổng.' },
    ],
    alternatives: [
      'Dùng khối gỗ nhẵn trượt trên mặt bàn nếu thiếu xe, nhưng ma sát trượt lớn và khó tính được.',
      'Dùng đường ray khí nếu cần loại ma sát gần như hoàn toàn.',
    ],
    cautions: [
      'Chặn cuối đường ray, vì xe chạy nhanh có thể rơi xuống đất và hỏng hoặc gây đau chân.',
      'Không để xe chạy trên mặt bàn gồ ghề, vì trục và bánh dễ hỏng, và ma sát không đều.',
      'Giữ dây song song với mặt đường ray, vì dây xiên làm lực kéo không nằm dọc theo chuyển động.',
      'Không dùng quả nặng quá lớn khi dây vắt ròng rọc, vì xe có thể bật mạnh va vào cuối đường.',
    ],
    tips: [
      'Bù ma sát bằng cách nâng nhẹ một đầu đường ray đến khi xe đẩy nhẹ vẫn chạy thẳng đều.',
    ],
    specs: [
      { label: 'Khối lượng xe thường gặp', value: '0,5–1 kg' },
    ],
    pairsWith: [
      { id: 'inclined-plane', why: 'Cung cấp đường chuyển động có thể nghiêng.' },
      { id: 'pulley', why: 'Đổi hướng dây kéo xe từ quả nặng.' },
      { id: 'slotted-masses', why: 'Quả nặng treo tạo lực kéo và thay khối lượng.' },
      { id: 'photogate', why: 'Đo vận tốc tức thời của xe.' },
      { id: 'stopwatch', why: 'Đo thời gian chuyển động khi không có cổng quang.' },
    ],
  },

  photogate: {
    summary:
      'Cổng quang điện phát hiện khi một vật chắn chùm tia hồng ngoại và gửi tín hiệu cho bộ đo thời gian hiện số để đo thời gian rất ngắn.',
    uses: [
      'Đo thời gian vật đi qua cổng để tính vận tốc tức thời.',
      'Đo chu kì dao động của con lắc đơn chính xác hơn đồng hồ bấm giây.',
      'Đo thời gian rơi tự do để tìm gia tốc g.',
      'Đo vận tốc xe lăn trước và sau va chạm.',
    ],
    howTo: [
      'Gắn cổng quang trên giá sao cho chùm tia nằm ngang chắn qua đường đi của vật, và nối với bộ đếm hiện số.',
      'Chọn chế độ đo trên bộ đếm: thời gian chắn sáng, thời gian giữa hai cổng hoặc chu kì.',
      'Gắn cờ chắn sáng có bề rộng d đã biết lên vật chuyển động.',
      'Chạy thử cho vật đi qua và kiểm tra bộ đếm nhận tín hiệu, rồi ghi thời gian chắn sáng Δt.',
      'Tính vận tốc trung bình khi qua cổng v = d/Δt.',
    ],
    variants: [
      { name: 'Cổng quang một cổng', note: 'Đo thời gian chắn sáng hoặc chu kì, tính vận tốc bằng cờ có bề rộng biết.' },
      { name: 'Hai cổng quang', note: 'Đo thời gian vật đi giữa hai cổng, dùng đo vận tốc trung bình và gia tốc.' },
      { name: 'Cổng quang có bộ đếm hiện số', note: 'Bộ đo hiển thị trực tiếp thời gian đến ms hoặc 0,1 ms.' },
    ],
    alternatives: [
      'Dùng đồng hồ bấm giây khi không có cổng quang, nhưng sai số do phản xạ người cỡ 0,1–0,2 s.',
      'Dùng cảm biến chuyển động siêu âm hoặc phân tích video để theo dõi chuyển động.',
    ],
    cautions: [
      'Căn chỉnh để vật chắn đúng chùm tia, vì lệch thì bộ đo không nhận tín hiệu hoặc đếm sai.',
      'Tránh ánh sáng mạnh chiếu thẳng vào cảm biến, vì có thể gây nhiễu.',
      'Không nhìn trực tiếp vào đèn phát nếu là LED mạnh, và không làm rơi cổng quang xuống nền cứng.',
      'Cờ chắn sáng phải có bề rộng đo chính xác, vì sai số bề rộng truyền thẳng vào sai số vận tốc.',
    ],
    tips: [
      'Dùng cờ hẹp hơn để vận tốc trung bình gần với vận tốc tức thời hơn, miễn là bộ đếm đủ độ phân giải.',
    ],
    specs: [
      { label: 'Độ phân giải thời gian thường gặp', value: '1 ms hoặc 0,1 ms' },
    ],
    pairsWith: [
      { id: 'dynamics-cart', why: 'Xe mang cờ chắn sáng đi qua cổng quang để đo vận tốc.' },
      { id: 'pendulum-bob', why: 'Đo chu kì con lắc khi quả nặng đi qua cổng.' },
      { id: 'inclined-plane', why: 'Đo vận tốc ở các vị trí khác nhau trên dốc.' },
      { id: 'retort-stand', why: 'Giữ cổng quang ở đúng độ cao.' },
      { id: 'ruler', why: 'Đo khoảng cách giữa hai cổng quang.' },
    ],
  },

  lever: {
    summary:
      'Đòn bẩy là thanh cứng quay quanh một điểm tựa, dùng để khảo sát điều kiện cân bằng mômen lực và lợi ích của lực.',
    uses: [
      'Kiểm nghiệm điều kiện cân bằng F₁·d₁ = F₂·d₂.',
      'Xác định khối lượng chưa biết bằng cách cân bằng với quả nặng đã biết.',
      'Minh họa ba loại đòn bẩy trong thực tế.',
      'Tìm trọng tâm của thanh không đồng chất.',
    ],
    howTo: [
      'Đặt thanh đòn lên điểm tựa ở giữa và chỉnh cho thanh nằm ngang khi chưa treo vật.',
      'Treo quả nặng đã biết ở một bên tại khoảng cách d₁ so với điểm tựa.',
      'Treo quả nặng ở bên kia và dịch vị trí cho đến khi thanh nằm ngang trở lại, rồi đo d₂.',
      'Ghi F₁, d₁, F₂, d₂ và so sánh F₁·d₁ với F₂·d₂.',
    ],
    variants: [
      { name: 'Đòn bẩy loại 1', note: 'Điểm tựa nằm giữa, như cái kéo hoặc cân đòn.' },
      { name: 'Đòn bẩy loại 2', note: 'Tải nằm giữa điểm tựa và lực tác dụng, như xe cút kít.' },
      { name: 'Đòn bẩy loại 3', note: 'Lực tác dụng nằm giữa điểm tựa và tải, như cái nhíp.' },
    ],
    alternatives: [
      'Dùng thước dài đặt trên cạnh bút chì làm đòn bẩy tạm khi không có bộ chuyên dụng.',
      'Dùng cân điện tử đo lực ở hai đầu thanh để kiểm tra mômen một cách gián tiếp.',
    ],
    cautions: [
      'Chỉnh thanh nằm ngang trước khi treo vật, vì thanh lệch làm sai cánh tay đòn.',
      'Đo cánh tay đòn từ điểm tựa tới điểm treo theo phương vuông góc với lực.',
      'Không treo quả nặng quá lớn, vì thanh có thể gãy hoặc đổ làm rơi quả nặng.',
      'Giữ tay và chân ngoài vùng treo, vì quả nặng rơi gây thương tích.',
    ],
    tips: [
      'Thay đổi khoảng cách và khối lượng ở cả hai bên để thu nhiều bộ số liệu rồi tìm quy luật chung.',
    ],
    specs: [
      { label: 'Chiều dài thanh thường gặp', value: '50–100 cm' },
    ],
    pairsWith: [
      { id: 'slotted-masses', why: 'Quả nặng treo vào hai bên để tạo mômen.' },
      { id: 'ruler', why: 'Đo cánh tay đòn từ điểm tựa.' },
      { id: 'retort-stand', why: 'Giữ điểm tựa cố định.' },
      { id: 'spring-balance', why: 'Đo lực kéo ở một đầu thay cho quả nặng.' },
    ],
  },

  'optical-bench': {
    summary:
      'Băng quang học là thanh ray chia độ để gắn và trượt các linh kiện quang như đèn, thấu kính và màn trên cùng một trục.',
    uses: [
      'Đo tiêu cự của thấu kính hội tụ bằng cách tìm vị trí cho ảnh rõ nét.',
      'Khảo sát ảnh qua thấu kính với các khoảng cách vật khác nhau.',
      'Dựng hệ hai thấu kính như mô hình kính thiên văn đơn giản.',
      'Khảo sát nhiễu xạ và giao thoa khi gắn laser, khe và màn.',
    ],
    howTo: [
      'Đặt băng quang học trên mặt bàn phẳng, vững và để xa ánh sáng ngoài.',
      'Gắn các linh kiện lên chân đế trượt theo thứ tự nguồn sáng, vật, thấu kính, màn.',
      'Điều chỉnh độ cao sao cho tâm của tất cả linh kiện nằm cùng độ cao và cùng một trục.',
      'Đọc vị trí từng linh kiện trên thang chia của băng và tính khoảng cách giữa chúng.',
      'Xê dịch từng linh kiện để lấy ảnh rõ nét trên màn rồi ghi lại d và d′.',
    ],
    variants: [
      { name: 'Băng 1 m', note: 'Dài vừa đủ cho thí nghiệm thấu kính tiêu cự khoảng 10–20 cm.' },
      { name: 'Băng 50 cm', note: 'Gọn, dùng cho thấu kính tiêu cự ngắn hoặc thí nghiệm cơ bản.' },
      { name: 'Băng có kẹp rãnh tam giác', note: 'Các chân đế trượt khít, giữ trục ổn định hơn băng có rãnh phẳng.' },
    ],
    alternatives: [
      'Dùng thước dài đặt trên bàn làm ray tạm và dùng đất nặn giữ thấu kính nếu thiếu băng quang học.',
      'Dùng bảng cùng ray nhôm có chân đế tự chế để trượt các linh kiện.',
    ],
    cautions: [
      'Căn chỉnh tâm các linh kiện ở cùng độ cao, vì lệch tâm làm ảnh méo và sai số đo tiêu cự.',
      'Siết chặt vít hãm của chân đế sau khi chỉnh, vì lỏng thì linh kiện trượt và sai vị trí.',
      'Không để ánh sáng mạnh hoặc laser rọi vào mắt khi quan sát ảnh, nhất là khi có gương.',
      'Không chạm vào mặt thấu kính, vì dấu vân tay làm ảnh mờ.',
    ],
    tips: [
      'Đo khoảng cách từ vạch dọc của chân đế, không từ mép đế, và dùng cùng một cách đọc cho mọi linh kiện.',
    ],
    specs: [
      { label: 'Chiều dài băng thường gặp', value: '50 cm và 100 cm' },
      { label: 'Vạch chia nhỏ nhất', value: '1 mm' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Gắn thấu kính hội tụ để khảo sát ảnh.' },
      { id: 'light-source', why: 'Nguồn sáng hoặc vật sáng đặt ở đầu băng.' },
      { id: 'screen', why: 'Hứng ảnh thật và đánh giá độ rõ nét.' },
      { id: 'laser', why: 'Nguồn chùm sáng song song cho thí nghiệm nhiễu xạ.' },
      { id: 'diffraction-grating', why: 'Gắn lên chân đế trượt để khảo sát nhiễu xạ.' },
    ],
  },

  'convex-lens': {
    summary:
      'Thấu kính hội tụ dày ở giữa và mỏng ở rìa, làm chùm tia sáng song song hội tụ về tiêu điểm, tạo ảnh thật hoặc ảnh ảo tùy vị trí vật.',
    uses: [
      'Đo tiêu cự bằng cách tạo ảnh rõ nét trên màn.',
      'Khảo sát tính chất ảnh thật, ảnh ảo qua thấu kính.',
      'Làm kính lúp khi đặt vật trong khoảng tiêu cự.',
      'Ghép với thấu kính khác thành kính thiên văn hoặc kính hiển vi mô hình.',
    ],
    howTo: [
      'Gắn thấu kính lên chân đế trượt của băng quang học, tâm thấu kính cùng độ cao với vật và màn.',
      'Đặt vật sáng ở khoảng cách d lớn hơn tiêu cự và dịch màn để ảnh rõ nét ở khoảng cách d′.',
      'Đo d và d′ từ thấu kính rồi tính f theo công thức 1/f = 1/d + 1/d′.',
      'Lặp lại với vài giá trị d khác nhau, rồi lấy trung bình f.',
    ],
    variants: [
      { name: 'Tiêu cự ngắn (5–10 cm)', note: 'Phóng đại mạnh, dùng cho kính lúp hoặc vật kính, nhưng ảnh dễ sai số khi đo.' },
      { name: 'Tiêu cự trung bình (15–20 cm)', note: 'Dễ đo trên băng quang học 1 m, thường dùng nhất trong thí nghiệm.' },
      { name: 'Tiêu cự dài (50 cm trở lên)', note: 'Dùng làm vật kính cho kính thiên văn, cần băng quang học dài.' },
    ],
    alternatives: [
      'Ước lượng nhanh tiêu cự bằng cách hứng ảnh của vật rất xa (như cửa sổ ngoài trời) lên màn, khoảng cách tới màn gần bằng f.',
      'Dùng cốc nước hoặc bình cầu đựng nước làm thấu kính hội tụ tạm khi thiếu thấu kính.',
    ],
    cautions: [
      'Không dùng thấu kính để nhìn mặt trời, vì ánh sáng hội tụ làm bỏng mắt và cháy giấy hoặc da.',
      'Không chạm tay lên mặt thấu kính, vì dấu vân tay làm mờ ảnh; cầm vào rìa.',
      'Đặt thấu kính sao cho trục chính trùng với trục băng, vì lệch trục làm ảnh méo.',
      'Cất thấu kính vào hộp có lót mềm, vì mặt kính dễ xước và vỡ.',
    ],
    tips: [
      'Tìm vị trí ảnh rõ nhất bằng cách di chuyển màn qua lại quanh vị trí đó vài lần và lấy trung bình.',
      'Dùng phương pháp Bessel với hai vị trí thấu kính cho ảnh rõ để giảm sai số khi đo f.',
    ],
    specs: [
      { label: 'Tiêu cự phổ biến', value: '10 cm, 15 cm, 20 cm' },
      { label: 'Đường kính thường gặp', value: '4–5 cm' },
    ],
    pairsWith: [
      { id: 'optical-bench', why: 'Giữ thấu kính và vật, màn trên cùng một trục.' },
      { id: 'light-source', why: 'Cung cấp vật sáng để tạo ảnh.' },
      { id: 'screen', why: 'Hứng ảnh thật để đo khoảng cách ảnh.' },
      { id: 'concave-lens', why: 'Ghép hai thấu kính để thay đổi tiêu cự tổng hợp hoặc tạo hệ thiên văn.' },
      { id: 'ruler', why: 'Đo khoảng cách khi không có thang trên băng.' },
    ],
  },

  'concave-lens': {
    summary:
      'Thấu kính phân kì mỏng ở giữa và dày ở rìa, làm chùm tia song song tách ra, luôn cho ảnh ảo nhỏ hơn vật khi dùng một mình.',
    uses: [
      'Minh họa chùm tia phân kì và ảnh ảo của thấu kính phân kì.',
      'Xác định tiêu cự của thấu kính phân kì bằng cách ghép với thấu kính hội tụ.',
      'Điều chỉnh tiêu cự tổng hợp của hệ thấu kính.',
      'Mô hình hóa kính cận để giải thích cách khắc phục tật cận thị.',
    ],
    howTo: [
      'Gắn thấu kính phân kì lên băng quang học sát với thấu kính hội tụ đã biết tiêu cự f₁.',
      'Đặt vật sáng và dịch màn để lấy ảnh rõ nét của hệ hai thấu kính, đo tiêu cự hệ f.',
      'Tính tiêu cự của thấu kính phân kì từ 1/f = 1/f₁ + 1/f₂, với f₂ âm.',
      'Hoặc dùng thấu kính hội tụ tạo ảnh thật làm vật ảo cho thấu kính phân kì và đo d′ trên màn.',
    ],
    variants: [
      { name: 'Hai mặt lõm', note: 'Dạng thường gặp nhất, đối xứng, tiêu cự âm.' },
      { name: 'Một mặt phẳng, một mặt lõm', note: 'Dạng phẳng–lõm, dễ chế tạo, dùng cho thí nghiệm cơ bản.' },
      { name: 'Tiêu cự khác nhau (−10 cm đến −20 cm)', note: 'Chọn |f| lớn hơn tiêu cự của thấu kính hội tụ để hệ vẫn hội tụ.' },
    ],
    alternatives: [
      'Dùng kính cận có sẵn làm thấu kính phân kì cho thí nghiệm định tính khi không có bộ dụng cụ.',
      'Dùng gương cầu lồi để quan sát hiện tượng ảnh ảo nhỏ hơn vật, tương tự thấu kính phân kì.',
    ],
    cautions: [
      'Thấu kính phân kì một mình không tạo ảnh thật trên màn, nên cần ghép với thấu kính hội tụ để đo.',
      'Không chạm tay lên mặt thấu kính, vì dấu vân tay làm mờ; cầm vào rìa.',
      'Tránh dùng với thấu kính hội tụ có tiêu cự lớn hơn |f₂|, vì khi đó hệ trở thành phân kì và không hứng được ảnh.',
      'Không nhìn mặt trời qua thấu kính, vì ánh sáng tập trung có thể gây tổn thương mắt.',
    ],
    tips: [
      'Giữ khoảng cách giữa hai thấu kính nhỏ nhất có thể để công thức ghép sát cho kết quả chính xác hơn.',
    ],
    specs: [
      { label: 'Dấu của tiêu cự', value: 'âm (f < 0)' },
      { label: 'Tiêu cự phổ biến', value: '−10 cm đến −20 cm' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Ghép để đo tiêu cự hoặc tạo hệ quang học.' },
      { id: 'optical-bench', why: 'Giữ các thấu kính cùng trục.' },
      { id: 'screen', why: 'Hứng ảnh thật của hệ ghép.' },
      { id: 'light-source', why: 'Vật sáng cho hệ thấu kính.' },
    ],
  },

  'light-source': {
    summary:
      'Đèn chiếu (hộp tia sáng) là nguồn sáng đóng kín, phát chùm sáng hẹp hoặc vật sáng có hình dạng xác định để làm thí nghiệm quang hình.',
    uses: [
      'Tạo vật sáng (mũi tên hoặc chữ F) để khảo sát ảnh qua thấu kính.',
      'Tạo chùm tia hẹp để khảo sát phản xạ và khúc xạ ánh sáng.',
      'Tạo chùm sáng song song khi đặt tại tiêu điểm của một thấu kính.',
      'Khảo sát sự tán sắc ánh sáng trắng qua lăng kính.',
    ],
    howTo: [
      'Nối đèn vào nguồn có điện áp phù hợp với đèn, ví dụ 12 V, với công tắc mở.',
      'Đặt đèn ở đầu băng quang học và chỉnh sao cho chùm sáng đi dọc trục băng.',
      'Chọn khe, mặt nạ hoặc vật sáng phù hợp với thí nghiệm.',
      'Bật đèn trong phòng ít ánh sáng để vết sáng rõ nét hơn.',
      'Tắt đèn khi không dùng để tránh nóng và hao bóng.',
    ],
    variants: [
      { name: 'Hộp tia sáng một khe', note: 'Phát một tia hẹp, dùng cho phản xạ, khúc xạ trên bảng.' },
      { name: 'Hộp tia nhiều khe', note: 'Phát 3 đến 5 tia song song, thấy rõ chùm hội tụ hoặc phân kì.' },
      { name: 'Đèn vật sáng hình mũi tên', note: 'Có nhãn hình để xem ảnh đảo ngược hay cùng chiều.' },
    ],
    alternatives: [
      'Dùng đèn pin kèm mặt nạ khe bằng bìa khi không có hộp tia sáng.',
      'Dùng laser pointer cho một tia sáng rất hẹp, nhưng phải tuân thủ các quy tắc an toàn laser.',
    ],
    cautions: [
      'Đèn nóng sau khi bật một lúc, không chạm vào vỏ đèn và không để giấy hoặc nhựa sát đèn.',
      'Không nhìn thẳng vào bóng đèn sáng, vì ánh sáng mạnh gây chói và hại mắt.',
      'Cấp đúng điện áp định mức cho đèn, vì quá áp làm cháy bóng.',
      'Để đèn nguội rồi mới thay bóng và không chạm vào bóng bằng tay trần để tránh dấu tay làm nóng cục bộ.',
    ],
    tips: [
      'Dùng nền giấy trắng dưới vết tia để theo dõi đường đi của tia sáng.',
    ],
    specs: [
      { label: 'Điện áp thường gặp', value: '6 V hoặc 12 V' },
      { label: 'Công suất thường gặp', value: '12–25 W' },
    ],
    pairsWith: [
      { id: 'optical-bench', why: 'Giữ đèn trên trục quang cùng các linh kiện khác.' },
      { id: 'convex-lens', why: 'Tạo ảnh của vật sáng.' },
      { id: 'prism', why: 'Tán sắc chùm sáng trắng.' },
      { id: 'glass-block', why: 'Khảo sát khúc xạ qua khối thủy tinh.' },
      { id: 'power-supply', why: 'Cấp điện cho đèn.' },
    ],
  },

  screen: {
    summary:
      'Màn chắn là tấm phẳng màu trắng, nhám, dùng để hứng ảnh thật hoặc vết sáng và quan sát độ rõ nét của ảnh.',
    uses: [
      'Hứng ảnh thật của vật sáng qua thấu kính để đo khoảng cách ảnh.',
      'Quan sát vân nhiễu xạ và giao thoa của ánh sáng.',
      'Hứng quang phổ tán sắc qua lăng kính.',
      'Làm phông nền để thấy đường đi của tia sáng.',
    ],
    howTo: [
      'Gắn màn lên chân đế trượt của băng quang học, mặt màn vuông góc với trục.',
      'Chỉnh độ cao để tâm màn nằm trên trục của hệ quang học.',
      'Dịch màn dọc băng đến vị trí ảnh sáng và rõ nhất.',
      'Đọc vị trí màn trên thang để tính khoảng cách đến thấu kính.',
    ],
    variants: [
      { name: 'Màn trắng nhám', note: 'Tán xạ đều ánh sáng, thấy ảnh từ nhiều hướng, dùng phổ biến nhất.' },
      { name: 'Màn có lưới ô vuông', note: 'Có lưới giúp đo kích thước ảnh trực tiếp và tính độ phóng đại.' },
      { name: 'Màn mờ trong suốt', note: 'Cho phép nhìn ảnh từ phía sau màn, tiện cho quan sát chung cả lớp.' },
    ],
    alternatives: [
      'Dùng tờ giấy trắng dán lên bìa cứng khi không có màn chuyên dụng.',
      'Dùng tường trắng cho ảnh lớn, khi ánh sáng yếu hoặc phòng tối.',
    ],
    cautions: [
      'Đặt màn vuông góc với trục, vì màn nghiêng làm ảnh méo và khó chọn điểm rõ nhất.',
      'Không để laser chiếu vào mắt khi nhìn màn từ phía trước, vì chùm phản xạ vẫn có thể gây hại.',
      'Tránh để màn bám bụi hoặc nhăn, vì bề mặt không đều làm mờ ảnh.',
      'Quan sát độ rõ nhất bằng cách dịch màn tới lui, không vội dừng ở vị trí đầu tiên.',
    ],
    tips: [
      'Làm tối phòng và dùng màn trắng tăng tương phản, giúp xác định vị trí ảnh rõ nét chính xác hơn.',
    ],
    specs: [
      { label: 'Kích thước thường gặp', value: 'khoảng 10 × 10 cm' },
    ],
    pairsWith: [
      { id: 'convex-lens', why: 'Hứng ảnh thật do thấu kính tạo ra.' },
      { id: 'light-source', why: 'Vật sáng chiếu lên màn qua thấu kính.' },
      { id: 'optical-bench', why: 'Đỡ và dịch màn dọc trục.' },
      { id: 'diffraction-grating', why: 'Quan sát các vân nhiễu xạ trên màn.' },
      { id: 'laser', why: 'Vết sáng của laser trên màn để đo khoảng cách vân.' },
    ],
  },

  prism: {
    summary:
      'Lăng kính tam giác bằng thủy tinh làm lệch tia sáng khi khúc xạ và tán sắc ánh sáng trắng thành dải màu.',
    uses: [
      'Tán sắc ánh sáng trắng thành quang phổ liên tục từ đỏ đến tím.',
      'Đo góc lệch cực tiểu để xác định chiết suất thủy tinh.',
      'Quan sát hiện tượng phản xạ toàn phần bên trong lăng kính.',
      'Khảo sát đường đi của tia sáng khi khúc xạ qua hai mặt.',
    ],
    howTo: [
      'Đặt lăng kính lên tờ giấy trắng và vẽ đường viền của lăng kính.',
      'Chiếu một chùm tia hẹp tới một mặt bên của lăng kính, góc tới khoảng 40–60°.',
      'Đánh dấu hai điểm trên tia tới và hai điểm trên tia ló, rồi bỏ lăng kính và nối các điểm để vẽ đường đi tia.',
      'Xoay lăng kính để tìm vị trí góc lệch nhỏ nhất, đo góc lệch cực tiểu D.',
      'Tính chiết suất theo n = sin((A + D)/2) / sin(A/2) với A là góc chiết quang.',
    ],
    variants: [
      { name: 'Lăng kính tam giác đều (A = 60°)', note: 'Thông dụng nhất, dùng cho tán sắc và đo chiết suất.' },
      { name: 'Lăng kính vuông cân (45°–90°–45°)', note: 'Dùng cho phản xạ toàn phần, đổi hướng tia 90° hoặc 180°.' },
      { name: 'Lăng kính nhựa acrylic', note: 'Rẻ và bền, chiết suất khoảng 1,49, nhưng dễ xước.' },
    ],
    alternatives: [
      'Dùng cốc thủy tinh đựng nước hoặc bể nước nông có gương đặt nghiêng để tạo cầu vồng tán sắc.',
      'Dùng đĩa CD hoặc cách tử để quan sát quang phổ khi không có lăng kính.',
    ],
    cautions: [
      'Cầm lăng kính ở hai mặt đáy, không chạm vào mặt quang học, vì vân tay làm mờ và tán xạ ánh sáng.',
      'Không dùng lăng kính để nhìn trực tiếp mặt trời, vì ánh sáng tập trung có thể gây hại cho mắt.',
      'Cất lăng kính vào hộp lót mềm, vì cạnh dễ mẻ và vỡ.',
      'Dùng chùm tia hẹp để đo, vì chùm rộng làm đường đi không rõ ràng.',
    ],
    tips: [
      'Quan sát tia ló bằng cách nhìn qua mặt kia của lăng kính thay vì trực tiếp thấy các vết sáng nhòe.',
    ],
    specs: [
      { label: 'Góc chiết quang phổ biến', value: '60°' },
      { label: 'Chiết suất thủy tinh crown điển hình', value: 'khoảng 1,5' },
    ],
    pairsWith: [
      { id: 'light-source', why: 'Cung cấp chùm tia hẹp để chiếu vào lăng kính.' },
      { id: 'screen', why: 'Hứng quang phổ tán sắc.' },
      { id: 'glass-block', why: 'So sánh khúc xạ qua khối thủy tinh và lăng kính.' },
      { id: 'laser', why: 'Chùm đơn sắc để đo chiết suất chính xác.' },
      { id: 'ruler', why: 'Đo khoảng cách giữa các điểm khi vẽ tia sáng.' },
    ],
  },

  'plane-mirror': {
    summary:
      'Gương phẳng phản xạ ánh sáng theo định luật phản xạ, cho ảnh ảo bằng vật và đối xứng với vật qua mặt gương.',
    uses: [
      'Kiểm nghiệm định luật phản xạ: góc phản xạ bằng góc tới.',
      'Xác định vị trí ảnh ảo qua gương phẳng bằng phương pháp thị sai.',
      'Đổi hướng chùm sáng trong hệ quang học.',
      'Quan sát ảnh qua hai gương đặt nghiêng để thấy nhiều ảnh.',
    ],
    howTo: [
      'Đặt gương thẳng đứng trên tờ giấy trắng và vẽ đường thẳng theo mặt phản xạ.',
      'Vẽ đường pháp tuyến vuông góc với mặt gương tại điểm tới.',
      'Chiếu tia sáng hẹp tới điểm tới và đánh dấu hai điểm trên tia tới và tia phản xạ.',
      'Bỏ gương, nối các điểm để vẽ tia và đo góc tới i và góc phản xạ r bằng thước đo góc.',
      'Lặp lại với các góc tới khác nhau và so sánh i với r.',
    ],
    variants: [
      { name: 'Gương phẳng có đế', note: 'Có đế để đứng thẳng, tiện cho thí nghiệm trên giấy.' },
      { name: 'Gương mặt sau (phản xạ mặt sau)', note: 'Lớp bạc ở sau kính, ảnh thứ cấp có thể làm rối khi đo.' },
      { name: 'Gương bề mặt (phản xạ mặt trước)', note: 'Phản xạ trên mặt trước, cho ảnh sạch và đo chính xác hơn.' },
    ],
    alternatives: [
      'Dùng tấm kim loại bóng như giấy nhôm phẳng khi thiếu gương, độ phản xạ kém hơn và dễ nhăn.',
      'Dùng mặt nước phẳng làm gương nằm ngang để quan sát phản xạ.',
    ],
    cautions: [
      'Không để chùm laser hoặc ánh sáng mạnh phản xạ vào mắt, vì gương làm hướng chùm đi ngoài dự kiến.',
      'Cầm gương ở mép, vì chạm vào mặt gương để lại dấu vân tay và làm vết xước.',
      'Đặt gương đúng đường vẽ, vì lệch làm sai góc đo.',
      'Cẩn thận cạnh gương sắc hoặc vỡ, vì có thể cứa tay.',
    ],
    tips: [
      'Dùng chùm sáng hẹp, rõ nét và đánh dấu điểm xa nhau để vẽ tia chính xác hơn.',
    ],
    specs: [
      { label: 'Định luật phản xạ', value: 'góc phản xạ = góc tới' },
    ],
    pairsWith: [
      { id: 'light-source', why: 'Chùm tia hẹp tới gương.' },
      { id: 'laser', why: 'Tia sáng rất mảnh dễ quan sát khi phản xạ, cần chú ý an toàn.' },
      { id: 'screen', why: 'Hứng vết sáng phản xạ.' },
      { id: 'ruler', why: 'Vẽ pháp tuyến và các đường tia.' },
    ],
  },

  'glass-block': {
    summary:
      'Khối thủy tinh là bản mặt song song hoặc khối bán trụ, dùng khảo sát khúc xạ ánh sáng và xác định chiết suất.',
    uses: [
      'Kiểm nghiệm định luật Snell n₁·sin i = n₂·sin r.',
      'Xác định chiết suất của thủy tinh từ đồ thị sin i theo sin r.',
      'Quan sát độ dịch ngang của tia ló qua bản mặt song song.',
      'Tìm góc giới hạn phản xạ toàn phần với khối bán trụ.',
    ],
    howTo: [
      'Đặt khối thủy tinh lên tờ giấy trắng và vẽ viền quanh khối.',
      'Chiếu tia sáng hẹp tới mặt khối với góc tới đã chọn và đánh dấu hai điểm trên tia tới.',
      'Đánh dấu hai điểm trên tia ló ở phía bên kia khối.',
      'Bỏ khối, nối các điểm, vẽ pháp tuyến và đo góc tới i và góc khúc xạ r.',
      'Tính chiết suất n = sin i / sin r và lặp lại với nhiều góc, lấy trung bình hoặc vẽ đồ thị.',
    ],
    variants: [
      { name: 'Bản mặt song song', note: 'Tia ló song song với tia tới nhưng dịch ngang, dùng khảo sát khúc xạ cơ bản.' },
      { name: 'Khối bán trụ', note: 'Tia hướng tâm đi thẳng qua mặt cong, dễ đo góc khúc xạ và góc giới hạn.' },
      { name: 'Khối nhựa acrylic', note: 'Rẻ, chiết suất khoảng 1,49, dễ xước hơn thủy tinh.' },
    ],
    alternatives: [
      'Dùng bể nước hình hộp để quan sát khúc xạ qua nước thay cho thủy tinh.',
      'Dùng lăng kính để khảo sát khúc xạ khi góc lệch lớn hơn.',
    ],
    cautions: [
      'Cầm khối ở các cạnh bên, vì chạm vào mặt quang học để lại vân tay làm mờ tia.',
      'Đặt khối nhẹ nhàng, vì cạnh thủy tinh dễ mẻ khi va chạm.',
      'Không dùng laser mạnh chiếu thẳng vào mắt sau khối, vì tia ló và các tia phản xạ vẫn có thể gây hại.',
      'Dùng chùm tia hẹp và đánh dấu các điểm xa nhau, vì chùm rộng khó xác định hướng.',
    ],
    tips: [
      'Với khối bán trụ, cho tia đi vào qua tâm mặt phẳng để tia luôn đi thẳng khi qua mặt cong, không bị khúc xạ lần hai.',
    ],
    specs: [
      { label: 'Chiết suất thủy tinh crown điển hình', value: 'khoảng 1,5' },
      { label: 'Chiết suất acrylic điển hình', value: 'khoảng 1,49' },
    ],
    pairsWith: [
      { id: 'light-source', why: 'Cung cấp chùm tia hẹp tới khối.' },
      { id: 'laser', why: 'Tia sáng mảnh, rõ nét để đo góc.' },
      { id: 'prism', why: 'So sánh khúc xạ với lăng kính.' },
      { id: 'ruler', why: 'Vẽ pháp tuyến và đo khoảng cách điểm.' },
    ],
  },

  laser: {
    summary:
      'Đèn laser (bút laser) phát chùm sáng đơn sắc, song song và rất hẹp, dùng cho thí nghiệm quang hình, nhiễu xạ và giao thoa.',
    uses: [
      'Tạo tia sáng hẹp để khảo sát phản xạ và khúc xạ.',
      'Chiếu qua cách tử hoặc khe để quan sát vân nhiễu xạ.',
      'Đo bước sóng ánh sáng từ khoảng cách vân.',
      'Làm chùm sáng chuẩn thẳng để căn chỉnh hệ quang học.',
    ],
    howTo: [
      'Đọc nhãn cấp laser trên thân, laser học đường là cấp 2 hoặc thấp hơn, công suất dưới 1 mW.',
      'Cố định laser trên giá hoặc băng quang học, hướng chùm theo trục thí nghiệm và chắc chắn không chiếu vào người.',
      'Đặt màn chắn ở cuối đường chùm sáng để chặn tia.',
      'Bật laser khi tất cả đã sẵn sàng và mọi người đã biết hướng chùm.',
      'Tắt laser ngay sau khi thu số liệu và tháo pin khi cất.',
    ],
    variants: [
      { name: 'Laser đỏ 650 nm', note: 'Phổ biến, rẻ, bước sóng khoảng 630–680 nm, dễ nhìn trên màn tối.' },
      { name: 'Laser xanh lục 532 nm', note: 'Mắt nhạy hơn nên cùng công suất sáng hơn, nhưng đắt hơn.' },
      { name: 'Laser He–Ne', note: 'Chùm rất ổn định, bước sóng 632,8 nm, dùng cho thí nghiệm chính xác.' },
    ],
    alternatives: [
      'Dùng đèn chiếu với khe hẹp khi không có laser hoặc khi muốn tránh rủi ro mắt.',
      'Dùng đèn LED có khe và thấu kính tạo chùm gần song song cho thí nghiệm cơ bản.',
    ],
    cautions: [
      'Không bao giờ nhìn thẳng vào chùm laser hoặc chiếu vào người, vì có thể làm tổn thương võng mạc.',
      'Chú ý các phản xạ từ bề mặt bóng như gương, kim loại và kính, vì tia phản xạ vẫn có thể vào mắt.',
      'Không dùng laser công suất lớn (từ cấp 3 trở lên) trong lớp học, vì nguy cơ hại mắt và cháy.',
      'Cất laser nơi trẻ em không với tới, vì dễ vô tình chiếu vào mắt.',
    ],
    tips: [
      'Giữ chùm laser ở dưới tầm mắt khi ngồi, và chắn đường tia bằng bìa tối màu.',
    ],
    specs: [
      { label: 'Cấp laser học đường', value: 'cấp 2, dưới 1 mW' },
      { label: 'Bước sóng laser đỏ', value: 'khoảng 630–680 nm' },
    ],
    pairsWith: [
      { id: 'diffraction-grating', why: 'Tạo các vân nhiễu xạ để đo bước sóng.' },
      { id: 'screen', why: 'Hứng vết sáng và các vân trên màn.' },
      { id: 'optical-bench', why: 'Giữ laser và các linh kiện thẳng hàng.' },
      { id: 'plane-mirror', why: 'Đổi hướng chùm laser, nhớ để ý phản xạ.' },
      { id: 'glass-block', why: 'Khảo sát khúc xạ với tia rất hẹp.' },
    ],
  },

  'diffraction-grating': {
    summary:
      'Cách tử nhiễu xạ là tấm có rất nhiều khe song song cách đều, tách ánh sáng thành các cực đại nhiễu xạ để đo bước sóng.',
    uses: [
      'Đo bước sóng của laser hoặc ánh sáng đơn sắc từ vị trí các cực đại.',
      'Phân tích quang phổ của đèn bằng cách quan sát các bậc nhiễu xạ.',
      'Minh họa giao thoa ánh sáng qua nhiều khe.',
      'So sánh nhiễu xạ của các màu khác nhau.',
    ],
    howTo: [
      'Gắn cách tử vuông góc với chùm laser trên băng quang học, có các vạch cách tử thẳng đứng.',
      'Đặt màn cách cách tử một khoảng L đo được, thường 1–2 m.',
      'Bật laser (chú ý an toàn) và đo khoảng cách x từ cực đại trung tâm tới cực đại bậc m.',
      'Tính góc θ từ tanθ = x/L, rồi tính bước sóng λ = d·sinθ / m, với d là chu kì cách tử.',
      'Lặp lại với nhiều bậc và lấy trung bình λ.',
    ],
    variants: [
      { name: 'Cách tử 300 vạch/mm', note: 'Góc nhiễu xạ nhỏ, bậc cao dễ thấy, thích hợp khi muốn nhiều bậc.' },
      { name: 'Cách tử 600 vạch/mm', note: 'Cân bằng giữa số bậc và góc, phổ biến trong thí nghiệm.' },
      { name: 'Cách tử 1000 vạch/mm', note: 'Góc rộng, tách vạch tốt hơn nhưng chỉ thấy ít bậc.' },
    ],
    alternatives: [
      'Dùng đĩa CD hoặc DVD làm cách tử phản xạ gần đúng để quan sát nhiễu xạ.',
      'Dùng sợi tóc đơn lẻ trong chùm laser để đo bề dày bằng kiểu nhiễu xạ khe hẹp.',
    ],
    cautions: [
      'Không chạm vào mặt cách tử, vì vân tay làm hỏng các vạch rất mịn và không lau chùi được.',
      'Đặt cách tử vuông góc với chùm tới, vì nghiêng làm sai các công thức đã dùng.',
      'Chùm laser đi qua cách tử tạo thêm nhiều tia phụ, nên che mắt khỏi các tia và các phản xạ.',
      'Đo x ở khoảng cách đủ xa để sai số đọc nhỏ so với x.',
    ],
    tips: [
      'Đo khoảng cách giữa hai cực đại đối xứng hai bên rồi chia đôi để tránh sai số vị trí trung tâm.',
    ],
    specs: [
      { label: 'Mật độ vạch phổ biến', value: '300, 600, 1000 vạch/mm' },
      { label: 'Công thức cực đại', value: 'd·sinθ = m·λ' },
    ],
    pairsWith: [
      { id: 'laser', why: 'Nguồn đơn sắc song song để thấy rõ các cực đại.' },
      { id: 'screen', why: 'Hứng các vạch nhiễu xạ để đo khoảng cách.' },
      { id: 'optical-bench', why: 'Giữ cách tử và màn thẳng hàng với laser.' },
      { id: 'ruler', why: 'Đo khoảng cách L và x.' },
    ],
  },

  calorimeter: {
    summary:
      'Nhiệt lượng kế là bình cách nhiệt có khuấy và nhiệt kế, dùng đo nhiệt lượng trao đổi trong các thí nghiệm về nhiệt.',
    uses: [
      'Đo nhiệt dung riêng của kim loại bằng phương pháp hỗn hợp.',
      'Đo nhiệt hóa hơi hoặc nhiệt nóng chảy trong thí nghiệm đơn giản.',
      'Đo nhiệt tỏa ra hoặc thu vào của phản ứng hòa tan, trung hòa.',
      'Đo công suất bộ đun điện bằng cách quan sát nhiệt độ tăng.',
    ],
    howTo: [
      'Cân khối lượng bình nhiệt lượng kế (cùng que khuấy) rồi đổ lượng nước đã biết khối lượng vào.',
      'Đo nhiệt độ ban đầu của nước sau khi khuấy nhẹ.',
      'Thả vật hoặc chất cần đo (đã biết khối lượng và nhiệt độ) vào bình rồi đậy nắp nhanh.',
      'Khuấy đều và đọc nhiệt độ cao nhất hoặc ổn định, ghi lại nhiệt độ cuối.',
      'Áp dụng phương trình cân bằng nhiệt, tính cả nhiệt dung của bình và que khuấy.',
    ],
    variants: [
      { name: 'Nhiệt lượng kế kim loại hai lớp', note: 'Bình trong bằng đồng hoặc nhôm đặt trong bình ngoài, giữa là không khí cách nhiệt.' },
      { name: 'Nhiệt lượng kế cốc xốp', note: 'Hai cốc xốp lồng nhau, rẻ, cách nhiệt tốt cho thí nghiệm cơ bản.' },
      { name: 'Nhiệt lượng kế có dây đun', note: 'Có dây điện trở bên trong, dùng đo nhiệt dung riêng bằng cách đun điện.' },
    ],
    alternatives: [
      'Dùng hai cốc xốp lồng nhau có nắp làm nhiệt lượng kế đơn giản khi không có bình chuyên dụng.',
      'Dùng bình giữ nhiệt (phích) nhỏ cho thí nghiệm định tính khi thiếu dụng cụ.',
    ],
    cautions: [
      'Khuấy đều trước khi đọc nhiệt độ, vì nhiệt độ phân bố không đều làm sai kết quả.',
      'Đọc nhiệt độ cao nhất hoặc ổn định, vì đọc sớm hay muộn đều gây sai số do tỏa nhiệt.',
      'Tính nhiệt dung của bình nhiệt lượng kế và que khuấy, vì bỏ qua làm kết quả lệch đáng kể.',
      'Khi dùng nước nóng hoặc nước sôi, cẩn thận bỏng và đừng đổ vật nóng làm nước bắn.',
    ],
    tips: [
      'Đậy nắp nhanh sau khi thả vật vào để giảm mất nhiệt ra môi trường.',
      'Chọn nhiệt độ đầu của nước thấp hơn nhiệt độ phòng một chút để bù lại lượng nhiệt mất khi trao đổi.',
    ],
    specs: [
      { label: 'Nhiệt dung riêng của nước', value: 'khoảng 4200 J/(kg·K)' },
      { label: 'Dung tích thường gặp', value: '100–250 mL' },
    ],
    pairsWith: [
      { id: 'thermometer', why: 'Đo nhiệt độ ban đầu và cuối của nước.' },
      { id: 'balance', why: 'Cân khối lượng nước, vật và bình.' },
      { id: 'beaker', why: 'Đun nóng nước hoặc vật trước khi thả vào.' },
      { id: 'stopwatch', why: 'Ghi thời gian khi theo dõi nhiệt độ theo thời gian.' },
      { id: 'power-supply', why: 'Cấp điện cho dây đun trong nhiệt lượng kế điện.' },
    ],
  },

  'tuning-fork': {
    summary:
      'Âm thoa là thanh kim loại hình chữ U dao động với một tần số xác định khi được gõ, phát ra âm thuần.',
    uses: [
      'Tạo âm có tần số chuẩn để khảo sát âm thanh.',
      'Quan sát hiện tượng cộng hưởng giữa hai âm thoa cùng tần số.',
      'Đo tốc độ âm bằng cột không khí cộng hưởng.',
      'Quan sát dạng sóng âm trên dao động ký qua micro.',
    ],
    howTo: [
      'Cầm âm thoa ở cán và gõ nhẹ một nhánh lên miếng cao su hoặc đầu gối.',
      'Giữ âm thoa gần tai hoặc gần micro để nghe hoặc thu âm.',
      'Để đo tốc độ âm, đặt âm thoa đang rung phía trên miệng ống cộng hưởng.',
      'Điều chỉnh chiều dài cột không khí đến khi nghe âm to nhất, rồi đo chiều dài và tính v = 4·f·L (cộng hiệu chỉnh đầu ống).',
      'Làm dừng dao động bằng cách chạm nhẹ vào nhánh khi dùng xong.',
    ],
    variants: [
      { name: 'Âm thoa 440 Hz', note: 'Nốt la chuẩn, phổ biến nhất, dễ nghe và dễ so sánh.' },
      { name: 'Âm thoa 256 Hz hoặc 512 Hz', note: 'Nốt đô, thường dùng trong bộ âm thoa học đường.' },
      { name: 'Âm thoa có hộp cộng hưởng', note: 'Gắn trên hộp gỗ mở một đầu để khuếch đại âm, phục vụ thí nghiệm cộng hưởng.' },
    ],
    alternatives: [
      'Dùng ứng dụng tạo âm thuần trên điện thoại hoặc máy phát âm tần ghép loa khi không có âm thoa.',
      'Dùng đàn ghi-ta hoặc sáo ống làm nguồn âm khi chỉ cần quan sát định tính.',
    ],
    cautions: [
      'Gõ âm thoa trên miếng cao su hoặc đầu gối, không gõ lên cạnh bàn cứng, vì có thể làm lệch tần số hoặc nứt thanh.',
      'Không gõ quá mạnh, vì thanh có thể biến dạng và thay đổi tần số.',
      'Không chạm tay vào hai nhánh khi đang rung, vì tắt âm và có thể gây cảm giác tê.',
      'Giữ âm thoa sạch và khô, vì gỉ thay đổi khối lượng và tần số.',
    ],
    tips: [
      'Áp cán âm thoa đang rung lên mặt bàn hoặc hộp gỗ để âm to hơn nhờ cộng hưởng.',
    ],
    specs: [
      { label: 'Tần số phổ biến', value: '256 Hz, 440 Hz, 512 Hz' },
      { label: 'Tốc độ âm trong không khí ở 20 °C', value: 'khoảng 343 m/s' },
    ],
    pairsWith: [
      { id: 'oscilloscope', why: 'Quan sát dạng sóng của âm thoa qua micro.' },
      { id: 'stopwatch', why: 'Đo thời gian âm tắt dần.' },
      { id: 'ruler', why: 'Đo chiều dài cột không khí khi cộng hưởng.' },
      { id: 'graduated-cylinder', why: 'Ống đựng nước làm cột không khí cộng hưởng có chiều dài thay đổi.' },
    ],
  },
};
