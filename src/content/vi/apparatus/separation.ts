import type { ApparatusTexts } from '../../types.ts';

export const separation: ApparatusTexts = {
  funnel: {
    summary:
      'Phễu thủy tinh hình nón nối với cuống hẹp, dùng để rót chất lỏng vào miệng hẹp hoặc đỡ giấy lọc khi lọc thường.',
    uses: [
      'Rót chất lỏng hoặc chất rắn dạng bột vào bình miệng hẹp mà không làm đổ ra ngoài.',
      'Lọc trọng lực huyền phù qua giấy lọc gấp nếp hoặc giấy lọc gấp tư.',
      'Chuyển dung dịch từ cốc sang chai thuốc thử hoặc bình định mức.',
      'Đặt trên bình tam giác để lọc nóng khi kết tinh lại.',
    ],
    howTo: [
      'Chọn phễu sao cho mép giấy lọc thấp hơn miệng phễu khoảng 0,5 đến 1 cm.',
      'Gấp giấy lọc, đặt vào phễu rồi làm ướt bằng chính dung môi sẽ dùng để giấy dính sát thành phễu.',
      'Đặt phễu lên vòng đỡ của giá hoặc cắm vào miệng bình hứng, đầu cuống chạm thành bình.',
      'Rót dung dịch theo đũa thủy tinh, mực chất lỏng không vượt quá mép giấy lọc.',
    ],
    variants: [
      { name: 'Phễu cuống ngắn', note: 'Dùng để rót hoặc lọc nhanh; cuống ngắn ít bị kết tinh làm tắc khi lọc dung dịch nóng.' },
      { name: 'Phễu cuống dài', note: 'Cột chất lỏng trong cuống giúp lọc nhanh hơn trong phân tích định lượng, nhưng dễ tắc khi lọc dung dịch nóng bão hòa.' },
      { name: 'Phễu nhựa PP', note: 'Rẻ, không vỡ, dùng cho kiềm loãng và rót thông thường; không dùng cho dung môi hữu cơ mạnh hoặc chất nóng.' },
    ],
    alternatives: [
      'Khi không có phễu, cắt miệng chai nhựa để làm phễu tạm cho việc rót nước hoặc dung dịch loãng.',
      'Với lượng nhỏ chất rắn, dùng phễu bột (miệng rộng, cuống ngắn) thay cho phễu thường để khỏi bị kẹt.',
    ],
    cautions: [
      'Không để cuống phễu nằm kín trong miệng bình, vì không khí không thoát ra được sẽ làm dòng chảy chậm hoặc trào ngược.',
      'Không lọc dung dịch nóng bằng phễu cuống dài vì tinh thể kết tách trong cuống sẽ làm tắc.',
      'Không đổ nước sôi vào phễu thủy tinh dày nguội, vì chênh lệch nhiệt độ đột ngột có thể làm nứt.',
    ],
    tips: [
      'Dùng phễu cuống ngắn và giấy lọc gấp nếp khi lọc nóng để tăng diện tích lọc và tránh kết tinh trong cuống.',
      'Kê một mẩu que hoặc giấy gấp giữa phễu và miệng bình để không khí thoát ra dễ dàng.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate hoặc nhựa PP' },
      { label: 'Đường kính miệng thường gặp', value: '40, 60, 75, 100 hoặc 150 mm' },
      { label: 'Góc nón tiêu chuẩn', value: '60 độ' },
    ],
    pairsWith: [
      { id: 'filter-paper', why: 'Giấy lọc đặt trong phễu giữ lại phần rắn khi lọc trọng lực.' },
      { id: 'ring-clamp', why: 'Vòng đỡ trên giá giữ phễu đứng vững phía trên bình hứng.' },
      { id: 'erlenmeyer', why: 'Bình tam giác hứng dịch lọc, miệng hẹp phù hợp với cuống phễu.' },
      { id: 'glass-rod', why: 'Đũa thủy tinh dẫn chất lỏng xuống thành phễu, tránh bắn tung tóe.' },
    ],
  },

  'filter-paper': {
    summary:
      'Giấy xốp làm từ xenlulozơ, có kích thước lỗ xác định, dùng để giữ lại phần rắn khi lọc và để thử một số chỉ thị.',
    uses: [
      'Lọc trọng lực trong phễu thủy tinh để tách kết tủa hoặc tạp rắn khỏi dung dịch.',
      'Lót phễu Büchner khi lọc hút chân không.',
      'Thu kết tinh sau khi kết tinh lại, rồi ép khô giữa hai tờ giấy lọc.',
      'Phân tích định lượng: lọc kết tủa, nung thành tro rồi cân (giấy không tro).',
    ],
    howTo: [
      'Chọn loại giấy theo kích thước hạt: giấy lọc nhanh cho kết tủa to, giấy lọc chậm cho kết tủa mịn.',
      'Với phễu thường, gấp đôi hai lần thành hình quạt rồi mở một bên thành hình nón, hoặc gấp nếp để lọc nhanh.',
      'Đặt giấy vào phễu và làm ướt bằng dung môi để giấy bám sát thành phễu.',
      'Với phễu Büchner, cắt giấy tròn có đường kính nhỏ hơn đĩa sứ một chút nhưng phủ kín mọi lỗ.',
      'Rót dung dịch theo đũa thủy tinh, giữ mực chất lỏng thấp hơn mép giấy.',
    ],
    variants: [
      { name: 'Giấy lọc nhanh, lọc trung bình, lọc chậm', note: 'Phân biệt theo độ giữ hạt; kết tủa càng mịn càng cần giấy lọc chậm, đổi lại tốc độ lọc giảm.' },
      { name: 'Giấy không tro', note: 'Lượng tro rất nhỏ khi nung, dùng trong phân tích khối lượng.' },
      { name: 'Giấy gấp nếp sẵn', note: 'Có diện tích lọc lớn, dùng cho lọc nóng và lọc dung dịch lỏng cần tốc độ.' },
    ],
    alternatives: [
      'Khi thiếu giấy lọc, dùng bông thủy tinh hoặc bông gòn nhét cuống phễu để lọc thô.',
      'Với hạt rất mịn, lọc qua lớp Celite trên phễu Büchner thay cho giấy lọc đơn.',
    ],
    cautions: [
      'Không dùng giấy lọc có đường kính lớn hơn đĩa phễu Büchner, vì mép gấp lên làm chất rắn lọt qua khe.',
      'Không lọc axit hoặc kiềm đặc bằng giấy thường, vì xenlulozơ bị phân hủy và lẫn vào dịch lọc.',
      'Không để giấy khô khi bật hút chân không, vì giấy có thể xê dịch và rách.',
    ],
    tips: [
      'Cắt giấy sao cho nằm phẳng, phủ kín mọi lỗ của đĩa và làm ướt trước khi bật hút để giấy dính chặt.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Xenlulozơ' },
      { label: 'Đường kính thường gặp', value: '55, 70, 90, 110, 125, 150 mm' },
    ],
    pairsWith: [
      { id: 'funnel', why: 'Giấy lọc đặt trong phễu thủy tinh để lọc trọng lực.' },
      { id: 'buchner-funnel', why: 'Giấy lọc tròn lót trên đĩa sứ của phễu Büchner khi lọc chân không.' },
      { id: 'filter-flask', why: 'Bình lọc hứng dịch lọc khi lọc hút chân không qua giấy.' },
    ],
  },

  'buchner-funnel': {
    summary:
      'Phễu sứ (hoặc nhựa) có đĩa đục nhiều lỗ, lắp vào bình lọc để lọc hút chân không, nhanh hơn nhiều so với lọc trọng lực.',
    uses: [
      'Thu tinh thể sau khi kết tinh lại, giữ lại phần rắn trên giấy lọc.',
      'Lọc huyền phù có kết tủa mịn mà lọc trọng lực quá chậm.',
      'Rửa kết tủa bằng dung môi lạnh ngay trên phễu.',
      'Lọc loại bỏ chất hút ẩm hoặc than hoạt tính khỏi dung dịch.',
    ],
    howTo: [
      'Lắp phễu vào bình lọc qua nút cao su hoặc vòng đệm cao su, khít kín quanh cuống.',
      'Đặt giấy lọc tròn phủ kín các lỗ nhưng không gấp lên thành, rồi làm ướt bằng dung môi.',
      'Nối nhánh bình lọc với bơm hút chân không bằng ống cao su thành dày, rồi bật hút nhẹ để giấy dính chặt.',
      'Rót huyền phù vào giữa phễu, giữ hút cho đến khi hết giọt nhỏ ở cuống.',
      'Trước khi tắt bơm, rút ống cao su khỏi nhánh bình lọc để phá chân không, sau đó mới tắt nước hoặc bơm.',
    ],
    variants: [
      { name: 'Phễu Büchner sứ', note: 'Bền, chịu hóa chất; đường kính đĩa từ khoảng 40 đến 150 mm, chọn theo lượng chất rắn.' },
      { name: 'Phễu Hirsch', note: 'Dạng nhỏ có thành nghiêng, dùng cho lượng chất rắn rất ít, dưới vài gam.' },
      { name: 'Phễu lọc thủy tinh xốp (sintered)', note: 'Đĩa thủy tinh xốp không cần giấy lọc, dùng cho chất ăn mòn giấy; cần rửa kỹ sau khi dùng.' },
    ],
    alternatives: [
      'Khi không có bơm chân không, dùng phễu thường với giấy lọc gấp nếp để lọc trọng lực, chậm hơn nhưng không cần thêm thiết bị.',
      'Với lượng rất nhỏ tinh thể, dùng phễu Hirsch để giảm mất mát chất.',
    ],
    cautions: [
      'Phải phá chân không (rút ống cao su) trước khi tắt bơm, nếu không nước hoặc dầu từ bơm bị hút ngược vào bình lọc.',
      'Chỉ dùng bình lọc thành dày; bình thường có thể nổ vào trong khi hút chân không.',
      'Không để giấy lọc nhô lên thành phễu, vì chất rắn sẽ chạy dọc mép giấy xuống bình hứng.',
      'Không hút khô quá lâu với dung môi bay hơi, vì hơi dung môi bị hút vào bơm và làm hỏng bơm.',
    ],
    tips: [
      'Đổ dung dịch chậm lúc đầu, hút nhẹ trước rồi mới tăng, để tinh thể không bị nén chặt làm tắc giấy.',
      'Rửa tinh thể bằng một lượng nhỏ dung môi lạnh, ngắt hút, thấm đều, rồi hút lại để rửa sạch hơn.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Sứ, nhựa hoặc thủy tinh xốp' },
      { label: 'Đường kính đĩa thường gặp', value: '40 đến 150 mm' },
    ],
    pairsWith: [
      { id: 'filter-flask', why: 'Bình lọc có nhánh hút, chịu được áp suất giảm để hứng dịch lọc.' },
      { id: 'filter-paper', why: 'Giấy lọc tròn phủ kín đĩa sứ để giữ phần rắn.' },
      { id: 'vacuum-pump', why: 'Bơm hút chân không tạo chênh lệch áp suất để kéo dịch lọc xuống nhanh.' },
      { id: 'rubber-tubing', why: 'Ống cao su thành dày nối nhánh bình lọc với bơm mà không bị xẹp.' },
    ],
  },

  'separatory-funnel': {
    summary:
      'Phễu thủy tinh hình quả lê hoặc hình cầu có khóa ở cuống, dùng để tách hai chất lỏng không trộn lẫn như nước và dung môi hữu cơ.',
    uses: [
      'Chiết hợp chất hữu cơ từ dung dịch nước sang dung môi hữu cơ.',
      'Rửa lớp hữu cơ bằng nước, dung dịch bão hòa NaHCO₃ hoặc dung dịch muối.',
      'Tách hai lớp chất lỏng không tan vào nhau sau phản ứng.',
      'Chiết axit hoặc bazơ bằng cách chuyển chúng thành dạng muối tan trong nước.',
    ],
    howTo: [
      'Kẹp phễu trên vòng đỡ của giá, đặt bình hứng phía dưới và kiểm tra khóa đã đóng và đã bôi mỡ nhẹ.',
      'Rót dung dịch và dung môi chiết vào, chỉ chiếm tối đa khoảng hai phần ba dung tích, rồi đậy nút.',
      'Lật ngược phễu, giữ nút và khóa, mở khóa để xả áp ngay, với cuống hướng ra xa người và xa người khác.',
      'Lắc nhẹ, xả áp thường xuyên, lặp lại vài lần cho đến khi áp suất không còn tăng.',
      'Đặt phễu lại vòng đỡ, để phân lớp, mở nút trên rồi mới mở khóa để tháo lớp dưới từ từ.',
      'Đổ lớp trên ra qua miệng trên, không tháo qua khóa, để tránh nhiễm bẩn bởi lớp dưới.',
    ],
    variants: [
      { name: 'Hình quả lê', note: 'Diện tích tiếp xúc hai pha lớn hơn khi lắc, dùng phổ biến để chiết.' },
      { name: 'Hình cầu', note: 'Phân lớp nhanh hơn, hay dùng cho chiết lượng lớn hoặc khi dễ tạo nhũ tương.' },
      { name: 'Hình trụ', note: 'Thường dùng như phễu nhỏ giọt vì nhìn thấy rõ mặt phân cách.' },
      { name: 'Khóa PTFE', note: 'Không cần bôi mỡ, tránh nhiễm mỡ vào mẫu; khóa thủy tinh cần bôi mỡ nhẹ.' },
    ],
    alternatives: [
      'Với lượng rất nhỏ, dùng ống nghiệm hoặc lọ nhỏ và hút lớp dưới bằng pipet Pasteur để tách hai pha.',
      'Khi hình thành nhũ tương, thêm dung dịch NaCl bão hòa hoặc lọc qua Celite thay vì lắc mạnh hơn.',
    ],
    cautions: [
      'Phải xả áp thường xuyên với cuống hướng ra xa người, vì dung môi bay hơi như ete tạo áp suất cao rất nhanh.',
      'Mở nút phía trên trước khi mở khóa, nếu không chân không hình thành và lớp dưới chảy rất chậm hoặc ngắt quãng.',
      'Không dùng phễu có khóa lỏng hoặc không bôi mỡ, vì khóa có thể kẹt hoặc rò rỉ dung môi.',
      'Không lắc phễu đang chứa dung dịch gần nguồn lửa khi dùng dung môi dễ cháy như ete hoặc axeton.',
    ],
    tips: [
      'Giữ lại cả hai lớp cho đến khi chắc chắn sản phẩm nằm ở lớp nào, vì không dễ nhận ra lớp nào nặng hơn.',
      'Nhỏ vài giọt nước vào để kiểm tra: lớp nào tan vào nước là lớp nước.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '60, 125, 250, 500, 1000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate, khóa thủy tinh hoặc PTFE' },
    ],
    pairsWith: [
      { id: 'ring-clamp', why: 'Vòng đỡ trên giá giữ phễu chiết thẳng đứng khi để phân lớp.' },
      { id: 'erlenmeyer', why: 'Bình tam giác hứng từng lớp được tháo ra.' },
      { id: 'beaker', why: 'Cốc thủy tinh hứng lớp nước hoặc giữ lại lớp chưa chắc chắn.' },
      { id: 'glass-stopper', why: 'Nút nhám đậy kín miệng trên khi lắc.' },
    ],
  },

  'dropping-funnel': {
    summary:
      'Phễu có khóa, thường có cân bằng áp suất, dùng để nhỏ chất lỏng vào bình phản ứng với tốc độ điều chỉnh được.',
    uses: [
      'Nhỏ từ từ thuốc thử vào bình phản ứng đang khuấy hoặc đang làm lạnh.',
      'Thêm axit vào kim loại hoặc muối trong điều chế khí.',
      'Kiểm soát phản ứng tỏa nhiệt bằng cách điều chỉnh tốc độ nhỏ giọt.',
      'Chuẩn bị dung dịch theo từng giọt khi cần giữ nhiệt độ ổn định.',
    ],
    howTo: [
      'Đóng khóa, rót thuốc thử vào qua miệng trên, chỉ đổ đến khoảng ba phần tư dung tích.',
      'Lắp khớp nhám dưới vào miệng bình phản ứng hoặc xuyên cuống qua nút cao su, kẹp chắc bằng kẹp trên giá.',
      'Với loại có ống cân bằng áp suất, nối hai đầu thông nhau; với loại thường, mở nút trên để chất lỏng chảy.',
      'Mở khóa từ từ để nhỏ giọt, theo dõi nhiệt độ và tốc độ phản ứng.',
      'Đóng khóa ngay khi cần dừng, trước khi thuốc thử cạn hoàn toàn để khí không thoát ngược.',
    ],
    variants: [
      { name: 'Có ống cân bằng áp suất', note: 'Dùng khi bình phản ứng kín; áp suất hai bên bằng nhau nên chất lỏng chảy đều.' },
      { name: 'Không có ống cân bằng', note: 'Đơn giản, dùng khi hệ hở; phải mở nút trên để chất lỏng chảy.' },
      { name: 'Khóa PTFE hoặc khóa thủy tinh', note: 'PTFE không cần mỡ; khóa thủy tinh bôi mỡ mỏng và có thể kẹt nếu để khô.' },
    ],
    alternatives: [
      'Khi không có phễu nhỏ giọt, dùng ống tiêm có kim hoặc pipet nhỏ giọt thêm từng phần, đổi lại tốc độ khó kiểm soát đều.',
      'Với lượng nhỏ, dùng burette làm phễu nhỏ giọt có chia vạch.',
    ],
    cautions: [
      'Không dùng hệ hoàn toàn kín khi nhỏ thuốc thử vào bình có sinh khí, vì áp suất tăng có thể làm nổ hoặc bật nút.',
      'Không để khóa khô khi dùng dung môi, vì khóa thủy tinh kẹt cứng và có thể vỡ khi cố vặn.',
      'Không thêm thuốc thử quá nhanh vào phản ứng tỏa nhiệt, vì nhiệt độ có thể tăng vọt ngoài tầm kiểm soát.',
    ],
    tips: [
      'Bôi một lớp mỡ mỏng quanh khóa, tránh để mỡ chạm lỗ khóa để không lẫn vào thuốc thử.',
      'Chỉ kẹp phễu ở phần cổ trên và đỡ khóa bằng tay khi mở, để không làm lệch khớp nhám.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '25, 50, 100, 250, 500 mL' },
      { label: 'Khớp nhám dưới', value: '14/23 hoặc 24/29' },
    ],
    pairsWith: [
      { id: 'three-neck-flask', why: 'Bình ba cổ có chỗ cho phễu nhỏ giọt, nhiệt kế và sinh hàn cùng lúc.' },
      { id: 'claisen-adapter', why: 'Khớp Claisen tạo thêm một cổ để lắp phễu nhỏ giọt vào bình một cổ.' },
      { id: 'allihn-condenser', why: 'Sinh hàn hồi lưu giữ hơi dung môi khi thuốc thử được nhỏ vào dung dịch nóng.' },
      { id: 'keck-clip', why: 'Kẹp khớp nhám giữ phễu không tuột khỏi bình.' },
    ],
  },

  'thistle-funnel': {
    summary:
      'Phễu có cuống dài, thường kèm bầu hoặc ống đầu loe, xuyên qua nút cao su để nạp chất lỏng vào bình phản ứng kín mà khí không thoát ngược.',
    uses: [
      'Nạp axit vào bình điều chế khí như H₂ hoặc CO₂ trong thí nghiệm ở trường.',
      'Thêm dung dịch vào bình đang sinh khí mà không phải tháo nút.',
      'Đóng vai trò van an toàn cho áp suất thấp khi cuống nhúng trong chất lỏng.',
    ],
    howTo: [
      'Làm ướt nút cao su và cuống phễu, bảo vệ tay bằng khăn, rồi luồn cuống xuyên qua lỗ nút bằng động tác xoay nhẹ.',
      'Đưa đầu dưới của cuống chìm sâu dưới mặt chất lỏng trong bình, để cột chất lỏng chặn khí đi lên.',
      'Đậy nút vào miệng bình sao cho kín, và nối ống dẫn khí ra theo lỗ thứ hai.',
      'Rót chất lỏng vào phễu từ từ khi cần bổ sung, giữ mực trong cuống luôn ngập đáy.',
    ],
    variants: [
      { name: 'Phễu dài có bầu', note: 'Bầu chứa lượng chất lỏng dự trữ và tạo vùng đệm khi áp suất trong bình tăng.' },
      { name: 'Phễu dài ống thẳng', note: 'Đơn giản, đủ cho thí nghiệm nhỏ ở trường, cuống đủ dài chạm gần đáy.' },
    ],
    alternatives: [
      'Dùng phễu nhỏ giọt có khóa, thay thế được và điều chỉnh tốc độ nạp tốt hơn.',
      'Nếu cần thêm thuốc thử một lần duy nhất, mở nút và đổ trực tiếp bằng phễu thường rồi đậy nút lại ngay.',
    ],
    cautions: [
      'Đáy cuống phải luôn ngập trong chất lỏng, nếu không khí sẽ thoát ngược qua phễu thay vì đi vào ống dẫn khí.',
      'Không dùng khi khí sinh ra có áp suất cao hoặc cần điều khiển tốc độ nạp, vì cột chất lỏng bị đẩy ngược ra ngoài.',
      'Luồn ống qua nút phải làm ướt và bảo vệ tay bằng khăn, vì thủy tinh có thể gãy và gây đứt tay.',
    ],
    tips: [
      'Cắt đầu cuống vát nhẹ và mài tròn mép để dễ luồn qua nút và giảm nguy cơ vỡ.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
      { label: 'Cuống', value: 'Dài, xuyên qua nút và chìm gần đáy bình' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'Nút cao su có lỗ để cuống phễu xuyên qua và bịt kín miệng bình.' },
      { id: 'delivery-tube', why: 'Ống dẫn khí đi ra từ lỗ khác trên cùng nút.' },
      { id: 'erlenmeyer', why: 'Bình tam giác là bình phản ứng thường dùng để sinh khí.' },
      { id: 'test-tube', why: 'Ống nghiệm lớn cũng dùng làm bình sinh khí nhỏ.' },
    ],
  },

  'liebig-condenser': {
    summary:
      'Ống sinh hàn có lõi thẳng bao trong áo nước, dùng để làm lạnh và ngưng tụ hơi thành chất lỏng, thường trong chưng cất xuôi.',
    uses: [
      'Ngưng tụ hơi trong chưng cất thường để thu dung môi hoặc sản phẩm.',
      'Làm lạnh hơi trong cất lôi cuốn hơi nước.',
      'Hồi lưu nhẹ khi nhiệt độ sôi thấp và không cần diện tích làm lạnh lớn.',
    ],
    howTo: [
      'Kẹp ống sinh hàn nghiêng xuống ở phần thân áo nước, nối đầu trên với đầu cất qua khớp nhám 24/29.',
      'Nối ống cao su vào nhánh nước vào ở đầu thấp và dẫn nước từ vòi, nối nhánh nước ra ở đầu cao xuống bồn.',
      'Mở nước nhẹ trước khi đun, đảm bảo nước đi vào đầu thấp, ra đầu cao để áo nước luôn đầy.',
      'Nối đầu dưới với ống nối cong có nhánh và bình hứng, để nhánh thông khí hở hoặc nối vào bơm khi cất chân không.',
      'Khi kết thúc, ngừng gia nhiệt, để hệ nguội rồi mới tắt nước.',
    ],
    variants: [
      { name: 'Liebig thủy tinh', note: 'Phổ biến nhất, nhìn thấy dòng ngưng tụ, độ dài thường từ 200 đến 600 mm.' },
      { name: 'Khớp nhám hoặc đầu trơn', note: 'Khớp nhám 24/29 dùng trong bộ lắp chuẩn; đầu trơn cần nút cao su để lắp.' },
      { name: 'Độ dài khác nhau', note: 'Ống dài làm lạnh tốt hơn cho dung môi dễ bay hơi, ống ngắn gọn hơn cho cất thường.' },
    ],
    alternatives: [
      'Với chất có nhiệt độ sôi trên khoảng 150 độ C, có thể dùng ống sinh hàn không khí (không có nước) vì hơi tự nguội.',
      'Khi cần hồi lưu, dùng ống sinh hàn bầu hoặc xoắn thay thế vì diện tích làm lạnh lớn hơn.',
    ],
    cautions: [
      'Nước phải vào ở nhánh thấp và ra ở nhánh cao, nếu ngược lại áo nước không đầy và làm lạnh kém, hơi thoát ra ngoài.',
      'Không để hệ chưng cất hoàn toàn kín; phải có đầu thông khí ở bình hứng để tránh tăng áp và nổ.',
      'Cố định ống cao su chắc vào nhánh nước bằng kẹp hoặc dây, vì tuột ống sẽ làm nước chảy tràn lên thiết bị điện.',
      'Không cho nước quá mạnh, vì ống cao su tuột và áp lực làm hỏng khớp.',
    ],
    tips: [
      'Mở nước vừa đủ để dòng chảy nhỏ nhưng liên tục, không cần mạnh mới làm lạnh tốt.',
      'Với chất kết tinh dễ bám trong lõi, giảm hoặc ngừng nước làm lạnh để tránh tắc ống.',
    ],
    specs: [
      { label: 'Khớp nhám thường gặp', value: '24/29' },
      { label: 'Chiều dài áo nước', value: '200 đến 600 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'still-head', why: 'Đầu cất dẫn hơi từ bình vào đầu trên của sinh hàn.' },
      { id: 'receiver-adapter', why: 'Ống nối cong có nhánh dẫn chất ngưng vào bình hứng và cho phép thông khí hoặc hút chân không.' },
      { id: 'rubber-tubing', why: 'Ống cao su dẫn nước vào nhánh nước vào và ra nhánh nước ra.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ chắc các khớp nhám trong bộ chưng cất.' },
    ],
  },

  'allihn-condenser': {
    summary:
      'Ống sinh hàn có lõi gồm nhiều bầu cầu nối tiếp trong áo nước, tăng diện tích làm lạnh, dùng chủ yếu để hồi lưu.',
    uses: [
      'Hồi lưu dung môi khi đun nóng phản ứng lâu để hơi ngưng và chảy trở lại bình.',
      'Chiết liên tục trong bộ chiết Soxhlet khi đặt phía trên buồng chiết.',
      'Ngưng tụ hơi dung môi có nhiệt độ sôi thấp đến trung bình.',
    ],
    howTo: [
      'Kẹp ống sinh hàn thẳng đứng ở thân áo nước, khớp nhám 24/29 dưới lắp vào bình phản ứng.',
      'Nối ống cao su vào nhánh nước vào ở đầu thấp và nhánh nước ra ở đầu cao, rồi cố định bằng dây hoặc kẹp.',
      'Mở nước vừa đủ trước khi gia nhiệt và kiểm tra áo nước đầy.',
      'Gia nhiệt đến khi dung môi sôi, điều chỉnh để vòng ngưng tụ nằm trong một phần ba dưới của ống.',
      'Để đầu trên thông khí qua ống làm khô hoặc để hở, không đậy kín, rồi để nguội trước khi tắt nước.',
    ],
    variants: [
      { name: 'Cỡ khớp 14/23 hoặc 24/29', note: 'Chọn theo cỡ cổ bình; cỡ 14/23 cho bình nhỏ, 24/29 cho bình thông thường.' },
      { name: 'Độ dài 200 đến 600 mm', note: 'Ống dài làm lạnh tốt hơn cho dung môi bay hơi mạnh như ete hoặc diclometan.' },
    ],
    alternatives: [
      'Ống sinh hàn xoắn (Graham) có diện tích làm lạnh lớn hơn khi dung môi bay hơi mạnh.',
      'Với dung môi sôi cao, dùng ống sinh hàn không khí (không nước) để tránh nước ngưng tụ và rủi ro rò rỉ.',
    ],
    cautions: [
      'Dùng thẳng đứng; đặt nằm nghiêng làm các bầu giữ chất lỏng và không chảy trở lại bình.',
      'Hệ hồi lưu không được đậy kín, vì hơi sinh ra làm tăng áp và có thể làm bật hoặc nổ bình.',
      'Nước vào nhánh thấp, ra nhánh cao; làm ngược lại thì áo nước không đầy và hiệu quả làm lạnh giảm.',
      'Không dùng lửa trần để đun dung môi dễ cháy; dùng bếp bọc, bếp khuấy từ hoặc bể nước.',
    ],
    tips: [
      'Theo dõi vòng ngưng tụ, nếu dâng lên quá cao hãy giảm nhiệt thay vì tăng nước.',
    ],
    specs: [
      { label: 'Khớp nhám thường gặp', value: '24/29 hoặc 14/23' },
      { label: 'Chiều dài áo nước', value: '200 đến 600 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn là bình phản ứng thường đặt phía dưới sinh hàn.' },
      { id: 'heating-mantle', why: 'Bếp bọc gia nhiệt an toàn cho dung môi dễ cháy.' },
      { id: 'drying-tube', why: 'Ống làm khô đặt trên đầu để loại hơi ẩm mà vẫn không kín.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối nước vào, nước ra.' },
    ],
  },

  'graham-condenser': {
    summary:
      'Ống sinh hàn có ống xoắn bên trong áo nước, diện tích tiếp xúc lớn nên làm lạnh rất hiệu quả, dùng cho hồi lưu hoặc ngưng tụ hơi dễ bay.',
    uses: [
      'Hồi lưu dung môi dễ bay hơi như ete hoặc diclometan.',
      'Ngưng tụ hơi trong chưng cất khi dòng hơi lớn.',
      'Làm lạnh hơi trong bộ cất quay hoặc bộ Soxhlet khi cần làm lạnh mạnh.',
    ],
    howTo: [
      'Kẹp ống thẳng đứng ở thân áo nước, khớp nhám dưới lắp vào bình phản ứng.',
      'Nối nhánh nước vào ở đầu thấp và nhánh nước ra ở đầu cao bằng ống cao su, cố định chắc.',
      'Mở nước vừa đủ, kiểm tra áo nước đầy rồi mới bật nguồn nhiệt.',
      'Đun đến khi sôi nhẹ, để hơi ngưng và chảy xuống theo ống xoắn trở lại bình.',
      'Giữ đầu trên thông với khí quyển qua ống làm khô, không đậy kín, và tắt nước chỉ khi hệ đã nguội.',
    ],
    variants: [
      { name: 'Xoắn trong áo nước', note: 'Dạng thông dụng, hơi đi qua ống xoắn và nước làm lạnh bao quanh bên ngoài.' },
      { name: 'Xoắn ngoài áo nước (dạng ngược)', note: 'Nước đi trong ống xoắn, hơi ở ngoài; dùng khi cần tránh tắc ở ống xoắn hẹp.' },
    ],
    alternatives: [
      'Ống sinh hàn bầu (Allihn) đủ cho hồi lưu thông thường và dễ lau rửa hơn.',
      'Khi dòng hơi nhỏ và dung môi sôi cao, ống sinh hàn thẳng (Liebig) là đủ và rẻ hơn.',
    ],
    cautions: [
      'Nước vào nhánh thấp, ra nhánh cao; ngược lại làm áo nước không đầy và hơi thoát ra ngoài.',
      'Dùng thẳng đứng; ống xoắn dễ đọng chất lỏng khi nghiêng và làm tắc dòng chảy ngược.',
      'Không đậy kín hệ hồi lưu, vì áp suất tăng có thể làm bật khớp hoặc nổ bình.',
      'Khó lau rửa ống xoắn, nên tránh dùng với chất tạo cặn rắn bám trong ống.',
    ],
    tips: [
      'Rửa ống bằng dung môi phù hợp ngay sau khi dùng, trước khi cặn khô lại trong ống xoắn.',
    ],
    specs: [
      { label: 'Khớp nhám thường gặp', value: '24/29' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn đặt phía dưới sinh hàn trong bộ hồi lưu.' },
      { id: 'heating-mantle', why: 'Bếp bọc gia nhiệt an toàn khi hồi lưu dung môi dễ cháy.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối nước vào và nước ra.' },
      { id: 'drying-tube', why: 'Ống làm khô giữ ẩm ngoài khí quyển khỏi vào phản ứng mà hệ vẫn thông.' },
    ],
  },

  'vigreux-column': {
    summary:
      'Cột thủy tinh có các gai nhọn chĩa vào trong, tăng diện tích tiếp xúc giữa hơi và lỏng để tách các chất có điểm sôi gần nhau khi cất phân đoạn.',
    uses: [
      'Cất phân đoạn hỗn hợp chất lỏng có điểm sôi chênh lệch khoảng vài chục độ.',
      'Tinh chế dung môi hoặc sản phẩm sau phản ứng bằng chưng cất.',
      'Cất chân không các hợp chất nhạy nhiệt, có nhiều phân đoạn.',
    ],
    howTo: [
      'Lắp cột thẳng đứng giữa bình cất và đầu cất, nối khớp nhám 24/29 và giữ bằng kẹp Keck.',
      'Kẹp cột ở thân bằng kẹp trên giá để cột không nghiêng.',
      'Bọc cột bằng giấy nhôm hoặc bông thủy tinh để giảm thất thoát nhiệt và giữ gradient nhiệt độ.',
      'Đun chậm và đều để hơi dâng lên từ từ, vòng hồi lưu ổn định trong cột.',
      'Ghi nhiệt độ ở đầu cất khi dòng cất đều, thu từng phân đoạn riêng khi nhiệt độ thay đổi.',
    ],
    variants: [
      { name: 'Độ dài 150 đến 600 mm', note: 'Cột dài hiệu quả tách tốt hơn nhưng cần nhiệt độ cao hơn và cất chậm hơn.' },
      { name: 'Cột có áo chân không', note: 'Áo chân không giảm thất thoát nhiệt, hiệu quả hơn so với bọc nhôm.' },
    ],
    alternatives: [
      'Cột nhồi vòng đệm thủy tinh hoặc lưới thép có hiệu quả tách cao hơn nhưng giữ lại nhiều chất hơn.',
      'Nếu điểm sôi chênh lệch trên 70 độ C, cất đơn giản không cần cột là đủ.',
    ],
    cautions: [
      'Không để hệ hoàn toàn kín; phải có lối thông khí hoặc nối bơm chân không có bẫy, tránh áp suất tăng gây vỡ.',
      'Đun quá nhanh gây ngập cột (flooding), làm hiệu quả tách giảm mạnh.',
      'Bọc cột chỉ bằng vật liệu cách nhiệt không cháy, để tránh nguy cơ cháy khi cất dung môi dễ cháy.',
      'Thêm đá bọt hoặc cá từ trước khi đun để tránh sôi vọt.',
    ],
    tips: [
      'Quan sát vòng hồi lưu dâng chậm lên đỉnh cột, đó là dấu hiệu cột đang làm việc tốt.',
    ],
    specs: [
      { label: 'Khớp nhám thường gặp', value: '24/29' },
      { label: 'Chiều dài thường gặp', value: '150 đến 600 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'still-head', why: 'Đầu cất gắn trên cột để dẫn hơi sang sinh hàn và lắp nhiệt kế.' },
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn chứa hỗn hợp cần cất.' },
      { id: 'liebig-condenser', why: 'Sinh hàn thẳng ngưng tụ hơi thu phân đoạn.' },
      { id: 'boiling-chips', why: 'Đá bọt cho sôi đều, tránh sôi vọt.' },
    ],
  },

  'soxhlet-extractor': {
    summary:
      'Bộ chiết bằng thủy tinh gồm buồng chứa mẫu rắn, ống xi-phông và ống dẫn hơi, cho dung môi nóng hồi lưu tuần hoàn để chiết liên tục.',
    uses: [
      'Chiết lipid, dầu hoặc chất béo từ hạt, mô thực vật hoặc thực phẩm.',
      'Chiết hợp chất tự nhiên ra khỏi nguyên liệu rắn bằng dung môi hữu cơ.',
      'Làm sạch chất rắn khỏi tạp chất tan trong dung môi.',
    ],
    howTo: [
      'Cho mẫu rắn đã nghiền vào ống chiết bằng giấy lọc (thimble), đặt vào buồng chiết sao cho mép thấp hơn đỉnh ống xi-phông.',
      'Rót dung môi vào bình cầu đáy tròn phía dưới, thêm đá bọt, đổ khoảng một nửa dung tích bình.',
      'Lắp bình cầu, buồng chiết và ống sinh hàn bầu thẳng đứng, nối nước đúng chiều, vào đầu thấp, ra đầu cao.',
      'Đun nhẹ bằng bếp bọc hoặc bể nước, hơi dung môi đi lên theo ống bên, ngưng tụ và nhỏ xuống mẫu.',
      'Để chiết lặp nhiều chu kỳ, khi dung môi trong buồng đầy sẽ tự chảy xuống bình qua ống xi-phông; dừng khi dịch chảy xuống gần như không màu.',
    ],
    variants: [
      { name: 'Buồng chiết 50, 100, 250, 500 mL', note: 'Chọn theo lượng mẫu; buồng lớn cho mẫu nhiều nhưng cần nhiều dung môi hơn.' },
      { name: 'Khớp nhám theo cỡ buồng', note: 'Khớp dưới 24/29 thông dụng; khớp trên có cỡ lớn dần khi dung tích buồng tăng.' },
    ],
    alternatives: [
      'Khi không có bộ Soxhlet, ngâm mẫu trong dung môi rồi khuấy hoặc đun hồi lưu nhiều lần, đổi lại tốn thời gian và nhiều dung môi hơn.',
      'Với lượng mẫu nhỏ, chiết bằng sóng siêu âm cũng được, nhưng hiệu quả khác nhau theo chất.',
    ],
    cautions: [
      'Không đun lửa trần các dung môi dễ cháy như ete hoặc hexan; dùng bếp bọc hoặc bể nước.',
      'Không bịt kín đầu trên của sinh hàn, phải để hệ thông với khí quyển để tránh tăng áp.',
      'Cố định chắc toàn bộ bộ lắp trên giá vì khối nặng dễ nghiêng khi buồng chiết đầy dung môi.',
      'Không để dung môi bay cạn khỏi bình đáy tròn, vì chất chiết có thể cháy khét hoặc bình quá nhiệt.',
    ],
    tips: [
      'Đặt mẫu trong ống giấy lọc và bịt một chút bông ở đầu để hạt nhỏ không bị cuốn vào ống xi-phông.',
    ],
    specs: [
      { label: 'Dung tích buồng chiết thường gặp', value: '50 đến 500 mL' },
      { label: 'Khớp nhám dưới', value: '24/29' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn chứa dung môi, nằm dưới buồng chiết.' },
      { id: 'allihn-condenser', why: 'Sinh hàn bầu ngưng tụ hơi dung môi và nhỏ trở lại mẫu.' },
      { id: 'heating-mantle', why: 'Bếp bọc gia nhiệt an toàn cho dung môi dễ cháy.' },
      { id: 'boiling-chips', why: 'Đá bọt cho dung môi sôi đều.' },
    ],
  },

  'chromatography-column': {
    summary:
      'Ống thủy tinh dài có khóa hoặc đầu xả ở dưới, nhồi pha tĩnh như silica gel, dùng để tách hỗn hợp theo độ phân cực khi dung môi chảy qua.',
    uses: [
      'Tinh chế sản phẩm sau phản ứng hữu cơ bằng sắc ký cột silica gel.',
      'Tách các sắc tố thực vật như clorophin và carotenoit thành các dải màu.',
      'Tách protein hoặc hợp chất sinh học bằng gel hoặc trao đổi ion.',
    ],
    howTo: [
      'Kẹp cột thẳng đứng ở thân bằng kẹp trên giá, đóng khóa và đặt một nắm bông hoặc đĩa xốp ở đáy.',
      'Trộn silica gel với dung môi thành bùn nhão, rót vào cột và gõ nhẹ thành để nén chặt, không để lại bọt khí.',
      'Chảy bớt dung môi cho đến khi mực dung môi vừa chạm mặt silica, rồi nạp mẫu nhẹ nhàng lên mặt silica.',
      'Thêm dung môi giải ly từ từ, giữ mực dung môi trên mặt silica, không để cột khô.',
      'Hứng dịch chảy ra theo từng phân đoạn vào ống nghiệm và kiểm tra bằng sắc ký lớp mỏng.',
    ],
    variants: [
      { name: 'Cột có khóa PTFE', note: 'Điều chỉnh được tốc độ chảy, không cần bôi mỡ, phổ biến nhất.' },
      { name: 'Cột có đĩa xốp', note: 'Đĩa thủy tinh xốp giữ pha tĩnh mà không cần bông.' },
      { name: 'Cột có khớp nhám trên', note: 'Cho phép nối bình chứa dung môi hoặc bơm áp suất nhẹ để chạy nhanh (flash).' },
    ],
    alternatives: [
      'Khi không có cột thủy tinh, dùng pipet Pasteur nhồi bông và silica gel cho lượng mẫu rất nhỏ.',
      'Có thể dùng ống tiêm nhựa lớn làm cột cho các thí nghiệm giảng dạy không dùng dung môi mạnh.',
    ],
    cautions: [
      'Không để mực dung môi tụt xuống thấp hơn mặt pha tĩnh, vì silica nứt và bọt khí làm hỏng sự tách.',
      'Làm việc dưới tủ hút khi dùng dung môi dễ bay hơi hoặc độc như hexan, diclometan, vì hơi tích tụ gây hại.',
      'Không nạp mẫu bằng thể tích dung môi lớn, vì dải mẫu rộng làm giảm khả năng phân tách.',
      'Không dùng áp suất khí vượt giới hạn của cột thủy tinh, vì cột có thể vỡ.',
    ],
    tips: [
      'Giữ mặt silica phẳng bằng một lớp cát hoặc đĩa giấy lọc mỏng khi thêm dung môi, để không khuấy đảo mẫu.',
      'Dùng chiều cao cột gấp khoảng 10 lần đường kính cho tách thông thường để có phân giải tốt.',
    ],
    specs: [
      { label: 'Đường kính trong thường gặp', value: '10 đến 50 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate, khóa PTFE hoặc thủy tinh' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Ống nghiệm hứng từng phân đoạn dịch giải ly.' },
      { id: 'test-tube-rack', why: 'Giá ống nghiệm sắp xếp các phân đoạn theo thứ tự.' },
      { id: 'clamp', why: 'Kẹp trên giá giữ cột thẳng đứng.' },
      { id: 'funnel', why: 'Phễu rót dung môi hoặc silica vào cột.' },
    ],
  },

  'still-head': {
    summary:
      'Đầu nối thủy tinh ba nhánh gắn trên bình cất, có cổ trên lắp nhiệt kế và nhánh bên dẫn hơi sang ống sinh hàn.',
    uses: [
      'Nối bình cất với ống sinh hàn trong bộ chưng cất đơn giản.',
      'Đo nhiệt độ hơi đi vào sinh hàn bằng nhiệt kế qua ống nối nhiệt kế.',
      'Đặt trên cột Vigreux để làm bộ cất phân đoạn.',
    ],
    howTo: [
      'Lau sạch các khớp nhám, bôi mỡ rất mỏng hoặc dùng ống lót PTFE rồi lắp khớp dưới 24/29 vào bình cất.',
      'Lắp ống nối nhiệt kế 14/23 vào cổ trên và cho nhiệt kế vào sao cho bầu thủy ngân ngang miệng nhánh bên.',
      'Nối nhánh bên với đầu trên ống sinh hàn bằng khớp nhám.',
      'Giữ mọi khớp bằng kẹp Keck và kẹp bình cất chắc trên giá trước khi gia nhiệt.',
    ],
    variants: [
      { name: 'Đầu cất ba nhánh thông dụng', note: 'Dùng cất đơn giản, nhiệt kế đặt ở cổ trên.' },
      { name: 'Đầu cất có nhánh hồi lưu', note: 'Điều chỉnh tỷ lệ hồi lưu, dùng khi cần cất phân đoạn chính xác.' },
    ],
    alternatives: [
      'Khi không có đầu cất, dùng khớp Claisen kết hợp ống nối nhiệt kế và nối trực tiếp sang sinh hàn.',
      'Nếu cổ bình là loại cổ trơn, dùng nút cao su có hai lỗ cho nhiệt kế và ống dẫn hơi.',
    ],
    cautions: [
      'Đặt bầu nhiệt kế đúng vị trí ngang miệng nhánh bên, nếu cao hoặc thấp hơn thì đo sai điểm sôi.',
      'Phải giữ hệ thông với khí quyển hoặc nối bơm, không bao giờ đậy kín hoàn toàn khi gia nhiệt, vì áp suất tăng gây nổ.',
      'Không để khớp nhám khô hoặc dính bẩn khi lắp, vì dễ kẹt khớp và rò rỉ.',
    ],
    tips: [
      'Bọc đầu cất bằng bông thủy tinh khi cất chất có điểm sôi cao để hơi không ngưng tụ sớm.',
    ],
    specs: [
      { label: 'Khớp dưới', value: '24/29' },
      { label: 'Cổ trên', value: '14/23' },
      { label: 'Nhánh bên', value: '24/29' },
    ],
    pairsWith: [
      { id: 'thermometer-adapter', why: 'Ống nối nhiệt kế đặt ở cổ trên để giữ nhiệt kế.' },
      { id: 'liebig-condenser', why: 'Sinh hàn thẳng nối với nhánh bên để ngưng tụ hơi.' },
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn chứa hỗn hợp cần cất.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ chắc khớp nhám khi hệ được đun nóng.' },
    ],
  },

  'claisen-adapter': {
    summary:
      'Đầu nối thủy tinh hai cổ, một cổ thẳng và một cổ nghiêng, biến bình một cổ thành bình hai cổ để lắp thêm nhiệt kế, phễu nhỏ giọt hoặc ống mao dẫn.',
    uses: [
      'Thêm cổ thứ hai cho bình cầu một cổ để lắp phễu nhỏ giọt cùng sinh hàn.',
      'Dùng trong cất chân không để lắp ống mao dẫn và nhiệt kế riêng.',
      'Giảm hiện tượng sôi vọt tràn sang sinh hàn nhờ hình dạng gấp khúc.',
    ],
    howTo: [
      'Lau sạch khớp nhám, bôi mỡ rất mỏng hoặc dùng ống lót PTFE, rồi lắp khớp dưới vào cổ bình cầu.',
      'Lắp phụ kiện vào hai cổ trên: ví dụ sinh hàn ở cổ thẳng và phễu nhỏ giọt ở cổ nghiêng.',
      'Dùng nút nhám đậy cổ không dùng đến, nếu bộ lắp cần kín hoặc có thông khí rõ ràng.',
      'Giữ các khớp bằng kẹp Keck và kẹp bình trên giá trước khi gia nhiệt.',
    ],
    variants: [
      { name: 'Khớp 14/23 và 24/29', note: 'Chọn cùng cỡ với cổ bình để khỏi phải dùng khớp chuyển cỡ.' },
      { name: 'Loại cổ nghiêng và loại cổ có ống dẫn', note: 'Cổ nghiêng là mẫu phổ thông; mẫu cải tiến giảm trào dung dịch sôi vọt.' },
    ],
    alternatives: [
      'Dùng bình ba cổ nếu cần nhiều cổ ngay từ đầu, thuận tiện hơn nhưng tốn bình.',
      'Dùng nút cao su nhiều lỗ trên bình cổ trơn để lắp nhiều phụ kiện, nhưng kém an toàn với dung môi.',
    ],
    cautions: [
      'Không để cổ không dùng hở trong thí nghiệm hút chân không; phải đậy nút nhám để tránh rò rỉ.',
      'Không bôi mỡ quá nhiều, vì mỡ chảy vào hỗn hợp và làm nhiễm bẩn sản phẩm.',
      'Không để hệ kín hoàn toàn khi đun; bảo đảm một đường thông khí hoặc nối bơm.',
    ],
    tips: [
      'Khi thêm thuốc thử bằng phễu nhỏ giọt, dùng cổ nghiêng và để sinh hàn ở cổ thẳng để dòng ngưng không chạm thuốc thử.',
    ],
    specs: [
      { label: 'Khớp nhám thường gặp', value: '24/29 hoặc 14/23' },
      { label: 'Số cổ', value: 'Một khớp dưới, hai cổ trên' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu một cổ được nâng thành hai cổ nhờ khớp Claisen.' },
      { id: 'dropping-funnel', why: 'Phễu nhỏ giọt cắm ở cổ nghiêng để nạp thuốc thử.' },
      { id: 'thermometer-adapter', why: 'Ống nối nhiệt kế lắp ở một cổ để đo nhiệt độ.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ các khớp nhám không tuột.' },
    ],
  },

  'receiver-adapter': {
    summary:
      'Ống nối cong có nhánh dẫn chất ngưng từ sinh hàn xuống bình hứng, có nhánh bên để thông khí hoặc nối bơm chân không.',
    uses: [
      'Dẫn chất ngưng từ ống sinh hàn vào bình hứng trong chưng cất.',
      'Thông khí cho hệ chưng cất để giữ áp suất bằng khí quyển.',
      'Nối với nguồn chân không trong cất chân không.',
    ],
    howTo: [
      'Lắp khớp vào (khớp âm) với đầu dưới của sinh hàn, sau khi lau sạch và bôi mỡ rất mỏng.',
      'Lắp khớp ra (khớp dương) vào bình hứng và cố định bằng kẹp Keck.',
      'Để nhánh thông khí hở khi cất thường, hoặc nối ống cao su thành dày đến bẫy và bơm khi cất chân không.',
      'Kẹp bình hứng chắc hoặc đặt trên giá nâng để khỏi bị lệch khi mở chân không.',
    ],
    variants: [
      { name: 'Loại có nhánh thông khí', note: 'Dùng cất thường hoặc chân không; nhánh bên ở dạng đầu ô-liu để lồng ống cao su.' },
      { name: 'Loại nhiều bình (con nhện)', note: 'Cho phép thu nhiều phân đoạn mà không phải ngắt chân không.' },
    ],
    alternatives: [
      'Khi không có ống nối cong, đặt đầu sinh hàn xuyên qua nút cao su có rãnh thông khí vào bình hứng.',
      'Với cất đơn giản có thể để đầu sinh hàn ngay trên miệng bình hứng, nhưng mất hơi dung môi và nguy hiểm khi cất chất độc.',
    ],
    cautions: [
      'Nhánh thông khí phải thông ra khí quyển hoặc ra bơm; nếu bịt kín khi đun thì áp suất tăng và có thể gây nổ.',
      'Dùng khi cất chân không phải dùng bình thủy tinh thành dày, không dùng bình thành mỏng vì có thể nổ vào trong.',
      'Khi phá chân không, thực hiện chậm sau khi hệ đã nguội, để khí quyển tràn vào nhẹ nhàng.',
    ],
    tips: [
      'Nối nhánh thông khí với ống làm khô khi chất cất nhạy với hơi ẩm.',
    ],
    specs: [
      { label: 'Khớp vào', value: '24/29 (khớp âm)' },
      { label: 'Khớp ra', value: '24/29 (khớp dương)' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Sinh hàn thẳng nối với khớp vào của ống nối cong.' },
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn làm bình hứng, nối với khớp ra.' },
      { id: 'vacuum-pump', why: 'Bơm hút chân không nối với nhánh thông khí để cất chân không.' },
      { id: 'drying-tube', why: 'Ống làm khô nối nhánh bên để giữ ẩm ngoài khỏi vào bình hứng.' },
    ],
  },

  'thermometer-adapter': {
    summary:
      'Ống nối thủy tinh có khớp nhám dưới và lỗ ở trên để giữ nhiệt kế, đưa nhiệt kế vào hệ khớp nhám đúng vị trí.',
    uses: [
      'Đặt nhiệt kế vào cổ trên của đầu cất để đo nhiệt độ hơi.',
      'Đo nhiệt độ bên trong bình phản ứng khớp nhám.',
      'Giữ nhiệt kế đúng vị trí trong bộ lắp hồi lưu hoặc chưng cất.',
    ],
    howTo: [
      'Lau sạch khớp nhám, bôi mỡ mỏng hoặc dùng ống lót PTFE rồi lắp khớp dưới 14/23 vào cổ của đầu cất.',
      'Luồn nhiệt kế qua ống đệm cao su hoặc đệm vặn của ống nối, giữ cho nhiệt kế thẳng.',
      'Điều chỉnh sao cho bầu nhiệt kế ngang miệng nhánh bên của đầu cất rồi siết đệm.',
      'Giữ khớp bằng kẹp Keck nếu hệ nóng hoặc chịu chân không.',
    ],
    variants: [
      { name: 'Loại đệm cao su vặn', note: 'Điều chỉnh độ sâu nhiệt kế dễ dàng, dùng phổ biến trong phòng thí nghiệm.' },
      { name: 'Loại có lỗ côn', note: 'Giữ nhiệt kế có khớp nhám sẵn hoặc đầu dò nhiệt điện.' },
    ],
    alternatives: [
      'Nếu không có ống nối nhiệt kế, dùng nút cao su có lỗ vừa nhiệt kế để cắm vào cổ trơn.',
      'Dùng nhiệt kế có khớp nhám trực tiếp, không cần ống nối.',
    ],
    cautions: [
      'Siết đệm vừa đủ; siết quá chặt có thể làm vỡ nhiệt kế hoặc ống nối.',
      'Làm ướt nhiệt kế bằng nước hoặc dầu trước khi luồn vào đệm và bảo vệ tay bằng khăn để tránh đứt tay khi nhiệt kế gãy.',
      'Không kéo nhiệt kế ra khi hệ còn nóng, vì hơi dung môi thoát ra và có thể bắt lửa.',
    ],
    tips: [
      'Đánh dấu vị trí nhiệt kế đúng bằng băng dính nhỏ trên thân để lặp lại nhanh ở lần lắp sau.',
    ],
    specs: [
      { label: 'Khớp dưới', value: '14/23' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate với đệm cao su hoặc silicone' },
    ],
    pairsWith: [
      { id: 'still-head', why: 'Ống nối nhiệt kế lắp vào cổ trên của đầu cất.' },
      { id: 'thermometer', why: 'Nhiệt kế được giữ bởi ống nối để đo nhiệt độ hơi.' },
      { id: 'claisen-adapter', why: 'Khớp Claisen có cổ để lắp ống nối nhiệt kế.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ ống nối không tuột khi hệ đang nóng.' },
    ],
  },

  'reducing-adapter': {
    summary:
      'Khớp nối thủy tinh có hai đầu khớp nhám khác cỡ, ví dụ 24/29 xuống 14/23, dùng để ghép dụng cụ có cỡ khớp khác nhau.',
    uses: [
      'Lắp ống sinh hàn hoặc phễu cỡ 14/23 vào bình có cổ 24/29.',
      'Nối dụng cụ nhỏ vào bình lớn mà không đổi bình.',
      'Mở rộng bộ lắp khi các dụng cụ có cỡ khớp khác nhau.',
    ],
    howTo: [
      'Xác định cỡ khớp ở bình (ví dụ 24/29) và ở dụng cụ cần lắp (ví dụ 14/23).',
      'Lau sạch khớp nhám, bôi mỡ rất mỏng hoặc dùng ống lót PTFE.',
      'Lắp khớp dưới cỡ lớn vào cổ bình rồi lắp dụng cụ cỡ nhỏ vào khớp trên.',
      'Giữ cả hai khớp bằng kẹp Keck trước khi gia nhiệt.',
    ],
    variants: [
      { name: '24/29 sang 14/23', note: 'Cỡ phổ biến nhất, dùng để lắp dụng cụ bán vi lượng vào bình thường.' },
      { name: '29/32 sang 24/29', note: 'Dùng khi bình lớn cổ rộng cần nối với dụng cụ cỡ thông thường.' },
      { name: 'Loại đảo (khớp dương ở trên)', note: 'Dùng khi cần đổi giới tính khớp, ví dụ nối hai khớp dương với nhau.' },
    ],
    alternatives: [
      'Nếu không có khớp chuyển cỡ, dùng nút cao su vừa cổ bình có lỗ lắp ống hoặc nhiệt kế.',
      'Mua dụng cụ có đúng cỡ khớp để tránh thêm mối nối, giảm rủi ro rò rỉ.',
    ],
    cautions: [
      'Thêm mối nối làm tăng điểm rò rỉ và độ cao của bộ lắp, nên cần kẹp chắc để khỏi đổ.',
      'Không bao giờ ép hai khớp khác cỡ với nhau, vì có thể nứt thủy tinh.',
      'Không bôi mỡ nhiều, vì mỡ trôi vào hỗn hợp làm nhiễm bẩn.',
    ],
    tips: [
      'Ghi cỡ khớp bằng bút ghi thủy tinh lên bình mới để tìm khớp chuyển cỡ đúng nhanh hơn.',
    ],
    specs: [
      { label: 'Ví dụ cỡ phổ biến', value: '24/29 sang 14/23' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu có cổ lớn cần khớp chuyển để lắp dụng cụ nhỏ hơn.' },
      { id: 'allihn-condenser', why: 'Sinh hàn bầu cỡ nhỏ lắp vào bình cổ lớn qua khớp chuyển.' },
      { id: 'thermometer-adapter', why: 'Ống nối nhiệt kế 14/23 lắp vào cổ bình cỡ lớn.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ chắc mối nối thêm này.' },
    ],
  },

  'drying-tube': {
    summary:
      'Ống thủy tinh chứa chất hút ẩm như CaCl₂ khan, gắn vào đầu hệ để ngăn hơi ẩm ngoài không khí vào mà vẫn cho khí thoát ra.',
    uses: [
      'Giữ ẩm ngoài khỏi bình phản ứng nhạy ẩm như phản ứng Grignard.',
      'Đặt trên đầu ống sinh hàn hồi lưu khi dùng thuốc thử nhạy nước.',
      'Làm khô dòng khí chảy qua khi nối với bình khí.',
      'Giữ ẩm khỏi bình hứng trong chưng cất dung môi khan.',
    ],
    howTo: [
      'Cho một nhúm bông thủy tinh hoặc bông gòn vào đầu, rồi nạp chất hút ẩm dạng hạt như CaCl₂ khan.',
      'Đậy đầu còn lại bằng nút bông để chất hút ẩm không rơi ra mà khí vẫn đi qua được.',
      'Lắp khớp dưới 24/29 vào đầu trên sinh hàn hoặc dùng nút cao su có lỗ cắm vào.',
      'Thay chất hút ẩm khi nó vón cục hoặc chuyển màu, nếu là loại chỉ thị.',
    ],
    variants: [
      { name: 'Chất hút ẩm CaCl₂ khan', note: 'Phổ biến, rẻ, không dùng với rượu hoặc amin vì tạo phức.' },
      { name: 'Silica gel chỉ thị', note: 'Đổi màu khi bão hòa, dùng lại sau khi sấy, an toàn cho nhiều ứng dụng.' },
      { name: 'Ống thẳng hoặc ống cong', note: 'Chọn theo vị trí lắp; ống cong dễ đặt nằm nghiêng.' },
    ],
    alternatives: [
      'Dùng bóng khí trơ N₂ hoặc Ar thay cho ống làm khô khi cần loại bỏ cả O₂ và hơi ẩm.',
      'Dùng bình rửa khí chứa H₂SO₄ đặc cho dòng khí khô, đổi lại phức tạp hơn khi lắp.',
    ],
    cautions: [
      'Không nhồi chất hút ẩm quá chặt hoặc bịt kín, vì khí không thoát ra được làm hệ kín và tăng áp.',
      'Không dùng CaCl₂ để làm khô amoniac hoặc rượu, vì tạo hợp chất không mong muốn.',
      'Thay chất hút ẩm khi đã bão hòa, nếu không hơi ẩm vẫn lọt vào mà không biết.',
    ],
    tips: [
      'Dùng chất hút ẩm dạng hạt vừa, không phải bột mịn, để dòng khí thoát dễ.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thủy tinh, đầu nhám 24/29 hoặc đầu trơn' },
      { label: 'Chất hút ẩm thường gặp', value: 'CaCl₂ khan, silica gel' },
    ],
    pairsWith: [
      { id: 'allihn-condenser', why: 'Ống làm khô đặt trên đầu sinh hàn hồi lưu để loại ẩm.' },
      { id: 'round-bottom-flask', why: 'Bình phản ứng nhạy ẩm được bảo vệ khỏi hơi nước ngoài.' },
      { id: 'receiver-adapter', why: 'Ống làm khô nối nhánh bên để bảo vệ bình hứng.' },
      { id: 'rubber-stopper', why: 'Nút cao su có lỗ gắn ống làm khô vào bình cổ trơn.' },
    ],
  },

  'glass-stopper': {
    summary:
      'Nút thủy tinh mài nhám hình côn, vừa khít vào cổ khớp nhám để đóng kín bình hoặc chai mà không dùng cao su.',
    uses: [
      'Đậy cổ bình cầu hoặc bình ba cổ khi không dùng đến.',
      'Đậy phễu chiết khi lắc và chiết.',
      'Bảo quản chất lỏng hoặc dung môi hữu cơ mà cao su có thể bị ăn mòn.',
    ],
    howTo: [
      'Chọn nút có cùng cỡ khớp với cổ bình (ví dụ 24/29).',
      'Lau sạch bề mặt nhám của nút và cổ, bôi mỡ rất mỏng hoặc dùng ống lót PTFE nếu cần kín khí.',
      'Đưa nút vào cổ và xoay nhẹ để mỡ phân bố đều, rồi giữ bằng kẹp Keck khi bình nóng hoặc chịu áp.',
      'Sau khi dùng, lau sạch mỡ bằng giấy tẩm dung môi để nút không dính.',
    ],
    variants: [
      { name: 'Cỡ 14/23, 19/26, 24/29, 29/32', note: 'Chọn khớp với cổ bình; cỡ 24/29 thông dụng nhất.' },
      { name: 'Nút có đầu rỗng hoặc đầu đặc', note: 'Nút rỗng nhẹ hơn, nút đặc bền hơn khi chịu áp.' },
      { name: 'Nút PTFE', note: 'Không cần mỡ, chịu hóa chất mạnh, thay thế cho nút thủy tinh trong một số ứng dụng.' },
    ],
    alternatives: [
      'Nút cao su hoặc nút PTFE khi không cần kín tuyệt đối hoặc khi hóa chất không ăn mòn.',
      'Màng Parafilm bọc miệng bình khi chỉ bảo quản ngắn hạn, kém kín hơn nút nhám.',
    ],
    cautions: [
      'Không để nút nhám trong dung dịch kiềm đặc, vì kiềm làm nút dính chặt vào cổ.',
      'Không đậy kín bình đang đun, vì áp suất tăng có thể bật nút hoặc làm vỡ bình.',
      'Không dùng lực khi nút kẹt; ngâm nước nóng hoặc dùng dung môi làm tan mỡ trước.',
    ],
    tips: [
      'Gắn nút vào bình bằng dây nhựa hoặc kẹp để tránh nhầm lẫn và làm rơi vỡ.',
    ],
    specs: [
      { label: 'Cỡ khớp thường gặp', value: '14/23, 19/26, 24/29, 29/32' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Nút nhám đậy cổ bình cầu khi không dùng cổ đó.' },
      { id: 'three-neck-flask', why: 'Nút nhám đậy các cổ chưa dùng của bình ba cổ.' },
      { id: 'separatory-funnel', why: 'Nút nhám đậy miệng trên của phễu chiết khi lắc.' },
      { id: 'keck-clip', why: 'Kẹp Keck giữ nút khi bình nóng hoặc có áp suất.' },
    ],
  },

  'keck-clip': {
    summary:
      'Kẹp nhựa hình vòng có khe, ghép chặt hai khớp nhám lại với nhau để chúng không bị tuột trong khi đun, khuấy hoặc hút chân không.',
    uses: [
      'Giữ ống sinh hàn với bình cầu khi hồi lưu.',
      'Giữ đầu cất, ống nối cong và bình hứng trong chưng cất.',
      'Giữ nút nhám hoặc phễu trên cổ bình khi lắc hoặc hút chân không.',
    ],
    howTo: [
      'Chọn kẹp đúng cỡ khớp, thường mã màu theo cỡ như 14/23 hoặc 24/29.',
      'Lau sạch và lắp khớp nhám, rồi kẹp vòng kẹp quanh chỗ nối.',
      'Bấm vòng kẹp vào ôm sát phần ngoài của khớp âm và phần ngoài của khớp dương.',
      'Sau khi nguội, tháo kẹp bằng cách bẻ nhẹ phần chốt, không giật mạnh.',
    ],
    variants: [
      { name: 'Cỡ 14/23, 19/26, 24/29, 29/32', note: 'Chọn khớp với cỡ nhám để kẹp khít; sai cỡ thì kẹp lỏng hoặc không vào.' },
      { name: 'Nhựa acetal hoặc polypropylen', note: 'Acetal chịu nhiệt tốt hơn polypropylen; chọn theo nhiệt độ gia nhiệt và xem thông số nhà sản xuất.' },
    ],
    alternatives: [
      'Dùng lò xo kim loại hoặc kẹp cao su khi không có kẹp Keck, kém khít hơn và dễ làm trầy khớp.',
      'Dùng dây thun chắc buộc hai chốt, chỉ cho thí nghiệm không gia nhiệt và không chân không.',
    ],
    cautions: [
      'Không dùng kẹp nhựa sát nguồn nhiệt mạnh vì nhựa mềm và biến dạng, kẹp mất tác dụng.',
      'Không dùng kẹp sai cỡ, vì kẹp lỏng làm khớp tuột và dung môi nóng có thể bắn ra.',
      'Không coi kẹp là cách để bù khớp không khít; khớp bẩn hoặc sứt vẫn rò rỉ.',
    ],
    tips: [
      'Ghi nhớ màu theo cỡ: mỗi cỡ Keck thường có một màu riêng để lấy nhanh.',
    ],
    specs: [
      { label: 'Cỡ khớp thường gặp', value: '14/23, 19/26, 24/29, 29/32' },
      { label: 'Vật liệu', value: 'Nhựa acetal hoặc polypropylen' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Kẹp giữ sinh hàn hoặc đầu cất với cổ bình cầu.' },
      { id: 'liebig-condenser', why: 'Kẹp giữ các mối nối khớp nhám của sinh hàn.' },
      { id: 'still-head', why: 'Kẹp giữ đầu cất khi đun nóng.' },
      { id: 'glass-stopper', why: 'Kẹp giữ nút nhám khi bình nóng hoặc có áp suất.' },
    ],
  },

  'rubber-stopper': {
    summary:
      'Nút hình côn làm từ cao su, có thể có lỗ xuyên, dùng để bịt miệng bình hoặc ống nghiệm và giữ ống thủy tinh, nhiệt kế đi xuyên qua.',
    uses: [
      'Đậy kín ống nghiệm, bình tam giác hoặc chai khi bảo quản hoặc lắc.',
      'Giữ ống dẫn khí, phễu dài hoặc nhiệt kế xuyên qua trong điều chế khí.',
      'Nối bình cổ trơn với bộ lắp qua ống thủy tinh.',
    ],
    howTo: [
      'Chọn nút sao cho khoảng một nửa đến hai phần ba chiều dài nút lọt vào miệng bình.',
      'Với nút có lỗ, làm ướt ống thủy tinh và lỗ bằng nước hoặc glycerol, bảo vệ tay bằng khăn rồi luồn bằng động tác xoay nhẹ.',
      'Cầm ống gần nút khi đẩy, không cầm đầu xa để tránh gãy.',
      'Đưa nút vào miệng bình bằng cách vừa xoay vừa ấn nhẹ, không đóng bằng búa.',
    ],
    variants: [
      { name: 'Nút đặc', note: 'Dùng để đậy kín ống nghiệm hoặc bình khi bảo quản.' },
      { name: 'Nút một hoặc hai lỗ', note: 'Dùng để lắp ống dẫn khí, phễu dài, nhiệt kế; số lỗ theo số ống cần xuyên.' },
      { name: 'Nút silicone', note: 'Chịu nhiệt và hóa chất tốt hơn cao su, đắt hơn; dùng khi nóng hoặc dung môi mạnh.' },
    ],
    alternatives: [
      'Nút nhám thủy tinh hoặc nút PTFE khi dùng dung môi hữu cơ có thể ăn mòn cao su.',
      'Nút bấc (cork) cho thí nghiệm không có hơi ăn mòn, ít giãn nở và thấm hơn.',
    ],
    cautions: [
      'Không luồn ống thủy tinh khô qua nút, vì ma sát làm gãy ống và gây vết cắt sâu ở tay.',
      'Không đậy kín bình đang đun hoặc đang sinh khí, vì áp suất tăng có thể bật nút hoặc nổ bình.',
      'Cao su bị dung môi hữu cơ làm trương và hóa chất oxi hóa mạnh làm giòn, nên tránh khi hơi dung môi nhiều.',
    ],
    tips: [
      'Chọn lỗ khoan nhỏ hơn ống một chút rồi nong bằng dụng cụ khoan nút để vừa khít.',
    ],
    specs: [
      { label: 'Số hiệu nút', value: 'Đánh theo đường kính đầu nhỏ và lớn, ví dụ 24 và 30 mm' },
      { label: 'Vật liệu', value: 'Cao su thiên nhiên hoặc silicone' },
    ],
    pairsWith: [
      { id: 'delivery-tube', why: 'Ống dẫn khí xuyên qua lỗ nút để dẫn khí ra khỏi bình.' },
      { id: 'thistle-funnel', why: 'Phễu dài xuyên qua nút để nạp chất lỏng vào bình kín.' },
      { id: 'erlenmeyer', why: 'Bình tam giác có miệng trơn vừa với nút cao su.' },
      { id: 'test-tube', why: 'Ống nghiệm được đậy bằng nút cao su khi điều chế khí.' },
    ],
  },

  'rubber-tubing': {
    summary:
      'Ống mềm làm từ cao su hoặc silicone, dùng để nối các đầu ống thủy tinh hoặc nhánh khí, nước và chân không giữa các dụng cụ.',
    uses: [
      'Dẫn nước làm lạnh vào và ra khỏi ống sinh hàn.',
      'Nối bình lọc với bơm hút chân không.',
      'Nối ống dẫn khí giữa các bình trong bộ điều chế khí.',
      'Nối đèn Bunsen với vòi gas.',
    ],
    howTo: [
      'Chọn ống có đường kính trong hơi nhỏ hơn đường kính ngoài của đầu ống thủy tinh hoặc nhánh ô-liu để ôm chặt.',
      'Làm ướt đầu ống thủy tinh bằng nước, bảo vệ tay bằng khăn rồi đẩy ống cao su lên phần khấc.',
      'Cố định mối nối bằng dây hoặc kẹp nếu có áp suất hoặc nước chảy mạnh.',
      'Chọn ống thành dày cho chân không, ống thường cho nước và khí; kiểm tra rò rỉ trước khi dùng.',
    ],
    variants: [
      { name: 'Ống cao su thành mỏng', note: 'Dùng cho nước, khí ở áp suất thường; xẹp khi hút chân không.' },
      { name: 'Ống cao su thành dày (chân không)', note: 'Thành dày giữ hình dạng khi hút chân không, dùng cho bình lọc và bơm.' },
      { name: 'Ống silicone', note: 'Trơ hơn và chịu nhiệt tốt hơn, dùng khi cần sạch hoặc chịu nóng.' },
    ],
    alternatives: [
      'Ống PVC trong khi không cần chịu nhiệt hoặc dung môi hữu cơ, rẻ và dễ nhìn thấy dòng chảy.',
      'Ống Tygon hoặc PTFE khi dẫn hóa chất ăn mòn mà cao su không chịu được.',
    ],
    cautions: [
      'Không dùng ống mỏng cho chân không, vì ống xẹp lại và làm tắc đường hút.',
      'Không để ống cao su chạm nguồn nhiệt hoặc ngọn lửa, vì ống chảy mềm hoặc cháy.',
      'Cố định chắc ống nước làm lạnh, vì tuột ống làm nước chảy lên thiết bị điện.',
      'Thay ống khi nứt hoặc cứng, vì rò rỉ gas hoặc nước dễ gây tai nạn.',
    ],
    tips: [
      'Nhúng đầu ống vào nước ấm để ống mềm hơn khi lắp vào nhánh ô-liu.',
    ],
    specs: [
      { label: 'Đường kính trong thường gặp', value: '4, 6, 8, 10 mm' },
      { label: 'Vật liệu', value: 'Cao su thiên nhiên, silicone hoặc PVC' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Ống cao su dẫn nước vào nhánh thấp và nước ra ở nhánh cao.' },
      { id: 'filter-flask', why: 'Ống thành dày nối nhánh bình lọc với bơm hút.' },
      { id: 'bunsen-burner', why: 'Ống cao su nối đèn Bunsen với nguồn gas.' },
      { id: 'delivery-tube', why: 'Ống cao su nối đoạn ống dẫn khí thủy tinh với nhau.' },
    ],
  },

  'gas-washing-bottle': {
    summary:
      'Bình thủy tinh có ống dẫn khí đi vào chìm sâu trong chất lỏng và một ống thoát ở trên, dùng để rửa, làm khô hoặc hấp thụ khí.',
    uses: [
      'Rửa khí bằng nước hoặc dung dịch để loại tạp như HCl.',
      'Làm khô khí bằng H₂SO₄ đặc.',
      'Hấp thụ khí độc thừa vào dung dịch kiềm hoặc dung dịch thích hợp.',
      'Quan sát tốc độ khí qua dòng bọt để điều chỉnh dòng.',
    ],
    howTo: [
      'Rót chất lỏng rửa vào bình, chiếm khoảng một phần ba đến một nửa thể tích, sao cho đầu ống dài chìm hẳn trong chất lỏng.',
      'Nối ống dài (chìm dưới mặt chất lỏng) với đầu vào khí, và ống ngắn (ở phía trên) với đầu ra.',
      'Nối các đầu bằng ống cao su, kiểm tra kín và khí thoát ra theo dạng bọt đều.',
      'Điều chỉnh dòng khí sao cho bọt đi chậm và đều, không làm chất lỏng bị đẩy ngược lên ống ra.',
    ],
    variants: [
      { name: 'Kiểu Drechsel', note: 'Ống dẫn khí có đầu thiêu kết hoặc đầu loe, tăng độ tiếp xúc giữa khí và chất lỏng.' },
      { name: 'Bình đầu nút nhám', note: 'Đầu nút nhám liền khối, kín hơn và tránh dùng nút cao su khi khí ăn mòn.' },
      { name: 'Bình có đầu thiêu kết', note: 'Đĩa thủy tinh xốp tạo bọt mịn, hấp thụ hiệu quả hơn.' },
    ],
    alternatives: [
      'Dùng ống chữ U chứa chất hút ẩm rắn như CaCl₂ để làm khô khí không muốn dùng axit lỏng.',
      'Dùng ống nghiệm có nút hai lỗ làm bình rửa khí tạm thời cho thí nghiệm nhỏ.',
    ],
    cautions: [
      'Nối đúng chiều: khí vào ống dài và ra ống ngắn, ngược lại thì chất lỏng bị đẩy ra ngoài theo ống.',
      'Khi dùng H₂SO₄ đặc phải đeo kính và găng, đặt bình an toàn để nếu hút ngược axit không văng vào bình khác.',
      'Thêm bình an toàn rỗng (chống hút ngược) giữa các bình khi dòng khí có thể đổi chiều.',
      'Làm việc dưới tủ hút nếu khí độc như Cl₂ hoặc H₂S.',
    ],
    tips: [
      'Đếm bọt mỗi giây để ước lượng và điều chỉnh tốc độ dòng khí.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '100, 250, 500 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'kipps-apparatus', why: 'Rửa và làm khô khí thoát ra từ bình Kíp.' },
      { id: 'delivery-tube', why: 'Ống dẫn khí nối giữa bình sinh khí và bình rửa.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối các đầu vào và ra của bình.' },
      { id: 'u-tube', why: 'Ống chữ U chứa chất hút ẩm rắn làm khô tiếp theo.' },
    ],
  },

  'u-tube': {
    summary:
      'Ống thủy tinh uốn hình chữ U, có hai nhánh thẳng, thường có nhánh bên; dùng để chứa chất hút ẩm hoặc hấp thụ rắn cho dòng khí đi qua.',
    uses: [
      'Làm khô khí bằng chất hút ẩm rắn như CaCl₂ hoặc silica gel.',
      'Hấp thụ CO₂ bằng soda vôi hoặc hấp thụ hơi nước trong phân tích hữu cơ.',
      'Làm áp kế chất lỏng đơn giản khi đổ nước hoặc thủy ngân.',
      'Điện phân quy mô nhỏ giữa hai nhánh.',
    ],
    howTo: [
      'Nhồi một nhúm bông thủy tinh ở đáy mỗi nhánh để giữ chất rắn rồi nạp chất hút ẩm dạng hạt.',
      'Đậy mỗi nhánh bằng nút cao su có ống dẫn khí hoặc dùng loại có nút nhám.',
      'Nối đầu vào với bình sinh khí và đầu ra với bình hứng, kiểm tra không có rò rỉ.',
      'Cố định ống chữ U bằng kẹp ở thân trên giá, để khí đi qua lớp chất rắn chậm và đều.',
    ],
    variants: [
      { name: 'Ống chữ U không có nhánh bên', note: 'Dùng làm áp kế hoặc bình điện phân đơn giản.' },
      { name: 'Ống chữ U có nhánh bên', note: 'Nhánh bên dẫn khí vào và ra, dùng cho chất hút ẩm trong phân tích.' },
      { name: 'Ống chữ U có nút nhám', note: 'Đóng kín tốt hơn nút cao su, dùng khi cần cân ống trong phân tích.' },
    ],
    alternatives: [
      'Ống làm khô thẳng dùng thay khi chỉ cần một lớp chất hút ẩm ngắn.',
      'Bình rửa khí chứa H₂SO₄ đặc làm khô khí tốt hơn nhưng cần thận trọng với axit.',
    ],
    cautions: [
      'Không nhồi quá chặt, vì khí không đi qua được và áp suất tăng làm bật nút.',
      'Không dùng CaCl₂ để làm khô NH₃, vì NH₃ tạo phức với CaCl₂.',
      'Cầm ống ở thân, không cầm hai nhánh khi nạp chất, vì nhánh mảnh dễ gãy.',
    ],
    tips: [
      'Dùng chất hút ẩm hạt cỡ vừa để dòng khí đi qua dễ, tránh bột mịn gây tắc.',
    ],
    specs: [
      { label: 'Chiều cao nhánh thường gặp', value: '100 đến 200 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'gas-washing-bottle', why: 'Nối sau bình rửa khí để làm khô tiếp bằng chất hút ẩm rắn.' },
      { id: 'delivery-tube', why: 'Ống dẫn khí nối vào hai đầu của ống chữ U.' },
      { id: 'rubber-stopper', why: 'Nút cao su đậy hai đầu và giữ ống dẫn.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối ống chữ U với các dụng cụ khác trong bộ lắp.' },
    ],
  },

  'delivery-tube': {
    summary:
      'Ống thủy tinh uốn cong, dùng cắm qua nút cao su để dẫn khí từ bình phản ứng sang bình thu hoặc bình khác.',
    uses: [
      'Dẫn khí vào lọ thu khí hoặc ống nghiệm úp ngược trong chậu nước.',
      'Nối bình phản ứng với bình rửa khí.',
      'Dẫn khí vào dung dịch để thử, như CO₂ vào nước vôi trong.',
    ],
    howTo: [
      'Chọn ống có đường kính vừa lỗ nút, làm ướt ống và lỗ nút bằng nước hoặc glycerol.',
      'Bảo vệ tay bằng khăn, cầm ống gần nút, luồn bằng động tác xoay nhẹ cho đến khi đầu ló ra khỏi nút khoảng 1 đến 2 cm.',
      'Đậy nút vào bình phản ứng, đầu kia của ống dẫn khí đưa vào bình thu hoặc chậu nước.',
      'Dùng ống cao su để nối thêm nếu cần, rồi kiểm tra kín bằng cách làm ấm bình và quan sát bọt khí.',
    ],
    variants: [
      { name: 'Ống thẳng một lần uốn', note: 'Dẫn khí từ bình sang bình thu qua chậu nước.' },
      { name: 'Ống chữ L hoặc chữ Z', note: 'Cho phép thu khí nặng hoặc nhẹ bằng cách đẩy không khí, theo hướng ống.' },
      { name: 'Ống có đầu vuốt nhọn', note: 'Dùng để thổi hoặc thử nhỏ giọt, cho bọt nhỏ đều.' },
    ],
    alternatives: [
      'Dùng ống cao su mềm nối trực tiếp từ nhánh ô-liu khi bình có sẵn nhánh.',
      'Dùng ống nhựa cứng khi không có ống thủy tinh, chỉ với khí không nóng và không ăn mòn.',
    ],
    cautions: [
      'Khi dùng chậu nước, phải rút ống khỏi nước trước khi ngừng đun, vì nước bị hút ngược vào bình nóng có thể làm vỡ bình.',
      'Luồn ống qua nút phải làm ướt và bảo vệ tay bằng khăn, vì ống dễ gãy và gây vết cắt sâu.',
      'Mài tròn mép thủy tinh sau khi cắt, vì cạnh sắc dễ gây đứt tay và làm rách ống cao su.',
      'Không để hệ kín hoàn toàn khi sinh khí; phải có đường thoát cho khí.',
    ],
    tips: [
      'Đặt đầu ống ngập khoảng 1 cm dưới mặt nước khi thu khí qua chậu nước để theo dõi bọt.',
    ],
    specs: [
      { label: 'Đường kính ngoài thường gặp', value: '6 đến 8 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'Nút cao su có lỗ giữ ống dẫn khí và bịt kín miệng bình.' },
      { id: 'water-trough', why: 'Chậu nước để thu khí ít tan bằng cách đẩy nước.' },
      { id: 'gas-jar', why: 'Lọ thu khí nhận khí từ ống dẫn.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối các đoạn ống dẫn khí linh hoạt.' },
    ],
  },

  'kipps-apparatus': {
    summary:
      'Bình thủy tinh ba phần dùng điều chế khí từ chất rắn dạng cục và chất lỏng ở nhiệt độ thường; dừng được bằng cách đóng khóa để axit rút khỏi chất rắn.',
    uses: [
      'Điều chế H₂ từ Zn với axit loãng.',
      'Điều chế CO₂ từ CaCO₃ với HCl loãng.',
      'Điều chế H₂S từ FeS với HCl loãng.',
      'Cung cấp khí đều và có thể dừng hoặc tiếp tục bất cứ lúc nào.',
    ],
    howTo: [
      'Cho chất rắn dạng cục (Zn, CaCO₃ hoặc FeS) vào bầu giữa, đặt trên lớp bông thủy tinh hoặc tấm đỡ để không rơi xuống bầu dưới.',
      'Đóng khóa, rót axit vào phễu trên cho đến khi axit lên chạm chất rắn ở bầu giữa.',
      'Mở khóa, khí sinh ra đi theo ống dẫn khí; đóng khóa khi dừng, khí đẩy axit ra khỏi bầu giữa và phản ứng ngừng.',
      'Nối đầu ra với bình rửa khí hoặc ống dẫn khí, kiểm tra kín trước khi dùng.',
      'Với H₂, thử độ tinh khiết bằng cách thu một ống nghiệm khí, đưa gần ngọn lửa và nghe tiếng; chỉ đốt khi khí cháy êm.',
    ],
    variants: [
      { name: 'Dung tích 250, 500, 1000 mL', note: 'Chọn theo lượng khí cần; bình lớn cho thí nghiệm kéo dài.' },
      { name: 'Bình Kíp thủy tinh', note: 'Phổ biến nhất, nhìn thấy rõ chất rắn và dung dịch bên trong.' },
    ],
    alternatives: [
      'Khi không có bình Kíp, dùng bình tam giác có nút hai lỗ với phễu dài hoặc phễu nhỏ giọt, đổi lại không dừng được phản ứng ngay.',
      'Dùng ống nghiệm có nhánh với nút cao su cho lượng khí nhỏ, thí nghiệm giảng dạy.',
    ],
    cautions: [
      'Phải thử độ tinh khiết của H₂ trước khi đốt, vì hỗn hợp H₂ với không khí nổ khi có lửa.',
      'H₂S rất độc, phải làm việc hoàn toàn trong tủ hút và có bình hấp thụ khí dư, ví dụ dung dịch kiềm.',
      'Không dùng chất rắn dạng bột hoặc phản ứng cần đun nóng, vì bột rơi xuống bầu dưới và phản ứng không dừng được.',
      'Không đóng kín đầu ra khi khóa mở, vì áp suất tăng có thể làm vỡ bình thủy tinh.',
    ],
    tips: [
      'Dùng axit loãng đủ để phản ứng ổn định; axit quá đặc làm sinh khí quá nhanh và khó kiểm soát.',
      'Bảo quản sau khi dùng bằng cách xả hết axit và rửa sạch, để chất rắn không bị ăn mòn tiếp.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '250 đến 1000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate' },
    ],
    pairsWith: [
      { id: 'gas-washing-bottle', why: 'Bình rửa khí loại tạp như hơi axit và làm khô khí từ bình Kíp.' },
      { id: 'delivery-tube', why: 'Ống dẫn khí đưa khí đến lọ thu hoặc bình phản ứng.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối bình Kíp với các dụng cụ khác.' },
      { id: 'fume-hood', why: 'Tủ hút bảo vệ khi dùng khí độc như H₂S.' },
    ],
  },

  'hofmann-voltameter': {
    summary:
      'Bộ gồm ba ống thủy tinh thông nhau, hai điện cực ở đáy hai ống bên, dùng để điện phân nước và thu riêng H₂ và O₂ để so thể tích.',
    uses: [
      'Minh họa điện phân nước thành H₂ và O₂ với tỉ lệ thể tích 2 : 1.',
      'Thu khí riêng ở mỗi điện cực để thử bằng que đóm.',
      'Dạy về định luật Faraday và phản ứng ở điện cực.',
    ],
    howTo: [
      'Đóng hai khóa ở đầu trên của hai ống bên, rót nước đã thêm chất điện li như H₂SO₄ loãng hoặc Na₂SO₄ vào ống giữa cho đầy hai ống bên.',
      'Mở khóa ở đầu trên để nước đẩy hết không khí, rồi đóng khóa khi mực nước lên vạch 0.',
      'Nối hai điện cực với nguồn một chiều, cực âm ở ống thu H₂ và cực dương ở ống thu O₂.',
      'Bật nguồn và quan sát bọt khí ở hai ống; ống catot thu thể tích khí gấp đôi ống anot.',
      'Tắt nguồn trước khi mở khóa; thử H₂ bằng que đóm cháy gần miệng và O₂ bằng que đóm còn tàn đỏ.',
    ],
    variants: [
      { name: 'Điện cực platin', note: 'Trơ, cho kết quả chính xác, nhưng đắt.' },
      { name: 'Điện cực than chì hoặc thép không gỉ', note: 'Rẻ hơn, dùng cho thí nghiệm giảng dạy, có thể bị ăn mòn nhẹ.' },
    ],
    alternatives: [
      'Dùng hai ống nghiệm úp ngược trên cốc nước điện phân với điện cực than chì, thu khí đơn giản không có khóa.',
      'Dùng bộ điện phân nhựa có sẵn ống chia vạch cho lớp học.',
    ],
    cautions: [
      'Không để tia lửa hoặc ngọn lửa gần ống chứa H₂, vì hỗn hợp H₂ với O₂ hoặc không khí rất dễ nổ.',
      'Dùng dung dịch điện li loãng và đeo kính bảo hộ, vì axit hoặc kiềm có thể bắn ra khi điện phân.',
      'Chỉ thử khí với lượng nhỏ và ở nơi thoáng, tránh thu đầy bình rồi đốt.',
      'Đặt nguồn ở điện áp thấp theo hướng dẫn, vì dòng quá lớn làm nóng và sinh khí quá nhanh.',
    ],
    tips: [
      'Thêm vài giọt H₂SO₄ loãng hoặc dùng Na₂SO₄ để nước dẫn điện tốt; nước tinh khiết dẫn điện kém.',
    ],
    specs: [
      { label: 'Tỉ lệ thể tích khí', value: 'H₂ : O₂ = 2 : 1' },
      { label: 'Thể tích ống thường gặp', value: '50 đến 100 mL mỗi ống' },
    ],
    pairsWith: [
      { id: 'power-supply', why: 'Nguồn một chiều cung cấp dòng điện cho điện phân.' },
      { id: 'electrodes', why: 'Điện cực truyền dòng điện vào dung dịch điện li.' },
      { id: 'connecting-wire', why: 'Dây dẫn nối nguồn với các điện cực.' },
      { id: 'safety-goggles', why: 'Kính bảo hộ che mắt khỏi dung dịch điện li bắn ra.' },
    ],
  },

  'vacuum-pump': {
    summary:
      'Thiết bị hút khí để giảm áp suất trong hệ, ví dụ bơm màng, bơm cánh quay hoặc trompe nước, dùng cho lọc chân không và cất chân không.',
    uses: [
      'Lọc hút chân không qua phễu Büchner và bình lọc.',
      'Cất chân không để hạ điểm sôi của chất nhạy nhiệt.',
      'Làm khô mẫu trong bình hút ẩm chân không hoặc trên đường chân không (Schlenk line).',
      'Cô quay chân không trong máy cất quay.',
    ],
    howTo: [
      'Nối đầu hút của bơm với bình lọc hoặc hệ qua ống cao su thành dày, nếu cần qua bẫy lạnh để thu hơi dung môi.',
      'Kiểm tra mọi khớp nối kín và dùng dụng cụ thủy tinh thành dày, không có vết nứt hoặc sứt.',
      'Bật bơm hoặc mở nước cho trompe, quan sát áp suất giảm rồi tiến hành lọc hoặc cất.',
      'Khi kết thúc, rút ống cao su khỏi bình lọc để phá chân không trước, sau đó mới tắt bơm hoặc tắt nước.',
    ],
    variants: [
      { name: 'Trompe nước (bơm tia nước)', note: 'Rẻ, gắn vào vòi nước, đủ cho lọc thông thường; tốn nước và có nguy cơ nước hút ngược.' },
      { name: 'Bơm màng', note: 'Không dùng dầu, chịu hơi dung môi tốt, dùng cho lọc và cô quay.' },
      { name: 'Bơm cánh quay (dầu)', note: 'Đạt chân không sâu hơn, cần bẫy lạnh để bảo vệ dầu khỏi hơi dung môi.' },
    ],
    alternatives: [
      'Khi không có bơm, dùng lọc trọng lực qua phễu thường và giấy gấp nếp, chậm hơn nhưng không cần chân không.',
      'Dùng ống tiêm lớn nối bình lọc nhỏ như bơm tay cho lọc rất nhỏ.',
    ],
    cautions: [
      'Phá chân không trước khi tắt bơm hoặc nước, nếu không nước hoặc dầu bơm bị hút ngược vào bình lọc.',
      'Chỉ dùng bình thủy tinh thành dày cho chân không; bình thành mỏng như bình tam giác có thể nổ vào trong.',
      'Dùng bẫy lạnh khi hút hơi dung môi, vì hơi làm hỏng bơm và thoát ra môi trường.',
      'Đeo kính bảo hộ khi làm việc với hệ chân không, vì thủy tinh vỡ bắn mảnh theo hướng vào trong rồi ra ngoài.',
    ],
    tips: [
      'Thêm bình an toàn (bình rỗng) giữa bình lọc và trompe để bắt nước hút ngược.',
    ],
    specs: [
      { label: 'Trompe nước', value: 'Chân không thô, giới hạn bởi áp suất hơi nước' },
      { label: 'Bơm màng', value: 'Thường vài mbar đến vài chục mbar' },
    ],
    pairsWith: [
      { id: 'filter-flask', why: 'Bình lọc có nhánh hút, nối trực tiếp với bơm.' },
      { id: 'buchner-funnel', why: 'Phễu Büchner lắp trên bình lọc để lọc hút chân không.' },
      { id: 'rubber-tubing', why: 'Ống cao su thành dày nối bơm với bình mà không bị xẹp.' },
      { id: 'receiver-adapter', why: 'Ống nối cong có nhánh để nối nguồn chân không trong cất chân không.' },
      { id: 'manometer', why: 'Áp kế đo mức chân không đạt được.' },
    ],
  },

  'bunsen-burner': {
    summary:
      'Đèn đốt khí gas có ống đứng và lỗ chỉnh không khí, cho ngọn lửa xanh nóng khi mở lỗ khí và ngọn lửa vàng sáng khi đóng.',
    uses: [
      'Đun nóng dung dịch trong ống nghiệm hoặc cốc không chứa dung môi dễ cháy.',
      'Nung chén sứ hoặc nung ống thủy tinh để uốn.',
      'Khử trùng que cấy trong phòng thí nghiệm vi sinh.',
      'Thử màu ngọn lửa của muối kim loại.',
    ],
    howTo: [
      'Kiểm tra ống gas không nứt, nối chắc với vòi gas và đóng lỗ không khí ở chân ống trước khi mở gas.',
      'Mở nhẹ vòi gas, châm lửa bằng que diêm hoặc bật lửa ở miệng ống, được ngọn lửa vàng sáng.',
      'Từ từ mở lỗ không khí cho đến khi ngọn lửa xanh, có nón trong rõ nét; ngọn xanh nóng hơn và ít muội.',
      'Đặt vật cần đun trên kiềng ba chân có lưới thép, hoặc giữ ống nghiệm bằng kẹp ở phần nóng của lửa.',
      'Khi xong, đóng vòi gas và để đèn nguội trước khi cất.',
    ],
    variants: [
      { name: 'Đèn Bunsen', note: 'Điều chỉnh lỗ khí bằng vòng xoay; phổ biến nhất trong phòng thí nghiệm có gas.' },
      { name: 'Đèn Meker hoặc Teclu', note: 'Ngọn lửa rộng và nóng đều hơn, dùng cho nung ở nhiệt độ cao.' },
    ],
    alternatives: [
      'Đèn cồn khi không có gas, nhiệt độ thấp hơn nhưng đơn giản và đủ cho thí nghiệm nhỏ.',
      'Dùng bếp khuấy từ gia nhiệt hoặc bếp bọc khi đun dung môi dễ cháy, an toàn hơn lửa trần.',
    ],
    cautions: [
      'Không bao giờ dùng lửa trần để đun dung môi dễ cháy như ete, etanol hoặc axeton; dùng bếp bọc, bếp điện hoặc bể nước.',
      'Không rời khỏi đèn khi đang cháy, vì ngọn lửa xanh gần như vô hình và dễ bị bỏ sót.',
      'Buộc tóc dài, kéo tay áo, và đặt đèn xa vật dễ cháy để tránh bắt lửa.',
      'Nếu ngọn lửa cháy trong ống (lửa tạt), đóng vòi gas ngay, để nguội rồi châm lại với lỗ khí đóng.',
    ],
    tips: [
      'Dùng ngọn lửa vàng để hơ làm nóng nhẹ, ngọn xanh cho nung; đặt vật ở đỉnh nón trong là nơi nóng nhất.',
    ],
    specs: [
      { label: 'Nhiệt độ ngọn lửa xanh', value: 'Có thể trên 1000 độ C ở vùng nóng nhất' },
      { label: 'Nhiên liệu', value: 'Khí gas (propan, butan, khí tự nhiên)' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'Kiềng ba chân đỡ lưới thép và vật đun trên ngọn lửa.' },
      { id: 'wire-gauze', why: 'Lưới thép phân tán nhiệt, giúp đun bình thủy tinh đều.' },
      { id: 'test-tube-holder', why: 'Kẹp ống nghiệm giữ ống khi đun mà không bị bỏng.' },
      { id: 'rubber-tubing', why: 'Ống cao su nối đèn Bunsen với vòi gas.' },
    ],
  },

  'alcohol-lamp': {
    summary:
      'Đèn nhỏ bằng thủy tinh hoặc kim loại, dùng bấc nhúng cồn, cho ngọn lửa nóng vừa phải, thường dùng ở trường học khi không có gas.',
    uses: [
      'Đun nóng nhẹ dung dịch trong ống nghiệm hoặc cốc nhỏ.',
      'Thí nghiệm điều chế khí quy mô nhỏ ở trường học.',
      'Hơ nóng thủy tinh hoặc thí nghiệm màu ngọn lửa đơn giản.',
    ],
    howTo: [
      'Kiểm tra đèn nguội, không nứt, bấc còn khô sạch và có cồn khoảng một nửa đến hai phần ba dung tích.',
      'Rót cồn qua phễu khi đèn tắt và nguội, để xa lửa, và lau sạch cồn tràn ngoài.',
      'Mở nắp, châm bấc bằng que diêm hoặc bật lửa rồi điều chỉnh độ cao bấc.',
      'Đặt vật cần đun trên giá đỡ hoặc kiềng ba chân có lưới thép và giữ vật cách ngọn lửa hợp lý.',
      'Tắt đèn bằng cách đậy nắp lên ngọn lửa, không thổi tắt.',
    ],
    variants: [
      { name: 'Đèn cồn thủy tinh', note: 'Phổ biến ở trường học, nhìn thấy mức cồn, nhưng dễ vỡ.' },
      { name: 'Đèn cồn kim loại', note: 'Bền hơn, thường có nắp kín; cần kiểm tra mức cồn thường xuyên.' },
    ],
    alternatives: [
      'Đèn Bunsen khi có gas, nhiệt độ cao và ổn định hơn.',
      'Bếp điện hoặc bếp khuấy từ gia nhiệt an toàn hơn khi cần đun lâu hoặc nhiệt độ ổn định.',
    ],
    cautions: [
      'Không bao giờ châm đèn này bằng cách nghiêng sang đèn khác đang cháy, vì cồn chảy ra gây cháy lan.',
      'Không thêm cồn khi đèn đang cháy hoặc còn nóng, vì cồn bốc cháy và gây bỏng nặng.',
      'Không đun dung môi dễ cháy bằng đèn này; dùng bể nước nóng hoặc bếp bọc.',
      'Tắt bằng nắp đậy, không thổi, vì thổi có thể đẩy lửa vào trong đèn.',
    ],
    tips: [
      'Cắt đầu bấc bằng và gọn, giữ bấc nhô khoảng 5 mm để ngọn lửa ổn định, ít muội.',
    ],
    specs: [
      { label: 'Nhiên liệu', value: 'Etanol hoặc cồn công nghiệp' },
      { label: 'Dung tích thường gặp', value: '50 đến 250 mL' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'Kiềng ba chân đặt vật đun phía trên đèn.' },
      { id: 'wire-gauze', why: 'Lưới thép phân tán nhiệt cho bình thủy tinh.' },
      { id: 'test-tube-holder', why: 'Kẹp ống nghiệm giữ ống khi đun nhẹ.' },
      { id: 'test-tube', why: 'Ống nghiệm là vật thường đun nhất bằng đèn cồn.' },
    ],
  },

  'hot-plate-stirrer': {
    summary:
      'Bếp điện có mặt phẳng gia nhiệt kèm bộ khuấy từ, vừa đun vừa khuấy dung dịch bằng cá từ, an toàn hơn lửa trần.',
    uses: [
      'Đun nóng và khuấy dung dịch trong cốc hoặc bình tam giác.',
      'Gia nhiệt bể dầu hoặc bể cát để đun bình cầu đều.',
      'Hòa tan chất rắn nhanh bằng cách vừa khuấy vừa làm ấm.',
      'Khuấy ở nhiệt độ phòng khi tắt gia nhiệt.',
    ],
    howTo: [
      'Đặt bếp trên mặt phẳng ổn định, xa vật dễ cháy, rồi cắm điện.',
      'Đặt cá từ vào bình chứa chất lỏng, rồi đặt bình lên giữa mặt bếp.',
      'Tăng tốc độ khuấy từ từ cho đến khi cá từ quay êm, rồi mới tăng nhiệt độ.',
      'Đặt nhiệt độ thấp hơn điểm sôi hoặc điểm chớp cháy của dung môi, và dùng nhiệt kế để theo dõi.',
      'Khi xong, tắt gia nhiệt trước, để khuấy thêm cho nguội đều, rồi tắt khuấy và rút điện.',
    ],
    variants: [
      { name: 'Mặt gốm', note: 'Bền, dễ lau chùi, chịu hóa chất; dùng phổ biến.' },
      { name: 'Mặt nhôm', note: 'Truyền nhiệt nhanh, nhẹ hơn, nhưng bị ăn mòn bởi axit hoặc kiềm.' },
      { name: 'Có cảm biến nhiệt ngoài', note: 'Điều khiển nhiệt độ chất lỏng bằng đầu dò nhúng, chính xác hơn so với nhiệt độ mặt bếp.' },
    ],
    alternatives: [
      'Dùng bể nước hoặc bể dầu đặt trên bếp để đun dung môi dễ cháy gián tiếp.',
      'Khi chỉ cần khuấy mà không gia nhiệt, dùng máy khuấy từ không có mặt nóng.',
    ],
    cautions: [
      'Mặt bếp vẫn nóng sau khi tắt; để biển báo và không chạm vào cho đến khi nguội.',
      'Không dùng bếp có mặt nóng đỏ trực tiếp để đun dung môi có điểm chớp cháy thấp; dùng bể dầu hoặc bể nước và giới hạn nhiệt độ.',
      'Không đặt bình thủy tinh đáy cong trực tiếp mà không kẹp, vì bình đổ khi cá từ nhảy.',
      'Không để nước hoặc chất lỏng tràn vào bếp, vì chập điện và nguy cơ điện giật.',
    ],
    tips: [
      'Đặt bình lệch tâm sẽ làm cá từ rung; căn chỉnh bình về giữa mặt bếp để cá từ quay đều.',
    ],
    specs: [
      { label: 'Nhiệt độ tối đa thường gặp', value: '300 đến 500 độ C tùy mẫu' },
      { label: 'Tốc độ khuấy thường gặp', value: '100 đến 1500 vòng/phút' },
    ],
    pairsWith: [
      { id: 'stir-bar', why: 'Cá từ quay nhờ từ trường, khuấy chất lỏng trong bình.' },
      { id: 'beaker', why: 'Cốc thủy tinh là bình thường dùng để đun và khuấy.' },
      { id: 'water-bath', why: 'Bể nước hoặc bể dầu giúp đun gián tiếp an toàn.' },
      { id: 'thermometer', why: 'Nhiệt kế theo dõi nhiệt độ thực của chất lỏng.' },
    ],
  },

  'heating-mantle': {
    summary:
      'Bếp bọc hình bát có dây điện trở bao quanh, ôm sát đáy bình cầu, gia nhiệt đều và không có lửa trần, thích hợp với dung môi dễ cháy.',
    uses: [
      'Đun hồi lưu dung môi dễ cháy trong bình cầu đáy tròn.',
      'Gia nhiệt bình cất trong chưng cất thường và phân đoạn.',
      'Gia nhiệt bình chiết Soxhlet.',
      'Gia nhiệt đều bình phản ứng dung tích lớn.',
    ],
    howTo: [
      'Chọn bếp bọc đúng dung tích với bình cầu (ví dụ 250 mL) để bình ôm sát đáy.',
      'Đặt bếp trên giá nâng hoặc giá đỡ vững, bình được kẹp riêng bằng kẹp trên giá, không đặt hoàn toàn trên bếp.',
      'Nối bếp vào bộ điều chỉnh công suất (biến áp hoặc bộ điều khiển) rồi tăng từ từ.',
      'Theo dõi nhiệt độ hoặc sự sôi, điều chỉnh công suất vừa đủ để hồi lưu hoặc cất đều.',
      'Khi xong, giảm công suất về 0, hạ bếp xuống để bình nguội nhanh rồi rút điện.',
    ],
    variants: [
      { name: 'Bếp bọc một lớp', note: 'Phổ biến, vừa khít với bình cầu có dung tích tương ứng.' },
      { name: 'Bếp bọc có khuấy từ', note: 'Có thêm bộ khuấy từ dưới đáy để khuấy dung dịch trong khi đun.' },
      { name: 'Bếp bọc nhiều cỡ', note: 'Dùng cho bình từ 50 mL đến vài lít; chọn đúng cỡ tránh quá nhiệt cục bộ.' },
    ],
    alternatives: [
      'Bể dầu hoặc bể nước trên bếp khuấy từ, nhiệt độ ổn định hơn nhưng chậm và bẩn hơn.',
      'Bếp khuấy từ gia nhiệt kèm khối nhôm có hốc hình bán cầu cho bình cầu nhỏ.',
    ],
    cautions: [
      'Không dùng bếp bọc có dây điện trở bị hở hoặc vải sờn, vì tiếp xúc dung môi gây chập điện hoặc cháy.',
      'Không để chất lỏng đổ vào bếp; nếu đổ phải ngắt điện và để khô hoàn toàn trước khi dùng lại.',
      'Không cho bếp chạy khi bình rỗng hoặc đã cạn dung môi, vì bình quá nhiệt có thể nứt.',
      'Không dùng điện trực tiếp 220 V mà không có bộ điều chỉnh công suất.',
    ],
    tips: [
      'Hạ bếp ra khỏi bình để dừng gia nhiệt nhanh, vì bếp giữ nhiệt lâu sau khi tắt.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '50 mL đến 5 L tùy cỡ bình' },
      { label: 'Nhiệt độ tối đa thường gặp', value: 'Khoảng 400 độ C tùy mẫu' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn ôm vừa lòng bếp bọc để gia nhiệt đều.' },
      { id: 'allihn-condenser', why: 'Sinh hàn bầu hồi lưu hơi dung môi khi đun trên bếp bọc.' },
      { id: 'lab-jack', why: 'Kích nâng hạ bếp bọc để dừng gia nhiệt nhanh.' },
      { id: 'boiling-chips', why: 'Đá bọt cho dung môi sôi đều trong bình đun.' },
    ],
  },

  'water-bath': {
    summary:
      'Bể chứa nước được đun nóng và giữ ở nhiệt độ đặt trước, dùng để gia nhiệt gián tiếp nhẹ nhàng, nhiệt độ tối đa gần 100 độ C.',
    uses: [
      'Đun dung môi dễ cháy mà không dùng lửa trần.',
      'Giữ mẫu ở nhiệt độ ổn định như 37 độ C hoặc 60 độ C.',
      'Làm bay hơi dung môi nhẹ nhàng từ dung dịch.',
      'Hòa tan chất rắn khó tan trong dung môi ấm.',
    ],
    howTo: [
      'Đổ nước vào bể đến mức quy định, khoảng hai phần ba chiều sâu, không quá đầy.',
      'Cắm điện, đặt nhiệt độ mong muốn và chờ nhiệt độ ổn định.',
      'Đặt bình hoặc ống nghiệm vào bể, giữ mực nước trong bể ngang hoặc cao hơn mức chất lỏng trong bình.',
      'Kẹp hoặc đặt bình trên giá đỡ để bình không đổ hoặc chạm đáy nóng.',
      'Khi xong, tắt điện, để nguội trước khi đổ nước và lau khô bể.',
    ],
    variants: [
      { name: 'Bể điều nhiệt có nắp', note: 'Giảm bay hơi nước và giữ nhiệt tốt, dùng cho thí nghiệm sinh học.' },
      { name: 'Bể có lắc', note: 'Vừa ổn nhiệt vừa lắc mẫu, dùng trong sinh hóa.' },
      { name: 'Bể nước tự chế trên bếp', note: 'Cốc nước đun trên bếp, rẻ nhưng nhiệt độ khó giữ ổn định.' },
    ],
    alternatives: [
      'Bể dầu cho nhiệt độ trên 100 độ C, cần thận trọng vì dầu nóng gây bỏng và có thể bốc cháy.',
      'Bếp bọc khi cần gia nhiệt bình cầu ở nhiệt độ cao hơn.',
    ],
    cautions: [
      'Không dùng bể nước để đun chất phản ứng với nước như kim loại kiềm, vì nước hoặc hơi nước làm phản ứng bùng lên.',
      'Không để bể cạn nước khi cắm điện, vì dây nhiệt cháy và hỏng bể.',
      'Không cho nước vào chỗ có điện; giữ phích cắm và dây xa bể.',
      'Dùng găng chịu nhiệt khi lấy bình nóng ra, vì hơi nước gây bỏng.',
    ],
    tips: [
      'Đậy nắp hoặc phủ bi nhựa nổi lên mặt bể để giảm bay hơi và giữ nhiệt.',
    ],
    specs: [
      { label: 'Nhiệt độ làm việc thường gặp', value: 'Từ nhiệt độ phòng đến gần 100 độ C' },
      { label: 'Độ ổn định nhiệt độ', value: 'Khoảng ±0,5 độ C với bể điều nhiệt thông thường' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Cốc thủy tinh dùng làm bể nước đơn giản trên bếp.' },
      { id: 'hot-plate-stirrer', why: 'Bếp khuấy từ gia nhiệt bể nước tự chế.' },
      { id: 'test-tube', why: 'Ống nghiệm nhúng vào bể để gia nhiệt nhẹ.' },
      { id: 'thermometer', why: 'Nhiệt kế kiểm tra nhiệt độ thực của nước.' },
    ],
  },

  tripod: {
    summary:
      'Giá ba chân bằng kim loại có vòng tròn phía trên, dùng để đỡ lưới thép hoặc tam giác sứ cùng vật đun phía trên ngọn lửa.',
    uses: [
      'Đỡ bình thủy tinh trên lưới thép khi đun bằng đèn Bunsen hoặc đèn cồn.',
      'Đỡ tam giác sứ khi nung chén sứ.',
      'Đỡ chén bay hơi trong thí nghiệm cô cạn.',
    ],
    howTo: [
      'Đặt kiềng trên mặt bàn phẳng, chắc, xa mép bàn và vật dễ cháy.',
      'Đặt lưới thép hoặc tam giác sứ lên vòng của kiềng.',
      'Đặt bình hoặc chén lên lưới hoặc tam giác, căn cho vật nằm giữa.',
      'Đặt đèn dưới kiềng sao cho ngọn lửa chạm lưới ở vị trí đỡ bình rồi mới châm đèn.',
    ],
    variants: [
      { name: 'Kiềng ba chân cố định', note: 'Đơn giản, bền; chiều cao cố định phù hợp đèn Bunsen thông thường.' },
      { name: 'Kiềng có chân điều chỉnh', note: 'Cho phép đổi độ cao theo đèn và bình.' },
    ],
    alternatives: [
      'Dùng vòng đỡ gắn vào giá đỡ có kẹp, điều chỉnh độ cao linh hoạt hơn kiềng.',
      'Dùng bếp điện hoặc bếp khuấy từ thay cho kiềng khi không dùng ngọn lửa.',
    ],
    cautions: [
      'Đặt kiềng trên mặt phẳng để không đổ khi chứa bình đầy chất lỏng nóng.',
      'Không để vật quá nặng hoặc quá cao so với kích thước kiềng, vì dễ lật.',
      'Kiềng nóng rất lâu sau khi đun; không chạm bằng tay trần cho đến khi nguội.',
    ],
    tips: [
      'Nếu đèn quá thấp, kê gạch chịu nhiệt dưới đèn thay vì nâng kiềng cao quá mức.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thép hoặc gang có sơn chịu nhiệt' },
      { label: 'Chiều cao thường gặp', value: 'Khoảng 18 đến 25 cm' },
    ],
    pairsWith: [
      { id: 'wire-gauze', why: 'Lưới thép đặt trên kiềng để phân tán nhiệt cho bình thủy tinh.' },
      { id: 'clay-triangle', why: 'Tam giác sứ đặt trên kiềng để đỡ chén nung.' },
      { id: 'bunsen-burner', why: 'Đèn Bunsen đặt dưới kiềng để đun.' },
      { id: 'alcohol-lamp', why: 'Đèn cồn đặt dưới kiềng cho thí nghiệm nhỏ.' },
    ],
  },

  'wire-gauze': {
    summary:
      'Tấm lưới thép có miếng đệm gốm ở giữa, đặt trên kiềng ba chân để truyền nhiệt đều và bảo vệ đáy bình thủy tinh khỏi lửa trực tiếp.',
    uses: [
      'Đỡ cốc thủy tinh hoặc bình tam giác khi đun bằng đèn Bunsen hoặc đèn cồn.',
      'Phân tán nhiệt, tránh quá nhiệt cục bộ ở đáy bình.',
      'Đun dung dịch nước không cháy nhẹ nhàng hơn.',
    ],
    howTo: [
      'Đặt kiềng ba chân vững trên mặt bàn, đặt lưới thép lên vòng kiềng.',
      'Đặt bình đáy phẳng (cốc, bình tam giác) vào giữa lưới.',
      'Đặt đèn dưới kiềng, châm lửa và điều chỉnh ngọn lửa vừa phải.',
      'Sau khi dùng, để lưới nguội hoàn toàn trước khi cất.',
    ],
    variants: [
      { name: 'Lưới có miếng đệm gốm', note: 'Đệm gốm ở giữa phân tán nhiệt tốt hơn, dùng phổ biến.' },
      { name: 'Lưới thép trơn', note: 'Rẻ hơn, nhưng dễ gỉ và có thể tạo điểm nóng ở đáy bình.' },
    ],
    alternatives: [
      'Bể cát hoặc bể nước dùng cho gia nhiệt đều hơn.',
      'Bếp điện hoặc bếp khuấy từ không cần lưới thép.',
    ],
    cautions: [
      'Không dùng lưới thép để đun dung môi dễ cháy bằng lửa trần; hơi dung môi có thể bắt lửa.',
      'Không dùng với bình đáy tròn nếu không có vòng đỡ, vì bình không ổn định và lăn.',
      'Không để lưới nóng đỏ chạm nước, vì miếng đệm gốm có thể nứt.',
    ],
    tips: [
      'Thay lưới khi miếng đệm gốm nứt hoặc rơi, vì lúc đó nhiệt không còn đều.',
    ],
    specs: [
      { label: 'Kích thước thường gặp', value: '120 x 120 mm hoặc 150 x 150 mm' },
      { label: 'Vật liệu', value: 'Lưới thép có miếng đệm gốm' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'Kiềng ba chân đỡ lưới thép phía trên ngọn lửa.' },
      { id: 'bunsen-burner', why: 'Đèn Bunsen đun nóng lưới và bình trên đó.' },
      { id: 'beaker', why: 'Cốc thủy tinh đặt trên lưới để đun.' },
      { id: 'erlenmeyer', why: 'Bình tam giác đặt trên lưới để đun.' },
    ],
  },

  'clay-triangle': {
    summary:
      'Khung ba cạnh bằng dây kim loại có ống sứ bọc quanh, đặt trên kiềng ba chân để đỡ chén nung khi nung ở nhiệt độ cao.',
    uses: [
      'Đỡ chén sứ khi nung chất rắn bằng đèn Bunsen.',
      'Nung mẫu đến khối lượng không đổi trong phân tích khối lượng.',
      'Đỡ chén bay hơi hoặc nồi nung nhỏ khi cô cạn mạnh.',
    ],
    howTo: [
      'Đặt kiềng ba chân vững trên mặt bàn và đặt tam giác sứ lên vòng kiềng.',
      'Đặt chén sứ lên tam giác, có thể nghiêng nhẹ để hơi thoát ra, hoặc đặt thẳng tùy yêu cầu thí nghiệm.',
      'Châm đèn Bunsen, đặt ngọn lửa xanh vào dưới chén và tăng nhiệt từ từ.',
      'Khi xong, tắt đèn, để chén nguội hẳn trên tam giác trước khi gắp bằng kẹp.',
    ],
    variants: [
      { name: 'Tam giác sứ bọc ống sứ', note: 'Ống sứ cách điện và chịu nhiệt cao, dùng cho nung mạnh.' },
      { name: 'Cỡ nhỏ và lớn', note: 'Chọn theo đường kính chén; chén nhỏ cần tam giác cạnh ngắn.' },
    ],
    alternatives: [
      'Dùng vòng đỡ hoặc lưới thép có đệm gốm khi nung nhẹ hoặc đun ở nhiệt độ thấp.',
      'Dùng lò nung khi cần nhiệt độ cao và ổn định hơn đèn Bunsen.',
    ],
    cautions: [
      'Chén phải đặt chắc trên tam giác, vì chén rơi khi nóng làm văng chất nóng.',
      'Không chạm vào tam giác và chén vừa nung; dùng kẹp chén chịu nhiệt.',
      'Không để tam giác nứt sứ rơi mảnh vào mẫu hoặc ngọn lửa; thay khi ống sứ vỡ.',
    ],
    tips: [
      'Đặt tam giác sao cho ba góc nằm vững trên vòng kiềng, không cho xoay trong lúc nung.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Dây thép hoặc niken-crom bọc ống sứ' },
      { label: 'Cạnh thường gặp', value: 'Khoảng 5 đến 10 cm' },
    ],
    pairsWith: [
      { id: 'tripod', why: 'Kiềng ba chân đỡ tam giác sứ phía trên ngọn lửa.' },
      { id: 'crucible', why: 'Chén nung đặt trên tam giác sứ để nung ở nhiệt độ cao.' },
      { id: 'crucible-tongs', why: 'Kẹp chén gắp chén nóng ra khỏi tam giác.' },
      { id: 'bunsen-burner', why: 'Đèn Bunsen cho ngọn lửa đủ nóng để nung chén.' },
    ],
  },

  'stir-bar': {
    summary:
      'Thanh nhỏ bọc PTFE chứa lõi nam châm, đặt trong bình để quay theo từ trường của bếp khuấy từ và khuấy chất lỏng mà không cần trục.',
    uses: [
      'Khuấy dung dịch trong cốc hoặc bình tam giác khi hòa tan hoặc phản ứng.',
      'Khuấy đều khi đun nóng hoặc hồi lưu trên bếp khuấy từ gia nhiệt.',
      'Giữ chất rắn lơ lửng trong huyền phù.',
      'Ngăn sôi vọt nhẹ trong dung dịch đun nóng.',
    ],
    howTo: [
      'Chọn cá từ có chiều dài nhỏ hơn đường kính đáy bình, thường khoảng một nửa đến hai phần ba.',
      'Thả cá từ vào bình (nghiêng bình để cá từ trượt xuống, tránh làm nứt đáy).',
      'Đặt bình ở giữa mặt bếp khuấy từ.',
      'Bật khuấy ở tốc độ thấp rồi tăng dần cho đến khi cá từ quay đều, không nhảy.',
      'Sau khi dùng, lấy cá từ ra bằng cá từ thu hồi (nam châm gậy) và rửa sạch.',
    ],
    variants: [
      { name: 'Hình trụ trơn', note: 'Phổ biến nhất, dùng cho cốc và bình đáy phẳng.' },
      { name: 'Hình bầu dục hoặc quả trám', note: 'Quay ổn định hơn trong bình đáy tròn và bình đáy lõm.' },
      { name: 'Hình chữ thập hoặc ngôi sao', note: 'Khuấy mạnh hơn, hiệu quả với huyền phù đặc.' },
      { name: 'Có vòng giữa', note: 'Vòng giữa giúp cá từ quay trơn tru, giảm ma sát với đáy.' },
    ],
    alternatives: [
      'Dùng đũa thủy tinh khuấy tay khi không có bếp khuấy từ.',
      'Dùng máy khuấy trên cao (khuấy cơ học) khi chất lỏng nhớt hoặc thể tích lớn mà cá từ không quay nổi.',
    ],
    cautions: [
      'Không dùng cá từ với chất phá hủy PTFE như kim loại kiềm nóng chảy hoặc hòa tan, vì lớp PTFE bị hỏng.',
      'Không bật tốc độ cao ngay từ đầu, vì cá từ bị bỏ lại và nhảy làm nứt đáy bình thủy tinh.',
      'Không dùng cá từ cho dung dịch quá nhớt hoặc chất rắn đặc, vì cá từ bị kẹt và đứng yên.',
    ],
    tips: [
      'Nếu cá từ bị kẹt, giảm tốc độ về 0 rồi tăng lại từ từ để nó bắt từ trường trở lại.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Lõi nam châm bọc PTFE' },
      { label: 'Chiều dài thường gặp', value: '10 đến 50 mm' },
      { label: 'Nhiệt độ chịu của PTFE', value: 'Khoảng 250 độ C' },
    ],
    pairsWith: [
      { id: 'hot-plate-stirrer', why: 'Bếp khuấy từ tạo từ trường quay làm cá từ chuyển động.' },
      { id: 'beaker', why: 'Cốc đáy phẳng giúp cá từ quay ổn định.' },
      { id: 'erlenmeyer', why: 'Bình tam giác khuấy bằng cá từ khi hòa tan hoặc chuẩn độ.' },
      { id: 'round-bottom-flask', why: 'Bình cầu phản ứng có cá từ dạng quả trám khi đun hồi lưu.' },
    ],
  },

  'boiling-chips': {
    summary:
      'Hạt nhỏ xốp (đá bọt, gốm hoặc thủy tinh) thả vào chất lỏng trước khi đun để tạo mầm bọt hơi, giúp sôi đều và tránh sôi vọt.',
    uses: [
      'Cho chất lỏng sôi êm trong chưng cất.',
      'Tránh sôi vọt khi đun hồi lưu hoặc đun dung môi trong bình.',
      'Dùng thay cá từ khi không có bếp khuấy từ.',
    ],
    howTo: [
      'Thả vài hạt đá bọt, thường 2 đến 3 hạt cho bình 100 mL, vào chất lỏng khi chất lỏng còn nguội.',
      'Lắp bộ chưng cất hoặc hồi lưu rồi mới bắt đầu gia nhiệt.',
      'Nếu phải dừng đun, để chất lỏng nguội hẳn và thêm hạt mới khi đun lại.',
      'Sau khi dùng không tái sử dụng hạt đã dùng, vì lỗ xốp đã bị lấp đầy bởi chất lỏng.',
    ],
    variants: [
      { name: 'Đá bọt (pumice) hoặc hạt gốm xốp', note: 'Rẻ, phổ biến, dùng cho chất lỏng không ăn mòn.' },
      { name: 'Hạt thủy tinh hoặc hạt PTFE', note: 'Trơ hơn, dùng khi cần tránh nhiễm bẩn hoặc với hóa chất mạnh.' },
      { name: 'Mảnh sứ vỡ nhỏ', note: 'Dùng tạm thời khi không có hạt chuyên dụng, kém ổn định hơn.' },
    ],
    alternatives: [
      'Dùng cá từ trên bếp khuấy từ khi khuấy được, thay thế hiệu quả hơn và dùng lại được.',
      'Dùng ống mao dẫn thổi khí nhỏ khi cất chân không, vì đá bọt không hoạt động trong chân không.',
    ],
    cautions: [
      'Phải thêm hạt trước khi đun, không bao giờ cho vào chất lỏng đang nóng, vì chất lỏng quá nhiệt sẽ sôi vọt đột ngột và bắn ra.',
      'Nếu quên cho hạt, ngừng đun, để nguội hẳn rồi mới thêm hạt, vì thêm vào lúc nóng rất nguy hiểm.',
      'Không dùng đá bọt khi cất chân không, vì không khí trong lỗ xốp hết nhanh và hạt mất tác dụng.',
    ],
    tips: [
      'Quan sát bọt khí nhỏ liên tục nổi lên từ bề mặt hạt, đó là dấu hiệu sôi đều.',
    ],
    specs: [
      { label: 'Vật liệu thường gặp', value: 'Đá bọt, gốm xốp, thủy tinh hoặc PTFE' },
      { label: 'Số hạt gợi ý', value: '2 đến 3 hạt cho bình khoảng 100 mL' },
    ],
    pairsWith: [
      { id: 'round-bottom-flask', why: 'Bình cầu đáy tròn là bình thường được thả hạt khi cất hoặc hồi lưu.' },
      { id: 'distilling-flask', why: 'Bình cất cần hạt để chất lỏng sôi êm.' },
      { id: 'heating-mantle', why: 'Bếp bọc gia nhiệt, hạt giúp sôi đều trên nguồn nhiệt này.' },
      { id: 'liebig-condenser', why: 'Sinh hàn thẳng cho cất đơn giản, hạt giúp cất êm.' },
    ],
  },
};
