import type { SetupText } from '../types.ts';

/** Text of each setup, by id. `notes` follow the order of diagram.notes; `links` are keyed by index in diagram.links. */
export const setups: Record<string, SetupText> = {
  'simple-distillation': {
    purpose: 'Tách chất lỏng khỏi chất tan không bay hơi, hoặc tách hai chất lỏng có nhiệt độ sôi cách nhau trên khoảng 25 °C.',
    principle: 'Đun hỗn hợp tới sôi; hơi của cấu tử dễ bay hơi đi lên đầu cất, gặp thành lạnh của sinh hàn thì ngưng tụ và chảy xuống bình hứng. Nhiệt kế đặt ngang nhánh ra đo nhiệt độ của hơi đang đi sang sinh hàn, tức nhiệt độ sôi của phần đang cất.',
    assembly: [
      'Đặt giá sắt, bàn nâng và bếp bọc; cho hỗn hợp và vài viên đá bọt vào bình cầu rồi kẹp cổ bình vào giá.',
      'Lắp đầu cất vào cổ bình, xoay nhẹ cho khớp nhám ăn đều; lắp ống nối nhiệt kế và nhiệt kế sao cho bầu nằm ngang nhánh ra.',
      'Nối sinh hàn vào nhánh bên của đầu cất, đỡ sinh hàn bằng kẹp thứ hai trước khi buông tay.',
      'Lắp ống nối cong và bình hứng; cài kẹp khớp nhám ở các khớp nằm nghiêng.',
      'Nối ống nước: vào ở nhánh thấp, ra ở nhánh cao; mở nước chảy nhẹ và kiểm tra rò rỉ.',
      'Kiểm tra lần cuối: hệ phải thông với khí quyển qua nhánh của ống nối cong.',
    ],
    procedure: [
      'Mở nước làm mát trước, sau đó mới bật bếp và tăng nhiệt từ từ.',
      'Giữ tốc độ cất khoảng 1–2 giọt mỗi giây; ghi nhiệt độ khi giọt đầu tiên rơi xuống bình hứng.',
      'Đổi bình hứng khi nhiệt độ thay đổi rõ rệt để tách riêng từng phân đoạn.',
      'Dừng đun khi trong bình cất còn một ít chất lỏng; không cất đến khô.',
      'Hạ bàn nâng để rút nguồn nhiệt, để nguội rồi mới tắt nước và tháo theo thứ tự ngược lại.',
    ],
    variations: [
      {
        name: 'Chưng cất phân đoạn',
        note: 'Chèn cột Vigreux giữa bình cất và đầu cất khi hai nhiệt độ sôi gần nhau.',
      },
      {
        name: 'Chưng cất chân không',
        note: 'Nối nhánh của ống nối cong với bơm qua bình bẫy để hạ nhiệt độ sôi của chất dễ phân hủy.',
      },
      {
        name: 'Kiểu phổ thông',
        note: 'Bình cầu có nhánh, nút cao su giữ nhiệt kế, đun qua lưới thép bằng đèn cồn; chỉ dùng cho dung dịch nước.',
      },
    ],
    cautions: [
      'Hệ không bao giờ được kín hoàn toàn: áp suất tăng khi đun sẽ làm bật khớp hoặc vỡ bình.',
      'Dung môi dễ cháy không được đun bằng lửa trần; dùng bếp bọc, bếp điện kín hoặc bể cách thủy.',
      'Cho đá bọt trước khi đun; thả vào chất lỏng đang nóng sẽ gây sôi trào đột ngột.',
      'Không cất đến khô: cặn khô quá nhiệt có thể phân hủy mạnh, đặc biệt với ete đã để lâu có peroxit.',
    ],
    mistakes: [
      'Đặt bầu nhiệt kế quá cao hoặc quá thấp so với nhánh ra nên đọc sai nhiệt độ sôi.',
      'Nối ngược chiều nước làm áo sinh hàn không đầy, hơi thoát ra ngoài.',
      'Chỉ kẹp bình cất mà không đỡ sinh hàn, khớp nhám bị bẻ và nứt.',
    ],
    roles: {
      stand: 'Giữ bình cất; đế nằm dưới tải để hệ không lật.',
      jack: 'Hạ xuống là rút được nguồn nhiệt ngay.',
      mantle: 'Gia nhiệt đều, không có lửa trần.',
      flask: 'Bình cất: chứa hỗn hợp, không quá 2/3 thể tích, có đá bọt.',
      head: 'Chia dòng hơi sang sinh hàn và giữ nhiệt kế.',
      tadapter: 'Giữ kín quanh thân nhiệt kế.',
      thermo: 'Bầu nằm ngang nhánh ra của đầu cất.',
      cond: 'Ngưng tụ hơi; nước vào đầu thấp, ra đầu cao.',
      recv: 'Dẫn dịch cất xuống bình hứng; nhánh bên để hở.',
      pot: 'Bình hứng dịch cất.',
    },
    notes: ['Nước lạnh vào', 'Nước ra', 'Nhánh để hở'],
    links: {
      '0': 'Kẹp ở cổ bình, không kẹp vào bầu.',
      '1': 'Kẹp lỏng tay ở giữa áo nước.',
      '3': 'Từ vòi nước.',
      '4': 'Về bồn rửa.',
    },
  },
  'fractional-distillation': {
    purpose: 'Tách các chất lỏng có nhiệt độ sôi gần nhau, cách nhau dưới khoảng 25 °C.',
    principle: 'Trong cột phân đoạn, hơi đi lên ngưng tụ rồi bay hơi lại nhiều lần trên các gai thủy tinh. Mỗi lần như vậy tương đương một lần chưng cất đơn, nên hơi lên tới đỉnh cột giàu cấu tử dễ bay hơi hơn hẳn.',
    assembly: [
      'Lắp như chưng cất đơn nhưng chèn cột Vigreux giữa bình cất và đầu cất.',
      'Kẹp thêm một kẹp ở phần khớp trên của cột để cột thẳng đứng và không đè lên cổ bình.',
      'Có thể quấn bông thủy tinh hoặc giấy nhôm quanh cột để giảm mất nhiệt khi cất chất sôi cao.',
      'Nối nước làm mát và kiểm tra hệ còn thông với khí quyển.',
    ],
    procedure: [
      'Đun chậm để vòng hơi ngưng tụ leo dần lên cột; nếu leo quá nhanh thì giảm nhiệt.',
      'Giữ tốc độ cất khoảng 1 giọt mỗi 2–3 giây; cất càng chậm thì tách càng tốt.',
      'Hứng riêng từng phân đoạn theo khoảng nhiệt độ: đầu, chính, cuối.',
      'Khi nhiệt độ tụt xuống dù vẫn đun nghĩa là một cấu tử đã hết; đổi bình hứng trước khi tăng nhiệt.',
    ],
    variations: [
      {
        name: 'Cột nhồi',
        note: 'Cột thẳng nhồi vòng thủy tinh hoặc bi thủy tinh cho hiệu quả tách cao hơn Vigreux nhưng giữ lại nhiều chất lỏng.',
      },
      { name: 'Đầu cất hồi lưu', note: 'Đầu cất có van chỉnh tỉ lệ hồi lưu dùng khi cần độ tinh khiết cao.' },
    ],
    cautions: [
      'Đun quá mạnh làm cột ngập lỏng, mất hoàn toàn tác dụng phân đoạn.',
      'Hệ cao và nặng ở trên: luôn dùng hai giá, kẹp cả bình cất lẫn cột.',
      'Các lưu ý của chưng cất đơn vẫn giữ nguyên: không kín, không lửa trần với dung môi cháy, không cất khô.',
    ],
    mistakes: [
      'Cất quá nhanh để tiết kiệm thời gian, kết quả không khác gì chưng cất đơn.',
      'Không ghi nhiệt độ theo thể tích dịch cất nên không biết điểm chuyển phân đoạn.',
    ],
    roles: {
      stand: 'Giữ bình cất và cột.',
      mantle: 'Gia nhiệt đều và chậm.',
      flask: 'Bình cất chứa hỗn hợp và đá bọt.',
      column: 'Cột phân đoạn: nơi hơi ngưng tụ và bay hơi lại nhiều lần.',
      head: 'Chia dòng hơi sang sinh hàn.',
      tadapter: 'Giữ nhiệt kế.',
      thermo: 'Đo nhiệt độ hơi ở đỉnh cột.',
      cond: 'Ngưng tụ hơi.',
      recv: 'Dẫn dịch cất; nhánh bên để hở.',
      pot: 'Bình hứng từng phân đoạn.',
    },
    notes: ['Nước lạnh vào', 'Nước ra'],
    links: { '1': 'Giữ cột thẳng đứng.' },
  },
  reflux: {
    purpose: 'Đun phản ứng ở nhiệt độ sôi của dung môi trong thời gian dài mà không mất dung môi.',
    principle: 'Hơi dung môi bay lên gặp sinh hàn đặt thẳng đứng thì ngưng tụ và chảy ngược về bình. Nhiệt độ phản ứng được giữ đúng bằng nhiệt độ sôi của dung môi, còn thể tích hỗn hợp gần như không đổi.',
    assembly: [
      'Cho chất phản ứng, dung môi và đá bọt (hoặc cá từ) vào bình cầu, kẹp cổ bình vào giá.',
      'Bôi một lớp mỡ rất mỏng lên khớp, lắp sinh hàn thẳng đứng vào cổ bình và kẹp nhẹ ở thân áo nước.',
      'Nối nước vào nhánh dưới, ra nhánh trên; mở nước chảy đều trước khi đun.',
      'Nâng bếp bọc lên ôm đáy bình bằng bàn nâng.',
    ],
    procedure: [
      'Tăng nhiệt đến khi dung môi sôi đều và vòng ngưng tụ nằm trong một phần ba dưới của sinh hàn.',
      'Duy trì trong thời gian phản ứng; kiểm tra dòng nước làm mát định kỳ.',
      'Kết thúc: hạ bàn nâng, để nguội đến khi hết hồi lưu rồi mới tắt nước và tháo sinh hàn.',
    ],
    variations: [
      {
        name: 'Chống ẩm',
        note: 'Lắp ống làm khô chứa CaCl₂ lên đầu sinh hàn khi phản ứng nhạy với hơi nước; hệ vẫn thông khí qua ống này.',
      },
      { name: 'Vừa hồi lưu vừa nhỏ giọt', note: 'Dùng bình ba cổ hoặc khớp nối Claisen để lắp thêm phễu nhỏ giọt.' },
      { name: 'Khuấy từ', note: 'Thay bếp bọc bằng bếp khuấy từ và bể dầu, thả cá từ thay cho đá bọt.' },
    ],
    cautions: [
      'Không bao giờ đậy nút đầu trên của sinh hàn: hệ kín khi đun sẽ nổ.',
      'Nếu vòng ngưng tụ lên quá nửa sinh hàn thì đang đun quá mạnh hoặc nước làm mát quá yếu.',
      'Ống nước tuột khỏi nhánh sẽ làm ngập bếp điện; buộc ống bằng dây rút hoặc kẹp ống.',
    ],
    mistakes: [
      'Dùng sinh hàn thẳng Liebig cho dung môi sôi thấp nên hơi thoát ra ngoài.',
      'Quên đá bọt rồi thả vào khi dung dịch đã nóng.',
    ],
    roles: {
      stand: 'Giữ bình và sinh hàn trên cùng một trục.',
      jack: 'Hạ xuống để ngắt nhiệt nhanh.',
      mantle: 'Nguồn nhiệt không lửa.',
      flask: 'Bình phản ứng, chứa không quá nửa thể tích.',
      cond: 'Sinh hàn bầu đặt đứng: diện tích ngưng tụ lớn, lỏng chảy về bình.',
    },
    notes: ['Nước lạnh vào', 'Nước ra', 'Đầu trên để hở'],
    links: { '1': 'Chỉ giữ thẳng, không siết chặt.' },
  },
  'soxhlet-extraction': {
    purpose: 'Chiết kiệt một chất ít tan ra khỏi mẫu rắn bằng một lượng dung môi nhỏ, dùng đi dùng lại nhiều lần.',
    principle: 'Dung môi sôi trong bình cầu, hơi đi theo ống dẫn bên lên sinh hàn, ngưng tụ và nhỏ xuống ngâm mẫu trong túi lọc. Khi buồng chiết đầy tới đỉnh ống xi-phông, toàn bộ dịch chiết tự rút về bình cầu và chu kỳ lặp lại với dung môi sạch.',
    assembly: [
      'Nghiền mẫu khô, gói trong túi giấy lọc (hoặc ống xenlulozơ) và đặt vào buồng chiết, đỉnh túi thấp hơn đỉnh xi-phông.',
      'Cho dung môi vào bình cầu khoảng 1,5–2 lần thể tích buồng chiết, thêm đá bọt.',
      'Lắp lần lượt bình cầu, bộ chiết, sinh hàn; kẹp ở cổ bình, ở khớp trên của bộ chiết và ở thân sinh hàn.',
      'Nối nước làm mát vào nhánh dưới, ra nhánh trên.',
    ],
    procedure: [
      'Đun để dung môi sôi đều; theo dõi chu kỳ đầy và rút của xi-phông.',
      'Chiết tới khi dung môi trong buồng chiết không còn màu hoặc đủ số chu kỳ quy định.',
      'Ngừng đun ngay sau một lần xi-phông rút để phần lớn dịch chiết nằm trong bình cầu.',
      'Để nguội, tháo ra và thu hồi dung môi bằng chưng cất hoặc cô quay.',
    ],
    variations: [
      {
        name: 'Chiết ngâm',
        note: 'Ngâm mẫu trong dung môi rồi lọc: đơn giản hơn nhưng tốn dung môi và không chiết kiệt.',
      },
      { name: 'Chiết hồi lưu', note: 'Đun hồi lưu mẫu trực tiếp trong dung môi; nhanh nhưng phải lọc nóng sau đó.' },
    ],
    cautions: [
      'Hệ rất cao và nặng phía trên: dùng giá chắc, kẹp ít nhất ba điểm, đặt trong tủ hút.',
      'Dung môi chiết thường dễ cháy (hexan, etanol, ete): tuyệt đối không dùng lửa trần.',
      'Không để bình cầu cạn dung môi: lượng dung môi phải lớn hơn thể tích một lần xi-phông rút.',
    ],
    mistakes: [
      'Túi mẫu cao hơn đỉnh xi-phông nên phần trên không được ngâm.',
      'Mẫu còn ẩm làm dung môi không thấm và nước lẫn vào dịch chiết.',
    ],
    roles: {
      stand: 'Giá cao giữ cả ba tầng.',
      mantle: 'Đun sôi dung môi.',
      flask: 'Chứa dung môi; chất chiết được tích lại ở đây.',
      sox: 'Buồng chiết chứa túi mẫu, có ống dẫn hơi và ống xi-phông.',
      cond: 'Ngưng tụ hơi dung môi nhỏ xuống mẫu.',
    },
    notes: ['Nước lạnh vào', 'Nước ra', 'Túi giấy lọc chứa mẫu', 'Ống xi-phông'],
  },
  'vacuum-filtration': {
    purpose: 'Lọc nhanh và thu chất rắn khô ráo, ví dụ tinh thể sau khi kết tinh lại.',
    principle: 'Bơm hút tạo áp suất thấp trong bình lọc; chênh lệch với áp suất khí quyển ép dung dịch qua giấy lọc nhanh hơn nhiều so với lọc bằng trọng lực và rút gần hết dung môi khỏi bánh lọc.',
    assembly: [
      'Kẹp cổ bình lọc vào giá hoặc đặt ở chỗ vững: bình nhẹ, cao, dễ đổ khi gắn ống.',
      'Gắn phễu Büchner qua nút cao su vào cổ bình cho kín.',
      'Nối nhánh bình với bơm bằng ống chân không; nếu dùng bơm tia nước thì lắp thêm một bình bẫy ở giữa.',
      'Đặt giấy lọc nhỏ hơn đáy phễu một chút nhưng phủ kín mọi lỗ.',
    ],
    procedure: [
      'Thấm ướt giấy lọc bằng chính dung môi của mẫu, bật bơm để giấy hút sát đáy phễu.',
      'Rót hỗn hợp vào giữa giấy lọc, theo đũa thủy tinh, không để tràn mép giấy.',
      'Rửa bánh lọc bằng một ít dung môi lạnh; tiếp tục hút vài phút cho ráo.',
      'Rút ống khỏi nhánh bình để phá chân không, sau đó mới tắt bơm.',
    ],
    variations: [
      { name: 'Phễu Hirsch', note: 'Phễu nhỏ thành nghiêng cho lượng chất rắn dưới vài gam.' },
      {
        name: 'Phễu thủy tinh xốp',
        note: 'Không cần giấy lọc, dùng khi dung dịch ăn mòn giấy hoặc cần cân trực tiếp.',
      },
      {
        name: 'Có bình bẫy',
        note: 'Bình lọc thứ hai đặt giữa bình lọc và bơm để chặn dịch lọc hoặc nước trào ngược.',
      },
    ],
    cautions: [
      'Chỉ dùng bình lọc thành dày; bình tam giác thường có thể vỡ sập dưới chân không.',
      'Tắt bơm tia nước khi hệ còn chân không sẽ kéo nước ngược vào dịch lọc.',
      'Không lọc hút dung dịch nóng của dung môi sôi thấp: dung môi sôi bùng dưới áp suất thấp.',
    ],
    mistakes: [
      'Giấy lọc to hơn đáy phễu, mép giấy gập lên làm chất rắn lọt qua.',
      'Rót trước khi bật bơm nên chất rắn chui xuống dưới giấy.',
    ],
    roles: {
      flask: 'Bình thành dày chịu chân không, hứng dịch lọc.',
      stopper: 'Nút cao su có lỗ (hoặc đệm côn) làm kín quanh cuống phễu.',
      funnel: 'Phễu sứ đáy phẳng đục lỗ, lót giấy lọc tròn.',
      pump: 'Bơm màng hoặc bơm tia nước.',
    },
    notes: ['Giấy lọc phủ kín mọi lỗ', 'Rút ống trước, tắt bơm sau'],
    links: { '0': 'Ống chân không thành dày, không bị bẹp.' },
  },
  'gravity-filtration': {
    purpose: 'Tách chất rắn không tan khỏi chất lỏng khi cần lấy phần dịch lọc trong.',
    principle: 'Chất lỏng chảy qua các lỗ nhỏ của giấy lọc nhờ trọng lực, hạt rắn lớn hơn lỗ bị giữ lại. Cuống phễu chạm thành cốc tạo một cột chất lỏng liên tục kéo dịch lọc xuống nhanh hơn.',
    assembly: [
      'Gấp đôi giấy lọc hai lần, mở thành hình nón, đặt vào phễu; mép giấy thấp hơn mép phễu khoảng 5–10 mm.',
      'Thấm ướt giấy bằng nước cất, ấn nhẹ cho giấy áp sát thành phễu và không còn bọt khí.',
      'Đặt phễu lên vòng đỡ; hạ vòng sao cho cuống phễu chạm thành trong của cốc hứng.',
    ],
    procedure: [
      'Để hỗn hợp lắng, rót phần nước trong trước rồi mới chuyển phần cặn.',
      'Rót dọc theo đũa thủy tinh vào phía giấy dày ba lớp; mức lỏng luôn thấp hơn mép giấy.',
      'Tráng cốc bằng tia nước từ bình tia và chuyển hết cặn sang phễu.',
      'Rửa cặn trên giấy vài lần bằng lượng nhỏ nước cất nếu cần thu chất rắn sạch.',
    ],
    variations: [
      { name: 'Giấy gấp nếp', note: 'Gấp kiểu quạt để tăng diện tích lọc, dùng khi chỉ cần lấy dịch lọc.' },
      { name: 'Lọc nóng', note: 'Dùng phễu cuống ngắn đã hâm nóng để chất tan không kết tinh trong cuống phễu.' },
      { name: 'Gạn', note: 'Chỉ rót phần lỏng phía trên khi cặn nặng và lắng nhanh, không cần phễu.' },
    ],
    cautions: [
      'Rót quá mép giấy thì chất lỏng chưa lọc chảy thẳng xuống theo khe giữa giấy và phễu.',
      'Không dùng đũa khuấy trong phễu: giấy ướt rất dễ rách.',
    ],
    mistakes: [
      'Cuống phễu treo lơ lửng giữa cốc làm dịch lọc bắn tung tóe và chảy chậm.',
      'Giấy khô không áp sát phễu, bọt khí chặn dòng chảy.',
    ],
    roles: {
      stand: 'Giữ vòng đỡ ở độ cao phù hợp.',
      beaker: 'Cốc hứng dịch lọc; cuống phễu chạm thành cốc.',
      funnel: 'Phễu lót giấy lọc gấp tư, mép giấy thấp hơn mép phễu.',
      rod: 'Dẫn dòng chất lỏng, đầu đũa tựa vào chỗ giấy dày ba lớp.',
      beaker2: 'Cốc chứa hỗn hợp cần lọc, rót theo đũa.',
    },
    notes: ['Mức lỏng thấp hơn mép giấy 5 mm'],
  },
  'liquid-extraction': {
    purpose: 'Chuyển một chất từ dung dịch nước sang dung môi hữu cơ (hoặc ngược lại) rồi tách hai lớp.',
    principle: 'Hai dung môi không trộn lẫn tách thành hai lớp theo khối lượng riêng. Chất tan phân bố giữa hai lớp theo độ tan tương đối, nên lắc rồi tách lớp nhiều lần với lượng dung môi nhỏ sẽ lấy được gần hết chất.',
    assembly: [
      'Kiểm tra khóa: bôi mỡ mỏng (khóa thủy tinh) hoặc siết vừa tay (khóa PTFE), thử bằng nước xem có rỉ không.',
      'Đặt phễu lên vòng đỡ, khóa đóng, bình hứng ở dưới.',
    ],
    procedure: [
      'Rót dung dịch và dung môi chiết vào, tổng thể tích không quá 2/3 phễu; đậy nút.',
      'Cầm phễu bằng hai tay, một tay giữ nút, chúc cuống phễu lên trên và ra xa người rồi mở khóa xả khí.',
      'Lắc nhẹ vài giây rồi xả khí; lặp lại đến khi không còn tiếng xì.',
      'Đặt lại lên vòng đỡ, mở nút và chờ hai lớp tách rõ.',
      'Xả lớp dưới qua khóa vào bình hứng, giảm tốc độ khi mặt phân cách tới gần khóa; rót lớp trên qua miệng phễu.',
      'Giữ lại cả hai lớp cho đến khi chắc chắn đã lấy đúng lớp chứa sản phẩm.',
    ],
    variations: [
      {
        name: 'Chiết nhiều lần',
        note: 'Ba lần chiết với 1/3 lượng dung môi lấy được nhiều chất hơn một lần với toàn bộ lượng dung môi.',
      },
      {
        name: 'Rửa',
        note: 'Cùng thao tác, dùng để loại axit, bazơ hoặc muối khỏi lớp hữu cơ bằng nước hay dung dịch NaHCO₃.',
      },
      {
        name: 'Phá nhũ',
        note: 'Thêm dung dịch NaCl bão hòa, khuấy nhẹ bằng đũa hoặc để yên lâu hơn khi hai lớp không tách.',
      },
    ],
    cautions: [
      'Lắc mà không xả khí làm áp suất hơi dung môi đẩy bật nút và bắn hóa chất, nhất là với ete hoặc khi rửa bằng NaHCO₃.',
      'Xả khi còn đậy nút thì chất lỏng không chảy hoặc chảy giật do chân không phía trên.',
      'Không chĩa cuống phễu vào người khác khi xả khí.',
    ],
    mistakes: [
      'Nhầm lớp: dung môi clo hóa (CH₂Cl₂, CHCl₃) nặng hơn nước nên nằm dưới.',
      'Đổ bỏ một lớp quá sớm rồi phát hiện sản phẩm nằm trong đó.',
    ],
    roles: {
      stand: 'Giữ vòng đỡ.',
      flask: 'Hứng lớp dưới.',
      funnel: 'Phễu chiết: hai lớp lỏng tách nhau, xả lớp dưới qua khóa.',
    },
    notes: ['Lớp nhẹ (thường là hữu cơ)', 'Lớp nặng (thường là nước)', 'Mở nút trước khi xả'],
  },
  titration: {
    purpose: 'Xác định nồng độ một dung dịch bằng cách cho phản ứng vừa đủ với dung dịch chuẩn đã biết nồng độ.',
    principle: 'Nhỏ dần dung dịch chuẩn từ buret vào một thể tích chính xác dung dịch cần định lượng cho tới điểm tương đương, nhận biết bằng sự đổi màu của chất chỉ thị. Từ thể tích đã dùng và phương trình phản ứng tính ra nồng độ.',
    assembly: [
      'Tráng buret hai lần bằng chính dung dịch chuẩn, kẹp thẳng đứng trên giá.',
      'Nạp dung dịch chuẩn qua phễu nhỏ tới trên vạch 0, bỏ phễu ra, mở khóa đuổi hết bọt khí ở đầu buret rồi chỉnh về vạch 0 hoặc ghi thể tích đầu.',
      'Hút chính xác dung dịch cần chuẩn độ bằng pipet bầu vào bình tam giác, thêm 2–3 giọt chỉ thị.',
      'Đặt bình dưới buret trên nền trắng, đầu buret thấp hơn miệng bình một chút.',
    ],
    procedure: [
      'Chuẩn độ thô một lần để biết khoảng thể tích tương đương.',
      'Chuẩn độ chính xác: nhỏ nhanh tới cách điểm cuối khoảng 1–2 mL rồi nhỏ từng giọt, lắc xoay liên tục.',
      'Gần điểm cuối, tráng thành bình bằng một ít nước cất và nhỏ nửa giọt bằng cách chạm đầu buret vào thành bình.',
      'Dừng khi màu chỉ thị đổi và bền trong khoảng 30 giây; đọc thể tích ở đáy mặt khum.',
      'Lặp lại đến khi có ít nhất hai kết quả lệch nhau không quá 0,10 mL rồi lấy trung bình.',
    ],
    variations: [
      {
        name: 'Axit – bazơ',
        note: 'Chỉ thị phenolphtalein (không màu → hồng) hoặc metyl da cam tùy cặp axit – bazơ.',
      },
      { name: 'Oxi hóa – khử', note: 'KMnO₄ tự là chỉ thị; dung dịch này đậm màu nên đọc ở mép trên mặt khum.' },
      {
        name: 'Chuẩn độ điện thế',
        note: 'Thay chỉ thị bằng máy đo pH và vẽ đường cong chuẩn độ để tìm điểm tương đương.',
      },
    ],
    cautions: [
      'Bọt khí ở đầu buret làm sai thể tích; phải đuổi hết trước khi ghi số đầu.',
      'Bỏ phễu khỏi miệng buret trước khi chuẩn độ: giọt đọng trên phễu rơi xuống làm sai kết quả.',
      'Dung dịch kiềm để lâu làm kẹt khóa thủy tinh; rửa buret ngay sau khi dùng.',
    ],
    mistakes: [
      'Tráng bình tam giác bằng dung dịch cần chuẩn độ, làm tăng lượng chất trong bình.',
      'Đọc mặt khum từ trên xuống hoặc từ dưới lên nên bị sai số thị sai.',
      'Nhỏ quá nhanh gần điểm cuối và vượt quá điểm tương đương.',
    ],
    roles: {
      stand: 'Giữ buret thẳng đứng.',
      flask: 'Chứa dung dịch cần chuẩn độ và chất chỉ thị; dễ lắc xoay.',
      burette: 'Chứa dung dịch chuẩn, đọc thể tích tới 0,01–0,05 mL.',
    },
    notes: ['Đọc ngang tầm mắt, đáy mặt khum', 'Tay trái mở khóa, tay phải lắc bình', 'Lót giấy trắng để thấy rõ màu'],
    links: { '0': 'Kẹp buret giữ ống thẳng đứng.' },
  },
  'standard-solution': {
    purpose: 'Pha một dung dịch có nồng độ biết chính xác từ chất rắn tinh khiết.',
    principle: 'Nồng độ chỉ chính xác khi cả lượng chất lẫn thể tích cuối đều chính xác: cân chất rắn trên cân phân tích, chuyển định lượng (không mất giọt nào) vào bình định mức, rồi thêm dung môi tới đúng vạch.',
    assembly: [
      'Chuẩn bị bình định mức sạch (không cần khô), cốc, đũa, phễu, bình tia chứa nước cất.',
      'Tính khối lượng chất cần cân từ nồng độ, thể tích bình và khối lượng mol.',
    ],
    procedure: [
      'Trừ bì mặt kính đồng hồ, cân chất rắn và ghi khối lượng thực tế.',
      'Chuyển chất rắn vào cốc, tráng mặt kính bằng bình tia, hòa tan trong lượng nước ít hơn nửa thể tích bình.',
      'Rót dung dịch qua phễu vào bình định mức theo đũa thủy tinh.',
      'Tráng cốc, đũa và phễu ít nhất ba lần, đổ hết nước tráng vào bình.',
      'Thêm nước tới cách vạch khoảng 1 cm, để về nhiệt độ phòng, rồi dùng ống nhỏ giọt thêm tới khi đáy mặt khum chạm vạch.',
      'Đậy nút, giữ nút bằng ngón tay và lật ngược bình 10–15 lần để trộn đều; dán nhãn.',
    ],
    variations: [
      {
        name: 'Pha loãng từ dung dịch gốc',
        note: 'Hút thể tích chính xác bằng pipet bầu vào bình định mức rồi thêm nước tới vạch.',
      },
      { name: 'Pha axit đặc', note: 'Cho sẵn nước vào bình, rót axit vào nước từ từ, để nguội rồi mới định mức.' },
      {
        name: 'Chất không phải chất gốc',
        note: 'NaOH, KMnO₄ hút ẩm hoặc không bền: pha gần đúng rồi chuẩn độ lại bằng chất gốc.',
      },
    ],
    cautions: [
      'Không bao giờ đổ nước vào axit đặc; luôn rót axit vào nước.',
      'Không đun nóng hay sấy bình định mức: thủy tinh giãn nở làm sai thể tích.',
      'Định mức khi dung dịch còn ấm sẽ thiếu thể tích sau khi nguội.',
    ],
    mistakes: [
      'Thêm quá vạch rồi hút bớt ra: nồng độ đã sai, phải pha lại.',
      'Không lật ngược bình đủ số lần, dung dịch ở cổ bình loãng hơn ở đáy.',
      'Bảo quản lâu dài trong bình định mức thay vì chuyển sang lọ đựng hóa chất.',
    ],
    roles: {
      balance: 'Cân chính xác lượng chất rắn.',
      glass: 'Đựng chất rắn khi cân.',
      beaker: 'Hòa tan chất rắn trong một phần dung môi.',
      rod: 'Khuấy tan và dẫn dòng khi rót.',
      vflask: 'Bình định mức: thể tích đúng khi mặt khum chạm vạch.',
      funnel: 'Chuyển dung dịch vào cổ bình hẹp.',
      wash: 'Tráng cốc, đũa, phễu và thêm nước.',
      dropper: 'Thêm từng giọt cuối cùng tới vạch.',
      done: 'Dung dịch đã định mức, đậy nút và lắc đều.',
    },
    notes: ['1 · Cân', '2 · Hòa tan', '3 · Chuyển, tráng', '4 · Thêm tới vạch', '5 · Lắc đều'],
  },
  'gas-over-water': {
    purpose: 'Điều chế một khí ít tan trong nước (H₂, O₂, CO₂ lượng nhỏ) từ chất rắn và dung dịch, thu bằng cách đẩy nước.',
    principle: 'Dung dịch rót qua phễu dài xuống phản ứng với chất rắn trong bình có nhánh. Khí sinh ra theo nhánh và ống dẫn vào bình úp ngược đầy nước, đẩy nước ra ngoài. Cuống phễu ngập trong chất lỏng tạo một nút thủy lực: khí không thoát ngược lên phễu.',
    assembly: [
      'Cho chất rắn (kẽm hạt, MnO₂, đá vôi) vào bình có nhánh trước, đậy nút có gắn phễu dài sao cho cuống gần chạm đáy.',
      'Nối nhánh bình với ống dẫn khí bằng một đoạn ống cao su ngắn.',
      'Đổ nước vào chậu; nhúng đầy nước bình thu khí, úp ngược trong chậu sao cho không còn bọt khí.',
      'Kiểm tra độ kín: rót một ít nước qua phễu cho ngập cuống, mực nước trong phễu phải đứng yên.',
    ],
    procedure: [
      'Rót từ từ dung dịch (HCl loãng, H₂O₂) qua phễu dài cho ngập cuống phễu.',
      'Bỏ qua bọt khí lúc đầu vì còn lẫn không khí trong bình; sau đó mới đưa đầu ống dẫn vào miệng bình thu.',
      'Khi nước trong bình bị đẩy hết, đậy miệng bình bằng tấm kính ngay dưới nước rồi lấy ra.',
      'Thu H₂ thì đặt bình úp miệng xuống; thu O₂, CO₂ thì dựng bình miệng lên.',
      'Kết thúc: rút ống dẫn khỏi chậu nước trước, rồi mới xử lý bình phản ứng.',
    ],
    variations: [
      {
        name: 'Đun chất rắn (KMnO₄, KClO₃)',
        note: 'Dùng ống nghiệm khô kẹp nằm ngang, miệng hơi chúc xuống, bông ở miệng ống; rút ống dẫn khỏi nước trước khi tắt đèn.',
      },
      {
        name: 'Đẩy không khí',
        note: 'Khí tan nhiều trong nước (NH₃, HCl, SO₂) phải thu bằng đẩy không khí: úp bình với khí nhẹ, ngửa bình với khí nặng.',
      },
      { name: 'Bình Kíp', note: 'Khi cần khí nhiều lần, đóng mở tùy ý: H₂, CO₂, H₂S từ chất rắn dạng cục.' },
      { name: 'Xi lanh khí', note: 'Nối ống dẫn vào xi lanh khí để đo thể tích khí theo thời gian.' },
    ],
    cautions: [
      'Hiđro lẫn không khí nổ mạnh: thử độ tinh khiết bằng ống nghiệm nhỏ trước khi đốt, không để lửa gần bình phản ứng.',
      'Khi có đun nóng, tắt đèn trước khi rút ống dẫn sẽ làm nước bị hút ngược vào ống nghiệm nóng và vỡ ống.',
      'Rót axit quá nhanh làm phản ứng sủi mạnh, dung dịch trào theo ống dẫn.',
    ],
    mistakes: [
      'Cuống phễu không ngập trong chất lỏng nên khí thoát hết ra phễu.',
      'Thu ngay những bọt khí đầu tiên nên khí lẫn nhiều không khí.',
    ],
    roles: {
      trough: 'Chậu nước để úp bình thu khí.',
      flask: 'Bình phản ứng: chất rắn ở đáy, khí ra theo nhánh.',
      stopper: 'Nút một lỗ giữ phễu dài.',
      thistle: 'Nạp thêm dung dịch; đầu cuống ngập dưới mặt chất lỏng.',
      tube: 'Ống dẫn khí, đầu cong ngược lên trong lòng bình thu.',
      jar: 'Bình thu khí úp ngược, ban đầu đầy nước.',
    },
    notes: ['Khí', 'Cuống phễu ngập trong chất lỏng'],
    links: { '0': 'Đoạn ống cao su nối nhánh bình với ống dẫn khí.' },
  },
  'gas-purification': {
    purpose: 'Loại tạp chất và hơi nước khỏi khí vừa điều chế trước khi thu.',
    principle: 'Khí sục qua từng bình rửa: bình đầu chứa dung dịch hấp thụ tạp chất nhưng không phản ứng với khí cần lấy, bình sau chứa chất hút ẩm. Trong mỗi bình, khí vào theo ống dài ngập trong chất lỏng và ra theo ống ngắn.',
    assembly: [
      'Lắp bình sinh khí như bộ điều chế khí thông thường.',
      'Rót dung dịch rửa và chất làm khô vào các bình rửa tới khoảng 1/3–1/2, đủ ngập đầu ống dài 2–3 cm.',
      'Nối theo đúng chiều: ống dài của mỗi bình là đường vào, ống ngắn là đường ra.',
      'Đưa đầu ống dẫn cuối cùng xuống gần đáy bình thu, che hờ miệng bình bằng bông.',
    ],
    procedure: [
      'Cho phản ứng xảy ra chậm để khí sủi thành từng bọt đếm được trong bình rửa.',
      'Thu khí tới khi đầy: thử ở miệng bình bằng phép thử đặc trưng của khí đó.',
      'Kết thúc: tháo ống nối giữa bình sinh khí và bình rửa đầu tiên trước, để chất lỏng không bị hút ngược.',
    ],
    variations: [
      {
        name: 'Làm khô bằng chất rắn',
        note: 'Dùng ống chữ U hoặc ống làm khô chứa CaCl₂, silica gel; NH₃ phải làm khô bằng CaO vì phản ứng với H₂SO₄ và CaCl₂.',
      },
      {
        name: 'Khí clo',
        note: 'MnO₂ với HCl đặc, rửa qua NaCl bão hòa rồi H₂SO₄ đặc, bông tẩm NaOH ở miệng bình; chỉ làm trong tủ hút.',
      },
      { name: 'Bình an toàn', note: 'Thêm một bình rỗng ngay sau bình sinh khí để chặn chất lỏng bị hút ngược.' },
    ],
    cautions: [
      'Nối ngược chiều bình rửa thì áp suất khí đẩy toàn bộ chất lỏng sang bình kế tiếp.',
      'H₂SO₄ đặc gây bỏng nặng: đeo kính, găng và không rót quá nửa bình.',
      'Khí độc (Cl₂, SO₂, H₂S, NO₂) chỉ điều chế trong tủ hút và phải có bước hấp thụ khí thừa.',
    ],
    mistakes: [
      'Chọn chất làm khô phản ứng với khí cần thu, ví dụ H₂SO₄ đặc với NH₃.',
      'Đặt bình làm khô trước bình rửa nên khí lại bị ẩm.',
    ],
    roles: {
      flask: 'Bình sinh khí.',
      stopper: 'Nút giữ phễu dài.',
      thistle: 'Nạp dung dịch axit.',
      wash1: 'Bình rửa: giữ lại tạp chất (ví dụ NaHCO₃ bão hòa giữ HCl khỏi CO₂).',
      wash2: 'Bình làm khô: H₂SO₄ đặc giữ hơi nước.',
      jar: 'Thu khí nặng hơn không khí bằng cách đẩy không khí, bình để ngửa.',
    },
    notes: ['Vào: ống dài', 'Ra: ống ngắn', 'Đầu ống sát đáy bình'],
    links: { '2': 'Đầu ống gần chạm đáy bình thu.' },
  },
  'heating-test-tube': {
    purpose: 'Đun nóng một lượng nhỏ chất lỏng để hòa tan, tăng tốc phản ứng hoặc quan sát hiện tượng.',
    principle: 'Ống nghiệm thành mỏng truyền nhiệt nhanh nên chất lỏng dễ sôi cục bộ và phụt ra. Giữ nghiêng, lắc nhẹ và đun ở phần trên của cột chất lỏng giúp nhiệt phân bố đều và hơi thoát ra êm.',
    assembly: [
      'Lau khô mặt ngoài ống nghiệm; nước đọng bên ngoài làm ống nứt khi gặp lửa.',
      'Luồn kẹp từ đáy ống lên, kẹp ở khoảng 1/3 chiều dài tính từ miệng ống.',
    ],
    procedure: [
      'Châm đèn cồn bằng que diêm hoặc bật lửa, không châm bằng đèn cồn khác.',
      'Hơ ống dọc theo chiều dài vài lần cho nóng đều rồi mới đun tập trung ở phần chất lỏng.',
      'Giữ ống nghiêng 45°, lắc nhẹ liên tục, miệng ống hướng về phía không có người.',
      'Đun xong đặt ống lên giá ống nghiệm; tắt đèn bằng cách chụp nắp.',
    ],
    variations: [
      {
        name: 'Đun cách thủy',
        note: 'Cắm ống nghiệm vào cốc nước nóng khi cần nhiệt độ dưới 100 °C hoặc khi chất lỏng dễ cháy.',
      },
      {
        name: 'Đun chất rắn',
        note: 'Kẹp ống gần như nằm ngang, miệng hơi chúc xuống để nước ngưng không chảy về đáy ống đang nóng.',
      },
      { name: 'Đèn Bunsen', note: 'Dùng ngọn lửa xanh nhỏ; đun nhanh hơn nên càng dễ phụt.' },
    ],
    cautions: [
      'Không nhìn thẳng vào miệng ống và không hướng miệng ống vào bất kỳ ai.',
      'Không đun ở đáy ống rồi giữ yên: hơi sinh ra ở đáy đẩy cả cột chất lỏng phụt ra.',
      'Không thổi tắt đèn cồn và không rót thêm cồn khi đèn đang cháy.',
    ],
    mistakes: [
      'Cho chất lỏng quá nửa ống nên không còn chỗ cho chất lỏng sôi.',
      'Để đáy ống chạm bấc đèn: bấc nguội làm nứt ống.',
    ],
    roles: {
      lamp: 'Đun bằng một phần ba trên của ngọn lửa.',
      tube: 'Chất lỏng không quá 1/3 ống, nghiêng khoảng 45°.',
      holder: 'Kẹp ở khoảng 1/3 tính từ miệng ống.',
    },
    notes: ['Miệng ống hướng về phía không có người', 'Hơ đều cả ống trước'],
  },
  evaporation: {
    purpose: 'Đuổi dung môi (thường là nước) để thu chất rắn tan hoặc làm đặc dung dịch trước khi kết tinh.',
    principle: 'Bát sứ nông có mặt thoáng rộng nên dung môi bay hơi nhanh. Lưới thép có lõi sứ tản đều nhiệt của ngọn lửa, tránh quá nhiệt cục bộ làm chất rắn bắn hoặc phân hủy.',
    assembly: [
      'Đặt kiềng ba chân trên mặt bàn chịu nhiệt, đặt lưới thép lên kiềng.',
      'Đặt đèn Bunsen dưới kiềng, nối ống gas và kiểm tra ống không nứt.',
      'Rót dung dịch vào bát sứ không quá 2/3, đặt bát vào giữa lưới.',
    ],
    procedure: [
      'Đóng lỗ khí, mở gas và châm lửa; mở dần lỗ khí tới khi có ngọn lửa xanh.',
      'Đun vừa phải cho dung dịch sôi nhẹ; khuấy khi dung dịch bắt đầu sánh.',
      'Khi còn một ít dung dịch thì tắt lửa, để nhiệt dư của bát làm khô nốt.',
      'Dùng kẹp gắp chuyển bát ra tấm chịu nhiệt, để nguội rồi mới thu sản phẩm.',
    ],
    variations: [
      {
        name: 'Cô trên bể cách thủy',
        note: 'Đặt bát trên miệng cốc nước sôi khi chất tan dễ phân hủy hoặc cần kết tinh ngậm nước.',
      },
      { name: 'Kết tinh', note: 'Chỉ cô tới khi xuất hiện váng tinh thể rồi để nguội chậm để được tinh thể to.' },
      {
        name: 'Cô quay chân không',
        note: 'Với dung môi hữu cơ, dùng máy cô quay để thu hồi dung môi ở nhiệt độ thấp.',
      },
    ],
    cautions: [
      'Chất rắn bắn mạnh ở giai đoạn cuối: đeo kính bảo hộ, giảm lửa và không cúi sát bát.',
      'Không cô cạn dung dịch có dung môi dễ cháy bằng lửa trần.',
      'Bát sứ nóng và bát nguội trông giống hệt nhau: luôn dùng kẹp gắp.',
    ],
    mistakes: [
      'Đun tới khô hẳn làm muối ngậm nước mất nước kết tinh hoặc phân hủy.',
      'Đặt bát sứ nóng lên mặt bàn lạnh hoặc ướt làm nứt bát.',
    ],
    roles: {
      tripod: 'Đỡ lưới và bát phía trên ngọn lửa.',
      burner: 'Ngọn lửa xanh, đỉnh lửa vừa chạm lưới.',
      gauze: 'Tản nhiệt đều cho đáy bát.',
      dish: 'Chứa dung dịch, không quá 2/3 bát.',
      rod: 'Khuấy khi dung dịch đã đặc để tránh bắn.',
    },
    notes: ['Gas'],
    links: { '0': 'Ống gas tới van.' },
  },
  'crucible-ignition': {
    purpose: 'Nung chất rắn ở nhiệt độ cao để phân hủy, đuổi nước kết tinh hoặc tro hóa, rồi cân chính xác phần còn lại.',
    principle: 'Chén sứ chịu được ngọn lửa trực tiếp; tam giác sứ giữ chén ngay trong vùng nóng nhất. Chén nóng hút ẩm rất nhanh khi nguội, nên phải để nguội trong bình hút ẩm trước khi cân; lặp lại nung – nguội – cân tới khi khối lượng không đổi.',
    assembly: [
      'Nung chén rỗng và nắp trước khoảng 10 phút, để nguội trong bình hút ẩm rồi cân để có khối lượng bì.',
      'Cho mẫu vào chén, cân lại, đặt chén hơi nghiêng trên tam giác sứ.',
      'Đậy nắp hé một khe để khí và hơi nước thoát ra.',
    ],
    procedure: [
      'Đun nhẹ vài phút đầu để đuổi ẩm, sau đó tăng lửa nung mạnh trong thời gian quy định.',
      'Hơ nóng đầu kẹp gắp, gắp chén và nắp đặt vào bình hút ẩm; hé nắp bình vài giây cho khí nóng thoát rồi đậy kín.',
      'Để nguội tới nhiệt độ phòng (khoảng 20–30 phút) rồi cân.',
      'Nung lại thêm 5–10 phút, để nguội và cân; lặp lại tới khi hai lần cân liên tiếp chênh nhau không đáng kể.',
    ],
    variations: [
      {
        name: 'Lò nung',
        note: 'Cho nhiệt độ cao và ổn định hơn đèn Bunsen, dùng khi tro hóa hoặc cần nhiệt độ xác định.',
      },
      { name: 'Xác định nước kết tinh', note: 'Nung nhẹ muối ngậm nước, tính số phân tử nước từ khối lượng mất đi.' },
    ],
    cautions: [
      'Chén sứ nóng đỏ không khác gì chén nguội khi nhìn: chỉ cầm bằng kẹp gắp.',
      'Đặt chén nóng lên mặt bàn lạnh làm nứt chén; chỉ đặt lên tam giác sứ, lưới hoặc tấm chịu nhiệt.',
      'Đậy kín bình hút ẩm ngay khi cho chén nóng vào thì khi nguội nắp sẽ bị hút chặt, rất khó mở.',
    ],
    mistakes: [
      'Cân khi chén còn ấm: dòng khí đối lưu làm số cân thấp hơn thực tế.',
      'Chạm tay trần vào chén đã nung: mồ hôi và dầu làm tăng khối lượng.',
    ],
    roles: {
      tripod: 'Đỡ tam giác sứ.',
      burner: 'Ngọn lửa xanh nung trực tiếp đáy chén.',
      triangle: 'Giữ chén trong ngọn lửa.',
      crucible: 'Chén nung chứa mẫu, nắp đậy hé.',
      tongs: 'Gắp chén nóng, hơ đầu kẹp trước khi gắp.',
      desiccator: 'Để chén nguội trong không khí khô.',
      balance: 'Cân chén sau mỗi lần nung.',
    },
    notes: ['1 · Nung', '2 · Gắp', '3 · Để nguội', '4 · Cân'],
  },
  'column-chromatography': {
    purpose: 'Tách và tinh chế các chất trong một hỗn hợp dựa trên mức độ hấp phụ khác nhau lên pha tĩnh.',
    principle: 'Hỗn hợp nạp lên đầu cột silica gel. Dung môi chảy qua kéo các chất đi xuống; chất bị hấp phụ yếu đi nhanh, chất bị hấp phụ mạnh đi chậm, nên chúng tách thành các dải và ra khỏi cột ở những thời điểm khác nhau.',
    assembly: [
      'Kẹp cột thẳng đứng, đóng khóa, nhét một ít bông vào đáy và phủ một lớp cát mỏng.',
      'Khuấy silica gel với dung môi thành huyền phù, rót vào cột, vừa mở khóa vừa gõ nhẹ thành cột để nhồi chặt và không có bọt khí.',
      'Phủ một lớp cát mỏng lên mặt silica để bảo vệ bề mặt khi rót dung môi.',
      'Hạ mức dung môi xuống vừa chạm mặt cát rồi đóng khóa.',
    ],
    procedure: [
      'Hòa tan mẫu trong lượng dung môi tối thiểu, nhỏ đều lên mặt cát, mở khóa cho mẫu ngấm vào cột.',
      'Thêm dung môi rửa giải nhẹ nhàng theo thành cột, giữ mức dung môi luôn trên mặt cát.',
      'Hứng dịch chảy ra vào các ống nghiệm theo thể tích bằng nhau, đánh số thứ tự.',
      'Kiểm tra từng ống bằng sắc ký lớp mỏng, gộp các ống chứa cùng một chất rồi cô đuổi dung môi.',
    ],
    variations: [
      {
        name: 'Sắc ký nhanh',
        note: 'Đẩy dung môi bằng khí nén áp suất thấp để rút ngắn thời gian và cho dải sắc nét hơn.',
      },
      {
        name: 'Gradient dung môi',
        note: 'Tăng dần độ phân cực của dung môi để lần lượt rửa giải các chất bị giữ mạnh hơn.',
      },
      {
        name: 'Sắc ký lớp mỏng',
        note: 'Phiên bản phân tích trên bản mỏng, dùng để chọn hệ dung môi trước khi chạy cột.',
      },
    ],
    cautions: [
      'Để cột khô (dung môi tụt dưới mặt silica) làm nứt cột và hỏng cả lần tách.',
      'Bụi silica gel gây hại phổi: cân và rót trong tủ hút, đeo khẩu trang.',
      'Dung môi rửa giải thường dễ cháy và bay hơi mạnh: tránh xa nguồn nhiệt, làm trong tủ hút.',
    ],
    mistakes: [
      'Nạp mẫu trong quá nhiều dung môi nên dải ban đầu rộng, các chất chồng lên nhau.',
      'Cột bị nghiêng hoặc có bọt khí làm dải chạy lệch.',
    ],
    roles: {
      stand: 'Giữ cột thẳng đứng tuyệt đối.',
      flask: 'Hứng dung môi rửa giải.',
      column: 'Cột nhồi silica gel giữa hai lớp cát, có khóa chỉnh tốc độ chảy.',
      rack: 'Dãy ống nghiệm hứng từng phân đoạn.',
    },
    notes: ['Dung môi luôn ngập mặt cát', 'Các dải chất đang tách', 'Lớp cát + bông chặn'],
  },
  'ohms-law': {
    purpose: 'Khảo sát sự phụ thuộc của cường độ dòng điện vào hiệu điện thế và xác định điện trở của một vật dẫn.',
    principle: 'Ampe kế mắc nối tiếp đo dòng điện I qua điện trở, vôn kế mắc song song đo hiệu điện thế U giữa hai đầu điện trở. Dịch con chạy của biến trở để thay đổi I, ghi các cặp (U, I); đồ thị U theo I là đường thẳng qua gốc tọa độ có hệ số góc bằng R.',
    assembly: [
      'Đặt các linh kiện trên bàn theo đúng vị trí trong sơ đồ, khóa K mở, nguồn tắt.',
      'Nối mạch chính thành một vòng: cực dương nguồn → biến trở → khóa K → ampe kế → điện trở → cực âm nguồn.',
      'Mắc vôn kế song song với điện trở sau cùng, chốt dương về phía nối với cực dương của nguồn.',
      'Đưa con chạy biến trở về vị trí điện trở lớn nhất, chọn thang đo lớn nhất của hai đồng hồ.',
      'Kiểm tra lại toàn bộ mạch theo sơ đồ trước khi bật nguồn.',
    ],
    procedure: [
      'Bật nguồn, đóng khóa K trong chốc lát để xem kim hai đồng hồ lệch đúng chiều.',
      'Dịch con chạy để có 5–6 giá trị dòng điện khác nhau; mỗi lần ghi U và I.',
      'Mở khóa K giữa các lần đo để điện trở không nóng lên.',
      'Vẽ đồ thị U theo I, kẻ đường thẳng khớp nhất và tính R từ hệ số góc.',
    ],
    variations: [
      {
        name: 'Mắc phân áp',
        note: 'Nối hai đầu cuộn dây biến trở với nguồn, lấy điện áp ra giữa một đầu và con chạy để chỉnh U từ 0.',
      },
      {
        name: 'Vôn kế mắc ngoài',
        note: 'Với điện trở lớn, mắc vôn kế ôm cả ampe kế và điện trở để giảm sai số do dòng qua vôn kế.',
      },
      { name: 'Đo bằng đồng hồ vạn năng', note: 'Đặt thang Ω và đo trực tiếp điện trở khi đã tháo khỏi mạch.' },
      {
        name: 'Khảo sát bóng đèn',
        note: 'Thay điện trở bằng bóng đèn: đồ thị cong vì điện trở dây tóc tăng theo nhiệt độ.',
      },
    ],
    cautions: [
      'Không bao giờ mắc ampe kế song song với nguồn hoặc linh kiện: điện trở của nó gần bằng không, gây đoản mạch và cháy đồng hồ.',
      'Không vượt quá dòng định mức ghi trên biến trở và điện trở.',
      'Ngắt khóa K trước khi thay đổi bất kỳ mối nối nào.',
    ],
    mistakes: [
      'Mắc ngược cực đồng hồ nên kim lệch ngược.',
      'Đọc kim xiên góc gây sai số thị sai; phải nhìn vuông góc với mặt số.',
      'Quên trừ sai số điểm không khi kim không chỉ đúng vạch 0 lúc chưa có dòng.',
    ],
    roles: {
      r: 'Điện trở cần đo.',
      a: 'Mắc nối tiếp, dòng điện đi vào chốt dương.',
      k: 'Khóa K: để mở khi lắp mạch.',
      v: 'Mắc song song với điện trở, chốt dương về phía cực dương của nguồn.',
      s: 'Nguồn một chiều hạ áp.',
      rh: 'Biến trở nối tiếp để thay đổi cường độ dòng điện.',
    },
    notes: ['I'],
  },
  electrolysis: {
    purpose: 'Phân hủy nước thành hiđro và oxi bằng dòng điện, kiểm chứng tỉ lệ thể tích 2 : 1.',
    principle: 'Dòng điện một chiều đi qua nước đã pha chất điện li. Ở catot (cực âm) nước bị khử thành hiđro, ở anot (cực dương) nước bị oxi hóa thành oxi. Hai khí đẩy dung dịch xuống trong hai nhánh có chia vạch; thể tích hiđro gấp đôi thể tích oxi.',
    assembly: [
      'Kẹp bình điện phân thẳng đứng trên giá, mở hai khóa ở đỉnh hai nhánh bên.',
      'Rót dung dịch điện li loãng (Na₂SO₄ hoặc H₂SO₄ loãng) qua bầu nạp tới khi dung dịch dâng đầy hai nhánh bên, rồi đóng hai khóa.',
      'Nối catot với cực âm, anot với cực dương của nguồn; nguồn còn tắt.',
    ],
    procedure: [
      'Bật nguồn và tăng điện áp tới khi thấy bọt khí thoát đều ở hai điện cực.',
      'Theo dõi mực dung dịch trong hai nhánh; tắt nguồn khi nhánh catot thu được lượng khí đủ đọc.',
      'Đọc thể tích khí ở hai nhánh và so sánh tỉ lệ.',
      'Thử khí: mở khóa nhánh catot vào ống nghiệm úp ngược rồi đưa lại gần lửa (tiếng nổ nhẹ); que đóm còn tàn đỏ bùng cháy ở nhánh anot.',
    ],
    variations: [
      {
        name: 'Cốc và hai ống nghiệm',
        note: 'Hai điện cực than chì đặt trong cốc dung dịch, úp hai ống nghiệm đầy dung dịch lên trên điện cực.',
      },
      {
        name: 'Điện phân dung dịch muối',
        note: 'Dung dịch CuSO₄ với điện cực than chì cho đồng bám ở catot; dung dịch NaCl cho khí clo ở anot, phải làm trong tủ hút.',
      },
      { name: 'Mạ điện', note: 'Vật cần mạ làm catot, kim loại mạ làm anot, dung dịch là muối của kim loại mạ.' },
    ],
    cautions: [
      'Hỗn hợp hiđro và oxi nổ mạnh: thử từng khí riêng, lượng nhỏ, không trộn hai khí rồi đốt.',
      'Không dùng dung dịch NaCl làm chất điện li: anot sinh ra khí clo độc.',
      'H₂SO₄ dù loãng vẫn ăn da; đeo kính bảo hộ và găng tay.',
    ],
    mistakes: [
      'Dùng nước cất không pha chất điện li nên gần như không có dòng điện.',
      'Thể tích oxi thu được nhỏ hơn một nửa vì oxi tan trong nước nhiều hơn hiđro; cho chạy vài phút trước khi bắt đầu đo.',
    ],
    roles: {
      cell: 'Ba nhánh thông nhau; hai nhánh bên có khóa và điện cực platin.',
      supply: 'Nguồn một chiều 6–12 V.',
    },
    notes: ['O₂', '1 thể tích', 'H₂', '2 thể tích', 'Bầu nạp dung dịch'],
  },
  'electromagnetic-induction': {
    purpose: 'Quan sát dòng điện cảm ứng xuất hiện khi từ thông qua cuộn dây biến thiên.',
    principle: 'Khi nam châm chuyển động so với cuộn dây, số đường sức từ xuyên qua cuộn dây thay đổi và trong mạch kín xuất hiện dòng điện cảm ứng. Chiều dòng điện đổi khi đổi chiều chuyển động hoặc đổi cực nam châm; độ lớn tăng khi chuyển động nhanh hơn hoặc cuộn dây nhiều vòng hơn.',
    assembly: [
      'Nối hai đầu cuộn dây với hai chốt của điện kế thành một mạch kín.',
      'Đặt cuộn dây nằm ngang, cách xa các vật bằng sắt và nam châm khác.',
    ],
    procedure: [
      'Đưa nhanh cực bắc của nam châm vào lòng cuộn dây, quan sát chiều lệch của kim.',
      'Giữ nam châm đứng yên trong cuộn dây: kim trở về 0.',
      'Rút nam châm ra: kim lệch theo chiều ngược lại.',
      'Lặp lại với cực nam, với tốc độ khác nhau và với cuộn dây có số vòng khác.',
    ],
    variations: [
      {
        name: 'Hai cuộn dây',
        note: 'Thay nam châm bằng một cuộn dây có dòng điện; đóng ngắt khóa K ở cuộn này làm kim điện kế ở cuộn kia lệch.',
      },
      {
        name: 'Dao động ký',
        note: 'Thay điện kế bằng dao động ký để thấy dạng xung điện áp khi nam châm rơi qua cuộn dây.',
      },
    ],
    cautions: [
      'Không để nam châm mạnh gần điện thoại, thẻ từ, đồng hồ kim.',
      'Điện kế rất nhạy: không nối trực tiếp với nguồn điện.',
    ],
    mistakes: [
      'Di chuyển nam châm quá chậm nên kim gần như không lệch.',
      'Mạch hở ở một chốt nối nên không có dòng điện cảm ứng.',
    ],
    roles: {
      magnet: 'Đưa vào và rút ra khỏi lòng cuộn dây.',
      coil: 'Cuộn dây nhiều vòng nối kín với điện kế.',
      meter: 'Điện kế có vạch 0 ở giữa, cho biết cả chiều dòng điện.',
    },
    notes: ['Đưa vào ⇄ rút ra'],
  },
  'simple-pendulum': {
    purpose: 'Khảo sát chu kỳ dao động của con lắc đơn và xác định gia tốc trọng trường g.',
    principle: 'Với góc lệch nhỏ, chu kỳ con lắc đơn là T = 2π√(l/g), chỉ phụ thuộc chiều dài l và g, không phụ thuộc khối lượng hay biên độ. Đo T với nhiều giá trị l rồi vẽ T² theo l: đường thẳng có hệ số góc 4π²/g.',
    assembly: [
      'Kẹp đầu dây giữa hai miếng gỗ hoặc trong ngàm kẹp để điểm treo cố định, không xoay.',
      'Chỉnh chiều dài dây, đo l từ điểm treo tới tâm quả nặng.',
      'Đánh dấu vị trí cân bằng bằng một vạch phía sau dây.',
    ],
    procedure: [
      'Kéo quả nặng lệch góc không quá 10° rồi thả nhẹ, không đẩy.',
      'Bỏ qua vài dao động đầu; bấm đồng hồ khi quả nặng đi qua vị trí cân bằng và đếm 10–20 dao động.',
      'Chia thời gian cho số dao động để được T; lặp lại ba lần và lấy trung bình.',
      'Thay đổi l khoảng năm giá trị, vẽ T² theo l và tính g từ hệ số góc.',
    ],
    variations: [
      {
        name: 'Cổng quang điện',
        note: 'Đặt cổng quang tại vị trí cân bằng để máy tự đo chu kỳ, loại bỏ sai số phản xạ của người bấm.',
      },
      { name: 'Khảo sát khối lượng', note: 'Giữ nguyên l, thay quả nặng khác khối lượng để thấy T không đổi.' },
      {
        name: 'Biên độ lớn',
        note: 'Tăng góc lệch tới 30–40° để thấy chu kỳ dài ra, công thức góc nhỏ không còn đúng.',
      },
    ],
    cautions: [
      'Đế giá phải nằm phía dưới con lắc hoặc được chặn để giá không lật khi quả nặng dao động.',
      'Không đứng trong mặt phẳng dao động khi dùng quả nặng lớn.',
    ],
    mistakes: [
      'Đếm "một" ngay lúc bấm đồng hồ nên thiếu một dao động; lần bấm đầu phải là "không".',
      'Đo l tới đỉnh hoặc đáy quả nặng thay vì tới tâm.',
      'Bấm đồng hồ ở vị trí biên, nơi quả nặng gần như đứng yên và khó xác định thời điểm.',
    ],
    roles: {
      stand: 'Giá treo; kẹp giữ điểm treo cố định.',
      ruler: 'Đo chiều dài từ điểm treo tới tâm quả nặng.',
      bob: 'Quả nặng nhỏ, đặc.',
      watch: 'Đo thời gian của 10–20 dao động.',
    },
    notes: ['α ≤ 10°', 'l: tới tâm quả nặng', 'Vị trí cân bằng'],
    links: {
      '0': 'Kẹp chặt đầu dây để điểm treo không xê dịch.',
      '1': 'Dây mảnh, không dãn; đầu trên kẹp chặt vào giá.',
    },
  },
  'hookes-law': {
    purpose: 'Khảo sát quan hệ giữa lực kéo và độ dãn của lò xo, xác định độ cứng k.',
    principle: 'Trong giới hạn đàn hồi, độ dãn Δl của lò xo tỉ lệ thuận với lực kéo: F = k·Δl. Treo lần lượt các quả nặng đã biết khối lượng, đo độ dãn tương ứng; đồ thị F theo Δl là đường thẳng qua gốc có hệ số góc k.',
    assembly: [
      'Treo lò xo vào kẹp trên giá, đặt thước thẳng đứng ngay sát lò xo.',
      'Gắn một kim chỉ hoặc dùng mép dưới của lò xo làm mốc đọc.',
      'Ghi vị trí mốc khi chưa treo quả nặng (hoặc chỉ treo móc).',
    ],
    procedure: [
      'Treo thêm từng quả nặng, chờ hệ đứng yên rồi đọc vị trí mốc.',
      'Tính độ dãn so với vị trí ban đầu và lực kéo F = mg cho mỗi lần.',
      'Bớt dần quả nặng và đọc lại để kiểm tra lò xo trở về vị trí cũ.',
      'Vẽ F theo Δl, xác định k từ hệ số góc của đoạn thẳng.',
    ],
    variations: [
      { name: 'Phương pháp dao động', note: 'Cho hệ dao động thẳng đứng, đo chu kỳ T = 2π√(m/k) rồi suy ra k.' },
      { name: 'Ghép lò xo', note: 'Ghép hai lò xo nối tiếp hoặc song song để so sánh độ cứng tương đương.' },
      { name: 'Dây cao su', note: 'Thay lò xo bằng dây cao su để thấy đồ thị không thẳng và có vòng trễ.' },
    ],
    cautions: [
      'Không treo quá tải: vượt giới hạn đàn hồi làm lò xo dãn vĩnh viễn.',
      'Đặt một tấm lót dưới quả nặng và không để chân dưới hệ treo.',
    ],
    mistakes: [
      'Đọc thước từ trên xuống hoặc dưới lên gây sai số thị sai.',
      'Đọc khi hệ còn dao động.',
      'Lấy chiều dài lò xo thay vì độ dãn khi vẽ đồ thị.',
    ],
    roles: {
      stand: 'Giá treo lò xo.',
      ruler: 'Thước đặt thẳng đứng sát lò xo để đọc vị trí đầu dưới.',
      spring: 'Lò xo cần khảo sát.',
      masses: 'Thêm bớt từng quả nặng để thay đổi lực kéo.',
    },
    notes: ['Đọc ngang tầm mắt'],
  },
  'inclined-plane': {
    purpose: 'Đo vận tốc tức thời và gia tốc của xe lăn trên máng nghiêng.',
    principle: 'Xe thả không vận tốc đầu chuyển động nhanh dần đều dọc máng với gia tốc a = g·sinθ khi bỏ qua ma sát. Cổng quang đo thời gian tấm chắn có bề rộng d đi qua, từ đó v = d/t; với quãng đường s từ điểm thả, a = v²/(2s).',
    assembly: [
      'Đặt máng trên bàn, nâng một đầu tới góc nghiêng mong muốn và đo góc hoặc chiều cao.',
      'Gắn cổng quang vuông góc với máng sao cho tấm chắn trên xe cắt qua chùm tia.',
      'Đo bề rộng tấm chắn d và đánh dấu điểm thả xe; đặt vật chặn mềm ở chân máng.',
    ],
    procedure: [
      'Giữ xe tại vạch thả, đặt lại đồng hồ rồi buông tay, không đẩy.',
      'Ghi thời gian tấm chắn qua cổng; lặp lại ba lần cho mỗi vị trí.',
      'Dời cổng quang tới các khoảng cách s khác nhau và lặp lại.',
      'Vẽ v² theo s; hệ số góc bằng 2a. So sánh a với g·sinθ.',
    ],
    variations: [
      {
        name: 'Hai cổng quang',
        note: 'Đo thời gian đi giữa hai cổng để tính vận tốc trung bình và gia tốc trực tiếp.',
      },
      { name: 'Thay đổi góc nghiêng', note: 'Vẽ a theo sinθ để tìm g từ hệ số góc.' },
      { name: 'Đo ma sát', note: 'Thay xe bằng khối gỗ, tăng dần góc tới khi khối bắt đầu trượt: μ = tanθ.' },
      {
        name: 'Đồng hồ bấm giây và thước',
        note: 'Đo thời gian đi hết quãng đường s, tính a = 2s/t²; sai số lớn hơn nhiều.',
      },
    ],
    cautions: [
      'Luôn có vật chặn ở chân máng để xe không lao khỏi bàn.',
      'Kê máng chắc chắn; máng trượt khi đang đo làm đổi góc và có thể rơi vào chân.',
    ],
    mistakes: [
      'Đẩy xe khi thả nên có vận tốc đầu.',
      'Cổng quang không vuông góc với máng làm bề rộng chắn sáng hiệu dụng sai.',
      'Đo s tới mép xe thay vì tới tấm chắn.',
    ],
    roles: {
      gate: 'Đo thời gian tấm chắn sáng đi qua.',
      plane: 'Máng nghiêng có góc chỉnh được.',
      cart: 'Xe lăn mang tấm chắn sáng.',
    },
    notes: ['Thả không vận tốc đầu', 'θ'],
  },
  'lens-focal-length': {
    purpose: 'Xác định tiêu cự của thấu kính hội tụ từ vị trí vật và ảnh thật trên băng quang học.',
    principle: 'Vật sáng đặt ngoài tiêu cự cho ảnh thật, ngược chiều, hứng được trên màn. Khoảng cách vật d và khoảng cách ảnh d′ thỏa công thức thấu kính mỏng 1/f = 1/d + 1/d′.',
    assembly: [
      'Gài nguồn sáng, thấu kính và màn lên ray theo thứ tự đó.',
      'Chỉnh độ cao để tâm vật sáng, tâm thấu kính và tâm màn nằm trên một đường thẳng song song với ray.',
      'Xoay mặt thấu kính và mặt màn vuông góc với ray.',
    ],
    procedure: [
      'Ước lượng nhanh tiêu cự: hứng ảnh của một vật ở rất xa (cửa sổ) lên màn, khoảng cách thấu kính – màn xấp xỉ f.',
      'Đặt vật cách thấu kính lớn hơn f, dịch màn tới khi ảnh rõ nét nhất; ghi d và d′.',
      'Dịch màn qua lại quanh vị trí nét để ước lượng sai số của d′.',
      'Lặp lại với 5–6 giá trị d, tính f mỗi lần hoặc vẽ 1/d′ theo 1/d (giao điểm với hai trục bằng 1/f).',
    ],
    variations: [
      {
        name: 'Phương pháp Bessel',
        note: 'Giữ cố định vật và màn cách nhau L > 4f; hai vị trí thấu kính cho ảnh nét cách nhau a, f = (L² − a²)/(4L).',
      },
      {
        name: 'Tự chuẩn trực',
        note: 'Đặt gương phẳng sau thấu kính; khi ảnh hiện rõ ngay cạnh vật thì vật đang ở tiêu diện.',
      },
      {
        name: 'Thấu kính phân kì',
        note: 'Ghép sát với một thấu kính hội tụ mạnh hơn để hệ cho ảnh thật, rồi tính tiêu cự từ độ tụ của hệ.',
      },
    ],
    cautions: [
      'Không dùng thấu kính hội tụ để nhìn Mặt Trời hay hứng ảnh Mặt Trời lên giấy, lên da.',
      'Cầm thấu kính ở mép, không chạm tay vào mặt kính.',
      'Đèn chiếu nóng sau vài phút: không chạm vào vỏ đèn, không che lỗ thoáng.',
    ],
    mistakes: [
      'Đặt vật trong khoảng tiêu cự nên không bao giờ hứng được ảnh trên màn.',
      'Đọc vị trí ở mép con trượt thay vì ở vạch chỉ.',
      'Phòng quá sáng nên khó xác định vị trí ảnh nét nhất.',
    ],
    roles: {
      bench: 'Ray có thước, giữ mọi tâm quang trên một trục.',
      source: 'Vật sáng (đèn có khe chữ hoặc mũi tên).',
      lens: 'Thấu kính hội tụ cần đo.',
      screen: 'Màn hứng ảnh thật.',
    },
    notes: ['d', 'd′', 'F′', 'Ảnh thật, ngược chiều'],
  },
  calorimetry: {
    purpose: 'Xác định nhiệt dung riêng của một kim loại bằng cách cho trao đổi nhiệt với nước trong nhiệt lượng kế.',
    principle: 'Vật nóng thả vào nước lạnh sẽ tỏa nhiệt cho nước và bình tới khi cân bằng nhiệt. Bỏ qua mất nhiệt ra ngoài, nhiệt lượng vật tỏa ra bằng nhiệt lượng nước và cốc trong của nhiệt lượng kế thu vào; từ khối lượng và các nhiệt độ suy ra nhiệt dung riêng của vật.',
    assembly: [
      'Cân vật kim loại khô, cân cốc trong của nhiệt lượng kế rỗng rồi cân lại khi đã có nước (đủ ngập vật).',
      'Buộc vật vào sợi chỉ, treo ngập trong cốc nước đang sôi ít nhất 5 phút, không chạm đáy cốc.',
      'Lắp cốc trong vào vỏ cách nhiệt, đậy nắp, cắm nhiệt kế và que khuấy; ghi nhiệt độ đầu của nước.',
    ],
    procedure: [
      'Ghi nhiệt độ nước sôi (nhiệt độ đầu của vật).',
      'Nhấc vật lên, rũ nhanh nước bám rồi thả ngay vào nhiệt lượng kế và đậy nắp.',
      'Khuấy nhẹ, đều; theo dõi nhiệt kế và ghi nhiệt độ cao nhất đạt được.',
      'Lập phương trình cân bằng nhiệt, tính nhiệt dung riêng của vật và so với giá trị tra bảng.',
    ],
    variations: [
      {
        name: 'Phương pháp điện',
        note: 'Nung vật hoặc chất lỏng bằng dây điện trở, đo U, I, t để biết chính xác nhiệt lượng cung cấp.',
      },
      {
        name: 'Nhiệt nóng chảy của nước đá',
        note: 'Thả nước đá đã lau khô vào nước ấm, tính nhiệt nóng chảy riêng từ độ giảm nhiệt độ.',
      },
      {
        name: 'Nhiệt phản ứng',
        note: 'Trong hóa học, dùng cốc xốp có nắp làm nhiệt lượng kế để đo nhiệt trung hòa hay nhiệt hòa tan.',
      },
    ],
    cautions: [
      'Nước sôi và hơi nước gây bỏng: dùng kẹp hoặc sợi chỉ dài để nhấc vật, không cúi sát cốc.',
      'Không dùng nhiệt kế để khuấy: bầu nhiệt kế rất mỏng.',
    ],
    mistakes: [
      'Chuyển vật chậm làm vật nguội đi trong không khí, kết quả thấp hơn thực tế.',
      'Mang theo nhiều nước sôi bám trên vật làm kết quả cao hơn thực tế.',
      'Bỏ qua nhiệt lượng do cốc trong và que khuấy thu vào.',
    ],
    roles: {
      balance: 'Cân vật, cốc trong và nước.',
      plate: 'Đun sôi nước để nung vật.',
      beaker: 'Nước sôi: vật được nung tới khoảng 100 °C.',
      cal: 'Cốc trong chứa nước lạnh, vỏ cách nhiệt, nắp và que khuấy.',
      thermo: 'Đo nhiệt độ đầu và nhiệt độ cân bằng.',
    },
    notes: ['1 · Cân', '2 · Nung vật trong nước sôi', '3 · Thả nhanh, khuấy, đọc'],
  },
  'density-measurement': {
    purpose: 'Xác định khối lượng riêng của một vật rắn không thấm nước có hình dạng bất kỳ.',
    principle: 'Khối lượng riêng ρ = m/V. Khối lượng đo bằng cân; thể tích của vật hình dạng bất kỳ bằng thể tích nước mà nó chiếm chỗ khi nhúng chìm trong ống đong: V = V₂ − V₁.',
    assembly: [
      'Đặt cân trên mặt phẳng vững, chỉnh thăng bằng; đặt mặt kính đồng hồ (hoặc giấy cân) lên đĩa cân rồi trừ bì về 0.',
      'Chọn ống đong nhỏ nhất mà vật còn lọt được để vạch chia mịn nhất.',
    ],
    procedure: [
      'Cân vật khi còn khô, ghi m.',
      'Đổ nước vào ống đong đủ để ngập vật, đọc V₁ ở đáy mặt khum, mắt ngang mực nước.',
      'Nghiêng ống đong và thả vật trượt nhẹ theo thành (hoặc buộc chỉ thả xuống); gõ nhẹ để đuổi bọt khí.',
      'Đọc V₂, tính V = V₂ − V₁ và ρ = m/V.',
    ],
    variations: [
      { name: 'Bình tràn', note: 'Với vật to hơn ống đong, thả vào bình tràn và hứng nước tràn ra để đo thể tích.' },
      { name: 'Vật nổi', note: 'Dùng một vật nặng làm chìm hoặc ấn chìm bằng que nhỏ, rồi trừ thể tích của vật phụ.' },
      {
        name: 'Chất lỏng',
        note: 'Cân ống đong rỗng, rót chất lỏng tới thể tích V rồi cân lại; hoặc dùng tỷ trọng kế.',
      },
      {
        name: 'Vật có hình dạng đều',
        note: 'Đo kích thước bằng thước kẹp hoặc panme và tính thể tích bằng công thức hình học.',
      },
    ],
    cautions: [
      'Thả vật nặng rơi thẳng xuống làm vỡ đáy ống đong thủy tinh.',
      'Không cân vật ướt: nước bám làm tăng khối lượng và làm bẩn đĩa cân.',
    ],
    mistakes: [
      'Cân sau khi đã nhúng nước.',
      'Bọt khí bám trên vật làm thể tích đo được lớn hơn thực tế.',
      'Đọc mép trên của mặt khum thay vì đáy.',
    ],
    roles: {
      balance: 'Đo khối lượng m của vật khô.',
      dish: 'Lót dưới vật khi cân; trừ bì trước khi đặt vật lên.',
      c1: 'Mực nước ban đầu V₁.',
      c2: 'Mực nước sau khi thả vật V₂.',
    },
    notes: ['1 · Cân: m', '2 · Đọc V₁', '3 · Thả vật, đọc V₂', 'V = V₂ − V₁', 'ρ = m / V'],
  },
  'microscope-observation': {
    purpose: 'Làm tiêu bản tạm thời (ví dụ tế bào biểu bì vảy hành) và quan sát dưới kính hiển vi quang học.',
    principle: 'Mẫu mỏng đặt trong giọt nước giữa lam kính và lamen để ánh sáng truyền qua. Vật kính tạo ảnh thật phóng đại, thị kính phóng đại tiếp ảnh đó; độ phóng đại tổng bằng tích hai số phóng đại.',
    assembly: [
      'Nhỏ một giọt nước vào giữa lam kính sạch.',
      'Dùng kẹp gắp bóc một lớp mẫu thật mỏng, trải phẳng trong giọt nước.',
      'Đặt một cạnh lamen chạm mép giọt nước, nghiêng 45° rồi hạ từ từ để không có bọt khí.',
      'Thấm nước thừa bằng giấy; nếu nhuộm, nhỏ thuốc nhuộm ở một cạnh lamen và hút bằng giấy thấm ở cạnh đối diện.',
    ],
    procedure: [
      'Quay vật kính nhỏ nhất vào trục, đặt tiêu bản lên bàn soi và kẹp lại, mẫu nằm giữa lỗ sáng.',
      'Nhìn từ bên ngoài, vặn ốc vĩ cấp đưa vật kính lại gần tiêu bản.',
      'Nhìn vào thị kính, vặn ốc vĩ cấp theo chiều tăng khoảng cách tới khi thấy ảnh, rồi chỉnh nét bằng ốc vi cấp.',
      'Đưa vùng cần xem vào giữa thị trường, xoay mâm sang vật kính lớn hơn và chỉ chỉnh lại ốc vi cấp.',
      'Xong việc: quay về vật kính nhỏ nhất, hạ bàn soi, lấy tiêu bản ra, lau sạch và tắt đèn.',
    ],
    variations: [
      { name: 'Tiêu bản cố định', note: 'Mẫu đã nhuộm và gắn vĩnh viễn, dùng nhiều lần, không cần chuẩn bị.' },
      {
        name: 'Vật kính dầu 100×',
        note: 'Nhỏ một giọt dầu soi lên lamen; chỉ vật kính ghi "oil" mới được chạm dầu, lau ngay sau khi dùng.',
      },
      { name: 'Giọt treo', note: 'Dùng lam kính lõm để quan sát vi sinh vật sống đang chuyển động.' },
    ],
    cautions: [
      'Không dùng ốc vĩ cấp khi đang ở vật kính lớn: vật kính ép vỡ lamen và xước thấu kính.',
      'Bê kính bằng hai tay: một tay nắm thân, một tay đỡ đế.',
      'Lam kính và lamen vỡ rất sắc; bỏ vào hộp đựng thủy tinh vỡ, không bỏ vào sọt rác thường.',
    ],
    mistakes: [
      'Mẫu quá dày nên chỉ thấy một khối tối.',
      'Bọt khí dưới lamen bị nhầm là tế bào (bọt khí có viền đen đậm, tròn đều).',
      'Bắt đầu ngay bằng vật kính lớn nên không tìm được mẫu.',
    ],
    roles: {
      scope: 'Kính hiển vi quang học.',
      slide: 'Tiêu bản đặt trên bàn soi, lamen ở phía trên, mẫu nằm giữa lỗ sáng.',
      prep: 'Tiêu bản nhìn từ trên: giọt nước, mẫu, lamen đậy lên trên.',
      dropper: 'Nhỏ một giọt nước hoặc thuốc nhuộm lên lam kính.',
      forceps: 'Bóc lớp mẫu mỏng và hạ lamen.',
    },
    notes: ['Vật kính nhỏ nhất trước', 'Ốc vĩ cấp: chỉ dùng với vật kính nhỏ'],
  },
};
