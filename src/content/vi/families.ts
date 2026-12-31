import type { FamilyText } from '../types.ts';
import type { FamilyId } from '../../data/types.ts';

export const families: Record<FamilyId, FamilyText> = {
  'ground-joint': {
    summary: 'Một đầu côn (dương) mài nhám cắm vào một ổ (âm) mài nhám cùng cỡ, cho mối nối kín khí, chịu nhiệt và tháo lắp được. Đây là cách ghép chuẩn của mọi bộ thủy tinh hữu cơ: chưng cất, hồi lưu, chiết Soxhlet.',
    howTo: [
      'Kiểm tra hai mặt nhám sạch, khô, không sứt mẻ và cùng cỡ (ví dụ đều là 24/29).',
      'Với hệ chân không hoặc dung dịch kiềm, bôi một vệt mỡ mỏng quanh nửa trên của côn; với dung môi hữu cơ thường để khô hoặc dùng ống lót PTFE.',
      'Cắm côn vào ổ rồi xoay nhẹ một phần tư vòng tới khi mặt nhám trong đều.',
      'Gài kẹp khớp (Keck) ở những khớp không tự giữ bằng trọng lượng, nhất là khớp nằm nghiêng và bình hứng.',
      'Khi tháo: xoay nhẹ rồi kéo thẳng theo trục, không bẻ ngang.',
    ],
    dos: [
      'Kẹp giá ở cổ bình ngay dưới khớp để khớp không phải chịu trọng lượng cả hệ.',
      'Dùng khớp chuyển (côn to – ổ nhỏ hoặc ngược lại) khi hai dụng cụ khác cỡ.',
      'Tháo rời các khớp ngay sau khi hệ nguội, trước khi cất.',
    ],
    donts: [
      'Không để dung dịch kiềm đặc (NaOH, KOH) đọng ở khớp: thủy tinh bị ăn mòn và khớp dính chết.',
      'Không bôi mỡ quá nhiều: mỡ chảy vào bình làm bẩn sản phẩm.',
      'Không ép hai khớp khác cỡ hoặc khác chuẩn (ISO với ASTM) vào nhau.',
      'Không đun một hệ kín hoàn toàn: luôn phải có một lối thông với khí quyển.',
    ],
    sizes: [
      { label: 'Cách ghi cỡ', value: 'đường kính đầu lớn / chiều dài phần nhám, tính bằng mm; độ côn 1:10' },
      { label: 'Chuẩn ISO / DIN', value: '14/23 · 19/26 · 24/29 · 29/32' },
      { label: 'Chuẩn Mỹ (ASTM)', value: '14/20 · 19/22 · 24/40' },
    ],
    roles: {
      ring: 'Vòng đỡ giữ bình cầu đứng trên bàn.',
      flask: 'Cổ bình là ổ (âm) 24/29.',
      claisen: 'Một côn phía dưới, hai ổ phía trên.',
      stopper: 'Nút nhám đậy cổ chưa dùng.',
      cond: 'Côn của sinh hàn cắm vào ổ bên.',
    },
    notes: ['Côn cắm vào ổ', 'cùng cỡ 24/29'],
  },
  hose: {
    summary: 'Ống cao su hoặc silicone lồng lên đầu khấc (ô-liu) hay đầu ống thủy tinh trơn để dẫn nước làm mát, khí đốt, khí phản ứng hoặc nối tới bơm chân không. Mối nối kín nhờ ống ôm chặt, không cần mài.',
    howTo: [
      'Chọn ống có đường kính trong nhỏ hơn đầu nối một chút; ống chân không phải là loại thành dày.',
      'Cắt đầu ống vuông góc; làm ướt đầu ống bằng nước (hoặc một giọt glycerol) cho trơn.',
      'Cầm sát đầu thủy tinh, vừa đẩy vừa xoay ống qua ít nhất hai khấc.',
      'Với nước có áp và với gas, siết thêm đai kẹp ống.',
      'Mở nguồn thật chậm, quan sát mọi mối nối trước khi tăng lưu lượng.',
    ],
    dos: [
      'Nước làm mát luôn vào ở nhánh thấp và ra ở nhánh cao để vỏ sinh hàn đầy nước.',
      'Đặt một bình bẫy giữa dụng cụ và bơm chân không để chất lỏng không bị hút vào bơm.',
      'Để ống đi vòng cung thoải mái, tránh xa bếp và mặt nóng.',
    ],
    donts: [
      'Không dùng ống đã nứt, cứng hoặc dính nhớt.',
      'Không dùng ống thành mỏng cho chân không: ống bẹp lại và chặn dòng.',
      'Không giật ống đã dính khỏi đầu thủy tinh: rạch dọc ống bằng dao rồi bóc ra.',
      'Không để ống gập hay bị đè dưới chân giá.',
    ],
    sizes: [
      { label: 'Ống nước, ống khí', value: 'đường kính trong khoảng 6–8 mm' },
      { label: 'Ống chân không', value: 'thành dày, không bẹp khi hút' },
      { label: 'Vật liệu', value: 'cao su, silicone, PVC; PTFE cho hóa chất ăn mòn' },
    ],
    roles: { flask: 'Nhánh hút có khấc.', pump: 'Cổng hút của bơm.' },
    notes: ['Ống lồng qua ít nhất hai khấc'],
    links: { '0': 'Ống chân không thành dày.' },
  },
  stopper: {
    summary: 'Nút cao su hoặc nút bấc đậy kín cổ trơn; ống thủy tinh, nhiệt kế hay cuống phễu đi xuyên qua lỗ khoan trên nút. Đây là cách ghép của dụng cụ phổ thông, không cần khớp nhám.',
    howTo: [
      'Chọn nút sao cho khoảng một phần ba tới một nửa chiều cao nút nằm trong cổ bình.',
      'Chọn lỗ nút nhỏ hơn ống một chút để ôm kín.',
      'Bôi trơn ống và lỗ nút bằng nước hoặc glycerol.',
      'Quấn khăn quanh tay, cầm ống sát nút và vừa xoay vừa đẩy từng đoạn ngắn.',
      'Ấn nút vào cổ bình bằng động tác xoay nhẹ; không đóng mạnh.',
    ],
    dos: [
      'Bo tròn đầu ống thủy tinh bằng lửa trước khi luồn qua nút.',
      'Dùng nút hai lỗ khi cần vừa nạp chất lỏng vừa dẫn khí ra.',
      'Với dung môi hữu cơ, chọn nút bấc bọc giấy bạc hoặc chuyển sang khớp nhám.',
    ],
    donts: [
      'Không cầm ống ở xa nút rồi đẩy: ống gãy và đâm vào lòng bàn tay. Đây là một trong những tai nạn thủy tinh hay gặp nhất.',
      'Không đậy kín bình đang đun hoặc đang sinh khí.',
      'Không để nút cao su tiếp xúc lâu với brom, axit nitric đặc hay dung môi hữu cơ.',
      'Không cố rút ống đã dính: cắt bỏ nút.',
    ],
    sizes: [
      { label: 'Cỡ nút', value: 'đánh số theo đường kính; thử trực tiếp với cổ bình' },
      { label: 'Số lỗ', value: 'không lỗ, một lỗ, hai lỗ' },
    ],
    roles: { flask: 'Cổ trơn nhận nút.', stopper: 'Nút cao su một lỗ.', tube: 'Ống dẫn khí luồn qua lỗ nút.' },
    notes: ['Tới bình thu khí'],
  },
  pour: {
    summary: 'Mối nối hở: mỏ rót, cuống phễu, đầu buret, đầu pipet đưa chất lỏng vào miệng hoặc cổ một dụng cụ khác; đầu dò (nhiệt kế, điện cực) nhúng vào chất lỏng. Không kín khí, nhưng vẫn có quy tắc để không bắn và không sai thể tích.',
    howTo: [
      'Đặt bình nhận vững trên bàn hoặc trên giá, ngang tầm tay.',
      'Đưa đầu rót vào trong miệng bình nhận; khi rót từ cốc, cho chất lỏng chảy men theo đũa thủy tinh.',
      'Với phễu: nhấc phễu hé lên hoặc chèn một mẩu giấy để không khí trong bình thoát ra.',
      'Với đầu dò: nhúng ngập phần cảm biến, không chạm đáy và thành bình.',
    ],
    dos: [
      'Cho cuống phễu lọc chạm thành cốc hứng để dịch chảy thành dòng, không bắn.',
      'Tráng dụng cụ chuyển (cốc, phễu, đũa) và gộp nước tráng khi cần chuyển định lượng.',
      'Đọc thể tích ở đáy mặt khum, mắt ngang mực chất lỏng.',
    ],
    donts: [
      'Không rót hóa chất ở độ cao ngang mặt.',
      'Không rót chất lỏng nóng vào dụng cụ đo thể tích (bình định mức, buret, pipet).',
      'Không để đầu buret hay pipet chạm vào dung dịch trong bình nhận.',
      'Không rót ngược hóa chất thừa vào chai gốc.',
    ],
    roles: { flask: 'Cổ bình nhận chất lỏng.', funnel: 'Cuống phễu đưa vào trong cổ bình.' },
    notes: ['Hở một khe cho không khí thoát ra'],
  },
  clamp: {
    summary: 'Khớp nối chữ thập bắt vào trụ giá; càng kẹp ôm lấy vùng được phép kẹp trên dụng cụ (cổ bình, thân buret, thân sinh hàn). Giá và kẹp là bộ xương giữ cho cả hệ thẳng hàng và không đè lên các mối nối.',
    howTo: [
      'Đặt đế giá sao cho dụng cụ nằm phía trên đế, không chìa ra ngoài.',
      'Bắt khớp nối vào trụ với rãnh đỡ ngửa lên, để nếu vít lỏng thì kẹp vẫn nằm trong rãnh.',
      'Kẹp vào đúng vùng kẹp, càng kẹp có lót (bấc, cao su hoặc sợi thủy tinh).',
      'Siết vừa đủ giữ: dụng cụ không tuột nhưng vẫn xoay được bằng tay.',
      'Lắp từ dưới lên, kẹp bình trước; tháo theo thứ tự ngược lại.',
    ],
    dos: [
      'Kẹp ở cổ bình, ngay dưới khớp hoặc vành miệng.',
      'Dùng thêm một kẹp cho mỗi chi tiết dài hoặc nặng (sinh hàn, cột).',
      'Chỉnh cho các trục thẳng hàng trước khi siết: nới kẹp, để khớp tự vào vị trí rồi mới siết lại.',
    ],
    donts: [
      'Không dùng càng kẹp kim loại trần lên thủy tinh, nhất là thủy tinh nóng.',
      'Không siết kẹp để ép hai khớp lệch trục vào nhau: thủy tinh nứt khi nóng lên.',
      'Không kẹp vào thân bầu, vào khóa hay vào nhánh bên.',
      'Không treo cả hệ nặng lên một kẹp duy nhất.',
    ],
    sizes: [
      { label: 'Trụ giá', value: 'đường kính khoảng 10–13 mm, cao 50–100 cm' },
      { label: 'Kẹp', value: 'hai càng, ba càng (vạn năng), kẹp buret đôi' },
    ],
    roles: { stand: 'Trụ và đế giá.', burette: 'Thân buret là vùng kẹp.', flask: 'Bình nhận đặt trên đế giá.' },
    links: { '0': 'Kẹp ôm thân buret, giữ thẳng đứng.' },
  },
  support: {
    summary: 'Chồng đỡ theo phương thẳng đứng: nguồn nhiệt, mặt đỡ, lớp tản nhiệt rồi tới đáy dụng cụ. Thứ tự và loại mặt đỡ quyết định nhiệt tới đáy bình đều hay tập trung.',
    howTo: [
      'Đặt kiềng ba chân vững trên bàn chịu nhiệt, đèn ở giữa ba chân.',
      'Đặt lưới thép có lõi gốm (quen gọi là lưới amiăng) lên kiềng cho dụng cụ đáy phẳng; dùng tam giác sứ cho chén nung.',
      'Đặt dụng cụ đã lau khô mặt ngoài lên giữa lưới.',
      'Chỉnh độ cao sao cho đỉnh nón lửa xanh vừa chạm lưới.',
      'Bình cầu không tự đứng: đặt vào bếp bọc, bếp cách thủy hoặc kẹp trên giá.',
    ],
    dos: [
      'Dùng bàn nâng dưới bếp để có thể hạ nguồn nhiệt ngay lập tức.',
      'Thêm đá bọt hoặc khuấy từ trước khi bắt đầu đun chất lỏng.',
      'Đun dung môi dễ cháy bằng bếp cách thủy hoặc bếp bọc, không dùng ngọn lửa.',
    ],
    donts: [
      'Không đun trực tiếp bằng lửa các dụng cụ thành dày hoặc dụng cụ đo: ống đong, bình định mức, chai, bình tam giác hút.',
      'Không đặt thủy tinh nóng lên mặt bàn lạnh hay ướt.',
      'Không thêm đá bọt vào chất lỏng đang nóng gần sôi: chất lỏng trào mạnh.',
      'Không đun khi mặt ngoài bình còn ướt.',
    ],
    roles: {
      tripod: 'Kiềng ba chân: mặt đỡ.',
      burner: 'Nguồn nhiệt đặt giữa ba chân kiềng.',
      gauze: 'Lưới tản nhiệt.',
      beaker: 'Dụng cụ đáy phẳng đặt giữa lưới.',
    },
  },
  electrical: {
    summary: 'Dây dẫn có chốt cắm hoặc kẹp cá sấu nối các cọc đấu của nguồn, khóa, đồng hồ đo và linh kiện thành mạch kín. Thứ tự nối và cực tính quyết định đồng hồ đo đúng hay hỏng.',
    howTo: [
      'Vẽ sơ đồ mạch trước, xếp linh kiện trên bàn theo đúng sơ đồ.',
      'Để khóa mở và nguồn tắt trong suốt lúc nối dây.',
      'Nối mạch chính thành một vòng, bắt đầu từ cực dương của nguồn và đi lần lượt qua từng linh kiện.',
      'Mắc các nhánh song song (vôn kế) sau cùng.',
      'Chọn thang đo lớn nhất, nhờ người khác soát lại mạch rồi mới đóng khóa.',
    ],
    dos: [
      'Ampe kế mắc nối tiếp, vôn kế mắc song song với đoạn mạch cần đo.',
      'Dòng điện đi vào chốt dương (đỏ) và đi ra chốt âm (đen) của đồng hồ một chiều.',
      'Dùng dây đỏ cho phía cực dương, dây đen cho phía cực âm để dễ soát mạch.',
      'Ngắt khóa giữa các lần đo để linh kiện không nóng lên.',
    ],
    donts: [
      'Không nối tắt hai cực của nguồn, kể cả qua ampe kế.',
      'Không thay đổi mối nối khi mạch đang có điện.',
      'Không dùng điện lưới 220 V cho thí nghiệm mạch hở; chỉ dùng nguồn hạ áp.',
      'Không vượt quá dòng và áp định mức ghi trên linh kiện.',
    ],
    sizes: [
      { label: 'Chốt cắm', value: 'chốt chuối 4 mm, kẹp cá sấu, cọc vặn' },
      { label: 'Nguồn học sinh', value: 'một chiều và xoay chiều hạ áp, thường tới 12 V' },
    ],
    roles: { battery: 'Nguồn điện.', switch: 'Khóa K đóng: mạch kín.', bulb: 'Bóng đèn.' },
  },
  optical: {
    summary: 'Con trượt mang nguồn sáng, thấu kính, màn chắn gài lên một ray có thước. Ray giữ cho mọi tâm quang nằm trên một trục và cho đọc trực tiếp khoảng cách giữa các phần tử.',
    howTo: [
      'Đặt ray trên bàn phẳng, chỉnh thăng bằng.',
      'Gài các con trượt theo đúng thứ tự đường đi của ánh sáng: nguồn, vật, thấu kính, màn.',
      'Chỉnh độ cao từng giá để mọi tâm nằm trên một đường thẳng song song với ray.',
      'Xoay mặt thấu kính và màn vuông góc với ray rồi siết vít hãm.',
      'Đọc vị trí ở vạch chỉ của con trượt, không đọc ở mép.',
    ],
    dos: [
      'Làm trong phòng tối hoặc che bớt ánh sáng nền.',
      'Dịch màn qua lại quanh vị trí nét để ước lượng sai số.',
      'Cầm thấu kính và gương ở mép.',
    ],
    donts: [
      'Không chạm tay vào mặt quang học; chỉ lau bằng giấy lau kính.',
      'Không nhìn thẳng vào chùm laser hay tia phản xạ của nó.',
      'Không để thấu kính hội tụ dưới nắng: chùm hội tụ gây cháy.',
    ],
    roles: {
      bench: 'Ray có thước.',
      source: 'Nguồn sáng trên con trượt.',
      lens: 'Thấu kính trên con trượt.',
      screen: 'Màn hứng ảnh.',
    },
    notes: ['Trục quang chung'],
  },
  hanging: {
    summary: 'Móc luồn vào khuyên treo: lực kế, lò xo, quả nặng, ròng rọc và con lắc ghép thành chuỗi thẳng đứng dưới một điểm treo cố định. Mọi phép đo lực và dao động đều dựa trên chuỗi này.',
    howTo: [
      'Cố định điểm treo trên giá bằng kẹp; siết chặt để điểm treo không xoay.',
      'Chỉnh vạch 0 của lực kế ở đúng tư thế sẽ đo (thẳng đứng hoặc nằm ngang).',
      'Móc lần lượt từ trên xuống; thêm quả nặng từ từ, không thả rơi.',
      'Chờ hệ đứng yên rồi mới đọc, mắt ngang với vạch chỉ.',
    ],
    dos: [
      'Giữ cho trục lò xo, lực kế trùng với phương của lực.',
      'Dùng dây mảnh, nhẹ, không dãn cho con lắc và ròng rọc.',
      'Đặt tấm lót dưới quả nặng.',
    ],
    donts: [
      'Không kéo lò xo hay lực kế vượt quá giới hạn đo: lò xo dãn vĩnh viễn.',
      'Không buông tay cho lò xo đang căng bật về.',
      'Không để đế giá chìa khỏi mép bàn khi treo vật nặng.',
    ],
    roles: {
      stand: 'Giá treo.',
      balance: 'Lực kế: khuyên treo phía trên, móc phía dưới.',
      masses: 'Quả nặng móc vào lực kế.',
    },
    links: { '0': 'Điểm treo cố định.' },
  },
  microscopy: {
    summary: 'Lam kính mang mẫu đặt trên bàn soi và được hai kẹp giữ; ánh sáng đi từ dưới lên qua mẫu vào vật kính. Vị trí tiêu bản và thứ tự vật kính quyết định có tìm được ảnh hay không.',
    howTo: [
      'Quay vật kính nhỏ nhất vào trục và hạ bàn soi xuống thấp.',
      'Đặt tiêu bản lên bàn soi, lamen ở phía trên, mẫu nằm giữa lỗ sáng; gài hai kẹp.',
      'Nhìn từ bên ngoài, đưa vật kính lại gần tiêu bản bằng ốc vĩ cấp.',
      'Nhìn vào thị kính, tăng dần khoảng cách tới khi thấy ảnh rồi chỉnh nét bằng ốc vi cấp.',
      'Đưa vùng cần xem vào giữa thị trường trước khi chuyển sang vật kính lớn hơn.',
    ],
    dos: [
      'Lau khô mặt dưới lam kính trước khi đặt lên bàn soi.',
      'Chỉnh màn chắn sáng: khép bớt để tăng tương phản với mẫu trong suốt.',
      'Trả về vật kính nhỏ nhất và lấy tiêu bản ra khi xong việc.',
    ],
    donts: [
      'Không dùng ốc vĩ cấp khi đang ở vật kính lớn.',
      'Không để nước hay thuốc nhuộm tràn lên bàn soi và vật kính.',
      'Không đặt tiêu bản ngược (lamen ở dưới): vật kính lớn sẽ không lấy được nét.',
    ],
    sizes: [
      { label: 'Lam kính', value: '76 × 26 mm, dày khoảng 1 mm' },
      { label: 'Lamen', value: 'dày khoảng 0,17 mm; vật kính được thiết kế cho độ dày này' },
    ],
    roles: { scope: 'Bàn soi có lỗ sáng và hai kẹp.', slide: 'Tiêu bản đặt trên bàn soi, lamen ở phía trên.' },
  },
};
