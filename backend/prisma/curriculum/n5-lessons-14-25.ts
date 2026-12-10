import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N5_LESSONS_14_25: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N5,
    order: 14,
    slug: 'n5-bai-14',
    title: 'Bài 14: Thể て (Te-form) & Yêu cầu lịch sự',
    summary: 'Quy tắc chia động từ nhóm 1, 2, 3 sang thể て; mẫu Vて ください, Vて います, Vましょうか.',
    isPro: true,
    objectives: [
      'Chia thành thạo động từ 3 nhóm sang thể て',
      'Nhờ vả lịch sự bằng Vて ください',
      'Diễn tả hành động đang diễn ra bằng Vて います',
    ],
    cultureTip: 'Vましょうか ("Để tôi làm giúp bạn nhé?") rất hay dùng khi muốn đề nghị giúp đỡ người khác.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'すみません、ゆっくり話してください。' }],
        romaji: 'Sumimasen, yukkuri hanashite kudasai.',
        meaningVi: 'Xin lỗi, vui lòng nói chậm một chút ạ.',
      },
      {
        speaker: 'Tanaka',
        segments: [{ text: 'はい、わかりました。' }],
        romaji: 'Hai, wakarimashita.',
        meaningVi: 'Vâng, tôi hiểu rồi.',
      },
    ],
    vocabulary: [
      { word: 'つけます', reading: 'つけます', romaji: 'tsukemasu', sinoVi: 'PHỤ', meaningVi: 'Bật (đèn, điều hòa)', exampleJp: '電気をつけてください。', exampleVi: 'Hãy bật đèn lên.' },
      { word: '消します', reading: 'けします', romaji: 'keshimasu', sinoVi: 'TIÊU', meaningVi: 'Tắt, xóa', exampleJp: 'エアコンを消してください。', exampleVi: 'Hãy tắt điều hòa.' },
      { word: '開けます', reading: 'あけます', romaji: 'akemasu', sinoVi: 'KHAI', meaningVi: 'Mở (cửa)', exampleJp: '窓を開けてください。', exampleVi: 'Hãy mở cửa sổ.' },
      { word: '閉めます', reading: 'しめます', romaji: 'shimemasu', sinoVi: 'BẾ', meaningVi: 'Đóng (cửa)', exampleJp: 'ドアを閉めてください。', exampleVi: 'Hãy đóng cửa lại.' },
      { word: '急ぎます', reading: 'いそぎます', romaji: 'isogimasu', sinoVi: 'CẤP', meaningVi: 'Vội vàng, gấp', exampleJp: '今急いでいます。', exampleVi: 'Bây giờ tôi đang vội.' },
      { word: '待ちます', reading: 'まちます', romaji: 'machimasu', sinoVi: 'ĐÃI', meaningVi: 'Chờ đợi', exampleJp: 'ちょっと待ってください。', exampleVi: 'Xin vui lòng đợi một chút.' },
      { word: '持ちます', reading: 'もちます', romaji: 'mochimasu', sinoVi: 'TRÌ', meaningVi: 'Cầm, mang', exampleJp: '荷物を持ちましょうか。', exampleVi: 'Để tôi xách hành lý giúp bạn nhé?' },
      { word: '手伝います', reading: 'てつだいます', romaji: 'tetsudaimasu', sinoVi: 'THỦ TRUYỀN', meaningVi: 'Giúp đỡ', exampleJp: '引っ越しを手伝います。', exampleVi: 'Tôi giúp chuyển nhà.' },
      { word: '呼びます', reading: 'よびます', romaji: 'yobimasu', sinoVi: 'HÔ', meaningVi: 'Gọi', exampleJp: 'タクシーを呼びましょうか。', exampleVi: 'Để tôi gọi taxi nhé?' },
      { word: '話します', reading: 'はなします', romaji: 'hanashimasu', sinoVi: 'THOẠI', meaningVi: 'Nói chuyện', exampleJp: '先生と話しています。', exampleVi: 'Đang nói chuyện với thầy.' },
    ],
    grammar: [
      {
        pattern: 'Quy tắc chia Thể て (Nhóm 1, 2, 3)',
        meaningVi: 'Cách chuyển động từ 3 nhóm sang thể て',
        structure: 'Nhóm 1: い・ち・り→って | み・び・に→んで | き→いて (行き→行って) | ぎ→いで | し→して',
        explanation:
          'Thể て là cấu trúc bản lề quan trọng nhất N5. Nhóm 2 chỉ việc bỏ ます + て (食べます→食べて, 見ます→見て); Nhóm 3: します→して, 来ます→来て. Riêng động từ ngoại lệ Nhóm 1 là 行きます → 行って (không chia 行いて).',
        examples: [
          { jp: '急いで駅へ行きます。', vi: 'Tôi vội vã đi ra nhà ga.' },
          { jp: '電車に乗って、大学へ行きます。', vi: 'Tôi lên tàu điện đi tới trường đại học.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể て đúng của 急ぎます (vội):',
            options: ['急いで', '急いて', '急って', '急んで'],
            correctAnswer: '急いで',
            explanation: 'Nhóm 1 kết thúc bằng ぎます chuyển thành いで.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể て đúng của 待ちます (đợi):',
            options: ['待って', '待いて', '待んで', '待して'],
            correctAnswer: '待って',
            explanation: 'Nhóm 1 kết thúc bằng ちます chuyển thành って.',
          },
        ],
      },
      {
        pattern: 'Vて ください (Yêu cầu, nhờ vả lịch sự)',
        meaningVi: 'Xin hãy / Vui lòng làm V',
        structure: '[Động từ thể て] + ください',
        explanation:
          'Dùng để nhờ vả, yêu cầu hoặc hướng dẫn người nghe thực hiện hành động một cách lịch sự. Có thể dùng để mời mọc nhẹ nhàng ("Xin mời ăn/ngồi").',
        examples: [
          { jp: 'ここに名前を書いてください。', vi: 'Xin hãy viết tên vào đây.' },
          { jp: 'ちょっと待ってください。', vi: 'Vui lòng đợi một chút.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành lời nhờ: ここに名前を（　）ください。',
            options: ['書いて', '書きて', '書って', '書いで'],
            correctAnswer: '書いて',
            explanation: '書きます chia thể て là 書いて.',
          },
        ],
      },
      {
        pattern: 'Vて います (Đang diễn ra)',
        meaningVi: 'Đang thực hiện hành động V',
        structure: '[Động từ thể て] + います / いません',
        explanation:
          'Diễn tả hành động đang xảy ra ngay tại thời điểm nói (giống thì hiện tại tiếp diễn). Khi hỏi đang làm gì dùng 今何をしていますか.',
        examples: [
          { jp: '今雨が降っています。', vi: 'Trời đang mưa.' },
          { jp: 'ミラーさんは今電話をかけています。', vi: 'Anh Miller đang gọi điện thoại.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu "Bây giờ tôi đang đọc báo": 今新聞を（　）。',
            options: ['読んでいます', '読みてください', '読みます', '読いました'],
            correctAnswer: '読んでいます',
            explanation: '読みます -> 読んで + います.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 15,
    slug: 'n5-bai-15',
    title: 'Bài 15: Xin phép, cấm đoán & trạng thái nghề nghiệp',
    summary: 'Mẫu câu Vて もいいですか, Vて はいけません và Vて います (trạng thái/nghề nghiệp).',
    isPro: true,
    objectives: [
      'Xin phép làm gì với Vて もいいですか',
      'Diễn tả sự cấm đoán bằng Vて はいけません',
      'Dùng Vて います chỉ trạng thái kéo dài, nơi ở, nghề nghiệp',
    ],
    cultureTip: 'Khi bị từ chối bằng すみません、ちょっと... có nghĩa là đối phương muốn nói không được nhưng tránh từ chối thẳng thừng.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ここで写真を撮ってもいいですか。' }],
        romaji: 'Koko de shashin o totte mo ii desu ka?',
        meaningVi: 'Tôi chụp ảnh ở đây được không?',
      },
      {
        speaker: 'Bảo vệ',
        segments: [{ text: 'いいえ、撮ってはいけません。' }],
        romaji: 'Iie, totte wa ikemasen.',
        meaningVi: 'Không, không được chụp ảnh đâu ạ.',
      },
    ],
    vocabulary: [
      { word: '置きます', reading: 'おきます', romaji: 'okimasu', sinoVi: 'TRÍ', meaningVi: 'Đặt, để', exampleJp: 'ここに荷物を置いてもいいですか。', exampleVi: 'Tôi để hành lý ở đây được không?' },
      { word: '作ります', reading: 'つくります', romaji: 'tsukurimasu', sinoVi: 'TÁC', meaningVi: 'Làm, chế tạo', exampleJp: '料理を作ります。', exampleVi: 'Tôi nấu ăn.' },
      { word: '売ります', reading: 'うります', romaji: 'urimasu', sinoVi: 'MẠI', meaningVi: 'Bán', exampleJp: 'この店でパンを売っています。', exampleVi: 'Cửa hàng này có bán bánh mì.' },
      { word: '知ります', reading: 'しります', romaji: 'shirimasu', sinoVi: 'TRI', meaningVi: 'Biết', exampleJp: '田中さんを知っていますか。', exampleVi: 'Bạn có biết anh Tanaka không?' },
      { word: '住みます', reading: 'すみます', romaji: 'sumimasu', sinoVi: 'TRÚ', meaningVi: 'Sống, cư trú', exampleJp: '東京に住んでいます。', exampleVi: 'Tôi đang sống ở Tokyo.' },
      { word: '研究します', reading: 'けんきゅうします', romaji: 'kenkyuu shimasu', sinoVi: 'NGHIÊN CỨU', meaningVi: 'Nghiên cứu', exampleJp: '大学で経済を研究しています。', exampleVi: 'Tôi nghiên cứu kinh tế ở đại học.' },
      { word: '資料', reading: 'しりょう', romaji: 'shiryou', sinoVi: 'TƯ LIỆU', meaningVi: 'Tài liệu', exampleJp: '資料をコピーしてもいいですか。', exampleVi: 'Tôi photo tài liệu được không?' },
      { word: 'カタログ', reading: 'かたろぐ', romaji: 'katarogu', sinoVi: '', meaningVi: 'Catalog', exampleJp: 'カタログをもらいました。', exampleVi: 'Tôi đã nhận cuốn catalog.' },
      { word: '独身', reading: 'どくしん', romaji: 'dokushin', sinoVi: 'ĐỘC THÂN', meaningVi: 'Độc thân', exampleJp: '兄はまだ独身です。', exampleVi: 'Anh trai tôi vẫn độc thân.' },
      { word: '禁煙', reading: 'きんえん', romaji: 'kinen', sinoVi: 'CẤM YÊN', meaningVi: 'Cấm hút thuốc', exampleJp: 'ここは禁煙ですから、吸ってはいけません。', exampleVi: 'Đây là khu cấm hút thuốc nên không được hút.' },
    ],
    grammar: [
      {
        pattern: 'Vて もいいですか / Vて はいけません',
        meaningVi: 'Làm V có được không? / Không được phép làm V',
        structure: '[Động từ thể て] + もいいです(か)  |  [Động từ thể て] + はいけません',
        explanation:
          'Vて もいいですか dùng để xin phép đối phương. Vて はいけません diễn tả quy định cấm đoán không được làm. Lưu ý khi từ chối lời xin phép của người trên hoặc khách, không dùng はいけません trực tiếp.',
        examples: [
          { jp: '鉛筆で書いてもいいですか。', vi: 'Tôi viết bằng bút chì được không?' },
          { jp: '教室でお酒を飲んではいけません。', vi: 'Không được uống rượu trong phòng học.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Xin phép ngồi đây: ここに（　）もいいですか。',
            options: ['座って', '座て', '座んで', '座いて'],
            correctAnswer: '座って',
            explanation: '座ります chia thể て là 座って.',
          },
        ],
      },
      {
        pattern: 'Vて います (Trạng thái & Nghề nghiệp)',
        meaningVi: 'Đang ở trạng thái... / Đang làm nghề...',
        structure: '住んでいます (đang sống) / 結婚しています (đã kết hôn) / 知っています (biết)',
        explanation:
          'Chỉ trạng thái kết quả kéo dài (đã kết hôn, biết ai đó, đang sống ở đâu) hoặc nghề nghiệp hiện tại. Chú ý đặc biệt: Phủ định của 知っています (biết) là 知りません (không dùng 知っていません).',
        examples: [
          { jp: 'わたしは大阪に住んでいます。', vi: 'Tôi đang sống tại Osaka.' },
          { jp: 'いいえ、その電話番号を知りません。', vi: 'Không, tôi không biết số điện thoại đó.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Trả lời "Tôi không biết": いいえ、（　）。',
            options: ['知りません', '知っていません', '知ります', '知ってません'],
            correctAnswer: '知りません',
            explanation: 'Phủ định của 知っています luôn là 知りません.',
          },
        ],
      },
      {
        pattern: 'N に 住みます / N で 働きます',
        meaningVi: 'Sống ở N / Làm việc tại N',
        structure: '[Địa điểm] + に 住んでいます  |  [Công ty] + で 働いています',
        explanation:
          '住みます đi với trợ từ に (chỉ nơi cư trú lâu dài), còn 働きます là động từ hành động nên nơi làm việc dùng trợ từ で.',
        examples: [
          { jp: '銀行で働いています。', vi: 'Tôi đang làm việc ở ngân hàng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 姉は東京（　）住んでいます。',
            options: ['に', 'を', 'へ', 'と'],
            correctAnswer: 'に',
            explanation: '住んでいます luôn đi với trợ từ に.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 16,
    slug: 'n5-bai-16',
    title: 'Bài 16: Nối nhiều hành động & Nối tính từ',
    summary: 'Chuỗi hành động Vて、Vて, sau khi Vて から, nối tính từ Aくて / Nで.',
    isPro: true,
    objectives: [
      'Liệt kê hành động theo trình tự thời gian bằng Vて、Vて',
      'Diễn tả hành động kế tiếp bằng Vて から',
      'Nối nhiều tính từ hoặc danh từ trong một câu bằng Aくて / Aなで / Nで',
    ],
    cultureTip: 'Không được dùng Vて để nối hai tính từ trái nghĩa nhau (ví dụ: đắt nhưng ngon phải dùng が chứ không dùng くて).',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: '朝起きて、何をしてから会社へ行きますか。' }],
        romaji: 'Asa okite, nani o shite kara kaisha e ikimasu ka?',
        meaningVi: 'Sáng dậy, sau khi làm gì bạn mới đi công ty?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '朝ごはんを食べてから行きます。' }],
        romaji: 'Asagohan o tabete kara ikimasu.',
        meaningVi: 'Sau khi ăn sáng xong tôi mới đi.',
      },
    ],
    vocabulary: [
      { word: '乗ります', reading: 'のります', romaji: 'norimasu', sinoVi: 'THỪA', meaningVi: 'Lên (xe, tàu)', exampleJp: '電車に乗ります。', exampleVi: 'Tôi lên tàu điện.' },
      { word: '降ります', reading: 'おります', romaji: 'orimasu', sinoVi: 'GIÁNG', meaningVi: 'Xuống (xe, tàu)', exampleJp: '次の駅で降ります。', exampleVi: 'Tôi xuống ở ga tiếp theo.' },
      { word: '乗り換えます', reading: 'のりかえます', romaji: 'norikaemasu', sinoVi: 'THỪA HOÁN', meaningVi: 'Chuyển tàu / xe', exampleJp: '新宿で乗り換えます。', exampleVi: 'Tôi chuyển tuyến ở Shinjuku.' },
      { word: '浴びます', reading: 'あびます', romaji: 'abimasu', sinoVi: 'DỤC', meaningVi: 'Tắm (vòi sen)', exampleJp: 'シャワーを浴びます。', exampleVi: 'Tôi tắm vòi sen.' },
      { word: '入れます', reading: 'いれます', romaji: 'iremasu', sinoVi: 'NHẬP', meaningVi: 'Cho vào, bỏ vào', exampleJp: 'コーヒーに砂糖を入れます。', exampleVi: 'Tôi bỏ đường vào cà phê.' },
      { word: '出します', reading: 'だします', romaji: 'dashimasu', sinoVi: 'XUẤT', meaningVi: 'Lấy ra, gửi, nộp', exampleJp: 'レポートを出します。', exampleVi: 'Tôi nộp báo cáo.' },
      { word: '若い', reading: 'わかい', romaji: 'wakai', sinoVi: 'NHƯỢC', meaningVi: 'Trẻ trung', exampleJp: '先生は若くて元気です。', exampleVi: 'Thầy giáo trẻ và khỏe.' },
      { word: '長い', reading: 'ながい', romaji: 'nagai', sinoVi: 'TRƯỜNG', meaningVi: 'Dài', exampleJp: '髪が長いです。', exampleVi: 'Tóc dài.' },
      { word: '短い', reading: 'みじかい', romaji: 'mijikai', sinoVi: 'ĐOẢN', meaningVi: 'Ngắn', exampleJp: '鉛筆が短いです。', exampleVi: 'Bút chì ngắn.' },
      { word: '頭がいい', reading: 'あたまがいい', romaji: 'atama ga ii', sinoVi: 'ĐẦU', meaningVi: 'Thông minh', exampleJp: '彼は頭がいいです。', exampleVi: 'Anh ấy thông minh.' },
    ],
    grammar: [
      {
        pattern: 'V1て、V2て、V3ます / V1て から V2',
        meaningVi: 'Làm V1 rồi V2 rồi V3 / Sau khi V1 xong mới V2',
        structure: 'V1て、V2て、V3  |  V1て + から + V2',
        explanation:
          'Thể て nối nhiều động từ theo trình tự xảy ra. Thì của cả câu (hiện tại hay quá khứ) được quyết định bởi động từ cuối cùng. V1て から nhấn mạnh V1 phải kết thúc hoàn toàn rồi mới làm V2.',
        examples: [
          { jp: '朝ジョギングをして、シャワーを浴びて、会社へ行きます。', vi: 'Sáng tôi chạy bộ, tắm rồi đi làm.' },
          { jp: '仕事が終わってから、飲みに行きます。', vi: 'Sau khi xong việc tôi sẽ đi uống.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: うちに（　）から、晩ごはんを作ります。',
            options: ['帰って', '帰て', '帰る', '帰った'],
            correctAnswer: '帰って',
            explanation: 'Cấu trúc Vて + から: 帰ります -> 帰って + から.',
          },
        ],
      },
      {
        pattern: 'A-い (くて) / A-な (で) / N (で)',
        meaningVi: 'Nối các tính từ hoặc danh từ cùng chiều',
        structure: '[A-い bỏ い] + くて、... | [A-な / N] + で、...',
        explanation:
          'Dùng để liệt kê nhiều đặc điểm cùng tính chất tốt hoặc cùng xấu. Tính từ đuôi い đổi thành くて (いい → よくて); tính từ な và danh từ thêm で.',
        examples: [
          { jp: 'この部屋は広くて明るいです。', vi: 'Căn phòng này rộng và sáng sủa.' },
          { jp: 'ミラーさんはハンサムで親切です。', vi: 'Anh Miller vừa đẹp trai vừa tốt bụng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nối 2 tính từ: 大阪は（　）、おいしいものがたくさんあります。',
            options: ['にぎやかで', 'にぎやかくて', 'にぎやかなで', 'にぎやか'],
            correctAnswer: 'にぎやかで',
            explanation: 'にぎやか là tính từ な nên nối bằng で.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 が Aです (Miêu tả bộ phận)',
        meaningVi: 'N1 có bộ phận N2 như thế nào',
        structure: '[Chủ thể] + は + [Bộ phận / Thuộc tính] + が + [Tính từ]',
        explanation:
          'Dùng để miêu tả đặc điểm ngoại hình hoặc tính chất nổi bật của người, vật, địa danh (Maria tóc dài, Hà Nội đồ ăn ngon).',
        examples: [
          { jp: 'マリアさんは髪が長いです。', vi: 'Chị Maria có mái tóc dài.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: あの人は背（　）高いです。',
            options: ['が', 'を', 'で', 'へ'],
            correctAnswer: 'が',
            explanation: 'Bộ phận thuộc tính (背 - chiều cao) đi với trợ từ が.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 17,
    slug: 'n5-bai-17',
    title: 'Bài 17: Thể ない (Nai-form) & Nghĩa vụ',
    summary: 'Cách chia thể ない; mẫu câu Vない でください, Vなければなりません, Vなくてもいいです.',
    isPro: true,
    objectives: [
      'Chia thành thạo động từ 3 nhóm sang thể ない',
      'Đề nghị đừng làm gì với Vない でください',
      'Phân biệt bắt buộc (なければなりません) và không cần thiết (なくてもいいです)',
    ],
    cultureTip: 'Lưu ý: あります chia phủ định ngắn là ない (không phải あらない).',
    dialogue: [
      {
        speaker: 'Bác sĩ',
        segments: [{ text: '二、三日お風呂に入らないでください。' }],
        romaji: 'Ni, sannichi ofuro ni hairanaide kudasai.',
        meaningVi: 'Xin đừng tắm bồn trong 2, 3 ngày nhé.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '薬は飲まなければなりませんか。' }],
        romaji: 'Kusuri wa nomanakereba narimasen ka?',
        meaningVi: 'Tôi có phải uống thuốc không ạ?',
      },
    ],
    vocabulary: [
      { word: '覚えます', reading: 'おぼえます', romaji: 'oboemasu', sinoVi: 'GIÁC', meaningVi: 'Nhớ, ghi nhớ', exampleJp: '新しい単語を覚えます。', exampleVi: 'Tôi ghi nhớ từ mới.' },
      { word: '忘れます', reading: 'わすれます', romaji: 'wasuremasu', sinoVi: 'VONG', meaningVi: 'Quên', exampleJp: 'パスポートを忘れないでください。', exampleVi: 'Đừng quên hộ chiếu nhé.' },
      { word: 'なくします', reading: 'なくします', romaji: 'nakushimasu', sinoVi: '', meaningVi: 'Làm mất', exampleJp: '財布をなくしました。', exampleVi: 'Tôi làm mất ví rồi.' },
      { word: '払います', reading: 'はらいます', romaji: 'haraimasu', sinoVi: 'PHẤT', meaningVi: 'Trả tiền', exampleJp: 'お金を払わなければなりません。', exampleVi: 'Phải trả tiền.' },
      { word: '返します', reading: 'かえします', romaji: 'kaeshimasu', sinoVi: 'PHẢN', meaningVi: 'Trả lại', exampleJp: '本を返さなければなりません。', exampleVi: 'Tôi phải trả sách.' },
      { word: '脱ぎます', reading: 'ぬぎます', romaji: 'nugimasu', sinoVi: 'THOÁT', meaningVi: 'Cởi (giày, áo)', exampleJp: '靴を脱いでください。', exampleVi: 'Xin hãy cởi giày.' },
      { word: '心配します', reading: 'しんぱいします', romaji: 'shinpai shimasu', sinoVi: 'TÂM PHỐI', meaningVi: 'Lo lắng', exampleJp: '心配しないでください。', exampleVi: 'Xin đừng lo lắng.' },
      { word: '残業します', reading: 'ざんぎょうします', romaji: 'zangyou shimasu', sinoVi: 'TÀN NGHIỆP', meaningVi: 'Làm thêm giờ', exampleJp: '今日は残業しなくてもいいです。', exampleVi: 'Hôm nay không cần tăng ca cũng được.' },
      { word: '薬', reading: 'くすり', romaji: 'kusuri', sinoVi: 'DƯỢC', meaningVi: 'Thuốc', exampleJp: '毎日薬を飲みます。', exampleVi: 'Mỗi ngày tôi uống thuốc.' },
      { word: '大切', reading: 'たいせつ', romaji: 'taisetsu', sinoVi: 'ĐẠI THIẾT', meaningVi: 'Quan trọng, quý giá', exampleJp: '健康は大切です。', exampleVi: 'Sức khỏe rất quan trọng.' },
    ],
    grammar: [
      {
        pattern: 'Quy tắc thể ない & Vない でください',
        meaningVi: 'Xin đừng làm V',
        structure: '[Động từ thể ない] + でください',
        explanation:
          'Nhóm 1: đổi cột い sang cột あ + ない (riêng い → わ + ない, vd: 買います → 買わない). Nhóm 2: bỏ ます + ない. Nhóm 3: します → しない, 来ます → 来ない (こない). Vない でください khuyên hoặc yêu cầu ai không làm gì.',
        examples: [
          { jp: 'ここで写真を撮らないでください。', vi: 'Xin đừng chụp ảnh ở đây.' },
          { jp: '無理をしないでください。', vi: 'Xin đừng làm quá sức.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể ない đúng của 払います (trả tiền):',
            options: ['払わない', '払あない', '払いない', '払ってない'],
            correctAnswer: '払わない',
            explanation: 'Động từ nhóm 1 kết thúc bằng い (trước ます) chuyển thành わない.',
          },
        ],
      },
      {
        pattern: 'Vなければなりません (Nghĩa vụ bắt buộc)',
        meaningVi: 'Phải làm V',
        structure: '[Vない bỏ い] + ければなりません',
        explanation:
          'Diễn tả nghĩa vụ bắt buộc phải làm theo quy định hoặc hoàn cảnh ("phải làm gì đó"). Khi muốn hỏi đối phương "Tôi có phải làm không?", nói 「～なければなりませんか」.',
        examples: [
          { jp: '毎日漢字を覚えなければなりません。', vi: 'Mỗi ngày đều phải học thuộc Kanji.' },
          { jp: '今日中にレポートを出さなければなりません。', vi: 'Trong hôm nay phải nộp báo cáo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Phải uống thuốc": 薬を（　）。',
            options: ['飲まなければなりません', '飲まないでください', '飲まなくてもいいです', '飲んでください'],
            correctAnswer: '飲まなければなりません',
            explanation: 'Bắt buộc làm gì dùng Vなければなりません (飲みます -> 飲まない -> 飲まなければなりません).',
          },
        ],
      },
      {
        pattern: '[Tân ngữ] は (Nhấn mạnh chủ đề thay を)',
        meaningVi: 'Riêng đối tượng N thì...',
        structure: '[Danh từ] + は + ... (thay thế を / が)',
        explanation:
          'Khi muốn đưa tân ngữ lên đầu câu làm chủ đề nhấn mạnh hoặc đối chiếu, trợ từ は thay thế trực tiếp cho を hoặc が.',
        examples: [
          { jp: '荷物はここに置いてください。', vi: 'Riêng hành lý thì hãy đặt ở đây nhé.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Đưa 薬 lên đầu câu nhấn mạnh: 薬（　）毎日飲んでください。',
            options: ['は', 'に', 'で', 'へ'],
            correctAnswer: 'は',
            explanation: 'は thay thế cho を để nhấn mạnh tân ngữ ở đầu câu.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 18,
    slug: 'n5-bai-18',
    title: 'Bài 18: Thể từ điển (Vる) & Khả năng・Sở thích',
    summary: 'Quy tắc đổi về thể từ điển; mẫu câu Vる ことができます, 趣味は Vることです, まえに.',
    isPro: true,
    objectives: [
      'Đưa động từ 3 nhóm về dạng nguyên mẫu (thể từ điển Vる)',
      'Diễn tả khả năng bằng N / Vる ことができます',
      'Nói sở thích và trình tự "trước khi làm gì" với まえに',
    ],
    cultureTip: 'Thể từ điển là dạng xuất hiện khi bạn tra từ điển Nhật–Việt.',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [{ text: 'ミンさんの趣味は何ですか。' }],
        romaji: 'Min-san no shumi wa nan desu ka?',
        meaningVi: 'Sở thích của Minh là gì?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '写真を撮ることです。' }],
        romaji: 'Shashin o toru koto desu.',
        meaningVi: 'Là chụp ảnh ạ.',
      },
    ],
    vocabulary: [
      { word: 'できます', reading: 'できます', romaji: 'dekimasu', sinoVi: 'XUẤT LAI', meaningVi: 'Có thể làm được', exampleJp: '日本語ができます。', exampleVi: 'Tôi biết tiếng Nhật.' },
      { word: '洗います', reading: 'あらいます', romaji: 'araimasu', sinoVi: 'TẨY', meaningVi: 'Rửa', exampleJp: '食べるまえに手を洗います。', exampleVi: 'Trước khi ăn tôi rửa tay.' },
      { word: '弾きます', reading: 'ひきます', romaji: 'hikimasu', sinoVi: 'ĐÀN', meaningVi: 'Chơi (đàn piano, guitar)', exampleJp: 'ピアノを弾くことができます。', exampleVi: 'Tôi có thể chơi đàn piano.' },
      { word: '歌います', reading: 'うたいます', romaji: 'utaimasu', sinoVi: 'CA', meaningVi: 'Hát', exampleJp: '日本の歌を歌うことができます。', exampleVi: 'Tôi có thể hát bài hát Nhật.' },
      { word: '集めます', reading: 'あつめます', romaji: 'atsumemasu', sinoVi: 'TẬP', meaningVi: 'Sưu tầm, thu thập', exampleJp: '趣味は切手を集めることです。', exampleVi: 'Sở thích của tôi là sưu tầm tem.' },
      { word: '捨てます', reading: 'すてます', romaji: 'sutemasu', sinoVi: 'XẢ', meaningVi: 'Vứt bỏ', exampleJp: 'ゴミを捨てます。', exampleVi: 'Tôi đi đổ rác.' },
      { word: '趣味', reading: 'しゅみ', romaji: 'shumi', sinoVi: 'THÚ VỊ', meaningVi: 'Sở thích', exampleJp: '趣味は読書です。', exampleVi: 'Sở thích là đọc sách.' },
      { word: '日記', reading: 'にっき', romaji: 'nikki', sinoVi: 'NHẬT KÝ', meaningVi: 'Nhật ký', exampleJp: '寝るまえに日記を書きます。', exampleVi: 'Trước khi ngủ tôi viết nhật ký.' },
      { word: '現金', reading: 'げんきん', romaji: 'genkin', sinoVi: 'HIỆN KIM', meaningVi: 'Tiền mặt', exampleJp: '現金で払います。', exampleVi: 'Tôi trả bằng tiền mặt.' },
      { word: 'ぜひ', reading: 'ぜひ', romaji: 'zehi', sinoVi: 'THỊ PHI', meaningVi: 'Nhất định', exampleJp: 'ぜひ遊びに来てください。', exampleVi: 'Nhất định hãy đến chơi nhé.' },
    ],
    grammar: [
      {
        pattern: 'Thể từ điển (Vる) & Vる ことができます',
        meaningVi: 'Có thể làm V',
        structure: '[Danh từ / Vる + こと] + が できます',
        explanation:
          'Nhóm 1: đổi cột い sang cột う (書きます → 書く). Nhóm 2: bỏ ます + る (食べます → 食べる). Nhóm 3: します → する, 来ます → 来る (くる). Thêm こと biến động từ thành cụm danh từ để kết hợp với が できます.',
        examples: [
          { jp: '漢字を読むことができます。', vi: 'Tôi có thể đọc chữ Kanji.' },
          { jp: 'カードで払うことができますか。', vi: 'Có thể thanh toán bằng thẻ được không?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Đưa động từ 泳ぎます (bơi) về thể từ điển:',
            options: ['泳ぐ', '泳く', '泳ぎる', '泳いだ'],
            correctAnswer: '泳ぐ',
            explanation: 'ぎ đổi sang cột う tương ứng là ぐ -> 泳ぐ.',
          },
        ],
      },
      {
        pattern: '趣味は [N / Vること] です',
        meaningVi: 'Sở thích của tôi là...',
        structure: '[Danh từ] / [Động từ thể từ điển + こと] + です',
        explanation:
          'Khi sở thích là một hành động cụ thể ("xem phim", "vẽ tranh"), dùng Vる + こと để danh từ hóa hành động đó trước です.',
        examples: [
          { jp: 'わたしの趣味は旅行することです。', vi: 'Sở thích của tôi là đi du lịch.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: わたしの趣味は音楽を（　）ことです。',
            options: ['聞く', '聞き', '聞いて', '聞いた'],
            correctAnswer: '聞く',
            explanation: 'Trước こと dùng động từ thể từ điển (聞く).',
          },
        ],
      },
      {
        pattern: '[V1る / N の / Thời gian] まえに、V2',
        meaningVi: 'Trước khi V1 / Trước N...',
        structure: '[Vる / N の / Khoảng thời gian] + まえに + V2',
        explanation:
          'Dù V2 ở quá khứ hay hiện tại, động từ đứng trước まえに LUÔN để ở thể từ điển (Vる). Nếu đi với danh từ phải nối bằng の (食事のまえに).',
        examples: [
          { jp: '日本へ来るまえに、日本語を勉強しました。', vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.' },
          { jp: '三日まえに京都へ帰りました。', vi: '3 ngày trước tôi đã về Kyoto.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 薬はご飯を（　）まえに飲みます。',
            options: ['食べる', '食べた', '食べて', '食べます'],
            correctAnswer: '食べる',
            explanation: 'Trước まえに luôn dùng thể từ điển Vる.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 19,
    slug: 'n5-bai-19',
    title: 'Bài 19: Thể た (Ta-form), Kinh nghiệm & Liệt kê',
    summary: 'Chia thể た; mẫu câu Vた ことがあります (đã từng), Vたり〜たりします, なります.',
    isPro: true,
    objectives: [
      'Chia động từ sang thể た (giống quy tắc thể て, thay て/で bằng た/だ)',
      'Kể về trải nghiệm từng làm trong quá khứ bằng Vた ことがあります',
      'Liệt kê hành động tiêu biểu bằng Vたり〜たりします và diễn tả sự biến đổi なります',
    ],
    cultureTip: 'Đừng nhầm Vた ことがあります (trải nghiệm từng làm trong đời) với quá khứ đơn Vました (sự việc vừa làm).',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: '富士山に登ったことがありますか。' }],
        romaji: 'Fujisan ni nobotta koto ga arimasu ka?',
        meaningVi: 'Bạn đã từng leo núi Phú Sĩ bao giờ chưa?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'いいえ、一度もありません。' }],
        romaji: 'Iie, ichido mo arimasen.',
        meaningVi: 'Chưa, tôi chưa từng leo lần nào.',
      },
    ],
    vocabulary: [
      { word: '登ります', reading: 'のぼります', romaji: 'noborimasu', sinoVi: 'ĐĂNG', meaningVi: 'Leo (núi)', exampleJp: '山に登ったことがあります。', exampleVi: 'Tôi đã từng leo núi.' },
      { word: '泊まります', reading: 'とまります', romaji: 'tomarimasu', sinoVi: 'BẠC', meaningVi: 'Trọ lại, ở qua đêm', exampleJp: 'ホテルに泊まります。', exampleVi: 'Tôi ở khách sạn.' },
      { word: '掃除します', reading: 'そうじします', romaji: 'souji shimasu', sinoVi: 'TẢO TRỪ', meaningVi: 'Dọn dẹp', exampleJp: '部屋を掃除したりします。', exampleVi: 'Tôi dọn phòng v.v.' },
      { word: '洗濯します', reading: 'せんたくします', romaji: 'sentaku shimasu', sinoVi: 'TẨY TRẠC', meaningVi: 'Giặt giũ', exampleJp: '日曜日に洗濯します。', exampleVi: 'Chủ nhật tôi giặt đồ.' },
      { word: 'なります', reading: 'なります', romaji: 'narimasu', sinoVi: 'THÀNH', meaningVi: 'Trở nên, trở thành', exampleJp: '暖かくなりました。', exampleVi: 'Trời đã trở nên ấm áp.' },
      { word: '眠い', reading: 'ねむい', romaji: 'nemui', sinoVi: 'MIÊN', meaningVi: 'Buồn ngủ', exampleJp: '眠くなりました。', exampleVi: 'Tôi buồn ngủ rồi.' },
      { word: '強い', reading: 'つよい', romaji: 'tsuyoi', sinoVi: 'CƯỜNG', meaningVi: 'Mạnh mẽ', exampleJp: '風が強いです。', exampleVi: 'Gió mạnh.' },
      { word: '弱い', reading: 'よわい', romaji: 'yowai', sinoVi: 'NHƯỢC', meaningVi: 'Yếu ớt', exampleJp: '体が弱いです。', exampleVi: 'Cơ thể yếu.' },
      { word: '一度も', reading: 'いちども', romaji: 'ichido mo', sinoVi: 'NHẤT ĐỘ', meaningVi: 'Một lần cũng (không)', exampleJp: '一度も見たことがありません。', exampleVi: 'Chưa từng thấy lần nào.' },
      { word: 'だんだん', reading: 'だんだん', romaji: 'dandan', sinoVi: '', meaningVi: 'Dần dần', exampleJp: 'だんだん上手になりました。', exampleVi: 'Dần dần đã giỏi lên.' },
    ],
    grammar: [
      {
        pattern: 'Vた ことがあります',
        meaningVi: 'Đã từng làm V',
        structure: '[Động từ thể た] + ことがあります / ありません',
        explanation:
          'Diễn tả kinh nghiệm đã từng trải qua ít nhất một lần trong đời tính đến hiện tại. Thể た chia hoàn toàn giống thể て nhưng thay て → た, で → だ.',
        examples: [
          { jp: '日本へ行ったことがあります。', vi: 'Tôi đã từng đi Nhật Bản.' },
          { jp: 'すしを食べたことがありません。', vi: 'Tôi chưa từng ăn sushi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể た của 泊まります (ở trọ): ホテルに（　）ことがあります。',
            options: ['泊まった', '泊まいた', '泊まんだ', '泊まりた'],
            correctAnswer: '泊まった',
            explanation: '泊まります -> thể て 泊まって -> thể た 泊まった.',
          },
        ],
      },
      {
        pattern: 'V1たり、V2たり します',
        meaningVi: 'Làm những việc như V1, V2...',
        structure: '[V1 thể た] + り、[V2 thể た] + り + します',
        explanation:
          'Liệt kê một số hành động tiêu biểu trong ngày nghỉ hoặc chuỗi hoạt động không nhất thiết theo thứ tự thời gian. Chia thì ở động từ します cuối câu.',
        examples: [
          { jp: '日曜日は本を読んだり、音楽を聞いたりします。', vi: 'Chủ nhật tôi đọc sách, nghe nhạc v.v.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 休みの日は掃除（　）、洗濯（　）します。',
            options: ['したり / したり', 'して / して', 'した / した', 'する / する'],
            correctAnswer: 'したり / したり',
            explanation: 'Cấu trúc liệt kê hành động dùng Vたり〜Vたりします.',
          },
        ],
      },
      {
        pattern: 'A-い (く) / A-な (に) / N (に) + なります',
        meaningVi: 'Trở nên / Trở thành...',
        structure: '[A-い bỏ い] + く なります  |  [A-な / N] + に なります',
        explanation:
          'Diễn tả sự biến đổi trạng thái tự nhiên hoặc theo thời gian. Tính từ い đổi い → く, tính từ な và danh từ thêm に trước なります.',
        examples: [
          { jp: '来月二十歳になります。', vi: 'Tháng sau tôi tròn 20 tuổi.' },
          { jp: '日本語が上手になりましたね。', vi: 'Tiếng Nhật của bạn đã giỏi lên rồi nhỉ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: もうすぐ春です。暖かく（　）。',
            options: ['なります', 'します', 'あります', 'います'],
            correctAnswer: 'なります',
            explanation: 'Biến đổi thời tiết tự nhiên dùng Aく + なります.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 20,
    slug: 'n5-bai-20',
    title: 'Bài 20: Thể thông thường (普通形 - Thân mật)',
    summary: 'Cách chuyển toàn bộ động từ, tính từ, danh từ từ thể lịch sự sang thể thông thường.',
    isPro: true,
    objectives: [
      'Nắm quy tắc chuyển 4 thì của Động từ, Tính từ い/な, Danh từ sang thể thông thường',
      'Giao tiếp thân mật với bạn bè, người thân (bỏ か trong câu hỏi và lên giọng)',
      'Chuẩn bị nền tảng bắt buộc cho mệnh đề phụ ở N5–N4',
    ],
    cultureTip: 'Chỉ dùng thể thông thường với bạn thân, người trong gia đình hoặc người nhỏ tuổi hơn thân thiết.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: '明日、東京へ行く？' }],
        romaji: 'Ashita, Toukyou e iku?',
        meaningVi: 'Mai cậu có đi Tokyo không?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'うん、行くよ。' }],
        romaji: 'Un, iku yo.',
        meaningVi: 'Ừ, tớ đi đấy.',
      },
    ],
    vocabulary: [
      { word: '要ります', reading: 'いります', romaji: 'irimasu', sinoVi: 'YẾU', meaningVi: 'Cần (dùng trợ từ が)', exampleJp: 'ビザが要りますか。— うん、要るよ。', exampleVi: 'Có cần visa không? — Ừ, cần đấy.' },
      { word: '調べます', reading: 'しらべます', romaji: 'shirabemasu', sinoVi: 'ĐIỀU', meaningVi: 'Tra cứu, tìm hiểu', exampleJp: '辞書で調べる。', exampleVi: 'Tra bằng từ điển.' },
      { word: '修理します', reading: 'しゅうりします', romaji: 'shuuri shimasu', sinoVi: 'TU LÝ', meaningVi: 'Sửa chữa', exampleJp: '自転車を修理した。', exampleVi: 'Tôi đã sửa xe đạp.' },
      { word: '僕', reading: 'ぼく', romaji: 'boku', sinoVi: 'BỘC', meaningVi: 'Tớ, mình (nam giới dùng)', exampleJp: '僕も行く。', exampleVi: 'Tớ cũng đi.' },
      { word: '君', reading: 'きみ', romaji: 'kimi', sinoVi: 'QUÂN', meaningVi: 'Cậu (thân mật)', exampleJp: '君はどう思う？', exampleVi: 'Cậu nghĩ sao?' },
      { word: 'うん', reading: 'うん', romaji: 'un', sinoVi: '', meaningVi: 'Ừ (thân mật của はい)', exampleJp: 'うん、わかった。', exampleVi: 'Ừ, hiểu rồi.' },
      { word: 'ううん', reading: 'ううん', romaji: 'uun', sinoVi: '', meaningVi: 'Không (thân mật của いいえ)', exampleJp: 'ううん、大丈夫。', exampleVi: 'Không sao đâu.' },
      { word: '物価', reading: 'ぶっか', romaji: 'bukka', sinoVi: 'VẬT GIÁ', meaningVi: 'Vật giá, giá cả', exampleJp: '東京は物価が高い。', exampleVi: 'Tokyo vật giá đắt đỏ.' },
      { word: '着物', reading: 'きもの', romaji: 'kimono', sinoVi: 'TRƯỚC VẬT', meaningVi: 'Áo Kimono', exampleJp: '着物を着たことがある？', exampleVi: 'Cậu từng mặc Kimono chưa?' },
      { word: 'ビザ', reading: 'びざ', romaji: 'biza', sinoVi: '', meaningVi: 'Thị thực (Visa)', exampleJp: '日本へ行くのにビザが要る。', exampleVi: 'Đi Nhật cần có visa.' },
    ],
    grammar: [
      {
        pattern: 'Thể thông thường của Động từ (Vる・Vない・Vた・Vなかった)',
        meaningVi: '4 dạng ngắn của động từ',
        structure: 'Vます → Vる | Vません → Vない | Vました → Vた | Vませんでした → Vなかった',
        explanation:
          'Chuyển ます thành Vる (thể từ điển), ません thành Vない, ました thành Vた, ませんでした thành Vなかった (bỏ い của ない thêm かった).',
        examples: [
          { jp: '昨日ご飯を食べなかった。', vi: 'Hôm qua tớ không ăn cơm.' },
          { jp: '明日学校へ行く？', vi: 'Mai cậu đi học không?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển 飲みませんでした sang thể thông thường:',
            options: ['飲まなかった', '飲まない', '飲んだ', '飲むなかった'],
            correctAnswer: '飲まなかった',
            explanation: '飲みません -> 飲まない -> quá khứ 飲まなかった.',
          },
        ],
      },
      {
        pattern: 'Thể thông thường của Tính từ & Danh từ',
        meaningVi: 'Bỏ です / đổi です thành だ',
        structure: '[A-い] bỏ です | [A-な / N]: だ / じゃない / だった / じゃなかった',
        explanation:
          'Tính từ い chỉ cần bỏ です (暑かった, 暑くない). Danh từ và tính từ な hiện tại khẳng định thêm だ (hay lược trong hội thoại), phủ định じゃない, quá khứ だった, phủ định quá khứ じゃなかった.',
        examples: [
          { jp: '昨日のテストは難しかった？— ううん、簡単だった。', vi: 'Bài test hôm qua khó không? — Không, dễ lắm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển 日曜日でした sang thể thông thường:',
            options: ['日曜日だった', '日曜日だ', '日曜日じゃない', '日曜日でした'],
            correctAnswer: '日曜日だった',
            explanation: 'Quá khứ khẳng định danh từ thể thông thường là Nだった.',
          },
        ],
      },
      {
        pattern: 'Câu hỏi thân mật (Lược か, lên giọng)',
        meaningVi: 'Hỏi thân mật với bạn bè',
        structure: '[Thể thông thường (N/A-な bỏ だ)] + ↗',
        explanation:
          'Trong hội thoại thân mật, bỏ trợ từ か và lên giọng ở cuối câu. Riêng câu hỏi danh từ hoặc tính từ な phải bỏ だ ở hiện tại khẳng định (ví dụ: 元気？ chứ không nói 元気だ？).',
        examples: [
          { jp: '今、暇？— うん、暇だよ。', vi: 'Giờ cậu rảnh không? — Ừ, tớ rảnh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu hỏi thân mật tự nhiên: "Cậu có thích cà phê không?"',
            options: ['コーヒー、好き？', 'コーヒー、好きだか？', 'コーヒー、好きですか？', 'コーヒー、好きだ？'],
            correctAnswer: 'コーヒー、好き？',
            explanation: 'Câu hỏi thân mật tính từ な bỏ だ và bỏ か.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 21,
    slug: 'n5-bai-21',
    title: 'Bài 21: Nêu ý kiến と思います & Trích dẫn と言います',
    summary: 'Sử dụng mệnh đề thể thông thường trước と 思います, と 言いました và でしょう.',
    isPro: true,
    objectives: [
      'Bày tỏ suy nghĩ, quan điểm cá nhân với 〜と思います',
      'Trích dẫn lời nói của người khác với 〜と言いました',
      'Hỏi xác nhận đồng tình nhẹ nhàng bằng 〜でしょう？',
    ],
    cultureTip: 'Khi không đồng ý với ý kiến của ai, dùng そうですね... nhưng tránh phản bác quá gay gắt.',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [{ text: '明日は雨が降ると思いますか。' }],
        romaji: 'Ashita wa ame ga furu to omoimasu ka?',
        meaningVi: 'Bạn có nghĩ ngày mai trời sẽ mưa không?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'いいえ、降らないと思います。' }],
        romaji: 'Iie, furanai to omoimasu.',
        meaningVi: 'Không, tôi nghĩ trời sẽ không mưa đâu.',
      },
    ],
    vocabulary: [
      { word: '思います', reading: 'おもいます', romaji: 'omoimasu', sinoVi: 'TƯ', meaningVi: 'Nghĩ, cho rằng', exampleJp: '日本は安全だと思います。', exampleVi: 'Tôi nghĩ Nhật Bản an toàn.' },
      { word: '言います', reading: 'いいます', romaji: 'iimasu', sinoVi: 'NGÔN', meaningVi: 'Nói', exampleJp: '寝るまえに「おやすみなさい」と言います。', exampleVi: 'Trước khi ngủ nói "Chúc ngủ ngon".' },
      { word: '勝ちます', reading: 'かちます', romaji: 'kachimasu', sinoVi: 'THẮNG', meaningVi: 'Thắng', exampleJp: '試合に勝つと思います。', exampleVi: 'Tôi nghĩ sẽ thắng trận đấu.' },
      { word: '負けます', reading: 'まけます', romaji: 'makemasu', sinoVi: 'PHỤ', meaningVi: 'Thua', exampleJp: '負けないと思います。', exampleVi: 'Tôi nghĩ sẽ không thua.' },
      { word: '役に立ちます', reading: 'やくにたちます', romaji: 'yaku ni tachimasu', sinoVi: 'DỊCH LẬP', meaningVi: 'Có ích, giúp ích', exampleJp: 'この本はとても役に立ちます。', exampleVi: 'Cuốn sách này rất có ích.' },
      { word: '便利', reading: 'べんり', romaji: 'benri', sinoVi: 'TIỆN LỢI', meaningVi: 'Tiện lợi', exampleJp: 'スマホは便利だと思います。', exampleVi: 'Tôi thấy smartphone rất tiện.' },
      { word: '不便', reading: 'ふべん', romaji: 'fuben', sinoVi: 'BẤT TIỆN', meaningVi: 'Bất tiện', exampleJp: '車がないと不便です。', exampleVi: 'Không có xe thì bất tiện.' },
      { word: '意見', reading: 'いけん', romaji: 'iken', sinoVi: 'Ý KIẾN', meaningVi: 'Ý kiến', exampleJp: 'あなたの意見を聞きたいです。', exampleVi: 'Tôi muốn nghe ý kiến của bạn.' },
      { word: 'ニュース', reading: 'にゅーす', romaji: 'nyuusu', sinoVi: '', meaningVi: 'Tin tức', exampleJp: 'ニュースを見ましたか。', exampleVi: 'Bạn đã xem tin tức chưa?' },
      { word: 'たぶん', reading: 'たぶん', romaji: 'tabun', sinoVi: 'ĐA PHÂN', meaningVi: 'Có lẽ, chắc là', exampleJp: 'たぶん大丈夫だと思います。', exampleVi: 'Chắc có lẽ không sao đâu.' },
    ],
    grammar: [
      {
        pattern: '[Thể thông thường] と 思います',
        meaningVi: 'Tôi nghĩ rằng... / Tôi cho rằng...',
        structure: '[Mệnh đề thể thông thường] + と 思います',
        explanation:
          'Mệnh đề đứng trước と BẮT BUỘC phải chia về thể thông thường (danh từ/tính từ な nhớ giữ だ: 便利だと思います). Khi nói "tôi nghĩ là không...", phần phủ định đặt ở động từ bên trong (降らないと思います).',
        examples: [
          { jp: '田中さんはもう帰ったと思います。', vi: 'Tôi nghĩ anh Tanaka đã về rồi.' },
          { jp: '物価は高いですが、便利だと思います。', vi: 'Vật giá đắt nhưng tôi thấy tiện lợi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 駅の前はとても便利（　）思います。',
            options: ['だと', 'と', 'なと', 'ですと'],
            correctAnswer: 'だと',
            explanation: 'Tính từ な (便利) đứng trước と 思います phải giữ だ -> 便利だと思います.',
          },
        ],
      },
      {
        pattern: '「Lời nói」/ [Thể thông thường] と 言いました',
        meaningVi: 'Đã nói rằng...',
        structure: '「Câu trực tiếp」と 言いました  |  [Thể thông thường] + と 言いました',
        explanation:
          'Dùng để tường thuật lại lời của ai đó (trực tiếp giữ nguyên trong ngoặc 「...」 hoặc gián tiếp bằng thể thông thường).',
        examples: [
          { jp: '先生は「明日休みます」と言いました。', vi: 'Thầy giáo nói: "Ngày mai tôi nghỉ".' },
          { jp: 'ミラーさんは来週大阪へ行くと言いました。', vi: 'Anh Miller nói tuần sau sẽ đi Osaka.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển sang tường thuật: 田中さんは今日忙しかった（　）言いました。',
            options: ['と', 'を', 'が', 'に'],
            correctAnswer: 'と',
            explanation: 'Trợ từ と nối nội dung trích dẫn với 言いました.',
          },
        ],
      },
      {
        pattern: '[Thể thông thường (bỏ だ)] + でしょう？',
        meaningVi: '...đúng không nào?',
        structure: '[V / A-い / A-な / N (không だ)] + でしょう？ (lên giọng)',
        explanation:
          'Dùng khi người nói khá chắc chắn về điều gì và muốn xác nhận lại sự đồng tình của người nghe (khác với xuống giọng mang nghĩa phỏng đoán "có lẽ").',
        examples: [
          { jp: '北海道は寒いでしょう？— ええ、とても寒いです。', vi: 'Hokkaido lạnh lắm nhỉ? — Vâng, lạnh lắm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Xác nhận: このケーキはおいしい（　）？',
            options: ['でしょう', 'だろう', 'と思います', 'と言います'],
            correctAnswer: 'でしょう',
            explanation: 'Lên giọng với でしょう để hỏi xác nhận sự đồng tình.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 22,
    slug: 'n5-bai-22',
    title: 'Bài 22: Mệnh đề bổ nghĩa danh từ',
    summary: 'Đặt cả mệnh đề thể thông thường lên trước danh từ để định nghĩa danh từ đó.',
    isPro: true,
    objectives: [
      'Tạo cụm danh từ với mệnh đề định ngữ (cái áo tôi mua, người đang đeo kính)',
      'Chuyển trợ từ は thành が trong mệnh đề bổ nghĩa',
      'Nắm các động từ mặc trang phục: 着ます, はきます, かぶります, かけます',
    ],
    cultureTip: 'Khác với tiếng Việt (danh từ trước, mệnh đề sau), tiếng Nhật đặt toàn bộ mệnh đề mô tả lên TRƯỚC danh từ.',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: '眼鏡をかけている人は誰ですか。' }],
        romaji: 'Megane o kakete iru hito wa dare desu ka?',
        meaningVi: 'Người đang đeo kính là ai vậy?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ミラーさんが撮った写真の隣にいる人です。' }],
        romaji: 'Miraa-san ga totta shashin no tonari ni iru hito desu.',
        meaningVi: 'Là người đứng cạnh bức ảnh anh Miller chụp.',
      },
    ],
    vocabulary: [
      { word: '着ます', reading: 'きます', romaji: 'kimasu', sinoVi: 'TRƯỚC', meaningVi: 'Mặc (áo, áo khoác)', exampleJp: 'シャツを着ています。', exampleVi: 'Đang mặc áo sơ mi.' },
      { word: 'はきます', reading: 'はきます', romaji: 'hakimasu', sinoVi: '', meaningVi: 'Mặc (quần, váy), đi (giày)', exampleJp: 'ジーンズをはきます。', exampleVi: 'Tôi mặc quần jean.' },
      { word: 'かぶります', reading: 'かぶります', romaji: 'kaburimasu', sinoVi: '', meaningVi: 'Đội (mũ, nón)', exampleJp: '帽子をかぶります。', exampleVi: 'Tôi đội mũ.' },
      { word: 'かけます', reading: 'かけます', romaji: 'kakemasu', sinoVi: '', meaningVi: 'Đeo (kính)', exampleJp: '眼鏡をかけています。', exampleVi: 'Đang đeo kính.' },
      { word: '生まれます', reading: 'うまれます', romaji: 'umaremasu', sinoVi: 'SINH', meaningVi: 'Được sinh ra', exampleJp: 'ベトナムで生まれました。', exampleVi: 'Tôi sinh ra ở Việt Nam.' },
      { word: '眼鏡', reading: 'めがね', romaji: 'megane', sinoVi: 'NHÃN KÍNH', meaningVi: 'Cặp kính', exampleJp: '眼鏡をかけている人。', exampleVi: 'Người đang đeo kính.' },
      { word: '帽子', reading: 'ぼうし', romaji: 'boushi', sinoVi: 'MẠO TỬ', meaningVi: 'Cái mũ', exampleJp: '白い帽子をかぶっています。', exampleVi: 'Đang đội mũ trắng.' },
      { word: 'シャツ', reading: 'しゃつ', romaji: 'shatsu', sinoVi: '', meaningVi: 'Áo sơ mi', exampleJp: '昨日買ったシャツです。', exampleVi: 'Là cái áo sơ mi tôi mua hôm qua.' },
      { word: '約束', reading: 'やくそく', romaji: 'yakusoku', sinoVi: 'ƯỚC THÚC', meaningVi: 'Cuộc hẹn', exampleJp: '友達と会う約束があります。', exampleVi: 'Tôi có hẹn gặp bạn.' },
      { word: '時間', reading: 'じかん', romaji: 'jikan', sinoVi: 'THỜI GIAN', meaningVi: 'Thời gian', exampleJp: '朝ごはんを食べる時間がありません。', exampleVi: 'Không có thời gian ăn sáng.' },
    ],
    grammar: [
      {
        pattern: '[Mệnh đề thể thông thường] + 名詞 (Danh từ)',
        meaningVi: 'Danh từ mà...',
        structure: '[V thể thông thường / A-い / A-な(な) / N(の)] + Danh từ',
        explanation:
          'Mọi mệnh đề đứng trước bổ nghĩa danh từ phải chia thể thông thường. Chủ ngữ bên trong mệnh đề phụ LUÔN dùng trợ từ が (không dùng は). Cả cụm danh từ có thể đứng ở vị trí chủ ngữ (〜は), tân ngữ (〜を) hoặc nơi chốn.',
        examples: [
          { jp: 'これは母が作ったケーキです。', vi: 'Đây là chiếc bánh mẹ tôi làm.' },
          { jp: 'わたしは山が見える部屋に住みたいです。', vi: 'Tôi muốn sống ở căn phòng nhìn thấy núi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ chủ ngữ trong mệnh đề định ngữ: 田中さん（　）書いた本です。',
            options: ['が', 'は', 'を', 'へ'],
            correctAnswer: 'が',
            explanation: 'Chủ ngữ trong mệnh đề bổ nghĩa danh từ luôn dùng が thay cho は.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Dịch đúng "Bức ảnh chụp ở Kyoto":',
            options: ['京都で撮った写真', '写真撮った京都で', '京都で撮ります写真', '京都で写真撮った'],
            correctAnswer: '京都で撮った写真',
            explanation: 'Mệnh đề mô tả đặt ngay trước danh từ 写真.',
          },
        ],
      },
      {
        pattern: '[Mệnh đề Vる] + 時間 / 用事 / 約束 が あります',
        meaningVi: 'Có thời gian / việc bận / hẹn làm V',
        structure: '[Động từ thể từ điển Vる] + 時間 / 用事 / 約束 + が あります',
        explanation:
          'Một ứng dụng cực kỳ phổ biến của mệnh đề bổ nghĩa là nói "không có thời gian làm gì" hoặc "có hẹn gặp ai".',
        examples: [
          { jp: '今日は友達と映画を見る約束があります。', vi: 'Hôm nay tôi có hẹn đi xem phim với bạn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 忙しくて、テレビを（　）時間がありません。',
            options: ['見る', '見て', '見た', '見ます'],
            correctAnswer: '見る',
            explanation: 'Trước danh từ 時間 diễn tả việc chưa làm dùng Vる.',
          },
        ],
      },
      {
        pattern: 'Động từ mặc & đeo trang phục (着ます・はきます・かぶります・かけます)',
        meaningVi: 'Mặc áo / mặc quần-giày / đội mũ / đeo kính',
        structure: 'シャツを着ています | 靴をはいています | 帽子をかぶっています | 眼鏡をかけています',
        explanation:
          'Tiếng Nhật phân chia động từ mặc theo bộ phận cơ thể: thân trên dùng 着ます, thân dưới từ thắt lưng trở xuống (quần, váy, tất, giày) dùng はきます, đầu dùng かぶります, kính dùng かけます. Khi miêu tả trạng thái đang mặc/đeo trên người dùng Vて います.',
        examples: [
          { jp: '青いシャツを着ている人が山本さんです。', vi: 'Người đang mặc áo sơ mi xanh là anh Yamamoto.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn động từ đúng cho giày (靴): 黒い靴を（　）います。',
            options: ['はいて', 'きて', 'かぶって', 'かけて'],
            correctAnswer: 'はいて',
            explanation: 'Giày, tất, quần, váy dùng động từ はきます -> はいています.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 23,
    slug: 'n5-bai-23',
    title: 'Bài 23: Mệnh đề thời điểm とき & Điều kiện tự nhiên と',
    summary: 'Phân biệt Vる とき / Vた とき và kết quả tất yếu Vると.',
    isPro: true,
    objectives: [
      'Phân biệt chính xác Vる とき (trước/khi đang làm) và Vた とき (sau khi đã làm xong)',
      'Kết hợp tính từ/danh từ với とき',
      'Diễn tả kết quả tự nhiên, quy luật máy móc bằng Vると〜',
    ],
    cultureTip: 'Khi hướng dẫn đường đi hoặc cách dùng máy bán hàng tự động, người Nhật rất hay dùng Vると.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'このボタンを押すと、お釣りが出ますか。' }],
        romaji: 'Kono botan o osu to, otsuri ga demasu ka?',
        meaningVi: 'Ấn nút này thì tiền thừa có ra không?',
      },
      {
        speaker: 'Kenji',
        segments: [{ text: 'ええ、出ますよ。' }],
        romaji: 'Ee, demasu yo.',
        meaningVi: 'Ừ, ra đấy.',
      },
    ],
    vocabulary: [
      { word: '聞きます', reading: 'ききます', romaji: 'kikimasu', sinoVi: 'VĂN', meaningVi: 'Hỏi (đường)', exampleJp: 'わからないとき、先生に聞きます。', exampleVi: 'Khi không hiểu tôi hỏi thầy.' },
      { word: '回します', reading: 'まわします', romaji: 'mawashimasu', sinoVi: 'HỒI', meaningVi: 'Xoay, vặn', exampleJp: '右へ回すと音が大きくなります。', exampleVi: 'Vặn sang phải âm thanh sẽ to lên.' },
      { word: '引きます', reading: 'ひきます', romaji: 'hikimasu', sinoVi: 'DẪN', meaningVi: 'Kéo', exampleJp: 'ドアを引いてください。', exampleVi: 'Xin hãy kéo cửa.' },
      { word: '押します', reading: 'おします', romaji: 'oshimasu', sinoVi: 'ÁP', meaningVi: 'Ấn, đẩy', exampleJp: 'このボタンを押します。', exampleVi: 'Ấn nút này.' },
      { word: '渡ります', reading: 'わたります', romaji: 'watarimasu', sinoVi: 'ĐỘ', meaningVi: 'Băng qua (đường, cầu)', exampleJp: '橋を渡ると、銀行があります。', exampleVi: 'Qua cầu là có ngân hàng.' },
      { word: '曲がります', reading: 'まがります', romaji: 'magarimasu', sinoVi: 'KHÚC', meaningVi: 'Rẽ (trái, phải)', exampleJp: '次の角を右へ曲がります。', exampleVi: 'Rẽ phải ở góc tiếp theo.' },
      { word: '寂しい', reading: 'さびしい', romaji: 'sabishii', sinoVi: 'TỊCH', meaningVi: 'Buồn, cô đơn', exampleJp: '寂しいとき、家族に電話します。', exampleVi: 'Khi cô đơn tôi gọi điện cho gia đình.' },
      { word: 'お釣り', reading: 'おつり', romaji: 'otsuri', sinoVi: 'ĐIẾU', meaningVi: 'Tiền thối lại, tiền thừa', exampleJp: 'お釣りが出ます。', exampleVi: 'Tiền thừa đi ra.' },
      { word: '橋', reading: 'はし', romaji: 'hashi', sinoVi: 'KIỀU', meaningVi: 'Cây cầu', exampleJp: 'あの橋を渡ります。', exampleVi: 'Đi qua cây cầu kia.' },
      { word: '交差点', reading: 'こうさてん', romaji: 'kousaten', sinoVi: 'GIAO XOA ĐIỂM', meaningVi: 'Ngã tư', exampleJp: '交差点を左へ曲がります。', exampleVi: 'Rẽ trái ở ngã tư.' },
    ],
    grammar: [
      {
        pattern: '[Vる / Vない / A / Nの] とき、...',
        meaningVi: 'Khi / Lúc...',
        structure: '[Vる / Vない / A-い / A-な な / N の] + とき',
        explanation:
          'Chỉ thời điểm thực hiện hành động chính. Chú ý sự khác biệt giữa Vる とき (lúc sắp/đang làm V1) và Vた とき (sau khi đã hoàn thành V1). Tính từ な giữ な (暇なとき), danh từ thêm の (子どものとき).',
        examples: [
          { jp: '日本へ行くとき、お土産を買いました。', vi: 'Lúc sắp đi Nhật (còn ở VN), tôi đã mua quà.' },
          { jp: '日本へ行ったとき、富士山を見ました。', vi: 'Khi đã đến Nhật rồi, tôi đã ngắm núi Phú Sĩ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 暇（　）とき、いつも本を読みます。',
            options: ['な', 'の', 'だ', 'に'],
            correctAnswer: 'な',
            explanation: '暇 là tính từ な nên trước とき giữ な.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 10歳（　）とき、東京へ引っ越しました。',
            options: ['の', 'な', 'だ', 'で'],
            correctAnswer: 'の',
            explanation: '10歳 là danh từ nên nối với とき bằng の.',
          },
        ],
      },
      {
        pattern: '[Vる / Vない] と、...',
        meaningVi: 'Hễ mà V thì tất yếu...',
        structure: '[Động từ Vる / Vない] + と、[Kết quả tự nhiên]',
        explanation:
          'Diễn tả hệ quả tất yếu theo quy luật tự nhiên, thao tác máy móc hoặc chỉ đường. LƯU Ý QUAN TRỌNG: Vế sau của と KHÔNG ĐƯỢC dùng câu ý chí, nhờ vả hoặc mệnh lệnh (không dùng ください, たい, ましょう).',
        examples: [
          { jp: '春になると、桜が咲きます。', vi: 'Hễ sang xuân là hoa anh đào nở.' },
          { jp: 'まっすぐ行くと、左に駅があります。', vi: 'Đi thẳng một mạch thì bên trái có nhà ga.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu chỉ thao tác máy: お金を（　）と、切符が出ます。',
            options: ['入れる', '入れた', '入れて', '入れます'],
            correctAnswer: '入れる',
            explanation: 'Trước と là động từ thể từ điển Vる (hoặc Vない).',
          },
        ],
      },
      {
        pattern: 'Chỉ đường: [Vị trí] を 渡ります / 曲がります / 歩きます',
        meaningVi: 'Băng qua / Rẽ / Đi dọc theo...',
        structure: '橋を渡ります | 角を右へ曲がります | 道をまっすぐ行きます',
        explanation:
          'Các động từ di chuyển qua một không gian hay điểm đi qua (cầu, ngã tư, công viên, con đường) dùng trợ từ を thay cho で hoặc に.',
        examples: [
          { jp: '一つ目の交差点を左へ曲がってください。', vi: 'Hãy rẽ trái ở ngã tư thứ nhất.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 公園の前の道（　）まっすぐ行きます。',
            options: ['を', 'に', 'で', 'と'],
            correctAnswer: 'を',
            explanation: 'Đi dọc qua con đường dùng trợ từ を.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 24,
    slug: 'n5-bai-24',
    title: 'Bài 24: Cho nhận hành động (てあげます・てもらいます・てくれます)',
    summary: 'Phân biệt くれます với あげます và diễn đạt làm giúp ai việc gì.',
    isPro: true,
    objectives: [
      'Phân biệt hướng cho của あげます (mình/người khác cho người khác) và くれます (ai đó cho mình)',
      'Diễn tả làm giúp ai việc gì bằng Vて あげます / くれます / もらいます',
      'Xác định đúng chủ ngữ và trợ từ に trong 3 mẫu cho nhận',
    ],
    cultureTip: 'Khi nói về việc người trên giúp mình, người Nhật tránh dùng てあげます với người trên mà dùng てさしあげます hoặc đề nghị bằng ましょうか.',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: '素敵なセーターですね。' }],
        romaji: 'Suteki na seetaa desu ne.',
        meaningVi: 'Chiếc áo len đẹp quá nhỉ.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ええ、誕生日に母が編んでくれました。' }],
        romaji: 'Ee, tanjoubi ni haha ga ande kuremashita.',
        meaningVi: 'Ừ, sinh nhật mẹ đã đan tặng cho mình đấy.',
      },
    ],
    vocabulary: [
      { word: 'くれます', reading: 'くれます', romaji: 'kuremasu', sinoVi: '', meaningVi: 'Cho, tặng (cho tôi / gia đình tôi)', exampleJp: '先生が本をくれました。', exampleVi: 'Thầy giáo đã tặng sách cho tôi.' },
      { word: '直します', reading: 'なおします', romaji: 'naoshimasu', sinoVi: 'TRỰC', meaningVi: 'Sửa lại (lỗi sai, đồ hỏng)', exampleJp: '作文を直してもらいました。', exampleVi: 'Tôi đã nhờ sửa giúp bài văn.' },
      { word: '連れて行きます', reading: 'つれていきます', romaji: 'tsurete ikimasu', sinoVi: 'LIÊN HÀNH', meaningVi: 'Dẫn đi', exampleJp: '友達を海へ連れて行ってあげます。', exampleVi: 'Tôi dẫn bạn đi biển.' },
      { word: '送ります', reading: 'おくります', romaji: 'okurimasu', sinoVi: 'TỐNG', meaningVi: 'Tiễn, đưa về, gửi', exampleJp: '駅まで送ってくれました。', exampleVi: 'Anh ấy đã đưa tôi ra ga.' },
      { word: '紹介します', reading: 'しょうかいします', romaji: 'shoukai shimasu', sinoVi: 'THIỆU GIỚI', meaningVi: 'Giới thiệu', exampleJp: '友達を紹介してもらいました。', exampleVi: 'Tôi được giới thiệu một người bạn.' },
      { word: '案内します', reading: 'あんないします', romaji: 'annai shimasu', sinoVi: 'ÁN NỘI', meaningVi: 'Hướng dẫn, dẫn đi tham quan', exampleJp: '京都を案内してあげました。', exampleVi: 'Tôi đã dẫn đi tham quan Kyoto.' },
      { word: '説明します', reading: 'せつめいします', romaji: 'setsumei shimasu', sinoVi: 'THUYẾT MINH', meaningVi: 'Giải thích', exampleJp: '先生が丁寧に説明してくれました。', exampleVi: 'Thầy đã giải thích cặn kẽ cho tôi.' },
      { word: 'おじいさん', reading: 'おじいさん', romaji: 'ojiisan', sinoVi: '', meaningVi: 'Ông (nội, ngoại)', exampleJp: 'おじいさんが時計をくれました。', exampleVi: 'Ông đã cho tôi đồng hồ.' },
      { word: 'おばあさん', reading: 'おばあさん', romaji: 'obaasan', sinoVi: '', meaningVi: 'Bà (nội, ngoại)', exampleJp: 'おばあさんに手紙を書きました。', exampleVi: 'Tôi viết thư cho bà.' },
      { word: '準備', reading: 'じゅんび', romaji: 'junbi', sinoVi: 'CHUẨN BỊ', meaningVi: 'Sự chuẩn bị', exampleJp: 'パーティーの準備を手伝ってくれました。', exampleVi: 'Bạn đã giúp tôi chuẩn bị tiệc.' },
    ],
    grammar: [
      {
        pattern: 'くれます vs あげます (Hướng cho về phía bản thân)',
        meaningVi: 'Ai đó tặng cho tôi / người thân của tôi',
        structure: '[Người cho] + は / が + (わたしに) + [Vật] + を + くれます',
        explanation:
          'あげます KHÔNG BAO GIỜ dùng khi người khác cho bản thân mình (hoặc gia đình mình). Khi người ngoài tặng đồ cho tôi hoặc gia đình tôi, BẮT BUỘC dùng くれます.',
        examples: [
          { jp: 'サントスさんはわたしにコーヒーをくれました。', vi: 'Anh Santos đã cho tôi cà phê.' },
          { jp: '田中さんは妹にお菓子をくれました。', vi: 'Anh Tanaka đã cho em gái tôi bánh kẹo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn động từ đúng: 佐藤さんはわたしにネクタイを（　）。',
            options: ['くれました', 'あげました', 'もらいました', 'かしました'],
            correctAnswer: 'くれました',
            explanation: 'Người khác (佐藤さん) tặng cho bản thân mình (わたしに) phải dùng くれました.',
          },
        ],
      },
      {
        pattern: 'Vて あげます / Vて もらいます / Vて くれます',
        meaningVi: 'Làm giúp ai / Nhờ ai làm giúp / Ai đó làm giúp mình',
        structure: '[Chủ ngữ] は [Đối tượng] に [Vて] あげます・もらいます・くれます',
        explanation:
          '1) Vて あげます: mình làm giúp người khác với thiện ý. 2) Vて もらいます: mình nhận được sự giúp đỡ từ ai (chủ ngữ là mình). 3) Vて くれます: ai đó làm giúp mình (chủ ngữ là người làm giúp, mang sắc thái biết ơn).',
        examples: [
          { jp: 'わたしは田中さんに本を貸してあげました。', vi: 'Tôi đã cho anh Tanaka mượn sách.' },
          { jp: 'わたしは山田さんに漢字を教えてもらいました。', vi: 'Tôi được chị Yamada dạy Kanji cho.' },
          { jp: '山田さんはわたしに駅まで送ってくれました。', vi: 'Chị Yamada đã tiễn tôi ra ga.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chủ ngữ là người bạn (友達が): 友達が自転車を（　）。',
            options: ['直してくれました', '直してあげました', '直してもらいました', '直しましたあげた'],
            correctAnswer: '直してくれました',
            explanation: '友達が (người khác làm giúp mình) đi với Vて くれました.',
          },
        ],
      },
      {
        pattern: 'Tổng hợp vai trò trợ từ に và が trong cho nhận',
        meaningVi: 'Xác định đúng chủ ngữ và người nhận/cho',
        structure: '[Người nhận] は [Người cho] に Vてもらいます | [Người cho] が [Mình] に Vてくれます',
        explanation:
          'Luôn kiểm tra chủ ngữ đứng trước は/が là AI: nếu chủ ngữ là người đi nhờ/nhận thì dùng もらいます; nếu chủ ngữ là người cho/giúp thì dùng くれます (cho mình) hoặc あげます (cho người khác).',
        examples: [
          { jp: '母がわたしに弁当を作ってくれました。', vi: 'Mẹ đã làm cơm hộp cho tôi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chủ ngữ là わたしは: わたしは先生（　）間違いを直してもらいました。',
            options: ['に', 'が', 'を', 'へ'],
            correctAnswer: 'に',
            explanation: 'Với もらいます, người giúp mình đứng trước trợ từ に.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N5,
    order: 25,
    slug: 'n5-bai-25',
    title: 'Bài 25: Câu điều kiện giả định Vたら & Nhượng bộ Vても',
    summary: 'Hoàn thiện N5 với mẫu câu điều kiện Vたら (nếu/khi), もし〜たら và mặc dù Vても.',
    isPro: true,
    objectives: [
      'Chia câu điều kiện Vたら cho Động từ, Tính từ, Danh từ',
      'Phân biệt giả định (もし〜たら) và trình tự sau khi (駅に着いたら)',
      'Diễn tả sự nhượng bộ "cho dù / mặc dù" bằng Vても / Aくても / Nでも',
    ],
    cultureTip: 'Vたら đứng đầu trong 4 mẫu điều kiện tiếng Nhật về mức độ thông dụng nhất ở N5–N4.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: 'もし一億円あったら、何をしたいですか。' }],
        romaji: 'Moshi ichiokuen attara, nani o shitai desu ka?',
        meaningVi: 'Nếu có 100 triệu yên, bạn muốn làm gì?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '雨が降っても、必ず行きます。' }],
        romaji: 'Ame ga futte mo, kanarazu ikimasu.',
        meaningVi: 'Cho dù trời mưa, tôi cũng nhất định đi.',
      },
    ],
    vocabulary: [
      { word: '考えます', reading: 'かんがえます', romaji: 'kangaemasu', sinoVi: 'KHẢO', meaningVi: 'Suy nghĩ, cân nhắc', exampleJp: 'よく考えたら、わかりました。', exampleVi: 'Sau khi nghĩ kỹ thì tôi hiểu ra.' },
      { word: '着きます', reading: 'つきます', romaji: 'tsukimasu', sinoVi: 'TRƯỚC', meaningVi: 'Đến nơi', exampleJp: '駅に着いたら、電話してください。', exampleVi: 'Khi nào đến ga hãy gọi điện nhé.' },
      { word: '足ります', reading: 'たります', romaji: 'tarimasu', sinoVi: 'TÚC', meaningVi: 'Đủ', exampleJp: 'お金が足りなかったら、貸します。', exampleVi: 'Nếu không đủ tiền tôi cho vay.' },
      { word: '留学します', reading: 'りゅうがくします', romaji: 'ryuugaku shimasu', sinoVi: 'LƯU HỌC', meaningVi: 'Du học', exampleJp: '大学を出たら、留学します。', exampleVi: 'Sau khi tốt nghiệp đại học tôi sẽ du học.' },
      { word: '田舎', reading: 'いなか', romaji: 'inaka', sinoVi: 'ĐIỀN XÁ', meaningVi: 'Quê hương, vùng quê', exampleJp: '田舎へ帰ったら、両親に会います。', exampleVi: 'Về quê thì tôi gặp bố mẹ.' },
      { word: '億', reading: 'おく', romaji: 'oku', sinoVi: 'ỨC', meaningVi: 'Trăm triệu', exampleJp: '一億円あったらいいですね。', exampleVi: 'Nếu có 100 triệu yên thì thích nhỉ.' },
      { word: 'もし', reading: 'もし', romaji: 'moshi', sinoVi: '', meaningVi: 'Nếu như (nhấn mạnh giả định)', exampleJp: 'もし暇だったら、来てください。', exampleVi: 'Nếu rảnh thì hãy đến nhé.' },
      { word: 'いくら〜ても', reading: 'いくら〜ても', romaji: 'ikura ~temo', sinoVi: '', meaningVi: 'Cho dù ... đến mấy đi nữa', exampleJp: 'いくら高くても、買いたいです。', exampleVi: 'Dù đắt đến mấy tôi cũng muốn mua.' },
      { word: '頑張ります', reading: 'がんばります', romaji: 'ganbarimasu', sinoVi: 'NGOAN TRƯƠNG', meaningVi: 'Cố gắng', exampleJp: '難しくても頑張ります。', exampleVi: 'Dù khó tôi cũng sẽ cố gắng.' },
      { word: 'お世話になりました', reading: 'おせわになりました', romaji: 'osewa ni narimashita', sinoVi: 'THẾ THOẠI', meaningVi: 'Cảm ơn đã giúp đỡ tôi thời gian qua', exampleJp: 'いろいろお世話になりました。', exampleVi: 'Cảm ơn anh đã giúp đỡ nhiều.' },
    ],
    grammar: [
      {
        pattern: '[Thể た] + ら、... (Điều kiện giả định)',
        meaningVi: 'Nếu ... thì ...',
        structure: 'Vたら / Vなかったら | A-かったら | A-な だったら | N だったら',
        explanation:
          'Lấy thể quá khứ thông thường (た・なかった・かった・だった) rồi thêm ら. Khác với と ở Bài 23, vế sau của たら CÓ THỂ dùng câu mệnh lệnh, rủ rê, mong muốn (てください, たい, ましょう).',
        examples: [
          { jp: '時間がなかったら、タクシーで行ってください。', vi: 'Nếu không có thời gian thì hãy đi bằng taxi.' },
          { jp: '安かったら、買います。', vi: 'Nếu rẻ thì tôi sẽ mua.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia điều kiện của 暇 (rảnh - tính từ な): 明日（　）、遊びに来てください。',
            options: ['暇だったら', '暇かったら', '暇ならら', '暇てら'],
            correctAnswer: '暇だったら',
            explanation: 'Tính từ な chia quá khứ thông thường だった + ら -> 暇だったら.',
          },
        ],
      },
      {
        pattern: 'Vたら (Sau khi xảy ra trong tương lai)',
        meaningVi: 'Khi nào V xong thì...',
        structure: '[Vた] + ら、[Hành động kế tiếp]',
        explanation:
          'Ngoài nghĩa "nếu", たら còn chỉ thời điểm chắc chắn sẽ diễn ra trong tương lai ("khi nào đến nơi", "sau khi ăn xong", "hễ hết giờ làm").',
        examples: [
          { jp: '国へ帰ったら、日本語の先生になります。', vi: 'Sau khi về nước, tôi sẽ trở thành giáo viên tiếng Nhật.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 家へ（　）、すぐシャワーを浴びます。',
            options: ['帰ったら', '帰るたら', '帰ってら', '帰ったと'],
            correctAnswer: '帰ったら',
            explanation: '帰ります -> 帰った + ら -> 帰ったら.',
          },
        ],
      },
      {
        pattern: 'Vても / Aくても / Aな・Nでも (Nhượng bộ)',
        meaningVi: 'Cho dù / Mặc dù ... nhưng vẫn ...',
        structure: 'Vても / Vなくても | A-い bỏ い + くても | A-な / N + でも',
        explanation:
          'Diễn tả vế sau vẫn xảy ra bất chấp điều kiện trái ngược ở vế trước. Thường đi với いくら ("dù ... bao nhiêu đi nữa").',
        examples: [
          { jp: 'いくら考えても、わかりません。', vi: 'Dù có nghĩ thế nào đi nữa tôi cũng không hiểu.' },
          { jp: '日曜日でも、会社へ行きます。', vi: 'Cho dù là Chủ nhật tôi vẫn đi công ty.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia đúng cho tính từ 高い (đắt): いくら（　）、買います。',
            options: ['高くても', '高いでも', '高かったら', '高いても'],
            correctAnswer: '高くても',
            explanation: 'Tính từ đuôi い bỏ い thêm くても -> 高くても.',
          },
        ],
      },
    ],
  },
];

