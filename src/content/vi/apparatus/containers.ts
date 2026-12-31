import type { ApparatusTexts } from '../../types.ts';

export const containers: ApparatusTexts = {
  beaker: {
    summary:
      'Cốc thủy tinh hình trụ, đáy bằng, có mỏ rót ở miệng và thường có vạch chia thô. Dùng để chứa, pha, khuấy và đun nóng dung dịch khi không cần đo thể tích chính xác.',
    uses: [
      'Hòa tan chất rắn vào dung môi và khuấy bằng đũa thủy tinh.',
      'Chứa và rót dung dịch sang dụng cụ khác qua mỏ rót.',
      'Đun nóng hoặc đun sôi nhẹ chất lỏng trên bếp, lưới thép hoặc bể điều nhiệt.',
      'Làm bể nước nóng hoặc bể đá để làm nóng, làm lạnh ống nghiệm hay bình nhỏ.',
      'Hứng dịch lọc, dịch chuẩn độ thừa hoặc chất thải lỏng.',
    ],
    howTo: [
      'Chọn cốc có dung tích lớn hơn thể tích chất lỏng khoảng 1,5 đến 2 lần để dễ khuấy và không trào.',
      'Cho chất rắn vào trước, rót dung môi theo đũa thủy tinh dựa vào mỏ rót để không bắn tung tóe.',
      'Khuấy bằng đũa thủy tinh, tránh gõ đầu đũa vào đáy và thành cốc.',
      'Khi đun, đặt cốc lên lưới thép trên kiềng ba chân hoặc nhúng vào bể điều nhiệt, rồi mới bật nguồn nhiệt.',
      'Rót ra bằng cách nghiêng cốc, áp đũa thủy tinh vào mỏ rót để dòng chảy bám theo đũa.',
    ],
    variants: [
      { name: 'Cốc thành thấp (Griffin)', note: 'Dạng phổ biến nhất, thân thấp và rộng; dùng cho mọi thao tác thông thường.' },
      { name: 'Cốc thành cao (Berzelius)', note: 'Cao và hẹp hơn, hợp cho chuẩn độ nhỏ và khi cần hạn chế bắn tung.' },
      { name: 'Cốc nhựa PP hoặc PTFE', note: 'Không vỡ, dùng với dung dịch chứa HF hoặc kiềm nóng; không dùng cho dung môi hữu cơ tan nhựa hay đun nóng cao.' },
    ],
    alternatives: [
      'Khi không có cốc, dùng bình tam giác để pha và đun, vì cổ hẹp hạn chế bay hơi và bắn tóe.',
      'Cốc chịu nhiệt gia dụng bằng thủy tinh borosilicate có thể thay trong thí nghiệm không cần vạch chia, nhưng không thay được khi cần thể tích gần đúng.',
    ],
    cautions: [
      'Vạch trên cốc chỉ sai số khoảng vài phần trăm, vì vậy không dùng để đong thể tích định lượng.',
      'Không đặt cốc trực tiếp lên ngọn lửa, vì đáy nóng không đều dễ nứt; luôn dùng lưới thép hoặc bể điều nhiệt.',
      'Không đổ chất lỏng lạnh vào cốc đang rất nóng hoặc đặt cốc nóng lên mặt đá lạnh, vì sốc nhiệt làm vỡ.',
      'Không đun cạn hoàn toàn dung dịch trong cốc thủy tinh, vì đáy quá nhiệt cục bộ có thể nứt.',
      'Cốc có vết nứt hoặc mẻ miệng phải loại bỏ, vì có thể vỡ khi đun hoặc cắt tay.',
    ],
    tips: [
      'Đặt thêm đá bọt hoặc khuấy nhẹ khi đun để tránh sôi bùng.',
      'Đậy mặt kính đồng hồ lên miệng cốc khi đun hoặc làm bay hơi để tránh bắn dung dịch và bụi rơi vào.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '25 mL đến 2000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate 3.3, chịu sốc nhiệt tốt' },
    ],
    pairsWith: [
      { id: 'glass-rod', why: 'Khuấy dung dịch và dẫn dòng khi rót để không chảy ra ngoài thành cốc.' },
      { id: 'wire-gauze', why: 'Phân tán nhiệt đều dưới đáy cốc khi đun bằng đèn cồn hoặc đèn Bunsen.' },
      { id: 'tripod', why: 'Đỡ lưới thép và cốc phía trên nguồn nhiệt.' },
      { id: 'hot-plate-stirrer', why: 'Đun và khuấy từ đồng thời với cá từ đặt trong cốc.' },
      { id: 'funnel', why: 'Đặt phễu lên cốc để lọc hoặc rót vào bình miệng hẹp.' },
    ],
  },
  erlenmeyer: {
    summary:
      'Bình thủy tinh thân hình nón, đáy bằng, cổ hẹp hình trụ. Dùng để chuẩn độ, pha, đun và chứa dung dịch vì khi lắc chất lỏng ít bị văng ra.',
    uses: [
      'Chứa dung dịch cần chuẩn độ dưới buret và lắc tròn để trộn.',
      'Đun nóng hoặc đun hồi lưu dung dịch có thể bay hơi, nhờ cổ hẹp.',
      'Hòa tan mẫu và cho phản ứng ở nhiệt độ thường khi cần lắc mạnh.',
      'Nuôi cấy vi sinh trong môi trường lỏng khi đậy nút bông.',
      'Hứng dịch lọc khi lọc thường qua phễu.',
    ],
    howTo: [
      'Cho dung dịch cần xử lý vào bình, không quá khoảng một nửa thể tích bình để lắc được.',
      'Khi chuẩn độ, đặt bình dưới đầu buret, đặt tờ giấy trắng dưới đáy để dễ thấy đổi màu.',
      'Lắc bằng chuyển động xoay tròn của cổ tay, một tay giữ cổ bình, tay kia điều khiển khóa buret.',
      'Khi đun, đặt bình lên lưới thép trên kiềng ba chân hoặc trên bếp điện, đậy miệng bằng phễu nhỏ hoặc mặt kính đồng hồ.',
      'Rửa bình bằng nước cất sau khi dùng; bình ướt không ảnh hưởng đến chuẩn độ vì số mol chất cần chuẩn không đổi.',
    ],
    variants: [
      { name: 'Cổ hẹp', note: 'Loại thông dụng cho chuẩn độ, đun và pha; ít bay hơi, dễ đậy nút.' },
      { name: 'Cổ rộng', note: 'Dễ cho chất rắn và khuấy hơn, thích hợp cho lọc kết tinh.' },
      { name: 'Có khớp nhám', note: 'Nối trực tiếp với ống sinh hàn để đun hồi lưu; cỡ khớp thường 24/29.' },
    ],
    alternatives: [
      'Khi chuẩn độ không có bình tam giác, dùng cốc thủy tinh nhưng cần khuấy bằng đũa hoặc cá từ thay cho lắc.',
      'Với đun hồi lưu, có thể dùng bình cầu đáy tròn nếu có bếp bọc hoặc bể điều nhiệt.',
    ],
    cautions: [
      'Không nút kín rồi đun, vì hơi nở ra sẽ làm bình nổ hoặc bật nút.',
      'Bình đáy bằng thông thường không dùng cho chân không, vì đáy phẳng không chịu được áp suất ngoài; chỉ dùng loại thành dày chuyên dụng.',
      'Không đặt bình nóng trực tiếp lên bề mặt lạnh hoặc ướt, vì sốc nhiệt làm nứt đáy.',
      'Không đun bằng ngọn lửa trần khi bình chứa dung môi dễ cháy, vì hơi có thể bốc cháy.',
    ],
    tips: [
      'Đặt một tờ giấy trắng hoặc nền trắng dưới bình để nhìn rõ điểm đổi màu chỉ thị.',
      'Khi lắc mạnh dung dịch dễ bay hơi, đậy miệng bình bằng nút hoặc màng film phù hợp.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '50 mL đến 2000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate 3.3' },
    ],
    pairsWith: [
      { id: 'burette', why: 'Bình tam giác chứa dung dịch cần chuẩn độ ngay dưới đầu buret.' },
      { id: 'wire-gauze', why: 'Phân tán nhiệt đều khi đun bình trên đèn.' },
      { id: 'funnel', why: 'Đặt phễu vào miệng để lọc hoặc rót chất vào mà không đổ ra ngoài.' },
      { id: 'rubber-stopper', why: 'Đậy kín miệng bình khi lắc hoặc chứa dung dịch tạm thời.' },
      { id: 'stir-bar', why: 'Khuấy từ liên tục khi chuẩn độ hoặc phản ứng ở nhiệt độ ổn định.' },
    ],
  },
  'round-bottom-flask': {
    summary:
      'Bình thủy tinh thân cầu, đáy tròn, cổ hình trụ có thể là cổ trơn hoặc khớp nhám. Chịu nhiệt và áp suất tốt nhờ hình cầu, nên là bình phản ứng và chưng cất chuẩn trong hóa hữu cơ.',
    uses: [
      'Đun hồi lưu dung dịch phản ứng với ống sinh hàn.',
      'Chưng cất làm bình chứa dịch chưng cất hoặc bình hứng.',
      'Cô quay chân không trên máy cô quay.',
      'Phản ứng dưới chân không hoặc áp suất thấp.',
      'Đun đều dung dịch trong bếp bọc hoặc bể dầu.',
    ],
    howTo: [
      'Chọn bình sao cho chất lỏng chiếm khoảng một phần ba đến một nửa thể tích bình.',
      'Kẹp cổ bình bằng kẹp càng cua gắn vào giá sắt, phần đệm của kẹp ôm vừa chặt cổ.',
      'Đặt bình vào bếp bọc, bể dầu hoặc bể nước vừa chạm bề mặt, không để bình tiếp xúc đáy bếp.',
      'Thêm đá bọt hoặc cá từ trước khi đun để tránh sôi bùng.',
      'Nối ống sinh hàn hoặc đầu cất vào khớp nhám đã bôi mỡ mỏng, chốt bằng kẹp khớp nhám.',
    ],
    variants: [
      { name: 'Một cổ', note: 'Loại cơ bản cho hồi lưu hoặc cô quay; thể tích 10 mL đến 5 L, cỡ khớp thường 14/23, 19/26, 24/29, 29/32.' },
      { name: 'Hai cổ và ba cổ', note: 'Thêm cổ để lắp phễu nhỏ giọt, nhiệt kế hoặc ống dẫn khí.' },
      { name: 'Cổ trơn', note: 'Dùng với nút cao su; rẻ hơn nhưng khó đạt độ kín như khớp nhám.' },
    ],
    alternatives: [
      'Nếu không có bình cầu, dùng bình tam giác có khớp nhám hoặc nút cao su cho hồi lưu ở áp suất thường.',
      'Bình đáy bằng thay được ở nhiệt độ thấp trên bếp từ, nhưng không dùng cho chân không hay đun mạnh.',
    ],
    cautions: [
      'Không để bình đáy tròn đứng tự do trên bàn vì dễ đổ; dùng vòng đỡ bình cầu hoặc đế bằng nút cao su.',
      'Không đun bình rỗng hoặc chỉ có rất ít chất lỏng, vì đáy quá nhiệt có thể nứt.',
      'Không đun hệ kín, vì áp suất tăng lên gây nổ; luôn để một đường thông khí.',
      'Kiểm tra vết rạn hình sao trên bình trước khi dùng cho chân không, vì bình rạn có thể nổ nội hướng.',
      'Bôi mỡ khớp nhám mỏng và đều, vì quá nhiều mỡ làm nhiễm bẩn sản phẩm.',
    ],
    tips: [
      'Quay nhẹ khi lắp khớp nhám để mỡ trải đều thành lớp trong suốt.',
      'Dùng bếp bọc có cỡ đúng với bình để gia nhiệt đều và tiết kiệm điện.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '10 mL đến 5000 mL' },
      { label: 'Cỡ khớp nhám phổ biến', value: '14/23, 19/26, 24/29, 29/32' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate 3.3' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Ngưng tụ hơi và đưa chất lỏng chảy ngược về bình khi hồi lưu.' },
      { id: 'heating-mantle', why: 'Gia nhiệt đều quanh thân cầu của bình.' },
      { id: 'clamp', why: 'Giữ bình ở cổ trên giá sắt.' },
      { id: 'still-head', why: 'Lắp lên cổ bình để chưng cất, gắn nhiệt kế và ống sinh hàn.' },
      { id: 'boiling-chips', why: 'Tạo mầm bọt để tránh sôi bùng khi đun.' },
    ],
  },
  'flat-bottom-flask': {
    summary:
      'Bình thủy tinh thân cầu, đáy phẳng, cổ trơn hoặc nhám. Tự đứng được trên mặt bàn và dùng chủ yếu cho chứa và phản ứng ở nhiệt độ thấp đến vừa.',
    uses: [
      'Chứa dung dịch tự đứng trên bàn mà không cần giá đỡ.',
      'Đun nhẹ dung dịch trên lưới thép hoặc bếp điện.',
      'Điều chế khí ở quy mô nhỏ ở trường học, nối với ống dẫn qua nút cao su.',
      'Pha và bảo quản dung dịch tạm thời.',
    ],
    howTo: [
      'Chọn bình có dung tích gấp ít nhất hai lần thể tích chất lỏng.',
      'Đặt bình trên mặt phẳng vững hoặc kẹp cổ bình lên giá sắt khi đun.',
      'Khi đun, đặt bình lên lưới thép trên kiềng ba chân và tăng nhiệt từ từ.',
      'Đậy miệng bằng nút cao su có lỗ nếu cần dẫn khí hoặc cắm ống nhỏ giọt, kiểm tra độ kín trước khi cho hóa chất.',
      'Để bình nguội tự nhiên trước khi rửa hoặc đặt lên bề mặt lạnh.',
    ],
    variants: [
      { name: 'Cổ trơn', note: 'Dùng nút cao su, phổ biến ở trường học, rẻ và dễ thay nút.' },
      { name: 'Khớp nhám', note: 'Nối kín với dụng cụ khác, cỡ khớp thường 24/29, dùng khi cần độ kín cao.' },
      { name: 'Thành mỏng và thành dày', note: 'Thành dày bền hơn khi cầm nắm nhưng chịu sốc nhiệt kém hơn thành mỏng đều.' },
    ],
    alternatives: [
      'Dùng bình tam giác khi cần lắc hoặc chuẩn độ, vì hình nón ổn định và ít văng hơn.',
      'Dùng bình cầu đáy tròn khi cần đun mạnh hoặc chân không.',
    ],
    cautions: [
      'Không dùng bình đáy bằng cho chân không, vì đáy phẳng chịu áp suất ngoài kém và có thể vỡ nội hướng.',
      'Không đun trực tiếp trên ngọn lửa, vì đáy phẳng nóng không đều dễ nứt; dùng lưới thép.',
      'Không đun nhanh hoặc đun khô, vì ứng suất nhiệt tập trung ở góc đáy.',
      'Không để bình chứa chất lỏng đang sôi trong hệ kín, vì áp suất tăng gây nổ.',
    ],
    tips: [
      'Đặt bình trên vòng đệm khi để trên bàn để tránh trượt.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '50 mL đến 2000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate 3.3' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'Đậy kín miệng và cắm ống dẫn khí khi điều chế khí.' },
      { id: 'wire-gauze', why: 'Làm đều nhiệt dưới đáy bình khi đun.' },
      { id: 'delivery-tube', why: 'Dẫn khí sinh ra sang bình thu hoặc chậu.' },
      { id: 'dropping-funnel', why: 'Nhỏ từ từ thuốc thử vào bình khi điều chế khí.' },
    ],
  },
  'three-neck-flask': {
    summary:
      'Bình cầu đáy tròn có ba cổ khớp nhám, một cổ giữa và hai cổ bên. Cho phép lắp đồng thời nhiều dụng cụ như ống sinh hàn, phễu nhỏ giọt, nhiệt kế hoặc ống dẫn khí.',
    uses: [
      'Phản ứng hữu cơ cần vừa nhỏ giọt thuốc thử vừa hồi lưu.',
      'Phản ứng trong khí trơ với ống dẫn khí và bộ thoát khí.',
      'Theo dõi nhiệt độ trong dung dịch bằng nhiệt kế đưa vào cổ.',
      'Khuấy cơ học khi dung dịch nhớt, đặt trục khuấy qua cổ giữa.',
    ],
    howTo: [
      'Kẹp bình ở cổ giữa bằng kẹp càng cua chắc chắn trên giá sắt trước khi lắp phụ kiện.',
      'Đặt bình vào bếp bọc hoặc bể dầu, đủ chỗ để có thể hạ bể ra nhanh.',
      'Bôi mỡ khớp nhám mỏng, lắp ống sinh hàn ở cổ giữa, phễu nhỏ giọt và nhiệt kế ở hai cổ bên.',
      'Chốt từng khớp bằng kẹp khớp nhám, cổ không dùng đậy bằng nút nhám thủy tinh.',
      'Mở nước làm lạnh trước, sau đó bắt đầu gia nhiệt và nhỏ thuốc thử từ từ.',
    ],
    variants: [
      { name: 'Cổ bên thẳng', note: 'Dễ lắp phụ kiện thẳng đứng, nhưng chiếm chiều cao.' },
      { name: 'Cổ bên nghiêng', note: 'Phổ biến, các cổ hướng ra ngoài nên lắp nhiều dụng cụ không vướng nhau.' },
      { name: 'Cỡ khớp', note: 'Cổ giữa thường lớn hơn cổ bên, ví dụ 24/29 và 19/26; cần bộ chuyển cỡ khi phụ kiện không khớp.' },
    ],
    alternatives: [
      'Dùng bình cầu một cổ cùng với bộ chuyển cổ Claisen để có hai cổ, nhưng chỉ lắp được hai phụ kiện.',
      'Bình cầu hai cổ đủ cho hồi lưu có phễu nhỏ giọt khi không cần nhiệt kế đặt trong dung dịch.',
    ],
    cautions: [
      'Không để cổ nào hở khi đun, nhưng cũng không bịt kín tất cả; phải có đường thoát áp qua ống sinh hàn hoặc bộ thoát khí.',
      'Kẹp bình ở cổ giữa, không kẹp ở cổ bên, vì cổ bên chịu lực kém và có thể gãy.',
      'Không tăng nhiệt mạnh khi đang nhỏ giọt thuốc thử phản ứng tỏa nhiệt, vì phản ứng có thể mất kiểm soát.',
      'Không đun bình khi chưa mở nước làm lạnh ống sinh hàn, vì hơi dung môi thoát ra ngoài.',
    ],
    tips: [
      'Lắp nhiệt kế sao cho bầu thủy ngân hoặc đầu dò chìm trong dung dịch nhưng không chạm đáy hay cá từ.',
      'Chuẩn bị bể nước đá bên cạnh để hạ nhiệt nhanh nếu phản ứng tỏa nhiệt mạnh.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '50 mL đến 5000 mL' },
      { label: 'Số cổ', value: '3 cổ khớp nhám' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate 3.3' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Đưa hơi dung môi ngưng tụ chảy ngược lại khi hồi lưu.' },
      { id: 'dropping-funnel', why: 'Nhỏ thuốc thử từ từ để kiểm soát tốc độ phản ứng.' },
      { id: 'thermometer-adapter', why: 'Cho phép đưa nhiệt kế vào trong dung dịch qua khớp nhám.' },
      { id: 'heating-mantle', why: 'Gia nhiệt đều quanh thân bình.' },
      { id: 'glass-stopper', why: 'Đậy cổ không dùng để giữ kín hệ.' },
    ],
  },
  'test-tube': {
    summary:
      'Ống thủy tinh nhỏ, một đầu hở, một đầu đáy tròn. Dùng để thực hiện phản ứng ở quy mô vài mililit, quan sát hiện tượng và đun nóng một lượng nhỏ.',
    uses: [
      'Làm phản ứng thử nhanh như nhận biết ion, thử tính chất chất.',
      'Đun nóng nhẹ một lượng nhỏ chất lỏng hoặc chất rắn trên đèn.',
      'Chứa mẫu nhỏ để quan sát màu và kết tủa.',
      'Làm thí nghiệm sinh học đơn giản như thử enzym hay nuôi cấy.',
    ],
    howTo: [
      'Cho không quá một phần ba ống thể tích chất lỏng, dùng ống nhỏ giọt hoặc rót nhẹ theo thành.',
      'Cầm ống bằng kẹp ống nghiệm ở khoảng một phần ba từ miệng hoặc để trong giá ống nghiệm.',
      'Khi đun, nghiêng ống khoảng 45 độ, miệng hướng ra xa người và bạn cùng làm.',
      'Đun phần giữa dung dịch trước rồi lắc nhẹ, di chuyển ống qua lại ngọn lửa để nhiệt phân tán.',
      'Để ống nguội trong giá ống nghiệm trước khi rửa bằng chổi rửa ống nghiệm.',
    ],
    variants: [
      { name: 'Ống nghiệm thường', note: 'Kích thước phổ biến 16 × 150 mm hoặc 18 × 180 mm, dùng cho phản ứng nhỏ.' },
      { name: 'Ống nghiệm chịu nhiệt', note: 'Thủy tinh borosilicate, dùng khi phải đun mạnh hoặc nhiều lần.' },
      { name: 'Ống nghiệm có miệng loe hoặc có nắp vặn', note: 'Rót dễ hoặc đậy kín để bảo quản và ly tâm.' },
      { name: 'Ống ly tâm', note: 'Đáy nhọn hoặc đáy tròn thành dày, dùng trong máy ly tâm.' },
    ],
    alternatives: [
      'Khi cần thể tích lớn hơn vài chục mililit, dùng bình tam giác nhỏ hoặc cốc 50 mL.',
      'Với thí nghiệm nhiệt độ thường, có thể dùng ống nhựa trong có nắp thay cho ống thủy tinh.',
    ],
    cautions: [
      'Không hướng miệng ống đang đun về phía người, vì chất lỏng có thể bắn ra khi sôi bùng.',
      'Không đun chất lỏng ở đáy mà không lắc, vì sôi cục bộ làm chất lỏng bắn ra.',
      'Không cho nước lạnh vào ống đang nóng, vì sốc nhiệt làm vỡ ống.',
      'Không ngửi trực tiếp miệng ống; dùng tay phẩy hơi về phía mũi, vì hơi có thể độc hoặc ăn mòn.',
      'Không cho quá nhiều chất lỏng, vì khi đun hoặc có khí thoát ra thì tràn.',
    ],
    tips: [
      'Trộn dung dịch bằng cách búng nhẹ đáy ống thay vì lắc ngược lên xuống bằng ngón tay bịt miệng.',
    ],
    specs: [
      { label: 'Kích thước thường gặp', value: '16 × 150 mm, 18 × 180 mm' },
      { label: 'Thể tích dùng', value: 'Khoảng 1 đến 5 mL cho mỗi lần thử' },
    ],
    pairsWith: [
      { id: 'test-tube-rack', why: 'Giữ ống đứng vững khi chờ phản ứng hoặc làm nguội.' },
      { id: 'test-tube-holder', why: 'Cầm ống an toàn khi đun nóng.' },
      { id: 'alcohol-lamp', why: 'Nguồn nhiệt phổ biến để đun ống nghiệm nhỏ.' },
      { id: 'test-tube-brush', why: 'Rửa sạch thành và đáy ống sau khi dùng.' },
      { id: 'dropper', why: 'Cho thuốc thử từng giọt vào ống.' },
    ],
  },
  'side-arm-test-tube': {
    summary:
      'Ống nghiệm có thêm một ống nhánh ở gần miệng. Dùng để điều chế và thu khí hoặc để hút chân không, tùy cách nối ống nhánh.',
    uses: [
      'Điều chế khí ở quy mô nhỏ, khí thoát ra qua ống nhánh.',
      'Hút lọc nhỏ khi nối ống nhánh với bơm chân không và dùng phễu nhỏ.',
      'Cho phản ứng của chất rắn với dung dịch rồi dẫn khí sang bình thu hoặc bình rửa khí.',
    ],
    howTo: [
      'Cho chất rắn hoặc dung dịch vào ống chính, không quá một phần ba thể tích.',
      'Đậy miệng ống bằng nút cao su, nếu cần cắm thêm phễu nhỏ giọt hoặc ống dẫn qua lỗ nút.',
      'Nối ống nhánh với ống cao su rồi dẫn tới bình thu khí, chậu nước hoặc bình rửa khí.',
      'Kiểm tra độ kín bằng cách nhúng đầu ống dẫn vào nước và hơ ấm ống chính để thấy bọt khí.',
      'Rót thuốc thử rồi quan sát khí thoát qua ống nhánh.',
    ],
    variants: [
      { name: 'Ống nhánh thẳng', note: 'Phổ biến, nối ống cao su dễ dàng.' },
      { name: 'Ống nhánh đầu có khấc', note: 'Đầu có gờ giúp giữ ống cao su chắc, dùng cho nối với bơm chân không.' },
    ],
    alternatives: [
      'Dùng ống nghiệm thường cùng nút có ống dẫn khí khi không có loại có nhánh.',
      'Với lượng khí lớn hơn, dùng bình cầu có nhánh hoặc bình đáy bằng.',
    ],
    cautions: [
      'Không nút kín ống nhánh khi đang tạo khí, vì áp suất tăng làm bật nút hoặc vỡ ống.',
      'Không dùng ống thường thành mỏng cho chân không, vì có thể vỡ vào trong; dùng loại thành dày.',
      'Không đun mạnh ống có nối ống cao su ở nhánh, vì cao su mềm ra và rò rỉ.',
      'Ống dẫn khí nhúng nước phải tháo ra trước khi ngừng đun, vì nước hút ngược gây vỡ ống.',
    ],
    specs: [
      { label: 'Kích thước thường gặp', value: '20 × 150 mm đến 25 × 200 mm' },
    ],
    pairsWith: [
      { id: 'rubber-stopper', why: 'Đậy kín miệng ống chính và mang ống nhỏ giọt hay phễu.' },
      { id: 'rubber-tubing', why: 'Nối ống nhánh tới bình thu khí hoặc bơm chân không.' },
      { id: 'water-trough', why: 'Thu khí không tan trong nước bằng cách đẩy nước.' },
      { id: 'test-tube-rack', why: 'Giữ ống chắc khi chuẩn bị chưa lắp hệ.' },
    ],
  },
  'distilling-flask': {
    summary:
      'Bình cầu đáy tròn có ống nhánh ở cổ để dẫn hơi sang ống sinh hàn. Dùng trong chưng cất đơn giản mà không cần đầu cất rời.',
    uses: [
      'Chưng cất đơn giản để tách chất lỏng khỏi chất rắn hoặc chất lỏng có nhiệt độ sôi chênh nhau lớn.',
      'Cất nước hoặc dung môi để làm sạch.',
      'Dẫn hơi sang ống sinh hàn qua ống nhánh để ngưng tụ.',
    ],
    howTo: [
      'Cho chất lỏng vào bình, không quá một nửa thể tích, thêm đá bọt.',
      'Kẹp bình ở cổ trên giá sắt, đặt vào bếp bọc hoặc bể gia nhiệt.',
      'Cắm nhiệt kế vào nút cao su ở miệng sao cho bầu thủy ngân ngang miệng ống nhánh.',
      'Nối ống nhánh với ống sinh hàn, cho nước vào từ dưới lên và hứng sản phẩm vào bình hứng.',
      'Đun từ từ cho giọt cất chảy khoảng một giọt mỗi giây, ghi nhiệt độ khi cất.',
    ],
    variants: [
      { name: 'Bình Wurtz', note: 'Tên gọi khác của loại bình này, dùng trong trường học và phòng thí nghiệm cơ bản.' },
      { name: 'Bình Claisen', note: 'Có hai cổ, dùng khi chưng cất chân không để lắp ống mao quản và nhiệt kế.' },
    ],
    alternatives: [
      'Bình cầu thường kết hợp đầu cất và ống sinh hàn thay được bình này, linh hoạt hơn khi lắp ghép.',
      'Khi cần tách tốt hơn, thay bằng cột cất phân đoạn lắp trên bình cầu.',
    ],
    cautions: [
      'Không đun hệ kín không có lối thoát, vì áp suất tăng gây nổ; bình hứng phải có lối thoát khí.',
      'Không đun cạn bình, vì cặn có thể quá nhiệt hoặc nổ nếu chứa peroxit.',
      'Không dùng lửa trần với dung môi dễ cháy, vì hơi thoát ra có thể bắt lửa.',
      'Không cho nước làm lạnh vào từ phía trên ống sinh hàn, vì ống sẽ không đầy nước.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '50 mL đến 1000 mL' },
    ],
    pairsWith: [
      { id: 'liebig-condenser', why: 'Ngưng tụ hơi dẫn ra từ ống nhánh.' },
      { id: 'thermometer', why: 'Đo nhiệt độ hơi để theo dõi điểm sôi.' },
      { id: 'boiling-chips', why: 'Tránh sôi bùng khi đun.' },
      { id: 'receiver-adapter', why: 'Dẫn giọt cất vào bình hứng.' },
      { id: 'erlenmeyer', why: 'Dùng làm bình hứng dịch cất.' },
    ],
  },
  'filter-flask': {
    summary:
      'Bình tam giác thành dày có ống nhánh ở cổ để nối với bơm hút chân không. Dùng làm bình hứng dịch lọc khi lọc hút qua phễu Büchner.',
    uses: [
      'Lọc hút nhanh kết tủa qua phễu Büchner.',
      'Hứng dịch lọc khi lọc chân không.',
      'Hút chân không đơn giản trong bình hút ẩm nhỏ hoặc hệ lọc.',
    ],
    howTo: [
      'Kẹp cổ bình lên giá sắt hoặc đặt vào vòng đỡ để bình không đổ.',
      'Gắn phễu Büchner vào cổ bằng vòng cao su hình côn hoặc nút cao su, đảm bảo kín.',
      'Nối ống nhánh với bơm chân không bằng ống cao su thành dày chịu hút.',
      'Cắt giấy lọc vừa khít, thấm ướt bằng dung môi rồi bật bơm để dán sát.',
      'Rót hỗn hợp vào phễu, lọc xong tháo ống chân không ra trước rồi mới tắt bơm.',
    ],
    variants: [
      { name: 'Bình lọc hút thủy tinh', note: 'Loại thành dày chuẩn, có ống nhánh gần cổ, dung tích 100 mL đến 2 L.' },
      { name: 'Bình lọc hút nhựa', note: 'Bằng polypropylen, không vỡ nhưng không dùng với dung môi mạnh.' },
    ],
    alternatives: [
      'Khi không có bơm chân không, dùng phễu thủy tinh và giấy lọc thường, chậm hơn nhưng đủ cho lượng nhỏ.',
      'Bơm hút nước nối vào vòi nước thay được bơm chân không trong trường học.',
    ],
    cautions: [
      'Không dùng bình tam giác thường thay thế, vì thành mỏng có thể vỡ vào trong dưới chân không.',
      'Không đun bình lọc hút, vì thành dày nóng không đều dễ nứt.',
      'Tháo ống chân không trước khi tắt bơm, vì chất lỏng có thể hút ngược vào bơm.',
      'Kiểm tra vết rạn trước khi dùng, vì bình rạn có thể nổ khi hút.',
      'Không để bình đầy quá, vì dịch lọc bị hút vào ống nhánh và bơm.',
    ],
    tips: [
      'Đặt thêm một bình bẫy giữa bình lọc và bơm để chặn dịch lọc tràn.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '100 mL đến 2000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh borosilicate thành dày' },
    ],
    pairsWith: [
      { id: 'buchner-funnel', why: 'Đặt trên cổ bình để lọc hút kết tủa.' },
      { id: 'vacuum-pump', why: 'Tạo chân không để hút nhanh dịch qua giấy lọc.' },
      { id: 'filter-paper', why: 'Giữ kết tủa lại trên phễu Büchner.' },
      { id: 'rubber-tubing', why: 'Nối ống nhánh với bơm chân không.' },
      { id: 'clamp', why: 'Giữ bình vững khi gắn phễu và ống.' },
    ],
  },
  'reagent-bottle': {
    summary:
      'Lọ thủy tinh hoặc nhựa có miệng hẹp hoặc rộng và nắp, dùng để chứa và bảo quản hóa chất, dung dịch pha sẵn. Lọ nâu dùng cho chất nhạy sáng.',
    uses: [
      'Chứa hóa chất rắn hoặc dung dịch pha sẵn lâu dài.',
      'Bảo quản dung dịch nhạy sáng trong lọ thủy tinh màu nâu.',
      'Pha và lưu dung dịch chuẩn có dán nhãn đầy đủ.',
      'Chứa thuốc thử dùng chung trên bàn thí nghiệm.',
    ],
    howTo: [
      'Rửa sạch lọ, tráng bằng nước cất rồi để khô hoặc tráng bằng chính dung dịch sẽ chứa.',
      'Rót dung dịch qua phễu, chỉ đổ đầy đến khoảng 80 phần trăm thể tích.',
      'Chọn nắp phù hợp tính chất hóa chất, ví dụ nắp nhựa cho kiềm vì kiềm làm kẹt nút nhám thủy tinh.',
      'Dán nhãn ghi tên hóa chất, nồng độ, ngày pha, người pha và ký hiệu nguy hiểm.',
      'Cất lọ ở chỗ mát, tránh nắng, tách riêng các nhóm hóa chất không tương thích.',
    ],
    variants: [
      { name: 'Lọ thủy tinh trong', note: 'Dùng cho hầu hết dung dịch và dung môi không nhạy sáng.' },
      { name: 'Lọ thủy tinh nâu', note: 'Chặn tia cực tím, dùng cho AgNO₃, iot và các chất dễ phân hủy bởi ánh sáng.' },
      { name: 'Lọ nhựa PE hoặc PP', note: 'Dùng cho kiềm mạnh và dung dịch chứa HF, vì thủy tinh bị ăn mòn.' },
      { name: 'Miệng rộng và miệng hẹp', note: 'Miệng rộng cho chất rắn, miệng hẹp cho chất lỏng.' },
    ],
    alternatives: [
      'Lọ thủy tinh gia dụng rửa sạch có thể chứa tạm, nhưng phải dán nhãn rõ và không dùng bao bì thực phẩm cho hóa chất độc.',
    ],
    cautions: [
      'Không đun lọ hóa chất, vì thủy tinh dày không chịu sốc nhiệt và chất bên trong có thể phản ứng.',
      'Không dùng nút nhám thủy tinh cho kiềm đặc, vì kiềm làm nút dính chặt vào cổ lọ.',
      'Không bao giờ dùng lọ đồ uống để chứa hóa chất mà không đổi nhãn, vì dễ bị uống nhầm.',
      'Không trộn các dung dịch không tương thích trong cùng lọ, vì có thể sinh khí hoặc nổ.',
    ],
    tips: [
      'Bôi một ít vaselin lên thân nút nhám khi cất dung dịch trung tính để nút không dính.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '30 mL đến 2500 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh trong, thủy tinh nâu hoặc nhựa PE/PP' },
    ],
    pairsWith: [
      { id: 'funnel', why: 'Rót dung dịch vào miệng lọ mà không đổ ra ngoài.' },
      { id: 'glass-stopper', why: 'Đậy lọ bằng nút nhám thủy tinh cho dung dịch trung tính.' },
      { id: 'dropper', why: 'Lấy dung dịch từng giọt khi dùng thuốc thử.' },
      { id: 'volumetric-flask', why: 'Pha dung dịch chuẩn rồi chuyển vào lọ để bảo quản.' },
    ],
  },
  'wash-bottle': {
    summary:
      'Bình nhựa mềm có ống thoát nhỏ, bóp thân bình để phun tia nước hoặc dung môi. Dùng để tráng dụng cụ, rửa kết tủa và đưa dung môi vào chỗ hẹp.',
    uses: [
      'Tráng nước cất cho dụng cụ trước và sau khi dùng.',
      'Rửa kết tủa trên giấy lọc bằng một lượng nhỏ dung môi.',
      'Chuyển định lượng chất rắn hoặc dung dịch còn bám trên thành cốc sang bình định mức.',
      'Phun dung môi (ethanol, aceton) để làm sạch hoặc làm khô nhanh dụng cụ.',
    ],
    howTo: [
      'Đổ nước cất hoặc dung môi vào bình, không quá khoảng 80 phần trăm thể tích.',
      'Dán nhãn ghi nội dung bên trong, ví dụ nước cất hoặc ethanol.',
      'Hướng đầu ống vào chỗ cần rửa, bóp thân bình nhẹ để có tia mảnh.',
      'Khi rửa kết tủa, phun từ mép giấy lọc xoáy vào giữa, dùng lượng nhỏ nhiều lần.',
      'Đậy kín sau khi dùng và cất ở nơi mát.',
    ],
    variants: [
      { name: 'Bình tia nước cất', note: 'Loại polyetylen phổ biến nhất, thể tích 250 đến 500 mL.' },
      { name: 'Bình tia dung môi', note: 'Bằng PTFE hoặc LDPE chịu dung môi, có nhãn riêng cho ethanol, aceton, isopropanol.' },
      { name: 'Bình tia có van', note: 'Chỉ phun khi bóp, tránh chảy khi lật nghiêng.' },
    ],
    alternatives: [
      'Khi không có bình tia, dùng ống nhỏ giọt lớn hoặc pipet nhựa để tráng với lượng nhỏ.',
      'Dùng cốc thủy tinh nhỏ rót nhẹ kèm đũa thủy tinh để dẫn dòng, nhưng khó kiểm soát lượng.',
    ],
    cautions: [
      'Không đựng dung môi dễ cháy trong bình tia gần nguồn lửa, vì hơi dung môi có thể bốc cháy.',
      'Không đổi dung môi trong cùng một bình mà chưa rửa sạch, vì nhiễm chéo làm sai kết quả.',
      'Không dùng bình tia nhựa thường cho dung môi ăn mòn như clorofom, vì nhựa bị trương nở.',
      'Không phun thẳng vào mặt hoặc người khác, vì tia dung môi gây bỏng mắt.',
    ],
    tips: [
      'Giữ một bình tia riêng cho nước cất và dán nhãn lớn để không nhầm với dung môi.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '250 mL, 500 mL, 1000 mL' },
      { label: 'Vật liệu', value: 'Polyetylen mật độ thấp (LDPE)' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Tráng sạch thành cốc để chuyển hết chất sang nơi khác.' },
      { id: 'volumetric-flask', why: 'Tráng cốc và đũa vào bình định mức, rồi định mức đến vạch.' },
      { id: 'filter-paper', why: 'Rửa kết tủa trên giấy lọc.' },
      { id: 'funnel', why: 'Rửa phễu và kết tủa bám trên phễu.' },
    ],
  },
  'watch-glass': {
    summary:
      'Đĩa thủy tinh hình chỏm cầu nông, đường kính vài centimet. Dùng để đậy cốc, đựng và cân lượng nhỏ chất rắn, hoặc làm bay hơi từ từ một ít dung dịch.',
    uses: [
      'Đậy miệng cốc khi đun hoặc làm bay hơi để tránh bắn và bụi rơi vào.',
      'Đựng và cân lượng nhỏ chất rắn không ăn mòn.',
      'Làm khô tinh thể hoặc kết tủa ở nhiệt độ thấp.',
      'Quan sát một vài tinh thể hoặc giọt dung dịch.',
    ],
    howTo: [
      'Chọn mặt kính có đường kính hơi lớn hơn miệng cốc để đậy trùm lên.',
      'Úp mặt lồi xuống khi đậy cốc để hơi ngưng tụ chảy về giữa và nhỏ ngược lại cốc.',
      'Khi cân, đặt mặt kính khô lên cân, nhấn tare rồi xúc chất vào bằng thìa xúc hóa chất.',
      'Khi làm khô tinh thể, trải mỏng trên mặt kính và để nơi thoáng, tránh bụi.',
      'Rửa bằng nước cất và để khô sau khi dùng.',
    ],
    variants: [
      { name: 'Đường kính nhỏ (5 đến 8 cm)', note: 'Dùng cho cân lượng nhỏ và quan sát tinh thể.' },
      { name: 'Đường kính lớn (10 đến 15 cm)', note: 'Dùng để đậy cốc lớn hoặc đĩa bay hơi.' },
      { name: 'Mép nhám', note: 'Mép được mài phẳng để không làm xước tay và nằm sát miệng cốc.' },
    ],
    alternatives: [
      'Dùng đĩa Petri làm nắp hoặc đĩa đựng thay cho mặt kính đồng hồ.',
      'Dùng giấy cân hoặc thuyền cân cho chất rắn khi không có mặt kính đồng hồ.',
    ],
    cautions: [
      'Không đun trực tiếp mặt kính đồng hồ trên lửa, vì thủy tinh mỏng nứt do sốc nhiệt.',
      'Không dùng để cân chất ăn mòn mạnh hoặc hút ẩm, vì có thể làm hỏng cân hoặc sai khối lượng.',
      'Mép mặt kính mỏng dễ mẻ, vì vậy cầm cẩn thận và bỏ đi khi mẻ để tránh cắt tay.',
      'Không dùng làm nắp đậy kín, vì hơi vẫn thoát qua khe giữa mặt kính và miệng cốc.',
    ],
    specs: [
      { label: 'Đường kính thường gặp', value: '50 mm đến 150 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh soda-lime hoặc borosilicate' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Đậy trên miệng cốc khi đun hoặc làm bay hơi dung dịch.' },
      { id: 'spatula', why: 'Xúc chất rắn lên mặt kính để cân.' },
      { id: 'balance', why: 'Đặt lên đĩa cân để cân lượng nhỏ.' },
      { id: 'evaporating-dish', why: 'Đậy bát sứ khi làm bay hơi để hạn chế bắn.' },
    ],
  },
  'evaporating-dish': {
    summary:
      'Bát sứ có đáy tròn hoặc bằng, miệng rộng và thường có mỏ rót. Chịu nhiệt tốt nên dùng để cô cạn dung dịch lấy tinh thể.',
    uses: [
      'Cô cạn dung dịch để lấy tinh thể hoặc cặn khô.',
      'Đun chảy hoặc nung nhẹ chất rắn ở nhiệt độ vừa phải.',
      'Làm khô mẫu trước khi nung trong chén nung.',
      'Làm bay hơi dung môi từ dung dịch trên bể cách thủy.',
    ],
    howTo: [
      'Rót dung dịch vào bát, không quá một nửa thể tích để tránh trào khi sôi.',
      'Đặt bát trên bể cách thủy hoặc lưới thép trên kiềng ba chân, hoặc trên tam giác sứ với đèn.',
      'Đun nhẹ và khuấy bằng đũa thủy tinh để tránh bắn khi dung dịch cạn dần.',
      'Khi còn ít chất lỏng thì giảm lửa và để nhiệt dư làm khô phần còn lại, tránh đun đến khô hẳn.',
      'Để bát nguội, dùng kẹp gắp chén nung để di chuyển.',
    ],
    variants: [
      { name: 'Bát sứ men', note: 'Phổ biến nhất, chịu nhiệt độ cao và axit loãng; men có thể bị kiềm đặc và HF ăn mòn.' },
      { name: 'Bát thủy tinh', note: 'Thấy rõ bên trong, nhưng thủy tinh borosilicate chỉ chịu tới khoảng 500 °C, thấp hơn sứ nhiều; dùng với bể nước hoặc bếp điện, không nung đỏ.' },
      { name: 'Bát kim loại (nickel, platin)', note: 'Dùng cho nung chảy kiềm hoặc hóa chất ăn mòn sứ.' },
    ],
    alternatives: [
      'Dùng cốc thủy tinh nhỏ trên bể cách thủy khi cô cạn dung dịch ở nhiệt độ thấp.',
      'Dùng đĩa Petri hoặc mặt kính đồng hồ để làm bay hơi tự nhiên lượng nhỏ.',
    ],
    cautions: [
      'Không đun cạn mạnh khi dung dịch còn muối, vì muối bắn ra ngoài gây bỏng và mất mẫu.',
      'Không để bát nóng đột ngột tiếp xúc với nước lạnh hoặc mặt đá, vì sứ nứt do sốc nhiệt.',
      'Không cô cạn kiềm đặc nóng hoặc HF trong bát sứ, vì làm hỏng men và nhiễm bẩn mẫu.',
      'Không cầm bằng tay trần khi vừa đun, vì sứ giữ nhiệt lâu và không thấy bằng mắt.',
    ],
    tips: [
      'Dùng bể cách thủy để cô cạn muối dễ bắn hoặc phân hủy bởi nhiệt.',
    ],
    specs: [
      { label: 'Đường kính thường gặp', value: '60 mm đến 150 mm' },
      { label: 'Vật liệu', value: 'Sứ tráng men' },
    ],
    pairsWith: [
      { id: 'water-bath', why: 'Cô cạn nhẹ nhàng ở nhiệt độ gần 100 °C, tránh bắn.' },
      { id: 'tripod', why: 'Đỡ lưới thép hoặc tam giác sứ cùng bát.' },
      { id: 'crucible-tongs', why: 'Gắp bát nóng an toàn.' },
      { id: 'glass-rod', why: 'Khuấy dung dịch khi cô cạn để giảm bắn.' },
      { id: 'clay-triangle', why: 'Đỡ bát khi đun trực tiếp bằng đèn.' },
    ],
  },
  crucible: {
    summary:
      'Chén nhỏ hình nón cụt bằng sứ, kim loại hoặc vật liệu chịu lửa, thường có nắp. Dùng để nung hoặc đốt chất rắn ở nhiệt độ rất cao.',
    uses: [
      'Nung kết tủa đến khối lượng không đổi trong phân tích khối lượng.',
      'Đốt cháy chất hữu cơ để xác định tro.',
      'Nung nóng chảy hoặc nhiệt phân chất rắn ở nhiệt độ cao.',
      'Xác định hàm lượng nước kết tinh của muối.',
    ],
    howTo: [
      'Nung chén rỗng trước đến khối lượng không đổi, làm nguội trong bình hút ẩm rồi cân.',
      'Cho mẫu vào chén, đặt chén trên tam giác sứ trên kiềng ba chân, nắp để lệch một chút.',
      'Hơ nhẹ cho mẫu khô rồi tăng nhiệt dần, đến nhiệt độ cần nung theo quy trình.',
      'Gắp chén nóng bằng kẹp gắp chén nung, để nguội ngắn trong không khí rồi chuyển vào bình hút ẩm.',
      'Cân khi nguội và lặp lại nung, làm nguội, cân cho tới khi khối lượng không đổi.',
    ],
    variants: [
      { name: 'Chén sứ', note: 'Phổ biến, chịu nhiệt rất cao nhưng bị kiềm nóng chảy ăn mòn.' },
      { name: 'Chén niken, sắt', note: 'Dùng cho nung chảy với kiềm hoặc natri peroxit.' },
      { name: 'Chén platin', note: 'Dùng trong phân tích chính xác, đắt tiền và dễ bị hỏng bởi một số kim loại.' },
      { name: 'Chén lọc xốp', note: 'Đáy có lớp thủy tinh xốp hoặc sứ, dùng để lọc rồi nung kết tủa.' },
    ],
    alternatives: [
      'Dùng bát sứ nhỏ khi chỉ nung nhiệt độ thấp đến vừa.',
      'Dùng thuyền sứ trong lò ống khi cần nung có dòng khí.',
    ],
    cautions: [
      'Không đặt chén vừa nung xong lên mặt lạnh hoặc ướt, vì sứ nứt do sốc nhiệt.',
      'Không đậy kín nắp khi nung, vì khí sinh ra làm văng nắp hoặc nứt chén.',
      'Không cầm chén nóng bằng tay trần; chỉ dùng kẹp gắp chén nung và để ý rằng chén nóng trông giống chén nguội.',
      'Không nung chất tạo hợp kim với kim loại trong chén platin, vì làm hỏng chén đắt tiền.',
    ],
    tips: [
      'Đánh số chén bằng bút chuyên dụng để nung và cân đúng chén của mình.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '10 mL đến 50 mL' },
      { label: 'Vật liệu', value: 'Sứ tráng men, chịu nhiệt đến khoảng 1000 °C hoặc hơn' },
    ],
    pairsWith: [
      { id: 'clay-triangle', why: 'Đỡ chén trên kiềng ba chân khi nung bằng đèn.' },
      { id: 'crucible-tongs', why: 'Gắp chén nóng an toàn.' },
      { id: 'desiccator', why: 'Làm nguội chén trong môi trường khô trước khi cân.' },
      { id: 'balance', why: 'Cân chén và mẫu để tính khối lượng không đổi.' },
      { id: 'bunsen-burner', why: 'Cung cấp ngọn lửa nóng để nung.' },
    ],
  },
  'petri-dish': {
    summary:
      'Đĩa nông hình trụ có nắp đậy bằng thủy tinh hoặc nhựa. Dùng chủ yếu để nuôi cấy vi sinh trên thạch, và để chứa mẫu hoặc làm bay hơi lượng nhỏ.',
    uses: [
      'Nuôi cấy vi khuẩn và nấm trên môi trường thạch.',
      'Quan sát kết quả đếm khuẩn lạc hoặc thử kháng sinh đồ.',
      'Chứa mẫu nhỏ để quan sát dưới kính lúp.',
      'Làm bay hơi dung dịch hoặc làm khô tinh thể ở lượng nhỏ.',
    ],
    howTo: [
      'Rót môi trường thạch đã khử trùng khi còn ấm vào đĩa, khoảng 15 đến 20 mL cho đĩa 90 mm.',
      'Để thạch đông trong tủ an toàn sinh học hoặc nơi sạch, nắp đậy hơi hở để hơi nước thoát.',
      'Cấy mẫu bằng que cấy đã khử trùng, đậy nắp ngay sau khi cấy.',
      'Dán nhãn ở đáy đĩa, ghi mẫu, ngày và người làm; ủ đĩa úp ngược để nước ngưng không rơi xuống thạch.',
      'Sau khi dùng, khử trùng đĩa có vi sinh bằng hấp tiệt trùng trước khi bỏ hoặc rửa.',
    ],
    variants: [
      { name: 'Đĩa thủy tinh', note: 'Tái sử dụng được sau khi hấp tiệt trùng và rửa, chịu nhiệt tốt.' },
      { name: 'Đĩa nhựa polystyren dùng một lần', note: 'Tiệt trùng sẵn, tiện và an toàn hơn trong lab vi sinh.' },
      { name: 'Đường kính 60, 90 hoặc 100 mm', note: 'Đĩa 90 mm phổ biến nhất cho nuôi cấy thường quy.' },
      { name: 'Đĩa có ngăn', note: 'Chia hai hoặc ba ngăn để nuôi nhiều môi trường trong một đĩa.' },
    ],
    alternatives: [
      'Dùng mặt kính đồng hồ hoặc đĩa nông khác để chứa mẫu không cần nuôi cấy.',
      'Dùng ống thạch nghiêng hoặc bình tam giác nút bông để nuôi cấy khi không có đĩa.',
    ],
    cautions: [
      'Không mở nắp đĩa nuôi cấy lâu ngoài không khí, vì bào tử và vi sinh vật lạ rơi vào gây nhiễm.',
      'Không mở đĩa nghi chứa vi sinh có hại bên ngoài tủ an toàn, vì khí dung có thể gây lây nhiễm.',
      'Không đun đĩa nhựa trong lò vi sóng hay tủ sấy cao, vì nhựa chảy.',
      'Không bỏ đĩa đã cấy vào rác thường mà chưa khử trùng, vì phát tán vi sinh vật.',
    ],
    tips: [
      'Ghi nhãn ở đáy chứ không ghi trên nắp, vì nắp dễ lẫn khi mở nhiều đĩa cùng lúc.',
    ],
    specs: [
      { label: 'Đường kính thường gặp', value: '60 mm, 90 mm, 100 mm' },
      { label: 'Vật liệu', value: 'Thủy tinh hoặc polystyren' },
    ],
    pairsWith: [
      { id: 'inoculating-loop', why: 'Cấy hoặc cấy ria vi sinh lên mặt thạch.' },
      { id: 'microscope', why: 'Quan sát khuẩn lạc hoặc mẫu cấy lấy từ đĩa.' },
      { id: 'fume-hood', why: 'Làm việc với dung môi hoặc môi trường chứa hóa chất độc ở nơi thông khí.' },
      { id: 'forceps', why: 'Gắp mẫu hoặc đĩa giấy kháng sinh đặt lên thạch.' },
    ],
  },
  'gas-jar': {
    summary:
      'Bình thủy tinh hình trụ miệng rộng, miệng mài nhám để đậy bằng nắp thủy tinh phẳng. Dùng để thu và chứa khí điều chế được, và để quan sát phản ứng của khí.',
    uses: [
      'Thu khí điều chế bằng phương pháp đẩy nước hoặc đẩy không khí.',
      'Chứa khí để làm thí nghiệm đốt cháy, ví dụ đốt sắt trong khí oxi.',
      'Quan sát màu và tính chất của khí như Cl₂, NO₂.',
      'Chứa khí tạm thời cho các thí nghiệm khuếch tán.',
    ],
    howTo: [
      'Kiểm tra bình sạch, miệng mài và nắp thủy tinh khô, đặt sẵn nắp bên cạnh.',
      'Với khí không tan trong nước, đầy bình nước, úp ngược trong chậu thủy tinh rồi luồn ống dẫn khí vào.',
      'Với khí nặng hơn không khí như CO₂, Cl₂, để bình đứng và đưa ống dẫn khí sát đáy.',
      'Với khí nhẹ hơn không khí như H₂, NH₃, úp bình ngược và đưa ống dẫn khí lên tận đáy bình úp.',
      'Đậy nắp thủy tinh trượt ngang trên miệng bình khi đầy khí.',
    ],
    variants: [
      { name: 'Bình có nắp thủy tinh phẳng', note: 'Loại tiêu chuẩn, nắp trượt ngang để đóng kín.' },
      { name: 'Bình có đế', note: 'Có đế bằng để đứng vững khi thu khí nặng.' },
      { name: 'Bình có nút cao su', note: 'Cổ nhỏ hơn, dùng nút cao su có ống dẫn khí.' },
    ],
    alternatives: [
      'Dùng ống nghiệm lớn hoặc bình tam giác khi cần thu lượng khí nhỏ.',
      'Dùng xi lanh khí thu và đo thể tích khí đồng thời.',
    ],
    cautions: [
      'Đốt trong bình khí oxi hoặc khí cháy phải có lớp cát hoặc nước dưới đáy, vì mảnh nóng chảy rơi xuống làm vỡ đáy bình.',
      'Làm thí nghiệm với Cl₂, NH₃, NO₂ trong tủ hút khí độc, vì các khí này gây độc và kích ứng.',
      'Không thu hỗn hợp khí cháy nổ như H₂ với không khí rồi đốt, vì gây nổ; thử độ tinh khiết H₂ trước.',
      'Không đậy kín khi vẫn đang đun hoặc phản ứng, vì áp suất khí tăng làm vỡ bình.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '100 mL đến 1000 mL' },
      { label: 'Vật liệu', value: 'Thủy tinh, miệng mài nhám' },
    ],
    pairsWith: [
      { id: 'water-trough', why: 'Thu khí không tan bằng cách đẩy nước.' },
      { id: 'delivery-tube', why: 'Dẫn khí từ bình phản ứng vào bình thu.' },
      { id: 'flat-bottom-flask', why: 'Bình phát sinh khí nối với bình thu.' },
      { id: 'fume-hood', why: 'Thu và quan sát khí độc an toàn.' },
    ],
  },
  'water-trough': {
    summary:
      'Chậu thủy tinh hoặc nhựa trong chứa nước, dùng cho phương pháp thu khí bằng đẩy nước. Đặt bình hoặc ống nghiệm đầy nước úp ngược trong chậu để thu khí.',
    uses: [
      'Thu các khí ít tan trong nước như O₂, H₂, N₂, CH₄, C₂H₂.',
      'Đo thể tích khí thu được bằng cách đọc thể tích nước bị đẩy ra.',
      'Làm bể nước ở trường học để quan sát hiện tượng khi úp bình.',
    ],
    howTo: [
      'Đổ nước vào chậu đến khoảng hai phần ba chiều cao.',
      'Đổ đầy nước vào bình thu khí hoặc ống nghiệm, đậy bằng tấm kính hoặc ngón tay, úp ngược xuống chậu rồi bỏ tay.',
      'Đưa đầu ống dẫn khí vào miệng bình đã úp, giữ miệng bình luôn chìm dưới nước.',
      'Chờ khí sinh ra đều rồi mới thu, bỏ bọt khí đầu vì lẫn không khí trong bình phản ứng.',
      'Khi bình đầy khí, đậy miệng dưới nước bằng nắp hoặc tấm kính rồi nhấc ra và lật ngửa (khí nhẹ hơn không khí như H₂ thì giữ úp ngược).',
    ],
    variants: [
      { name: 'Chậu thủy tinh', note: 'Quan sát rõ bên trong, thường dùng trong trường học.' },
      { name: 'Chậu nhựa trong', note: 'Nhẹ và không vỡ nhưng dễ xước và có thể biến dạng ở nhiệt độ cao.' },
      { name: 'Chậu có giá đỡ bình', note: 'Có thanh hoặc kệ đục lỗ để đặt bình thu khí cố định.' },
    ],
    alternatives: [
      'Dùng thau nhựa hoặc cốc lớn đựng nước khi không có chậu thủy tinh chuyên dụng.',
      'Dùng xi lanh khí để thu và đo thể tích khí mà không cần nước.',
    ],
    cautions: [
      'Rút ống dẫn khí khỏi chậu trước khi ngừng đun, vì nước hút ngược vào bình nóng làm vỡ bình.',
      'Không dùng phương pháp này cho khí tan nhiều trong nước như NH₃, HCl, SO₂, vì khí tan vào nước.',
      'Không để miệng bình thu khí hở khỏi mặt nước khi đang úp, vì khí thoát ra và không khí lọt vào.',
      'Đặt chậu ở nơi vững, vì chậu đầy nước nặng và dễ đổ.',
    ],
    tips: [
      'Cho vài giọt dung dịch màu hoặc dùng nền trắng để dễ thấy mức nước trong bình.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Thủy tinh hoặc nhựa trong' },
      { label: 'Đường kính thường gặp', value: '150 mm đến 300 mm' },
    ],
    pairsWith: [
      { id: 'gas-jar', why: 'Bình thu khí úp trong chậu để khí đẩy nước.' },
      { id: 'test-tube', why: 'Ống nghiệm đầy nước dùng thu lượng khí nhỏ.' },
      { id: 'delivery-tube', why: 'Dẫn khí từ bình phản ứng vào bình thu trong chậu.' },
      { id: 'graduated-cylinder', why: 'Úp ống đong trong chậu để đo thể tích khí thu được.' },
    ],
  },
  desiccator: {
    summary:
      'Bình thủy tinh dày có nắp mài kín, bên dưới chứa chất hút ẩm và có đĩa sứ đỡ. Dùng để làm khô và giữ mẫu khô, làm nguội mẫu nung trước khi cân.',
    uses: [
      'Làm nguội chén nung và bát sứ trong môi trường khô trước khi cân.',
      'Bảo quản hóa chất hút ẩm và mẫu cần giữ khô.',
      'Làm khô chất rắn ở nhiệt độ thường hoặc dưới chân không.',
      'Giữ cân bì dụng cụ ở độ ẩm ổn định.',
    ],
    howTo: [
      'Cho chất hút ẩm như silica gel, CaCl₂ khan vào ngăn dưới và đặt đĩa sứ lên trên.',
      'Bôi lớp mỡ mỏng đều lên mép mài của nắp và thân để đóng kín.',
      'Để mẫu hoặc chén nung đã nguội bớt trên đĩa, đậy nắp bằng cách trượt ngang.',
      'Khi cần mở, trượt nắp sang ngang chứ không nhấc thẳng lên, nhất là khi đã hút chân không.',
      'Thay hoặc tái sinh chất hút ẩm khi đổi màu hoặc vón cục.',
    ],
    variants: [
      { name: 'Bình hút ẩm thường', note: 'Không có nhánh, dùng ở áp suất thường.' },
      { name: 'Bình hút ẩm chân không', note: 'Nắp có khóa và nhánh nối bơm, dùng để làm khô nhanh hơn.' },
      { name: 'Bình hút ẩm nhựa', note: 'Không vỡ, dùng để bảo quản mẫu nhưng không dùng cho chân không cao.' },
    ],
    alternatives: [
      'Hộp nhựa kín có gói silica gel dùng bảo quản tạm thời khi không có bình hút ẩm.',
      'Tủ sấy dùng để làm khô mẫu chịu nhiệt khi không cần giữ khô trong lúc làm nguội.',
    ],
    cautions: [
      'Không đặt chén vừa lấy ra từ lò nung còn đỏ nóng vào bình, vì khí nóng nở làm bật nắp và sốc nhiệt làm nứt thủy tinh.',
      'Không dùng bình hút ẩm thủy tinh thường cho chân không khi có vết rạn, vì có thể nổ.',
      'Không mở nắp bằng cách nhấc thẳng khi bình đang hút chân không, vì phải xả chân không trước.',
      'Không cho P₂O₅ hay chất hút ẩm mạnh ăn mòn mà không đeo kính và găng, vì gây bỏng.',
    ],
    tips: [
      'Dùng silica gel có chỉ thị màu để biết khi nào cần thay hoặc tái sinh.',
    ],
    specs: [
      { label: 'Đường kính thường gặp', value: '150 mm đến 300 mm' },
      { label: 'Chất hút ẩm thường dùng', value: 'Silica gel, CaCl₂ khan, P₂O₅' },
    ],
    pairsWith: [
      { id: 'crucible', why: 'Làm nguội chén nung trong môi trường khô trước khi cân.' },
      { id: 'crucible-tongs', why: 'Gắp chén nóng đặt vào bình.' },
      { id: 'balance', why: 'Cân mẫu sau khi đã làm nguội và khô.' },
      { id: 'vacuum-pump', why: 'Hút chân không để làm khô nhanh hơn.' },
    ],
  },
  'graduated-cylinder': {
    summary:
      'Ống thủy tinh hoặc nhựa hình trụ dài, có đế và vạch chia thể tích. Dùng để đong chất lỏng với độ chính xác vừa phải.',
    uses: [
      'Đong nhanh thể tích dung dịch, nước hoặc dung môi.',
      'Pha dung dịch có nồng độ gần đúng.',
      'Đo thể tích vật rắn không thấm nước bằng cách thả vào và đọc độ dâng.',
      'Đo thể tích khí thu bằng đẩy nước khi úp trong chậu.',
    ],
    howTo: [
      'Chọn ống đong có dung tích gần nhất lớn hơn thể tích cần đong để sai số nhỏ hơn.',
      'Đặt ống trên mặt phẳng ngang hoặc để thẳng đứng khi đọc.',
      'Rót chất lỏng gần đến vạch, chờ chảy hết rồi nhỏ thêm từng giọt bằng ống nhỏ giọt.',
      'Đưa mắt ngang mức chất lỏng, đọc đáy khum đối với chất lỏng trong suốt.',
      'Rót ra hoặc tráng rửa; không cần làm khô khi định lượng chỉ để pha gần đúng.',
    ],
    variants: [
      { name: 'Thủy tinh class A và B', note: 'Class A có sai số nhỏ hơn class B; thủy tinh dùng với hầu hết dung môi hữu cơ.' },
      { name: 'Nhựa PP', note: 'Không vỡ, dùng cho dung dịch ăn mòn thủy tinh hoặc ở nơi dễ vỡ.' },
      { name: 'Có nút nhám', note: 'Có nút đậy để lắc trộn mà không rò rỉ, tên gọi ống đong có nút.' },
    ],
    alternatives: [
      'Dùng pipet chia vạch hoặc buret khi cần chính xác hơn ống đong.',
      'Dùng cốc có vạch chia khi chỉ cần thể tích gần đúng.',
    ],
    cautions: [
      'Không đun ống đong, vì thể tích bị thay đổi và ống dễ nứt do sốc nhiệt.',
      'Không pha chất tỏa nhiệt mạnh trong ống đong, vì ống nóng dãn nở và có thể vỡ hoặc sai thể tích.',
      'Không dùng ống đong để làm thí nghiệm có chất ăn mòn mà thủy tinh bị hỏng.',
      'Không đọc từ trên xuống hoặc dưới lên, vì sai số thị sai làm sai kết quả.',
    ],
    tips: [
      'Dùng ống đong nhỏ hơn cho lượng ít, vì ống rộng có sai số lớn hơn với cùng một thể tích.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '10 mL đến 2000 mL' },
      { label: 'Độ chính xác', value: 'Thấp hơn pipet và buret; đủ cho pha gần đúng' },
    ],
    pairsWith: [
      { id: 'dropper', why: 'Nhỏ từng giọt cuối để đạt đúng vạch.' },
      { id: 'beaker', why: 'Rót chất lỏng đã đong sang cốc để pha hoặc đun.' },
      { id: 'glass-rod', why: 'Dẫn dòng khi rót để không chảy ra thành ống.' },
      { id: 'funnel', why: 'Rót chất lỏng vào ống đong miệng hẹp.' },
    ],
  },
  burette: {
    summary:
      'Ống thủy tinh dài có vạch chia nhỏ và khóa ở đầu dưới. Cho phép nhỏ từng lượng chất lỏng chính xác, dùng chủ yếu trong chuẩn độ.',
    uses: [
      'Chuẩn độ axit bazơ, oxy hóa khử, kết tủa và tạo phức.',
      'Nhỏ chính xác một thể tích thuốc thử đã biết.',
      'Đo thể tích dung dịch chuẩn đã dùng đến điểm tương đương.',
    ],
    howTo: [
      'Kẹp buret thẳng đứng vào kẹp buret gắn trên giá sắt.',
      'Tráng buret hai đến ba lần bằng một ít dung dịch chuẩn sẽ dùng.',
      'Đổ dung dịch qua phễu nhỏ vượt vạch 0, mở khóa cho dung dịch chảy để đuổi hết bọt khí ở đầu buret.',
      'Điều chỉnh mức dung dịch đến vạch 0 hoặc dưới đó và ghi mức đọc ban đầu, đọc đáy khum với mắt ngang tầm.',
      'Mở khóa nhỏ vào bình tam giác, lắc liên tục; gần điểm cuối nhỏ từng giọt và ghi mức đọc cuối.',
    ],
    variants: [
      { name: 'Buret khóa thủy tinh', note: 'Khóa xoay mài, cần bôi mỡ; không dùng với kiềm vì kiềm làm kẹt khóa.' },
      { name: 'Buret khóa PTFE', note: 'Không cần mỡ, dùng được với hầu hết dung dịch kể cả kiềm.' },
      { name: 'Buret có ống cao su và bi thủy tinh', note: 'Dạng cũ dùng cho dung dịch kiềm; không dùng với chất oxy hóa mạnh như KMnO₄.' },
      { name: 'Buret tự động', note: 'Có bình chứa và bóp để nạp, tiện cho chuẩn độ lặp lại.' },
    ],
    alternatives: [
      'Dùng pipet chia vạch lớn nối với quả bóp để chuẩn độ thô khi không có buret.',
      'Dùng xi lanh có vạch chia khi cần nhỏ giọt lượng nhỏ với độ chính xác thấp hơn.',
    ],
    cautions: [
      'Không để bọt khí ở đầu buret, vì thể tích bọt bị tính nhầm là dung dịch đã dùng.',
      'Không dùng buret khóa thủy tinh với dung dịch kiềm đặc, vì kiềm làm khóa kẹt.',
      'Không tráng buret bằng nước cất rồi đổ ngay dung dịch chuẩn, vì nước làm loãng dung dịch.',
      'Không để phễu trong buret khi chuẩn độ, vì giọt từ phễu rơi xuống làm sai thể tích.',
      'Không dùng buret nứt mẻ miệng, vì dễ gãy khi kẹp.',
    ],
    tips: [
      'Đặt tờ giấy trắng có vạch đen phía sau để đọc đáy khum chính xác hơn.',
      'Gần điểm cuối, nhỏ nửa giọt bằng cách để giọt treo ở đầu rồi rửa vào bình bằng bình tia.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '10 mL, 25 mL, 50 mL' },
      { label: 'Giá trị vạch nhỏ nhất (50 mL)', value: '0,1 mL, ước lượng được 0,01 mL' },
      { label: 'Sai số class A (50 mL)', value: 'Khoảng ±0,05 mL' },
    ],
    pairsWith: [
      { id: 'burette-clamp', why: 'Giữ buret thẳng đứng trên giá sắt.' },
      { id: 'erlenmeyer', why: 'Bình chứa dung dịch cần chuẩn độ ở dưới buret.' },
      { id: 'retort-stand', why: 'Giá đỡ gắn kẹp buret.' },
      { id: 'volumetric-pipette', why: 'Lấy chính xác thể tích dung dịch cần chuẩn độ vào bình.' },
      { id: 'funnel', why: 'Rót dung dịch chuẩn vào buret.' },
    ],
  },
  'volumetric-pipette': {
    summary:
      'Ống thủy tinh có phần bầu phình ở giữa và một vạch duy nhất ở cổ trên. Dùng để lấy một thể tích cố định rất chính xác chất lỏng.',
    uses: [
      'Lấy chính xác một thể tích dung dịch để chuẩn độ.',
      'Pha loãng dung dịch gốc với hệ số pha chính xác.',
      'Thêm một lượng chuẩn nội hoặc chuẩn đã biết vào mẫu.',
    ],
    howTo: [
      'Gắn quả bóp cao su vào đầu trên của pipet, không bao giờ hút bằng miệng.',
      'Tráng pipet hai đến ba lần bằng chính dung dịch cần lấy.',
      'Hút dung dịch lên cao hơn vạch một chút, đậy đầu trên bằng ngón trỏ hoặc van của quả bóp.',
      'Lau sạch bên ngoài đầu pipet, hạ dần dung dịch cho đáy khum chạm đúng vạch với mắt ngang tầm.',
      'Cho dung dịch chảy tự do vào bình, đầu pipet áp vào thành bình nghiêng, chờ khoảng 15 giây rồi chạm đầu vào thành.',
    ],
    variants: [
      { name: 'Class A và class B', note: 'Class A có sai số nhỏ hơn, dùng trong phân tích định lượng.' },
      { name: 'Dung tích 1, 2, 5, 10, 20, 25, 50, 100 mL', note: 'Mỗi pipet chỉ có một thể tích cố định theo vạch.' },
      { name: 'Pipet có hai vạch', note: 'Vạch trên và vạch dưới, dùng cho một số tiêu chuẩn; lưu ý quy cách thổi hay không.' },
    ],
    alternatives: [
      'Dùng pipet chia vạch khi cần nhiều thể tích khác nhau, đổi lấy độ chính xác thấp hơn.',
      'Dùng micropipet cho lượng nhỏ dưới 1 mL.',
    ],
    cautions: [
      'Tuyệt đối không hút bằng miệng, vì dung dịch có thể độc hoặc ăn mòn lọt vào miệng; luôn dùng quả bóp cao su.',
      'Không thổi hết giọt còn lại ở đầu pipet trừ khi pipet ghi rõ, vì pipet bầu đã hiệu chuẩn có tính phần dư.',
      'Không sấy pipet bầu trong tủ sấy nóng, vì thể tích có thể thay đổi.',
      'Không dùng pipet có đầu mẻ, vì làm sai tốc độ chảy và thể tích.',
    ],
    tips: [
      'Giữ pipet thẳng đứng khi điều chỉnh vạch và chạm đầu vào thành cốc để tránh còn giọt ở đầu.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '1 mL đến 100 mL' },
      { label: 'Sai số class A (25 mL)', value: 'Khoảng ±0,03 mL' },
    ],
    pairsWith: [
      { id: 'pipette-filler', why: 'Hút dung dịch lên pipet an toàn mà không dùng miệng.' },
      { id: 'erlenmeyer', why: 'Cho thể tích đã lấy vào bình để chuẩn độ.' },
      { id: 'volumetric-flask', why: 'Pha loãng dung dịch gốc với thể tích chính xác.' },
      { id: 'beaker', why: 'Đựng dung dịch để hút bằng pipet.' },
    ],
  },
  'graduated-pipette': {
    summary:
      'Ống thủy tinh thẳng có vạch chia thể tích dọc thân. Cho phép lấy các thể tích khác nhau với độ chính xác khá, kém hơn pipet bầu.',
    uses: [
      'Lấy các thể tích khác nhau của dung dịch trong pha chế và chuẩn bị mẫu.',
      'Nhỏ thuốc thử với lượng biết trước trong thí nghiệm.',
      'Lấy mẫu từ bình để chuẩn độ khi không cần độ chính xác cao nhất.',
      'Pha dung dịch từ dung dịch gốc theo thể tích định trước.',
    ],
    howTo: [
      'Gắn quả bóp cao su vào đầu trên, không hút bằng miệng.',
      'Tráng pipet bằng dung dịch sắp lấy hai đến ba lần.',
      'Hút dung dịch lên quá vạch cần thiết, lau đầu ngoài rồi hạ xuống vạch đầu.',
      'Nhả chất lỏng từ vạch đầu đến vạch cuối theo thể tích cần lấy, đầu pipet chạm thành bình.',
      'Đọc đáy khum với mắt ngang tầm tại cả vạch đầu lẫn vạch cuối.',
    ],
    variants: [
      { name: 'Loại chảy hết và loại không hết', note: 'Loại chảy đến vạch (vạch chia đến cuối) và loại chảy hết cả phần ở đầu; kiểm tra ký hiệu trên thân.' },
      { name: 'Dung tích 1, 2, 5, 10, 25 mL', note: 'Chọn pipet có dung tích gần nhất lớn hơn thể tích cần lấy.' },
      { name: 'Pipet nhựa dùng một lần', note: 'Tiện cho nuôi cấy tế bào và vi sinh, tiệt trùng sẵn.' },
    ],
    alternatives: [
      'Dùng pipet bầu khi cần thể tích cố định chính xác hơn.',
      'Dùng micropipet cho thể tích dưới 1 mL.',
    ],
    cautions: [
      'Tuyệt đối không hút bằng miệng, vì chất lỏng độc hoặc ăn mòn có thể vào miệng; dùng quả bóp cao su.',
      'Không dùng pipet có đầu mẻ, vì sai tốc độ chảy và thể tích.',
      'Không dùng một pipet cho nhiều dung dịch mà chưa tráng hoặc thay, vì nhiễm chéo.',
      'Không đọc thể tích khi mắt không ngang vạch, vì sai số thị sai.',
    ],
    tips: [
      'Khi có thể, nhả bắt đầu từ vạch 0 trên cùng để chỉ cần một lần đọc ở vạch cuối, giảm sai số đọc.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '1 mL đến 25 mL' },
      { label: 'Độ chính xác', value: 'Thấp hơn pipet bầu, cao hơn ống đong' },
    ],
    pairsWith: [
      { id: 'pipette-filler', why: 'Hút chất lỏng lên pipet an toàn.' },
      { id: 'beaker', why: 'Đựng chất lỏng để hút bằng pipet.' },
      { id: 'test-tube', why: 'Cho một thể tích thuốc thử đã biết vào ống nghiệm.' },
      { id: 'erlenmeyer', why: 'Cho thể tích mẫu vào bình để chuẩn độ.' },
    ],
  },
  dropper: {
    summary:
      'Ống thủy tinh hoặc nhựa nhỏ một đầu thon, đầu kia gắn quả bóp cao su. Dùng để lấy và nhỏ từng giọt chất lỏng.',
    uses: [
      'Nhỏ từng giọt thuốc thử hoặc chỉ thị vào dung dịch.',
      'Chuyển lượng nhỏ chất lỏng giữa các bình.',
      'Nhỏ dung dịch lên lam kính khi làm tiêu bản.',
      'Điều chỉnh mực chất lỏng đến vạch của ống đong hay bình định mức.',
    ],
    howTo: [
      'Bóp quả bóp trước khi đưa đầu ống vào chất lỏng, giữ đầu ống thẳng đứng.',
      'Nhúng đầu ống vào chất lỏng rồi nhả bóp từ từ để hút dung dịch.',
      'Giữ ống thẳng đứng, đầu hướng xuống khi chuyển để chất lỏng không chảy vào quả bóp.',
      'Bóp nhẹ để nhỏ từng giọt, không chạm đầu ống vào thành dụng cụ nhận để tránh nhiễm bẩn.',
      'Rửa ống bằng cách hút nhả nước nhiều lần sau khi dùng.',
    ],
    variants: [
      { name: 'Ống nhỏ giọt thủy tinh có quả bóp', note: 'Chịu hóa chất tốt, dùng cho dung môi hữu cơ cần tránh nhựa.' },
      { name: 'Pipet nhựa Pasteur', note: 'Liền một khối, rẻ và dùng một lần, hợp cho dung dịch nước.' },
      { name: 'Lọ nhỏ giọt có nắp ống', note: 'Chứa thuốc thử, nắp gắn ống nhỏ giọt; lọ nâu cho thuốc thử nhạy sáng.' },
    ],
    alternatives: [
      'Dùng pipet chia vạch khi cần biết thể tích đã lấy.',
      'Dùng đũa thủy tinh nhúng chấm một giọt khi chỉ cần một ít nhỏ.',
    ],
    cautions: [
      'Không để chất lỏng chảy vào quả bóp, vì cao su nhiễm bẩn và hỏng; không đặt ống nằm ngang hoặc đầu lên.',
      'Không dùng chung một ống cho nhiều hóa chất, vì nhiễm chéo.',
      'Không dùng ống với axit đặc hay dung môi làm trương cao su, vì quả bóp hỏng.',
      'Không nhỏ giọt từ trên cao, vì dung dịch bắn tung, nhất là với axit.',
    ],
    tips: [
      'Giữ giọt đều bằng cách đặt đầu ống ở góc cố định và bóp với một lực ổn định.',
    ],
    specs: [
      { label: 'Thể tích một giọt nước', value: 'Khoảng 0,05 mL' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Nhỏ thuốc thử từng giọt vào ống nghiệm.' },
      { id: 'indicator-paper', why: 'Nhỏ một giọt dung dịch lên giấy chỉ thị.' },
      { id: 'graduated-cylinder', why: 'Điều chỉnh thể tích đến đúng vạch.' },
      { id: 'microscope-slide', why: 'Nhỏ một giọt mẫu lên lam kính.' },
    ],
  },
  micropipette: {
    summary:
      'Dụng cụ cầm tay có pít-tông, hút và nhả thể tích rất nhỏ chất lỏng, đơn vị micro lít, dùng đầu côn thay được. Phổ biến trong sinh học phân tử và phân tích.',
    uses: [
      'Pipet thể tích từ vài phần mười đến vài trăm micro lít.',
      'Chuẩn bị phản ứng PCR, mẫu cho điện di.',
      'Pha loãng nhỏ trong phân tích.',
      'Cấy hoặc thêm thể tích nhỏ vào giếng của đĩa 96 giếng.',
    ],
    howTo: [
      'Chọn micropipet có dải thể tích chứa giá trị cần lấy, ưu tiên gần cuối dải trên để chính xác hơn.',
      'Vặn núm đặt thể tích đến giá trị cần dùng, không vặn quá giới hạn dải.',
      'Gắn đầu côn đúng cỡ, ấn chắc nhưng không đập mạnh.',
      'Ấn nút đến điểm dừng thứ nhất, nhúng đầu côn vào chất lỏng, nhả nút chậm để hút.',
      'Chuyển sang bình nhận, ấn nút đến điểm dừng thứ hai để đẩy hết rồi thải đầu côn bỏ vào thùng.',
    ],
    variants: [
      { name: 'Dải 0,1 đến 2,5 µL; 0,5 đến 10 µL', note: 'Dùng cho thể tích rất nhỏ như PCR.' },
      { name: 'Dải 2 đến 20 µL; 20 đến 200 µL', note: 'Phổ biến cho pha chế phản ứng hằng ngày.' },
      { name: 'Dải 100 đến 1000 µL', note: 'Dùng cho thể tích lớn hơn tới 1 mL.' },
      { name: 'Nhiều kênh', note: 'Có 8 hoặc 12 đầu để nạp đồng thời nhiều giếng trong đĩa.' },
    ],
    alternatives: [
      'Dùng xi lanh nhỏ có vạch chia khi không có micropipet, độ chính xác thấp hơn nhiều.',
      'Dùng pipet chia vạch cho thể tích từ 1 mL trở lên.',
    ],
    cautions: [
      'Không dùng khi chưa gắn đầu côn, vì chất lỏng vào pít-tông và làm hỏng dụng cụ.',
      'Không để micropipet nằm ngang khi còn chất lỏng trong đầu côn, vì chất lỏng chảy ngược vào thân.',
      'Không đặt thể tích ngoài dải của micropipet, vì làm sai hiệu chuẩn và hỏng cơ cấu.',
      'Không dùng lại đầu côn cho mẫu khác, vì nhiễm chéo làm sai kết quả.',
      'Không hút bằng miệng hay thổi vào đầu côn.',
    ],
    tips: [
      'Tráng đầu côn bằng cách hút nhả dung dịch một lần khi dùng dung dịch nhớt hoặc dễ bay hơi.',
      'Hiệu chuẩn định kỳ bằng cân và nước cất để kiểm tra độ chính xác.',
    ],
    specs: [
      { label: 'Dải phổ biến', value: '0,1 đến 1000 µL theo từng loại' },
      { label: 'Đầu côn', value: 'Polypropylen, thay sau mỗi mẫu' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Cho thể tích nhỏ thuốc thử vào ống nghiệm hoặc ống nhỏ.' },
      { id: 'centrifuge', why: 'Chuẩn bị mẫu trong ống ly tâm.' },
      { id: 'balance', why: 'Hiệu chuẩn micropipet bằng cách cân nước.' },
      { id: 'petri-dish', why: 'Cấy lượng nhỏ dịch vi sinh lên đĩa thạch.' },
    ],
  },
  'pipette-filler': {
    summary:
      'Quả bóp cao su có ba van, gắn vào đầu trên của pipet để hút chất lỏng lên và nhả ra có kiểm soát. Thay thế việc hút bằng miệng, vốn bị cấm.',
    uses: [
      'Hút dung dịch lên pipet bầu và pipet chia vạch.',
      'Nhả dung dịch từ pipet vào bình một cách có kiểm soát.',
      'Hút dung dịch độc hoặc ăn mòn mà không phải dùng miệng.',
    ],
    howTo: [
      'Gắn chắc đầu quả bóp vào đầu trên pipet, không đẩy sâu quá vào ống.',
      'Bóp bầu và giữ van thải khí đẩy hết không khí ra (van A).',
      'Nhúng đầu pipet ngập sâu trong dung dịch, ấn van hút (van S) để dung dịch lên pipet.',
      'Khi dung dịch cao hơn vạch một chút thì thả van, rồi điều chỉnh đến vạch.',
      'Ấn van xả (van E) để cho dung dịch chảy ra theo ý muốn.',
    ],
    variants: [
      { name: 'Quả bóp ba van', note: 'Loại cổ điển cho pipet thủy tinh, thao tác bằng ngón tay.' },
      { name: 'Bóng bơm tay kiểu bánh xe', note: 'Vặn bánh xe để hút và xả chính xác hơn, phổ biến cho pipet chia vạch.' },
      { name: 'Bơm điện', note: 'Dùng pin, hút và xả bằng nút bấm; tiện khi pipet nhiều.' },
    ],
    alternatives: [
      'Dùng bóng bơm tay kiểu bánh xe khi cần kiểm soát hạ mực nhỏ.',
      'Không có phương án an toàn thay thế bằng miệng; nếu không có quả bóp thì dùng ống nhỏ giọt hoặc xi lanh.',
    ],
    cautions: [
      'Không để chất lỏng vào quả bóp, vì ăn mòn và nhiễm bẩn; dừng hút khi dung dịch còn thấp hơn miệng pipet.',
      'Không đẩy mạnh quả bóp vào ống thủy tinh, vì ống vỡ có thể làm cắt tay; dùng khăn bảo vệ tay và gắn nhẹ nhàng.',
      'Không dùng quả bóp bị nứt hoặc rò van, vì không giữ được dung dịch ở vạch.',
      'Không bao giờ hút bằng miệng, dù là dung dịch tưởng chừng vô hại.',
    ],
    tips: [
      'Làm ẩm đầu pipet bằng một giọt nước để gắn vào quả bóp dễ hơn.',
    ],
    specs: [
      { label: 'Số van', value: '3 van (A, S, E)' },
      { label: 'Vật liệu', value: 'Cao su hoặc silicone' },
    ],
    pairsWith: [
      { id: 'volumetric-pipette', why: 'Hút dung dịch lên pipet bầu an toàn.' },
      { id: 'graduated-pipette', why: 'Hút và nhả dung dịch có kiểm soát trên pipet chia vạch.' },
      { id: 'beaker', why: 'Đựng dung dịch để hút.' },
    ],
  },
  'gas-syringe': {
    summary:
      'Xi lanh thủy tinh hoặc nhựa có pít-tông chạy kín và thang chia thể tích. Dùng để đo trực tiếp thể tích khí sinh ra trong phản ứng.',
    uses: [
      'Đo thể tích khí sinh ra theo thời gian để xác định tốc độ phản ứng.',
      'Đo thể tích khí để tính lượng chất trong phản ứng.',
      'Chuyển lượng nhỏ khí từ bình này sang bình khác.',
    ],
    howTo: [
      'Lắp xi lanh khí vào bình phản ứng bằng ống cao su ngắn hoặc nút có lỗ, kiểm tra độ kín.',
      'Đẩy pít-tông về vạch 0 hoặc ghi lại vị trí ban đầu.',
      'Cho thuốc thử vào bình để phản ứng, đậy ngay nút để khí không thoát.',
      'Đọc thể tích khí thu được theo từng khoảng thời gian bằng vạch ở mép pít-tông.',
      'Ghi nhiệt độ và áp suất khí quyển nếu cần quy đổi về điều kiện chuẩn.',
    ],
    variants: [
      { name: 'Xi lanh khí thủy tinh', note: 'Pít-tông thủy tinh mài, ma sát thấp và chịu hóa chất; đắt và dễ vỡ.' },
      { name: 'Xi lanh nhựa', note: 'Rẻ và bền, dùng ở trường học; ma sát lớn hơn có thể gây sai số.' },
      { name: 'Xi lanh 50, 100 mL', note: 'Dải thông dụng cho phản ứng nhỏ; chọn dung tích hơn thể tích khí dự kiến.' },
    ],
    alternatives: [
      'Dùng phương pháp đẩy nước với ống đong úp trong chậu khi không có xi lanh khí.',
      'Dùng bình đo gián tiếp bằng cân khối lượng giảm khi khí thoát ra ngoài.',
    ],
    cautions: [
      'Không dùng xi lanh để thu khí tan nhiều trong nước hoặc ăn mòn nhựa mà chưa kiểm tra, vì sai số và hỏng dụng cụ.',
      'Không để phản ứng sinh khí quá nhanh vượt dung tích xi lanh, vì pít-tông bị đẩy bật ra và vỡ.',
      'Không dùng xi lanh thủy tinh pít-tông mài khô, vì kẹt; có thể bôi lớp mỏng chất bôi trơn phù hợp.',
      'Không đo khí cháy nổ gần nguồn lửa, vì nguy cơ nổ.',
    ],
    tips: [
      'Xoay nhẹ pít-tông trước khi đọc để khắc phục ma sát nếu dùng xi lanh thủy tinh.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '50 mL, 100 mL' },
    ],
    pairsWith: [
      { id: 'flat-bottom-flask', why: 'Bình phản ứng sinh khí nối với xi lanh.' },
      { id: 'rubber-stopper', why: 'Đậy bình và gắn ống nối với xi lanh.' },
      { id: 'stopwatch', why: 'Ghi thời gian khi theo dõi tốc độ sinh khí.' },
      { id: 'delivery-tube', why: 'Dẫn khí từ bình sang xi lanh.' },
    ],
  },
  'volumetric-flask': {
    summary:
      'Bình đáy bằng cổ dài hẹp có một vạch khắc ở cổ, nút mài đậy kín. Dùng để pha dung dịch có thể tích chính xác, đặc biệt là dung dịch chuẩn.',
    uses: [
      'Pha dung dịch chuẩn có nồng độ xác định.',
      'Pha loãng dung dịch theo hệ số chính xác.',
      'Định mức mẫu sau khi hòa tan hoặc phân hủy.',
    ],
    howTo: [
      'Cân chính xác lượng chất gốc, hòa tan trong cốc bằng một ít dung môi và khuấy tan hoàn toàn.',
      'Chuyển dung dịch qua phễu vào bình định mức, tráng cốc, đũa và phễu vài lần rồi dồn nước tráng vào bình.',
      'Thêm dung môi đến khoảng hai phần ba bình, xoay tròn để trộn sơ bộ.',
      'Thêm dung môi gần đến vạch rồi nhỏ từng giọt bằng ống nhỏ giọt cho đáy khum chạm vạch.',
      'Đậy nút, đảo ngược bình ít nhất 10 lần để trộn đều rồi chuyển sang lọ chứa.',
    ],
    variants: [
      { name: 'Class A và B', note: 'Class A sai số nhỏ hơn, dùng cho dung dịch chuẩn; ghi trên thân bình.' },
      { name: 'Bình thủy tinh nâu', note: 'Dùng cho chất nhạy sáng như AgNO₃.' },
      { name: 'Bình nhựa PP hoặc PMP', note: 'Dùng cho dung dịch HF và kiềm; không dùng cho dung môi hữu cơ.' },
      { name: 'Dung tích 10, 25, 50, 100, 250, 500, 1000 mL', note: 'Mỗi bình chỉ có một thể tích tại vạch, thường ở 20 °C.' },
    ],
    alternatives: [
      'Dùng ống đong khi chỉ cần dung dịch có nồng độ gần đúng.',
      'Khi chỉ có cân chính xác, pha theo khối lượng dung dịch cũng cho nồng độ chính xác hơn pha theo thể tích gần đúng.',
    ],
    cautions: [
      'Không đun bình định mức, vì thủy tinh dãn nở làm sai thể tích và bình có thể nứt.',
      'Không hòa tan chất trực tiếp trong bình nếu có tỏa nhiệt, vì nhiệt làm thể tích sai; hòa tan trong cốc và để nguội.',
      'Không sấy bình ở nhiệt độ cao trong tủ sấy, vì giãn nở nhiệt có thể làm lệch thể tích đã hiệu chuẩn; để khô tự nhiên hoặc tráng cồn.',
      'Không dùng bình để chứa lâu dài dung dịch, vì kiềm làm nút kẹt; chuyển vào lọ chứa.',
      'Đọc vạch ở nhiệt độ ghi trên bình (thường 20 °C), vì sai khác lớn gây sai số.',
    ],
    tips: [
      'Sau khi thêm dung môi gần đến vạch, để yên một phút cho dung dịch chảy xuống thành bình rồi mới hoàn thiện đến vạch.',
    ],
    specs: [
      { label: 'Dung tích thường gặp', value: '10 mL đến 2000 mL' },
      { label: 'Sai số class A (100 mL)', value: '±0,08 mL (ASTM) hoặc ±0,10 mL (ISO)' },
      { label: 'Sai số class A (250 mL)', value: '±0,12 mL (ASTM) hoặc ±0,15 mL (ISO)' },
    ],
    pairsWith: [
      { id: 'funnel', why: 'Chuyển dung dịch vào bình có cổ hẹp mà không trào.' },
      { id: 'wash-bottle', why: 'Tráng cốc và định mức đến vạch bằng dung môi.' },
      { id: 'dropper', why: 'Nhỏ giọt cuối cùng cho đáy khum chạm vạch.' },
      { id: 'balance', why: 'Cân chính xác chất gốc trước khi pha.' },
      { id: 'volumetric-pipette', why: 'Lấy chính xác dung dịch gốc để pha loãng.' },
    ],
  },
  'glass-rod': {
    summary:
      'Thanh thủy tinh đặc, dài, hai đầu được hơ tròn nhẵn. Dùng để khuấy dung dịch, dẫn dòng chất lỏng khi rót và chấm lấy một giọt.',
    uses: [
      'Khuấy hòa tan chất rắn trong cốc hay bát sứ.',
      'Dẫn dòng khi rót chất lỏng vào phễu hoặc bình miệng hẹp.',
      'Chấm một giọt dung dịch lên giấy chỉ thị pH.',
      'Cọ thành cốc để kích thích kết tinh.',
    ],
    howTo: [
      'Chọn đũa có chiều dài hơn chiều cao dụng cụ chứa để có chỗ cầm.',
      'Khuấy theo vòng tròn nhẹ nhàng, không chạm đáy và thành dụng cụ mạnh.',
      'Khi rót, đặt đũa dọc theo mỏ rót, đầu dưới tựa vào thành bình nhận để dòng chảy bám theo.',
      'Để lấy một giọt, chạm đầu đũa vào dung dịch rồi áp vào giấy chỉ thị.',
      'Rửa bằng nước sau khi dùng để tránh nhiễm chéo.',
    ],
    variants: [
      { name: 'Đũa một đầu dẹt', note: 'Một đầu dẹt để nghiền hoặc ép chất rắn nhỏ.' },
      { name: 'Đũa có đầu cao su (policeman)', note: 'Đầu cao su gạt kết tủa bám thành cốc.' },
      { name: 'Đũa dài 150 đến 300 mm', note: 'Chọn dài theo kích thước cốc hoặc bình.' },
    ],
    alternatives: [
      'Dùng thìa nhựa, đũa nhựa sạch hoặc que khuấy PTFE khi không có đũa thủy tinh.',
      'Dùng cá từ và máy khuấy từ cho khuấy liên tục.',
    ],
    cautions: [
      'Không khuấy mạnh trong bình thủy tinh mỏng, vì đũa có thể làm vỡ đáy.',
      'Không dùng đũa mẻ đầu, vì cạnh sắc làm xước dụng cụ và đứt tay.',
      'Không dùng đũa để khuấy chất có HF, vì HF ăn mòn thủy tinh.',
      'Không dùng một đũa cho nhiều dung dịch mà chưa rửa, vì nhiễm chéo.',
    ],
    tips: [
      'Cọ đầu đũa vào thành cốc dưới mặt dung dịch để tạo mầm tinh thể khi dung dịch quá bão hòa không kết tinh.',
    ],
    specs: [
      { label: 'Đường kính thường gặp', value: '3 đến 8 mm' },
      { label: 'Chiều dài thường gặp', value: '150 đến 300 mm' },
    ],
    pairsWith: [
      { id: 'beaker', why: 'Khuấy hòa tan và dẫn dòng khi rót.' },
      { id: 'funnel', why: 'Dẫn dòng rót vào phễu để không văng.' },
      { id: 'indicator-paper', why: 'Chấm một giọt dung dịch lên giấy để thử pH.' },
      { id: 'evaporating-dish', why: 'Khuấy khi cô cạn dung dịch.' },
    ],
  },
  spatula: {
    summary:
      'Thìa nhỏ hoặc thanh dẹp bằng kim loại, sứ hoặc nhựa. Dùng để lấy, xúc và chuyển hóa chất rắn dạng bột hay hạt.',
    uses: [
      'Xúc và cân hóa chất rắn lên mặt kính đồng hồ hoặc giấy cân.',
      'Chuyển chất rắn vào ống nghiệm, bình hoặc cốc.',
      'Gạt và san phẳng bột trong cốc cân.',
      'Cạo tách kết tủa khỏi giấy lọc.',
    ],
    howTo: [
      'Chọn thìa có chất liệu không phản ứng với hóa chất, ví dụ nhựa hoặc PTFE cho axit.',
      'Xúc lượng nhỏ, nhẹ tay để bột không bay.',
      'Khi cân, xúc từng ít cho tới khi đạt khối lượng, không đổ ngược hóa chất thừa vào lọ gốc.',
      'Gõ nhẹ cán thìa để rơi hết bột vào chỗ nhận.',
      'Lau hoặc rửa sạch bằng nước hoặc dung môi và để khô trước khi dùng cho hóa chất khác.',
    ],
    variants: [
      { name: 'Thìa thép không gỉ', note: 'Phổ biến, bền; không dùng với axit mạnh hoặc muối ăn mòn thép.' },
      { name: 'Thìa nhựa hoặc PTFE', note: 'Không phản ứng với hóa chất ăn mòn, dùng cho cân vi lượng.' },
      { name: 'Thìa sứ', note: 'Dùng cho chất rắn ăn mòn kim loại hay khi cần tránh nhiễm kim loại.' },
      { name: 'Thìa đôi (một đầu thìa, một đầu dẹt)', note: 'Một đầu xúc, một đầu gạt và cạo.' },
    ],
    alternatives: [
      'Dùng giấy gấp thành máng để rót chất rắn vào chỗ hẹp khi không có thìa.',
      'Dùng thìa nhựa dùng một lần cho thao tác nhiễm bẩn thấp.',
    ],
    cautions: [
      'Không dùng thìa kim loại cho axit mạnh hoặc chất oxy hóa, vì thìa bị ăn mòn và nhiễm bẩn hóa chất.',
      'Không dùng một thìa cho nhiều hóa chất mà chưa lau sạch, vì nhiễm chéo.',
      'Không đưa thìa đã dùng trở lại lọ hóa chất gốc, vì làm nhiễm bẩn cả lọ.',
      'Không dùng tay trần chạm hóa chất mà thay bằng thìa; luôn đeo găng khi cần.',
    ],
    tips: [
      'Dùng hai thìa riêng cho hai hóa chất hay gặp để không nhầm lẫn khi lấy nhiều lọ liên tiếp.',
    ],
    specs: [
      { label: 'Chiều dài thường gặp', value: '150 mm đến 200 mm' },
      { label: 'Vật liệu', value: 'Thép không gỉ, sứ, nhựa hoặc PTFE' },
    ],
    pairsWith: [
      { id: 'watch-glass', why: 'Đựng chất rắn xúc ra để cân hoặc quan sát.' },
      { id: 'balance', why: 'Xúc chất rắn lên đĩa cân để cân từng ít.' },
      { id: 'reagent-bottle', why: 'Lấy chất rắn từ lọ hóa chất miệng rộng.' },
      { id: 'test-tube', why: 'Cho chất rắn vào ống nghiệm.' },
    ],
  },
  'mortar-pestle': {
    summary:
      'Bộ gồm cối hình bát và chày hình gậy, thường bằng sứ, mã não hoặc thủy tinh. Dùng để nghiền chất rắn thành bột mịn hoặc trộn các chất rắn.',
    uses: [
      'Nghiền tinh thể hoặc viên thành bột mịn để hòa tan nhanh hơn.',
      'Trộn đều hai hay nhiều chất rắn khô trước khi phản ứng.',
      'Nghiền mẫu thực vật hoặc mẫu sinh học cùng chất hỗ trợ.',
      'Chuẩn bị mẫu bột cho phân tích.',
    ],
    howTo: [
      'Cho một lượng nhỏ chất rắn vào cối, không quá một phần ba thể tích cối.',
      'Giữ cối bằng một tay, tay kia cầm chày và nghiền xoay tròn kết hợp ấn nhẹ.',
      'Dùng lực ấn để nghiền hạt lớn, khi hạt nhỏ hơn thì xoay nhẹ để mài mịn.',
      'Gạt bột bám thành cối xuống bằng thìa rồi tiếp tục nghiền cho đều.',
      'Rửa cối và chày bằng nước hoặc dung môi sau khi dùng, để khô.',
    ],
    variants: [
      { name: 'Cối sứ', note: 'Phổ biến, rẻ và chịu hóa chất; bề mặt hơi xốp, bột có thể ngấm vào men sứ.' },
      { name: 'Cối mã não', note: 'Cứng và mịn, dùng cho phân tích để tránh nhiễm bẩn.' },
      { name: 'Cối thủy tinh', note: 'Mặt nhẵn, dùng cho nghiền nhẹ và dễ nhìn thấy mẫu.' },
      { name: 'Cối đá hoặc kim loại', note: 'Dùng cho nghiền vật liệu cứng hoặc gia vị.' },
    ],
    alternatives: [
      'Dùng cốc và đáy cốc thủy tinh dày để nghiền nhẹ khi không có cối, nhưng dễ vỡ và nhiễm bẩn.',
      'Dùng máy nghiền bi hoặc máy xay khi cần lượng lớn hoặc bột rất mịn.',
    ],
    cautions: [
      'Không nghiền hỗn hợp chất oxy hóa mạnh với chất khử như KClO₃ với lưu huỳnh hoặc photpho, vì có thể nổ.',
      'Không nghiền chất nổ, chất dễ nổ khi ma sát hoặc va đập, vì gây nổ.',
      'Không nghiền nhiều một lần trong cối nhỏ, vì bột văng ra ngoài.',
      'Đeo kính bảo hộ khi nghiền, vì mảnh tinh thể có thể bắn vào mắt.',
      'Đeo khẩu trang khi nghiền chất độc dạng bột, vì bụi hít vào gây hại.',
    ],
    tips: [
      'Nghiền từng ít một cho mịn hơn nghiền cả mẻ lớn một lần.',
      'Dùng cối riêng cho mỗi nhóm hóa chất, vì sứ xốp giữ lại vết chất trước.',
    ],
    specs: [
      { label: 'Đường kính cối thường gặp', value: '60 mm đến 150 mm' },
      { label: 'Vật liệu', value: 'Sứ, mã não hoặc thủy tinh' },
    ],
    pairsWith: [
      { id: 'spatula', why: 'Gạt và chuyển bột vào hoặc ra khỏi cối.' },
      { id: 'watch-glass', why: 'Đựng bột đã nghiền để cân hoặc làm khô.' },
      { id: 'safety-goggles', why: 'Bảo vệ mắt khỏi mảnh tinh thể bắn khi nghiền.' },
      { id: 'balance', why: 'Cân mẫu bột sau khi nghiền.' },
    ],
  },
  forceps: {
    summary:
      'Kẹp hai càng đàn hồi bằng kim loại hoặc nhựa, đầu nhọn hoặc phẳng. Dùng để gắp vật nhỏ, mảnh vật, mẫu mà tay khó hoặc không nên cầm.',
    uses: [
      'Gắp miếng kim loại nhỏ như Na, K từ lọ dầu hỏa khi đã cắt sẵn.',
      'Gắp giấy lọc, giấy quỳ, mảnh vật mẫu.',
      'Gắp mẫu sinh học hoặc lamen khi làm tiêu bản.',
      'Gắp mẫu nhỏ ra khỏi dung dịch hoặc đĩa nuôi cấy.',
    ],
    howTo: [
      'Chọn kẹp có đầu phù hợp: đầu nhọn cho vật nhỏ mịn, đầu phẳng hoặc đầu bầu cho vật lớn hơn.',
      'Cầm kẹp như cầm bút ở khoảng một phần ba cuối, bóp nhẹ để hai càng khép lại.',
      'Gắp vật ở mép hoặc phần chắc, tránh bóp mạnh làm gãy hoặc biến dạng mẫu.',
      'Chuyển vật sang vị trí đặt rồi nhả từ từ.',
      'Lau sạch đầu kẹp sau khi dùng, khử trùng nếu dùng với mẫu sinh học.',
    ],
    variants: [
      { name: 'Kẹp thép không gỉ đầu nhọn', note: 'Dùng cho vật nhỏ, mẫu sinh học, lamen.' },
      { name: 'Kẹp thép đầu phẳng hoặc đầu tù', note: 'Gắp giấy lọc, vật mỏng dễ rách.' },
      { name: 'Kẹp nhựa hoặc PTFE', note: 'Không phản ứng với axit và không làm xước vật mềm.' },
    ],
    alternatives: [
      'Dùng thìa xúc hóa chất để xúc chất rắn khi không cần gắp.',
      'Dùng kẹp gắp chén nung cho vật nặng và nóng thay cho kẹp nhỏ.',
    ],
    cautions: [
      'Không dùng kẹp thép với dung dịch axit mạnh hoặc chất ăn mòn, vì kẹp bị ăn mòn và nhiễm bẩn mẫu.',
      'Không dùng kẹp nhỏ gắp vật nóng đỏ hoặc nặng, vì kẹp trượt làm rơi vật.',
      'Không dùng kẹp chung cho mẫu sinh học khác nhau mà chưa khử trùng, vì lây nhiễm chéo.',
      'Không kẹp đầu nhọn quá mạnh, vì làm cong đầu kẹp và không khép chặt.',
    ],
    tips: [
      'Giữ đầu kẹp khép lại khi cất để tránh cong và làm hại đầu nhọn.',
    ],
    specs: [
      { label: 'Chiều dài thường gặp', value: '100 mm đến 200 mm' },
      { label: 'Vật liệu', value: 'Thép không gỉ, nhựa hoặc PTFE' },
    ],
    pairsWith: [
      { id: 'petri-dish', why: 'Gắp mẫu hay đĩa giấy đặt lên mặt thạch.' },
      { id: 'filter-paper', why: 'Gắp giấy lọc ra khỏi hộp mà không để dấu tay.' },
      { id: 'microscope-slide', why: 'Gắp lam kính và lamen khi làm tiêu bản.' },
      { id: 'lab-gloves', why: 'Đeo găng khi gắp hóa chất, vì kẹp không thay thế được găng.' },
    ],
  },
  'test-tube-brush': {
    summary:
      'Chổi lông cứng gắn trên cán dây thép xoắn, có đầu lông tròn. Dùng để cọ rửa bên trong ống nghiệm, bình và các dụng cụ thủy tinh hình ống.',
    uses: [
      'Cọ sạch cặn bám trong ống nghiệm sau thí nghiệm.',
      'Rửa bình tam giác, cốc, ống đong và các dụng cụ có miệng hẹp.',
      'Cọ chất bẩn cứng đầu cùng với chất tẩy hoặc xà phòng loãng.',
    ],
    howTo: [
      'Đổ hết hóa chất, tráng sơ bằng nước để loại bỏ phần lớn chất còn lại.',
      'Cho một ít nước xà phòng hoặc chất tẩy rửa phòng thí nghiệm vào dụng cụ.',
      'Đưa chổi vào, xoay và đẩy lên xuống để cọ đều thành và đáy.',
      'Tráng sạch nhiều lần bằng nước máy rồi tráng lại bằng nước cất.',
      'Úp dụng cụ trên giá phơi để ráo, rửa chổi sau khi dùng và treo cho khô.',
    ],
    variants: [
      { name: 'Chổi đầu lông tròn', note: 'Đầu lông xếp tròn, phổ biến cho ống nghiệm và bình hình trụ.' },
      { name: 'Chổi có lông đầu', note: 'Có túm lông ở đầu, cọ được đáy tròn của ống nghiệm.' },
      { name: 'Chổi lông nylon và lông tổng hợp', note: 'Bền, chịu hóa chất tốt hơn lông tự nhiên.' },
      { name: 'Các cỡ đường kính', note: 'Chọn chổi vừa với đường kính trong dụng cụ để cọ được thành.' },
    ],
    alternatives: [
      'Dùng cát hoặc hạt xốp nhỏ cùng nước và lắc mạnh khi không có chổi, nhưng có thể làm xước thủy tinh.',
      'Ngâm dụng cụ trong dung dịch tẩy rửa phòng thí nghiệm khi cặn khó cọ.',
    ],
    cautions: [
      'Không cọ mạnh đầu dây thép vào đáy ống mỏng, vì dây lòi ra làm xước hoặc đâm thủng đáy.',
      'Không cọ khi trong ống còn axit hoặc kiềm đặc, vì hóa chất bắn ra; tráng loãng trước.',
      'Không dùng chổi cũ lòi dây thép, vì làm xước thủy tinh và có thể gây thương tích.',
      'Không dùng chung chổi cho dụng cụ nuôi cấy vi sinh và dụng cụ hóa học, vì nhiễm chéo.',
    ],
    tips: [
      'Cọ ngay sau khi làm thí nghiệm khi cặn còn ướt sẽ dễ hơn nhiều so với để khô cứng.',
    ],
    specs: [
      { label: 'Vật liệu', value: 'Lông nylon trên cán thép không gỉ' },
      { label: 'Chiều dài thường gặp', value: '200 mm đến 300 mm' },
    ],
    pairsWith: [
      { id: 'test-tube', why: 'Dụng cụ chính cần cọ rửa bên trong.' },
      { id: 'erlenmeyer', why: 'Cọ rửa thành và đáy bình tam giác.' },
      { id: 'beaker', why: 'Cọ cặn bám trong cốc.' },
      { id: 'test-tube-rack', why: 'Úp ống để ráo sau khi rửa.' },
      { id: 'lab-gloves', why: 'Bảo vệ tay khỏi chất tẩy và hóa chất dư.' },
    ],
  },
};
