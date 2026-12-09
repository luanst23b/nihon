import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N4_LESSONS_26_38: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N4,
    order: 26,
    slug: 'n4-bai-26',
    title: 'Bài 26: Nhấn mạnh giải thích ～んです & Nhờ vả ～ていただけませんか',
    summary: 'Giải thích lý do, hoàn cảnh với ～んです và nhờ vả trang trọng.',
    isPro: true,
    objectives: [
      'Diễn tả sự giải thích nguyên nhân, hoàn cảnh hoặc hỏi xác nhận bằng ～んです',
      'Dùng Vて いただけませんか để nhờ vả lịch sự cao hơn てください',
      'Hỏi xin lời khuyên bằng ～たらいいですか',
    ],
    cultureTip: 'Trong văn nói dùng んです, trong văn viết trang trọng dùng のです.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: 'どうしたんですか。' }],
        romaji: 'Dou shita n desu ka?',
        meaningVi: 'Có chuyện gì thế?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ちょっと頭が痛いんです。' }],
        romaji: 'Chotto atama ga itai n desu.',
        meaningVi: 'Tôi hơi bị đau đầu một chút ạ.',
      },
    ],
    vocabulary: [
      { word: '見ます', reading: 'みます', romaji: 'mimasu', sinoVi: 'KHÁN', meaningVi: 'Khám (bệnh), xem xét', exampleJp: '病院で見てもらいます。', exampleVi: 'Tôi đi khám ở bệnh viện.' },
      { word: '探します', reading: 'さがします', romaji: 'sagashimasu', sinoVi: 'THÁM', meaningVi: 'Tìm kiếm', exampleJp: '鍵を探しているんです。', exampleVi: 'Tôi đang tìm chìa khóa.' },
      { word: '遅れます', reading: 'おくれます', romaji: 'okuremasu', sinoVi: 'TRÌ', meaningVi: 'Đến muộn, trễ', exampleJp: '電車に遅れました。', exampleVi: 'Tôi bị trễ tàu.' },
      { word: '間に合います', reading: 'まにあいます', romaji: 'maniaimasu', sinoVi: 'GIAN HỢP', meaningVi: 'Kịp giờ', exampleJp: '会議に間に合いました。', exampleVi: 'Tôi đã kịp cuộc họp.' },
      { word: '連絡します', reading: 'れんらくします', romaji: 'renraku shimasu', sinoVi: 'LIÊN LẠC', meaningVi: 'Liên lạc', exampleJp: '後で連絡します。', exampleVi: 'Tôi sẽ liên lạc sau.' },
      { word: '気分がいい', reading: 'きぶんがいい', romaji: 'kibun ga ii', sinoVi: 'KHÍ PHÂN', meaningVi: 'Cảm thấy khỏe, dễ chịu', exampleJp: '今日は気分がいいです。', exampleVi: 'Hôm nay tinh thần tôi thoải mái.' },
      { word: '気分が悪い', reading: 'きぶんがわるい', romaji: 'kibun ga warui', sinoVi: 'KHÍ PHÂN', meaningVi: 'Cảm thấy mệt, khó chịu', exampleJp: '気分が悪いんです。', exampleVi: 'Tôi thấy trong người khó chịu.' },
      { word: 'ボランティア', reading: 'ぼらんてぃあ', romaji: 'borantia', sinoVi: '', meaningVi: 'Tình nguyện viên', exampleJp: 'ボランティアに参加したいです。', exampleVi: 'Tôi muốn tham gia tình nguyện.' },
      { word: 'ごみ', reading: 'ごみ', romaji: 'gomi', sinoVi: '', meaningVi: 'Rác', exampleJp: 'ごみをどこに出したらいいですか。', exampleVi: 'Nên vứt rác ở đâu ạ?' },
      { word: '場所', reading: 'ばしょ', romaji: 'basho', sinoVi: 'TRƯỜNG SỞ', meaningVi: 'Địa điểm, nơi chốn', exampleJp: 'いい場所を教えていただけませんか。', exampleVi: 'Anh chỉ giúp tôi nơi tốt được không?' },
    ],
    grammar: [
      {
        pattern: '[Thể thông thường] + んです (Giải thích / Hỏi lý do)',
        meaningVi: 'Là vì... / Chuyện là...',
        structure: '[V / A-い] + んです  |  [A-な / N] + な + んです',
        explanation:
          'Dùng để nhấn mạnh lời giải thích cho hoàn cảnh trước mắt, hoặc khi hỏi người khác về nguyên nhân ("Tại sao lại... thế?", "Có chuyện gì vậy?"). Chú ý: danh từ và tính từ な hiện tại khẳng định bỏ だ thêm な trước んです.',
        examples: [
          { jp: 'どうして遅れたんですか。— バスが来なかったんです。', vi: 'Sao bạn đến muộn thế? — Vì xe buýt không tới.' },
          { jp: '日本語が上手ですね。— 毎日練習しているんです。', vi: 'Bạn nói giỏi thế. — Tại mình luyện tập mỗi ngày đấy.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 今日は日曜日（　）んです。',
            options: ['な', 'だ', 'の', 'で'],
            correctAnswer: 'な',
            explanation: 'Danh từ đứng trước んです dùng な -> 日曜日なんです.',
          },
        ],
      },
      {
        pattern: 'Vて いただけませんか',
        meaningVi: 'Anh/chị có thể làm giúp tôi V được không ạ?',
        structure: '[Động từ thể て] + いただけませんか',
        explanation:
          'Cách nhờ vả lịch sự cao hơn hẳn Vて ください, thường dùng với cấp trên, thầy cô, nhân viên dịch vụ hoặc người mới quen.',
        examples: [
          { jp: 'すみませんが、漢字の読み方を教えていただけませんか。', vi: 'Xin lỗi, anh có thể chỉ giúp tôi cách đọc Kanji này không ạ?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nhờ giáo viên sửa giúp bài viết lịch sự: 作文を（　）いただけませんか。',
            options: ['直して', '直した', '直す', '直さない'],
            correctAnswer: '直して',
            explanation: 'Cấu trúc nhờ vả lịch sự là Vて + いただけませんか.',
          },
        ],
      },
      {
        pattern: '[Từ hỏi] Vたら いいですか',
        meaningVi: 'Nên làm thế nào / làm gì thì tốt ạ?',
        structure: '[Từ để hỏi: どこで / 何を / どう] + [Vた] + ら いいですか',
        explanation:
          'Dùng để xin lời khuyên, hướng dẫn từ người khác về cách làm hoặc địa điểm thực hiện.',
        examples: [
          { jp: 'どこで切符を買ったらいいですか。', vi: 'Tôi nên mua vé ở đâu thì được ạ?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi xin lời khuyên: 何を（　）いいですか。',
            options: ['買ったら', '買うたら', '買ってたら', '買ったと'],
            correctAnswer: '買ったら',
            explanation: '買います -> 買った + ら + いいですか.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 27,
    slug: 'n4-bai-27',
    title: 'Bài 27: Thể khả năng (可能形) & 見えます・聞こえます',
    summary: 'Quy tắc chia thể khả năng; phân biệt 見えます/聞こえます với 見られます/聞けます.',
    isPro: true,
    objectives: [
      'Chia thành thạo động từ 3 nhóm sang thể khả năng',
      'Dùng trợ từ が với động từ khả năng',
      'Phân biệt khả năng tự nhiên (見えます・聞こえます) và khả năng có điều kiện (見られます・聞けます)',
    ],
    cultureTip: 'Khẩu ngữ hay lược ら trong thể khả năng nhóm 2 (vd: 食べれる thay cho 食べられる), nhưng đi thi JLPT phải viết chuẩn 食べられる!',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [{ text: 'ミンさんは漢字が読めますか。' }],
        romaji: 'Min-san wa kanji ga yomemasu ka?',
        meaningVi: 'Minh có đọc được chữ Kanji không?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'はい、少し読めます。部屋の窓から山が見えますよ。' }],
        romaji: 'Hai, sukoshi yomemasu. Heya no mado kara yama ga miemasu yo.',
        meaningVi: 'Vâng, đọc được một chút. Từ cửa sổ phòng nhìn thấy được núi đấy.',
      },
    ],
    vocabulary: [
      { word: '飼います', reading: 'かいます', romaji: 'kaimasu', sinoVi: 'TỰ', meaningVi: 'Nuôi (thú cưng)', exampleJp: 'マンションで犬が飼えますか。', exampleVi: 'Ở chung cư có nuôi chó được không?' },
      { word: '建てます', reading: 'たてます', romaji: 'tatemasu', sinoVi: 'KIẾN', meaningVi: 'Xây dựng', exampleJp: 'ここに家が建てられます。', exampleVi: 'Có thể xây nhà ở đây.' },
      { word: '走ります', reading: 'はしります', romaji: 'hashirimasu', sinoVi: 'TẨU', meaningVi: 'Chạy', exampleJp: '速く走れます。', exampleVi: 'Tôi chạy nhanh được.' },
      { word: '見えます', reading: 'みえます', romaji: 'miemasu', sinoVi: 'KIẾN', meaningVi: 'Tự nhiên nhìn thấy (lọt vào mắt)', exampleJp: '窓から海が見えます。', exampleVi: 'Từ cửa sổ nhìn thấy biển.' },
      { word: '聞こえます', reading: 'きこえます', romaji: 'kikoemasu', sinoVi: 'VĂN', meaningVi: 'Tự nhiên nghe thấy', exampleJp: '鳥の声が聞こえます。', exampleVi: 'Nghe thấy tiếng chim hót.' },
      { word: 'できます', reading: 'できます', romaji: 'dekimasu', sinoVi: 'XUẤT LAI', meaningVi: 'Hoàn thành, được xây xong', exampleJp: '駅前にスーパーができました。', exampleVi: 'Siêu thị mới đã mở trước ga.' },
      { word: '開きます', reading: 'ひらきます', romaji: 'hirakimasu', sinoVi: 'KHAI', meaningVi: 'Mở (lớp học, hội nghị)', exampleJp: '料理教室を開きます。', exampleVi: 'Mở lớp học nấu ăn.' },
      { word: '声', reading: 'こえ', romaji: 'koe', sinoVi: 'THANH', meaningVi: 'Giọng nói, tiếng', exampleJp: '大きい声が聞こえます。', exampleVi: 'Nghe thấy tiếng lớn.' },
      { word: '夢', reading: 'ゆめ', romaji: 'yume', sinoVi: 'MỘNG', meaningVi: 'Giấc mơ, ước mơ', exampleJp: 'わたしの夢はデザイナーになることです。', exampleVi: 'Ước mơ của tôi là làm nhà thiết kế.' },
      { word: 'しか〜ない', reading: 'しか〜ない', romaji: 'shika ~nai', sinoVi: '', meaningVi: 'Chỉ ... thôi (đi với phủ định)', exampleJp: 'ひらがなしか書けません。', exampleVi: 'Tôi chỉ viết được Hiragana thôi.' },
    ],
    grammar: [
      {
        pattern: 'Thể khả năng (可能形): Nhóm 1, 2, 3',
        meaningVi: 'Có thể làm V (năng lực / điều kiện)',
        structure: 'Nhóm 1: cột い → cột え + ます | Nhóm 2: bỏ ます + られます | する→できる, 来る→来られる',
        explanation:
          'Thể khả năng biến ngoại động từ thành tự động từ chỉ trạng thái có thể làm gì, do đó tân ngữ thường chuyển từ を sang が (ピアノが弾けます).',
        examples: [
          { jp: 'わたしは日本語が話せます。', vi: 'Tôi có thể nói tiếng Nhật.' },
          { jp: 'ここはカードが使えますか。', vi: 'Ở đây có dùng thẻ được không?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển động từ 泳ぎます (bơi) sang thể khả năng lịch sự:',
            options: ['泳げます', '泳ぎられます', '泳がれます', '泳ぐできます'],
            correctAnswer: '泳げます',
            explanation: 'Nhóm 1 ぎます đổi sang hàng え là げます -> 泳げます.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển 食べます (nhóm 2) sang thể khả năng:',
            options: ['食べられます', '食べます', '食べれます', '食べさせます'],
            correctAnswer: '食べられます',
            explanation: 'Nhóm 2 bỏ ます thêm られます -> 食べられます.',
          },
        ],
      },
      {
        pattern: '見えます / 聞こえます vs 見られます / 聞けます',
        meaningVi: 'Tự nhiên thấy/nghe vs Có thể chủ động xem/nghe',
        structure: '[Địa điểm] から [Vật] が 見えます / 聞こえます',
        explanation:
          '見えます/聞こえます diễn tả hình ảnh hoặc âm thanh TỰ NHIÊN lọt vào mắt/tai không cần cố gắng. 見られます/聞けます diễn tả điều kiện cho phép CHỦ ĐỘNG xem/nghe (ví dụ: ở rạp, trên radio).',
        examples: [
          { jp: '天気がよければ、ここから富士山が見えます。', vi: 'Nếu trời đẹp, từ đây nhìn thấy núi Phú Sĩ.' },
          { jp: 'この美術館で有名な絵が見られます。', vi: 'Ở bảo tàng này có thể xem được bức tranh nổi tiếng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn từ đúng: 隣の部屋からピアノの音が（　）。',
            options: ['聞こえます', '聞けます', '聞きます', '聞こられます'],
            correctAnswer: '聞こえます',
            explanation: 'Âm thanh tự vọng sang tai dùng 聞こえます.',
          },
        ],
      },
      {
        pattern: 'N しか + Thể phủ định',
        meaningVi: 'Chỉ có N thôi (sắc thái ít hơn mong đợi)',
        structure: '[Danh từ / Lượng từ] + しか + [Động từ phủ định]',
        explanation:
          'Cả だけ và しか đều nghĩa là "chỉ", nhưng だけ đi với khẳng định mang sắc thái trung tính, còn しか BẮT BUỘC đi với phủ định và mang cảm giác "chỉ có vỏn vẹn chừng ấy".',
        examples: [
          { jp: '財布に千円しかありません。', vi: 'Trong ví chỉ còn có 1.000 yên thôi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: ローマ字（　）読めません。',
            options: ['しか', 'だけ', 'ばかり', 'も'],
            correctAnswer: 'しか',
            explanation: 'Động từ cuối câu ở dạng phủ định (読めません) nên dùng しか.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 28,
    slug: 'n4-bai-28',
    title: 'Bài 28: Hai hành động song song Vながら & Thói quen',
    summary: 'Mẫu câu V1ながら V2 (vừa... vừa...), thói quen Vて います và liệt kê lý do し.',
    isPro: true,
    objectives: [
      'Diễn tả 2 hành động đồng thời của cùng 1 chủ thể với V1ながら V2',
      'Dùng Vて います để chỉ thói quen lặp lại hằng ngày',
      'Nối nhiều lý do hoặc đặc điểm bằng 〜し、〜し',
    ],
    cultureTip: 'Trong V1ながら V2, hành động V2 mới là hành động chính của câu.',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: 'いつも音楽を聞きながら勉強しますか。' }],
        romaji: 'Itsumo ongaku o kikinagara benkyou shimasu ka?',
        meaningVi: 'Bạn luôn vừa nghe nhạc vừa học bài à?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ええ、リラックスできるし、楽しいですから。' }],
        romaji: 'Ee, rirakkusu dekiru shi, tanoshii desu kara.',
        meaningVi: 'Ừ, vì vừa thư giãn được lại vừa vui nữa.',
      },
    ],
    vocabulary: [
      { word: '売れます', reading: 'うれます', romaji: 'uremasu', sinoVi: 'MẠI', meaningVi: 'Bán chạy (tự động từ)', exampleJp: 'この本はよく売れています。', exampleVi: 'Cuốn sách này bán rất chạy.' },
      { word: '踊ります', reading: 'おどります', romaji: 'odorimasu', sinoVi: 'DŨNG', meaningVi: 'Nhảy múa, khiêu vũ', exampleJp: '歌いながら踊ります。', exampleVi: 'Vừa hát vừa nhảy.' },
      { word: 'かみます', reading: 'かみます', romaji: 'kamimasu', sinoVi: 'GIẢO', meaningVi: 'Nhai, cắn', exampleJp: 'よくかんで食べます。', exampleVi: 'Nhai kỹ rồi ăn.' },
      { word: '選びます', reading: 'えらびます', romaji: 'erabimasu', sinoVi: 'TUYỂN', meaningVi: 'Chọn lựa', exampleJp: '好きな色を選びます。', exampleVi: 'Chọn màu mình thích.' },
      { word: '通います', reading: 'かよいます', romaji: 'kayoimasu', sinoVi: 'THÔNG', meaningVi: 'Đi lại thường xuyên (đi học, đi làm)', exampleJp: '日本語学校に通っています。', exampleVi: 'Tôi đang theo học trường tiếng Nhật.' },
      { word: 'メモします', reading: 'めもします', romaji: 'memo shimasu', sinoVi: '', meaningVi: 'Ghi chép nhanh', exampleJp: '話を聞きながらメモします。', exampleVi: 'Vừa nghe nói vừa ghi chú.' },
      { word: '熱心', reading: 'ねっしん', romaji: 'nesshin', sinoVi: 'NHIỆT TÂM', meaningVi: 'Nhiệt tình, chăm chỉ', exampleJp: '彼は仕事に熱心です。', exampleVi: 'Anh ấy rất tận tâm với công việc.' },
      { word: '偉い', reading: 'えらい', romaji: 'erai', sinoVi: 'VĨ', meaningVi: 'Giỏi giang, vĩ đại', exampleJp: 'アルバイトをしながら勉強して偉いですね。', exampleVi: 'Vừa làm thêm vừa học thật đáng nể.' },
      { word: '経験', reading: 'けいけん', romaji: 'keiken', sinoVi: 'KINH NGHIỆM', meaningVi: 'Kinh nghiệm', exampleJp: 'いい経験になりました。', exampleVi: 'Đã trở thành kinh nghiệm quý báu.' },
      { word: 'デザイン', reading: 'でざいん', romaji: 'dezain', sinoVi: '', meaningVi: 'Thiết kế', exampleJp: 'デザインもきれいだし、軽いです。', exampleVi: 'Thiết kế vừa đẹp lại vừa nhẹ.' },
    ],
    grammar: [
      {
        pattern: 'V1(bỏ ます) ながら V2',
        meaningVi: 'Vừa làm V1 vừa làm V2',
        structure: '[V1 bỏ ます] + ながら + V2 (hành động chính)',
        explanation:
          'Diễn tả hai hành động diễn ra song song cùng lúc bởi CÙNG MỘT NGƯỜI. V2 là hành động trọng tâm quyết định thì của câu.',
        examples: [
          { jp: 'コーヒーを飲みながら新聞を読みます。', vi: 'Tôi vừa uống cà phê vừa đọc báo.' },
          { jp: '働きながら大学で勉強しています。', vi: 'Tôi vừa đi làm vừa học đại học.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 歩き（　）スマホを見てはいけません。',
            options: ['ながら', 'たり', 'てから', 'まえに'],
            correctAnswer: 'ながら',
            explanation: 'Hai hành động vừa đi vừa xem điện thoại cùng lúc dùng ながら.',
          },
        ],
      },
      {
        pattern: '[Thể thông thường] し、[Thể thông thường] し',
        meaningVi: 'Vừa ... lại vừa ... (liệt kê lý do / ưu điểm)',
        structure: '[Mệnh đề 1] + し、[Mệnh đề 2] + し、(それに〜)',
        explanation:
          'Dùng để liệt kê từ 2 đặc điểm hoặc lý do trở lên mang tính bổ sung đồng thuận cho một nhận xét hay kết luận.',
        examples: [
          { jp: 'この店は安いし、おいしいし、よく来ます。', vi: 'Quán này vừa rẻ lại vừa ngon nên tôi hay đến.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: ミラーさんは親切（　）、頭もいいです。',
            options: ['だし', 'なし', 'てし', 'まし'],
            correctAnswer: 'だし',
            explanation: 'Tính từ な chia thể thông thường + し -> 親切だし.',
          },
        ],
      },
      {
        pattern: 'Vて います (Thói quen lặp lại ở hiện tại)',
        meaningVi: 'Vẫn thường xuyên làm V',
        structure: '[いつも / 毎日] + [Động từ thể て] + います',
        explanation:
          'Ngoài nghĩa đang diễn ra ngay lúc nói, Vて います còn dùng để diễn đạt một thói quen được duy trì đều đặn trong thời gian dài (vd: mỗi sáng chạy bộ, đang theo học lớp nào).',
        examples: [
          { jp: '毎朝ジョギングをしています。', vi: 'Mỗi sáng tôi đều chạy bộ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói về thói quen: 毎週水曜日に水泳教室に（　）。',
            options: ['通っています', '通いました', '通うつもり', '通えます'],
            correctAnswer: '通っています',
            explanation: 'Thói quen duy trì hàng tuần dùng Vて います.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 29,
    slug: 'n4-bai-29',
    title: 'Bài 29: Trạng thái tự động từ Vて います & Hoàn tất Vて しまいます',
    summary: 'Phân biệt tự động từ chỉ trạng thái kết quả (開いています) và Vて しまいます (xong/lỡ mất).',
    isPro: true,
    objectives: [
      'Dùng [Tự động từ thể て] + います để tả trạng thái hiện tại trước mắt',
      'Diễn tả việc đã hoàn thành trọn vẹn với Vて しまいました',
      'Diễn tả sự nuối tiếc "lỡ làm mất / lỡ quên" với Vて しまいました',
    ],
    cultureTip: 'Trong giao tiếp thân mật, てしまいます được nói rút gọn thành ちゃう (và でしまいます thành じゃう).',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'あ、電車に傘を忘れてしまいました。' }],
        romaji: 'Aa, densha ni kasa o wasurete shimaimashita.',
        meaningVi: 'Ôi, tôi lỡ để quên ô trên tàu mất rồi.',
      },
      {
        speaker: 'Nhân viên',
        segments: [{ text: '窓が閉まっていますから、確認しましょう。' }],
        romaji: 'Mado ga shimatte imasu kara, kakunin shimashou.',
        meaningVi: 'Cửa sổ đang đóng rồi, hãy kiểm tra thử xem.',
      },
    ],
    vocabulary: [
      { word: '開きます', reading: 'あきます', romaji: 'akimasu', sinoVi: 'KHAI', meaningVi: 'Mở (tự động từ)', exampleJp: 'ドアが開いています。', exampleVi: 'Cửa đang mở.' },
      { word: '閉まります', reading: 'しまります', romaji: 'shimarimasu', sinoVi: 'BẾ', meaningVi: 'Đóng (tự động từ)', exampleJp: '窓が閉まっています。', exampleVi: 'Cửa sổ đang đóng.' },
      { word: 'つきます', reading: 'つきます', romaji: 'tsukimasu', sinoVi: 'PHỤ', meaningVi: 'Sáng (đèn bật - tự động từ)', exampleJp: '電気がついています。', exampleVi: 'Đèn đang bật sáng.' },
      { word: '消えます', reading: 'きえます', romaji: 'kiemasu', sinoVi: 'TIÊU', meaningVi: 'Tắt (đèn tắt - tự động từ)', exampleJp: '電気が消えています。', exampleVi: 'Đèn đang tắt.' },
      { word: '壊れます', reading: 'こわれます', romaji: 'kowaremasu', sinoVi: 'HOẠI', meaningVi: 'Bị hỏng, vỡ', exampleJp: '椅子が壊れています。', exampleVi: 'Cái ghế đang bị hỏng.' },
      { word: '割れます', reading: 'われます', romaji: 'waremasu', sinoVi: 'CÁT', meaningVi: 'Bị vỡ (kính, cốc)', exampleJp: 'コップが割れてしまいました。', exampleVi: 'Cái cốc lỡ bị vỡ mất rồi.' },
      { word: '折れます', reading: 'おれます', romaji: 'oremasu', sinoVi: 'CHIẾT', meaningVi: 'Bị gãy', exampleJp: '木の枝が折れています。', exampleVi: 'Cành cây bị gãy.' },
      { word: '破れます', reading: 'やぶれます', romaji: 'yaburemasu', sinoVi: 'PHÁ', meaningVi: 'Bị rách', exampleJp: '袋が破れています。', exampleVi: 'Cái túi bị rách.' },
      { word: '汚れます', reading: 'よごれます', romaji: 'yogoremasu', sinoVi: 'Ô', meaningVi: 'Bị bẩn', exampleJp: 'シャツが汚れています。', exampleVi: 'Áo bị bẩn rồi.' },
      { word: '落します', reading: 'おとします', romaji: 'otoshimasu', sinoVi: 'LẠC', meaningVi: 'Làm rơi', exampleJp: '財布を落としてしまいました。', exampleVi: 'Tôi lỡ làm rơi ví mất rồi.' },
    ],
    grammar: [
      {
        pattern: '[Tự động từ thể て] + います (Trạng thái hiện hữu)',
        meaningVi: 'Đang ở trạng thái...',
        structure: '[Danh từ] + が + [Tự động từ thể て] + います',
        explanation:
          'Diễn tả trạng thái kết quả do một sự việc đã xảy ra trước đó để lại trước mắt người nói (cửa đang mở, đèn đang bật, cốc đang bị vỡ). Chủ thể luôn đi với trợ từ が.',
        examples: [
          { jp: '会議室の電気がついています。', vi: 'Đèn phòng họp đang sáng.' },
          { jp: 'このパソコンは壊れています。', vi: 'Máy tính này đang bị hỏng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Miêu tả trạng thái trước mắt: 窓が（　）います。(Cửa sổ đang mở)',
            options: ['開いて', '開けて', '開きます', '開けられて'],
            correctAnswer: '開いて',
            explanation: 'Tả trạng thái tự nhiên dùng tự động từ 開きます -> 開いています.',
          },
        ],
      },
      {
        pattern: 'Vて しまいます / Vて しまいました',
        meaningVi: 'Hoàn thành sạch sẽ / Lỡ làm mất rồi (tiếc nuối)',
        structure: '[Động từ thể て] + しまいます / しまいました',
        explanation:
          'Có 2 sắc thái: (1) Đã làm XONG hoàn toàn một việc gì đó (đọc hết cuốn sách, làm xong hết bài tập); (2) Bày tỏ sự hối tiếc, lúng túng khi LỠ làm việc không mong muốn (làm mất ví, quên hộ chiếu).',
        examples: [
          { jp: 'この本は昨日全部読んでしまいました。', vi: 'Cuốn sách này hôm qua tôi đã đọc hết sạch rồi.' },
          { jp: 'パスポートをなくしてしまいました。', vi: 'Tôi lỡ làm mất hộ chiếu mất rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Diễn tả sự tiếc nuối: 大事な約束を（　）しまいました。',
            options: ['忘れて', '忘れ', '忘れる', '忘れた'],
            correctAnswer: '忘れて',
            explanation: 'Cấu trúc Vて + しまいます.',
          },
        ],
      },
      {
        pattern: '見つけます / 見つかります (Ngoại động từ & Tự động từ)',
        meaningVi: 'Tìm thấy vs Được tìm thấy',
        structure: '[Người] は [Vật] を 見つけます | [Vật] が 見つかります',
        explanation:
          'Phân biệt cặp động từ: 見つけます (ai đó chủ động tìm thấy cái gì -> dùng を), còn 見つかります (cái gì đó tự xuất hiện/được tìm thấy -> dùng が).',
        examples: [
          { jp: 'なくした鍵が見つかりました。', vi: 'Chiếc chìa khóa bị mất đã được tìm thấy rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn trợ từ đúng: やっと部屋（　）見つかりました。',
            options: ['が', 'を', 'で', 'へ'],
            correctAnswer: 'が',
            explanation: '見つかります là tự động từ nên đi với trợ từ が.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 30,
    slug: 'n4-bai-30',
    title: 'Bài 30: Trạng thái chủ ý Vて あります & Chuẩn bị trước Vて おきます',
    summary: 'Phân biệt Vて あります (ngoại động từ) với Vて います và cách dùng Vて おきます.',
    isPro: true,
    objectives: [
      'Diễn tả kết quả hành động có chủ đích của ai đó bằng [Ngoại động từ thể て] + あります',
      'Diễn tả hành động làm chuẩn bị trước cho tương lai bằng Vて おきます',
      'Dùng まだ〜ていません cho việc chưa hoàn thành',
    ],
    cultureTip: 'Vて おきます rút gọn trong hội thoại thành Vとく (ví dụ: 買っておく → 買っとく).',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: '壁にカレンダーが掛けてありますね。' }],
        romaji: 'Kabe ni karendaa ga kakete arimasu ne.',
        meaningVi: 'Trên tường có treo lịch sẵn rồi nhỉ.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ええ、来週の予定も書いておきました。' }],
        romaji: 'Ee, raishuu no yotei mo kaite okimashita.',
        meaningVi: 'Ừ, tôi cũng đã ghi sẵn lịch tuần sau vào rồi.',
      },
    ],
    vocabulary: [
      { word: '貼ります', reading: 'はります', romaji: 'harimasu', sinoVi: 'THIẾP', meaningVi: 'Dán', exampleJp: '壁にポスターが貼ってあります。', exampleVi: 'Trên tường có dán sẵn áp phích.' },
      { word: '掛けます', reading: 'かけます', romaji: 'kakemasu', sinoVi: 'QUẢI', meaningVi: 'Treo', exampleJp: '絵が掛けてあります。', exampleVi: 'Bức tranh được treo sẵn.' },
      { word: '飾ります', reading: 'かざります', romaji: 'kazarimasu', sinoVi: 'SỨC', meaningVi: 'Trang trí', exampleJp: '玄関に花が飾ってあります。', exampleVi: 'Ở cửa ra vào có bày hoa trang trí.' },
      { word: '並べます', reading: 'ならべます', romaji: 'narabemasu', sinoVi: 'TỊNH', meaningVi: 'Xếp hàng, bày biện', exampleJp: '皿を並べておきます。', exampleVi: 'Tôi bày sẵn đĩa ra.' },
      { word: '植えます', reading: 'うえます', romaji: 'uemasu', sinoVi: 'THỰC', meaningVi: 'Trồng (cây)', exampleJp: '庭に木が植えてあります。', exampleVi: 'Ngoài sân có trồng sẵn cây.' },
      { word: '戻します', reading: 'もどします', romaji: 'modoshimasu', sinoVi: 'LỆ', meaningVi: 'Trả về chỗ cũ', exampleJp: '使ったら元の所に戻しておいてください。', exampleVi: 'Dùng xong hãy để lại chỗ cũ nhé.' },
      { word: 'まとめます', reading: 'まとめます', romaji: 'matomemasu', sinoVi: '', meaningVi: 'Tổng hợp, tóm tắt', exampleJp: '資料をまとめておきます。', exampleVi: 'Tôi tổng hợp sẵn tài liệu.' },
      { word: '片付けます', reading: 'かたづけます', romaji: 'katazukemasu', sinoVi: 'PHIẾN PHÓ', meaningVi: 'Dọn dẹp gọn gàng', exampleJp: '部屋を片付けておきます。', exampleVi: 'Tôi dọn phòng sẵn trước.' },
      { word: '予定', reading: 'よてい', romaji: 'yotei', sinoVi: 'DỰ ĐỊNH', meaningVi: 'Kế hoạch, lịch trình', exampleJp: '旅行の予定を決めます。', exampleVi: 'Quyết định lịch trình du lịch.' },
      { word: 'そのまま', reading: 'そのまま', romaji: 'sonomama', sinoVi: '', meaningVi: 'Giữ nguyên như vậy', exampleJp: 'そのままにしておいてください。', exampleVi: 'Xin cứ giữ nguyên như vậy đi.' },
    ],
    grammar: [
      {
        pattern: '[Nơi chốn] に [Vật] が [Ngoại động từ thể て] + あります',
        meaningVi: 'Ở đâu có vật gì được ai đó làm sẵn đặt ở đó',
        structure: '[Địa điểm] + に + [Danh từ] + が + [Tha động từ thể て] + あります',
        explanation:
          'Khác với Bài 29 (Tự động từ + います tả trạng thái tự nhiên không nhắc ý đồ con người), Bài 30 dùng Tha động từ + あります để nhấn mạnh trạng thái hiện tại là kết quả do con người CỐ Ý chuẩn bị hoặc sắp đặt từ trước. Tân ngữ chuyển thành が.',
        examples: [
          { jp: 'テーブルの上にコップが並べてあります。', vi: 'Trên bàn có sẵn những chiếc cốc được bày sẵn.' },
          { jp: 'ノートに新しい言葉が書いてあります。', vi: 'Trong vở có viết sẵn các từ mới.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: 壁に地図が（　）あります。',
            options: ['貼って', '貼り', '貼る', '貼った'],
            correctAnswer: '貼って',
            explanation: 'Ngoại động từ 貼ります chia thể て + あります -> 貼ってあります.',
          },
        ],
      },
      {
        pattern: 'Vて おきます (Làm chuẩn bị trước / Giữ nguyên)',
        meaningVi: 'Làm sẵn V để chuẩn bị cho việc sau',
        structure: '[Động từ thể て] + おきます / おいてください',
        explanation:
          'Dùng trong 3 tình huống: (1) Chuẩn bị trước cho sự kiện sắp tới; (2) Thu dọn, xử lý xong sau khi kết thúc việc gì; (3) Giữ nguyên trạng thái (そのままにしておきます).',
        examples: [
          { jp: '旅行のまえにホテルを予約しておきます。', vi: 'Trước chuyến đi tôi đặt trước khách sạn.' },
          { jp: '会議が終わったら、窓を閉めておいてください。', vi: 'Họp xong hãy nhớ đóng cửa sổ lại nhé.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Hãy chuẩn bị sẵn trước khi khách đến": お客さんが来るまえに、お茶を（　）。',
            options: ['入れておきます', '入れてあります', '入れています', '入れてしまいます'],
            correctAnswer: '入れておきます',
            explanation: 'Hành động chủ động chuẩn bị trước cho việc sắp xảy ra dùng Vて おきます.',
          },
        ],
      },
      {
        pattern: 'まだ Vて いません',
        meaningVi: 'Vẫn chưa làm V',
        structure: 'まだ + [Động từ thể て] + いません',
        explanation:
          'Biểu thị hành động đáng lẽ đã làm nhưng tính đến hiện tại vẫn chưa thực hiện xong.',
        examples: [
          { jp: '明日の準備はまだしていません。', vi: 'Tôi vẫn chưa chuẩn bị cho ngày mai.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 昼ごはんはまだ（　）。',
            options: ['食べていません', '食べませんでした', '食べないでいます', '食べてありません'],
            correctAnswer: '食べていません',
            explanation: 'まだ đi với Vて いません để diễn tả tới bây giờ vẫn chưa làm.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 31,
    slug: 'n4-bai-31',
    title: 'Bài 31: Thể ý định (意向形) & Kế hoạch つもり・予定',
    summary: 'Chia động từ sang thể ý định; dự định cá nhân つもりです và lịch trình 予定です.',
    isPro: true,
    objectives: [
      'Chia động từ 3 nhóm sang thể ý định (Vよう / Vおう)',
      'Dùng [Thể ý định] + と思っています để nói dự định đang nung nấu',
      'Phân biệt つもりです (ý chí cá nhân) và 予定です (lịch trình khách quan)',
    ],
    cultureTip: 'Thể ý định cũng chính là dạng ngắn của Vましょう trong giao tiếp thân mật (vd: 食べよう!).',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: '夏休みはどうするつもりですか。' }],
        romaji: 'Natsuyasumi wa dou suru tsumori desu ka?',
        meaningVi: 'Kỳ nghỉ hè bạn định làm gì?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '日本へ留学しようと思っています。' }],
        romaji: 'Nihon e ryuugaku shiyou to omotte imasu.',
        meaningVi: 'Tôi đang có dự định đi du học Nhật Bản.',
      },
    ],
    vocabulary: [
      { word: '続けます', reading: 'つづけます', romaji: 'tsuzukemasu', sinoVi: 'TỤC', meaningVi: 'Tiếp tục', exampleJp: '日本語の勉強を続けるつもりです。', exampleVi: 'Tôi định tiếp tục học tiếng Nhật.' },
      { word: '見つけます', reading: 'みつけます', romaji: 'mitsukemasu', sinoVi: 'KIẾN', meaningVi: 'Tìm thấy', exampleJp: 'いい仕事を見つけようと思います。', exampleVi: 'Tôi định sẽ tìm công việc tốt.' },
      { word: '取ります', reading: 'とります', romaji: 'torimasu', sinoVi: 'THỦ', meaningVi: 'Nghỉ (phép), lấy (bằng)', exampleJp: 'N4を取るつもりです。', exampleVi: 'Tôi định thi đỗ N4.' },
      { word: '受けます', reading: 'うけます', romaji: 'ukemasu', sinoVi: 'THỤ', meaningVi: 'Tham dự (kỳ thi)', exampleJp: 'JLPTを受ける予定です。', exampleVi: 'Tôi có lịch dự thi JLPT.' },
      { word: '申し込みます', reading: 'もうしこみます', romaji: 'moushikomimasu', sinoVi: 'THÂN NHẬP', meaningVi: 'Đăng ký, nộp đơn', exampleJp: '試験に申し込みました。', exampleVi: 'Tôi đã đăng ký kỳ thi.' },
      { word: '休憩します', reading: 'きゅうけいします', romaji: 'kyuukei shimasu', sinoVi: 'HƯU KHẾ', meaningVi: 'Nghỉ giải lao', exampleJp: 'ちょっと休憩しよう。', exampleVi: 'Nghỉ giải lao chút đi.' },
      { word: '連休', reading: 'れんきゅう', romaji: 'renkyuu', sinoVi: 'LIÊN HƯU', meaningVi: 'Kỳ nghỉ dài liên tiếp', exampleJp: '連休に旅行する予定です。', exampleVi: 'Tôi dự kiến đi du lịch kỳ nghỉ lễ.' },
      { word: '作文', reading: 'さくぶん', romaji: 'sakubun', sinoVi: 'TÁC VĂN', meaningVi: 'Bài tập làm văn', exampleJp: '作文を書こうと思っています。', exampleVi: 'Tôi đang định viết bài văn.' },
      { word: '発表', reading: 'はっぴょう', romaji: 'happyou', sinoVi: 'PHÁT BIỂU', meaningVi: 'Phát biểu, công bố', exampleJp: '来週発表する予定です。', exampleVi: 'Dự kiến tuần sau tôi sẽ thuyết trình.' },
      { word: 'まだ', reading: 'まだ', romaji: 'mada', sinoVi: '', meaningVi: 'Vẫn chưa (làm)', exampleJp: 'まだ決めていません。', exampleVi: 'Tôi vẫn chưa quyết định.' },
    ],
    grammar: [
      {
        pattern: 'Thể ý định (意向形) + と 思っています',
        meaningVi: 'Tôi đang dự định sẽ làm V',
        structure: 'Nhóm 1: cột う → おう | Nhóm 2: bỏ る + よう | する→しよう, 来る→来よう + と思っています',
        explanation:
          'Thể ý định biểu thị quyết tâm hoặc lời rủ thân mật. Khi kết hợp với と 思っています (đang nghĩ là sẽ...), nó diễn tả một dự định đã ấp ủ từ trước và có thể dùng cho cả ngôi thứ ba.',
        examples: [
          { jp: '来年車を買おうと思っています。', vi: 'Tôi đang định sang năm sẽ mua ô tô.' },
          { jp: '今日は早く寝よう。', vi: 'Hôm nay đi ngủ sớm thôi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể ý định của 書く (viết): 手紙を（　）と思っています。',
            options: ['書こう', '書よう', '書ける', '書いた'],
            correctAnswer: '書こう',
            explanation: 'Nhóm 1 く đổi sang cột お + う -> 書こう.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể ý định của 食べる (nhóm 2):',
            options: ['食べよう', '食べおう', '食べられる', '食べろう'],
            correctAnswer: '食べよう',
            explanation: 'Nhóm 2 bỏ る thêm よう -> 食べよう.',
          },
        ],
      },
      {
        pattern: 'Vる / Vない + つもりです',
        meaningVi: 'Dự định (hoặc dự định không) làm V',
        structure: '[Vる / Vない] + つもりです',
        explanation:
          'Diễn tả kế hoạch, quyết tâm chắc chắn hơn thể ý định 〜ようと思っています. Khi dự định KHÔNG làm gì dùng Vない + つもりです.',
        examples: [
          { jp: '大学を出たら、日本で働くつもりです。', vi: 'Tốt nghiệp đại học xong tôi dự định làm việc ở Nhật.' },
          { jp: '明日は出かけないつもりです。', vi: 'Ngày mai tôi định không đi ra ngoài.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: お金がありませんから、何も（　）つもりです。',
            options: ['買わない', '買わなかった', '買って', '買うよう'],
            correctAnswer: '買わない',
            explanation: 'Trước つもりです dùng thể từ điển Vる hoặc phủ định Vない.',
          },
        ],
      },
      {
        pattern: '[Vる / N の] + 予定です',
        meaningVi: 'Theo lịch trình / dự kiến là...',
        structure: '[Động từ thể từ điển Vる] / [Danh từ + の] + 予定です',
        explanation:
          'Diễn tả lịch trình, kế hoạch đã được ấn định mang tính khách quan (lịch công tác, lịch chuyến bay, thời gian tổ chức sự kiện).',
        examples: [
          { jp: '会議は三時に終わる予定です。', vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.' },
          { jp: '七月に旅行の予定です。', vi: 'Tháng 7 có lịch đi du lịch.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 社長は来週アメリカへ出張（　）予定です。',
            options: ['の', 'な', 'だ', 'に'],
            correctAnswer: 'の',
            explanation: 'Danh từ 出張 nối với 予定 bằng trợ từ の.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 32,
    slug: 'n4-bai-32',
    title: 'Bài 32: Lời khuyên ほうがいい & Suy đoán でしょう・かもしれません',
    summary: 'Đưa lời khuyên bằng Vた/Vない ほうがいいです và mức độ chắc chắn khi suy đoán.',
    isPro: true,
    objectives: [
      'Khuyên nên/không nên làm gì bằng Vた / Vない ほうがいいです',
      'Phân biệt mức độ phỏng đoán chắc chắn của でしょう (~70%) và かもしれません (~30-50%)',
      'Biết cách dùng liên từ きっと / たぶん / もしかしたら',
    ],
    cultureTip: 'Dùng Vた ほうがいい với cấp trên dễ gây cảm giác ra lệnh; nên dùng cẩn thận hoặc thay bằng ～たらどうですか.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '熱があるんですが、どうしたらいいですか。' }],
        romaji: 'Netsu ga aru n desu ga, dou shitara ii desu ka?',
        meaningVi: 'Tôi bị sốt, nên làm thế nào bây giờ?',
      },
      {
        speaker: 'Lan',
        segments: [{ text: '早く病院へ行ったほうがいいですよ。' }],
        romaji: 'Hayaku byouin e itta hou ga ii desu yo.',
        meaningVi: 'Bạn nên đi bệnh viện sớm đi nhé.',
      },
    ],
    vocabulary: [
      { word: '運動します', reading: 'うんどうします', romaji: 'undou shimasu', sinoVi: 'VẬN ĐỘNG', meaningVi: 'Tập thể dục, vận động', exampleJp: '毎日運動したほうがいいです。', exampleVi: 'Bạn nên tập thể dục mỗi ngày.' },
      { word: '成功します', reading: 'せいこうします', romaji: 'seikou shimasu', sinoVi: 'THÀNH CÔNG', meaningVi: 'Thành công', exampleJp: 'きっと成功するでしょう。', exampleVi: 'Chắc chắn sẽ thành công thôi.' },
      { word: '失敗します', reading: 'しっぱいします', romaji: 'shippai shimasu', sinoVi: 'THẤT BẠI', meaningVi: 'Thất bại', exampleJp: '失敗するかもしれません。', exampleVi: 'Có thể sẽ thất bại.' },
      { word: '合格します', reading: 'ごうかくします', romaji: 'goukaku shimasu', sinoVi: 'HỢP CÁCH', meaningVi: 'Thi đỗ', exampleJp: 'N4に合格するでしょう。', exampleVi: 'Chắc là sẽ đỗ N4 thôi.' },
      { word: 'やみます', reading: 'やみます', romaji: 'yamimasu', sinoVi: '', meaningVi: 'Tạnh (mưa), ngừng (gió)', exampleJp: 'もうすぐ雨がやむでしょう。', exampleVi: 'Chắc trời sắp tạnh mưa rồi.' },
      { word: '曇ります', reading: 'くもります', romaji: 'kumorimasu', sinoVi: 'ĐÀM', meaningVi: 'Trời nhiều mây, âm u', exampleJp: '午後は曇るかもしれません。', exampleVi: 'Buổi chiều có lẽ trời âm u.' },
      { word: '熱', reading: 'ねつ', romaji: 'netsu', sinoVi: 'NHIỆT', meaningVi: 'Cơn sốt, nhiệt độ', exampleJp: '熱があります。', exampleVi: 'Tôi bị sốt.' },
      { word: '風邪', reading: 'かぜ', romaji: 'kaze', sinoVi: 'PHONG TÀ', meaningVi: 'Cảm cúm', exampleJp: '風邪を引きました。', exampleVi: 'Tôi bị cảm rồi.' },
      { word: '無理', reading: 'むり', romaji: 'muri', sinoVi: 'VÔ LÝ', meaningVi: 'Quá sức, bất khả thi', exampleJp: '無理をしないほうがいいです。', exampleVi: 'Bạn không nên làm quá sức.' },
      { word: 'もしかしたら', reading: 'もしかしたら', romaji: 'moshikashitara', sinoVi: '', meaningVi: 'Biết đâu chừng, có khi nào', exampleJp: 'もしかしたら遅れるかもしれません。', exampleVi: 'Biết đâu chừng tôi sẽ đến muộn.' },
    ],
    grammar: [
      {
        pattern: 'Vた / Vない + ほうがいいです',
        meaningVi: 'Nên làm V / Không nên làm V',
        structure: '[V quá khứ thể た] + ほうがいいです  |  [V phủ định thể ない] + ほうがいいです',
        explanation:
          'Khi khuyên người khác NÊN làm gì, động từ LUÔN chia ở thể quá khứ Vた (không dùng Vる). Khi khuyên KHÔNG NÊN làm gì dùng Vない.',
        examples: [
          { jp: '毎日野菜を食べたほうがいいです。', vi: 'Bạn nên ăn rau mỗi ngày.' },
          { jp: '夜遅くコーヒーを飲まないほうがいいですよ。', vi: 'Đêm muộn không nên uống cà phê đâu.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Khuyên bạn nên uống nhiều nước: 水をたくさん（　）ほうがいいです。',
            options: ['飲んだ', '飲む', '飲んで', '飲まない'],
            correctAnswer: '飲んだ',
            explanation: 'Lời khuyên khẳng định luôn dùng thể Vた -> 飲んだほうがいいです.',
          },
        ],
      },
      {
        pattern: '[Thể thông thường (bỏ だ)] + でしょう / かもしれません',
        meaningVi: 'Chắc là... (~70%) / Có lẽ là... (~40%)',
        structure: '[V / A-い / A-な / N (không だ)] + でしょう / かもしれません',
        explanation:
          'でしょう thể hiện sự dự đoán có căn cứ xác suất khá cao (thường dùng trong dự báo thời tiết hoặc đi với たぶん). かもしれません thể hiện khả năng có thể xảy ra nhưng không chắc chắn (~30–50%). Cả hai đều bỏ だ sau danh từ và tính từ な.',
        examples: [
          { jp: '明日は晴れるでしょう。', vi: 'Ngày mai trời chắc sẽ nắng.' },
          { jp: '約束の時間に間に合わないかもしれません。', vi: 'Có lẽ tôi sẽ không kịp giờ hẹn mất.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành với xác suất không chắc chắn: もしかしたら明日雪が（　）。',
            options: ['降るかもしれません', '降りました', '降ったほうがいいです', '降るつもりです'],
            correctAnswer: '降るかもしれません',
            explanation: 'もしかしたら luôn kết hợp với かもしれません.',
          },
        ],
      },
      {
        pattern: '数量詞 + で (Giới hạn tối đa / mốc thời gian)',
        meaningVi: 'Trong khoảng / Với giá...',
        structure: '[Số lượng thời gian / tiền] + で',
        explanation:
          'Trợ từ で sau lượng từ chỉ giới hạn hoàn thành ("trong vòng 10 phút", "với giá 1000 yên").',
        examples: [
          { jp: '30分で駅へ着きます。', vi: 'Trong vòng 30 phút sẽ tới ga.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: この仕事は二時間（　）終わります。',
            options: ['で', 'を', 'へ', 'が'],
            correctAnswer: 'で',
            explanation: 'Giới hạn thời gian hoàn thành dùng で.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 33,
    slug: 'n4-bai-33',
    title: 'Bài 33: Thể mệnh lệnh (命令形) & Cấm chỉ (禁止形)',
    summary: 'Cách chia thể mệnh lệnh, thể cấm chỉ trên biển báo và giải thích biển báo ～と書いてあります.',
    isPro: true,
    objectives: [
      'Nhận diện và chia thể mệnh lệnh / cấm chỉ (Vるな)',
      'Đọc hiểu ý nghĩa biển báo, ký hiệu bằng ～という意味です / ～と書いてあります',
      'Trích dẫn nội dung tin nhắn hoặc quy định',
    ],
    cultureTip: 'Thể mệnh lệnh (行け!) và cấm chỉ (入るな!) rất thô lỗ trong hội thoại bình thường; chỉ dùng trong tình huống khẩn cấp, cổ vũ thể thao hoặc trên biển báo.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'あそこに「立入禁止」と書いてありますよ。' }],
        romaji: 'Asoko ni "Tachiiri kinshi" to kaite arimasu yo.',
        meaningVi: 'Ở đằng kia có viết là "Cấm vào" đấy.',
      },
      {
        speaker: 'Kenji',
        segments: [{ text: '「入るな」という意味ですね。' }],
        romaji: '"Hairu na" to iu imi desu ne.',
        meaningVi: 'Có nghĩa là "Không được vào" nhỉ.',
      },
    ],
    vocabulary: [
      { word: '逃げます', reading: 'にげます', romaji: 'nigemasu', sinoVi: 'ĐÀO', meaningVi: 'Chạy trốn, thoát hiểm', exampleJp: '早く逃げろ！', exampleVi: 'Chạy mau lên!' },
      { word: '騒ぎます', reading: 'さわぎます', romaji: 'sawagimasu', sinoVi: 'TAO', meaningVi: 'Làm ồn', exampleJp: 'ここで騒ぐな。', exampleVi: 'Cấm làm ồn ở đây.' },
      { word: 'あきらめます', reading: 'あきらめます', romaji: 'akiramemasu', sinoVi: '', meaningVi: 'Từ bỏ, bỏ cuộc', exampleJp: '最後まであきらめるな。', exampleVi: 'Đừng bỏ cuộc cho đến phút cuối.' },
      { word: '投げます', reading: 'なげます', romaji: 'nagemasu', sinoVi: 'ĐẦU', meaningVi: 'Ném', exampleJp: 'ボールを投げろ！', exampleVi: 'Ném bóng đi!' },
      { word: '守ります', reading: 'まもります', romaji: 'mamorimasu', sinoVi: 'THỦ', meaningVi: 'Tuân thủ, bảo vệ', exampleJp: 'ルールを守ってください。', exampleVi: 'Hãy tuân thủ quy tắc.' },
      { word: '伝えます', reading: 'つたえます', romaji: 'tsutaemasu', sinoVi: 'TRUYỀN', meaningVi: 'Nhắn lại, truyền đạt', exampleJp: '田中さんに伝えてください。', exampleVi: 'Xin hãy nhắn lại với anh Tanaka.' },
      { word: '注意します', reading: 'ちゅういします', romaji: 'chuui shimasu', sinoVi: 'CHÚ Ý', meaningVi: 'Chú ý, nhắc nhở', exampleJp: '車に注意してください。', exampleVi: 'Hãy chú ý xe cộ.' },
      { word: '意味', reading: 'いみ', romaji: 'imi', sinoVi: 'Ý VỊ', meaningVi: 'Ý nghĩa', exampleJp: 'この漢字はどういう意味ですか。', exampleVi: 'Chữ Kanji này nghĩa là gì?' },
      { word: '禁止', reading: 'きんし', romaji: 'kinshi', sinoVi: 'CẤM CHỈ', meaningVi: 'Cấm', exampleJp: '駐車は禁止です。', exampleVi: 'Cấm đỗ xe.' },
      { word: '非常口', reading: 'ひじょうぐち', romaji: 'hijouguchi', sinoVi: 'PHI THƯỜNG KHẨU', meaningVi: 'Cửa thoát hiểm', exampleJp: '非常口を確認します。', exampleVi: 'Kiểm tra cửa thoát hiểm.' },
    ],
    grammar: [
      {
        pattern: 'Thể mệnh lệnh (命令形) & Thể cấm chỉ (Vる + な)',
        meaningVi: 'Hãy làm ngay! / Cấm làm!',
        structure: 'Mệnh lệnh: N1 cột え | N2 bỏ る+ろ | する→しろ | 来る→来い || Cấm chỉ: Vる + な',
        explanation:
          'Thể mệnh lệnh dùng trong khẩu hiệu, cứu hỏa, cổ vũ thể thao (頑張れ!). Thể cấm chỉ cực kỳ đơn giản: chỉ cần lấy thể từ điển Vる + な (入るな = Cấm vào, 触るな = Cấm sờ).',
        examples: [
          { jp: '火事だ！早く逃げろ！', vi: 'Cháy rồi! Chạy thoát mau!' },
          { jp: '危ないから、ここに触るな。', vi: 'Nguy hiểm lắm, đừng chạm vào đây.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Biển báo "Cấm đỗ xe ở đây" viết dạng ngắn là:',
            options: ['ここに車を止めるな。', 'ここに車を止めるろ。', 'ここに車を止めろな。', 'ここに車を止めたな。'],
            correctAnswer: 'ここに車を止めるな。',
            explanation: 'Thể cấm chỉ luôn là [Thể từ điển Vる] + な.',
          },
        ],
      },
      {
        pattern: '〜と 書いてあります / 〜と 読みます',
        meaningVi: 'Có viết là... / Đọc là...',
        structure: '「...」と 書いてあります  |  [Chữ] は [...] と 読みます',
        explanation:
          'Dùng để giải thích dòng chữ ghi trên bảng hiệu, thực đơn, tài liệu hoặc cách đọc một chữ Kanji.',
        examples: [
          { jp: 'あそこに「入口」と書いてあります。', vi: 'Ở đằng kia có ghi chữ "Lối vào".' },
          { jp: 'この漢字は「ひじょうぐち」と読みます。', vi: 'Chữ Kanji này đọc là "hijouguchi".' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 看板に「駐車禁止」（　）書いてあります。',
            options: ['と', 'を', 'が', 'に'],
            correctAnswer: 'と',
            explanation: 'Nội dung trích dẫn chữ viết đi với trợ từ と.',
          },
        ],
      },
      {
        pattern: 'X は Y と いう 意味です',
        meaningVi: 'X có nghĩa là Y',
        structure: '[Từ X] + は + [Giải thích Y] + という 意味です',
        explanation:
          'Mẫu câu giải thích nghĩa của một từ vựng, ký hiệu hoặc câu nói.',
        examples: [
          { jp: '「禁煙」は「たばこを吸うな」という意味です。', vi: '"Cấm hút thuốc" có nghĩa là "Không được hút thuốc".' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hỏi nghĩa của một biển báo: このマークはどういう（　）ですか。',
            options: ['意味', 'こと', 'もの', 'ところ'],
            correctAnswer: '意味',
            explanation: 'どういう意味ですか = Có nghĩa là gì vậy?',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 34,
    slug: 'n4-bai-34',
    title: 'Bài 34: Làm theo chỉ dẫn とおりに & Sau khi あとで・ないで',
    summary: 'Mẫu câu Vた・Nの とおりに, Vた・Nの あとで và làm V2 mà không V1 (Vないで).',
    isPro: true,
    objectives: [
      'Diễn đạt làm đúng theo hướng dẫn/mẫu bằng Vた・Nの とおりに',
      'Nói "sau khi làm V1 rồi làm V2" bằng Vた あとで',
      'Diễn tả trạng thái "không làm V1 mà làm V2" bằng V1ないで V2',
    ],
    cultureTip: 'Phân biệt V1て から V2 (2 việc nối tiếp nhau ngay) và V1た あとで V2 (khoảng thời gian sau đó mới làm).',
    dialogue: [
      {
        speaker: 'Giảng viên',
        segments: [{ text: 'わたしがやったとおりに、やってみてください。' }],
        romaji: 'Watashi ga yatta toori ni, yatte mite kudasai.',
        meaningVi: 'Hãy thử làm đúng theo như cách tôi đã làm nhé.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'はい。辞書を見ないで読んでみます。' }],
        romaji: 'Hai. Jisho o minaide yonde mimasu.',
        meaningVi: 'Vâng. Em sẽ thử đọc mà không nhìn từ điển ạ.',
      },
    ],
    vocabulary: [
      { word: '磨きます', reading: 'みがきます', romaji: 'migakimasu', sinoVi: 'MA', meaningVi: 'Đánh (răng), đánh bóng', exampleJp: '寝るまえに歯を磨きます。', exampleVi: 'Trước khi ngủ tôi đánh răng.' },
      { word: '組み立てます', reading: 'くみたてます', romaji: 'kumitatemasu', sinoVi: 'TỔ LẬP', meaningVi: 'Lắp ráp', exampleJp: '説明書のとおりに組み立てます。', exampleVi: 'Lắp ráp theo đúng sách hướng dẫn.' },
      { word: '折ります', reading: 'おります', romaji: 'orimasu', sinoVi: 'CHIẾT', meaningVi: 'Gấp (giấy), bẻ gãy', exampleJp: '紙を半分に折ります。', exampleVi: 'Gấp đôi tờ giấy lại.' },
      { word: '気がつきます', reading: 'きがつきます', romaji: 'ki ga tsukimasu', sinoVi: 'KHÍ PHỤ', meaningVi: 'Nhận ra, để ý thấy', exampleJp: '間違いに気がつきました。', exampleVi: 'Tôi đã nhận ra lỗi sai.' },
      { word: 'つけます', reading: 'つけます', romaji: 'tsukemasu', sinoVi: 'PHỤ', meaningVi: 'Chấm (nước tương)', exampleJp: 'しょうゆをつけて食べます。', exampleVi: 'Chấm nước tương rồi ăn.' },
      { word: '見つかります', reading: 'みつかります', romaji: 'mitsukarimasu', sinoVi: 'KIẾN', meaningVi: 'Được tìm thấy', exampleJp: 'いい方法が見つかりました。', exampleVi: 'Đã tìm ra cách hay.' },
      { word: '質問します', reading: 'しつもんします', romaji: 'shitsumon shimasu', sinoVi: 'CHẤT VẤN', meaningVi: 'Đặt câu hỏi', exampleJp: '授業のあとで質問します。', exampleVi: 'Sau buổi học tôi sẽ hỏi.' },
      { word: '傘をさします', reading: 'かさをさします', romaji: 'kasa o sashimasu', sinoVi: 'TẢN', meaningVi: 'Che ô', exampleJp: '傘をささないで歩きます。', exampleVi: 'Đi bộ mà không che ô.' },
      { word: '説明書', reading: 'せつめいしょ', romaji: 'setsumeisho', sinoVi: 'THUYẾT MINH THƯ', meaningVi: 'Sách hướng dẫn', exampleJp: '説明書のとおりに作ります。', exampleVi: 'Làm theo sách hướng dẫn.' },
      { word: '醬油', reading: 'しょうゆ', romaji: 'shouyu', sinoVi: 'TƯƠNG DU', meaningVi: 'Nước tương (xì dầu)', exampleJp: 'しょうゆをつけないで食べます。', exampleVi: 'Ăn mà không chấm xì dầu.' },
    ],
    grammar: [
      {
        pattern: '[Vた / Vる / N の] + とおりに、V2',
        meaningVi: 'Làm V2 đúng theo như V1 / N',
        structure: '[Động từ thể た / thể từ điển] + とおりに  |  [Danh từ] + の とおりに',
        explanation:
          'Diễn tả làm y hệt như mẫu đã làm (Vた), như đã nghe/thấy, hoặc theo đúng tài liệu hướng dẫn (説明書のとおりに).',
        examples: [
          { jp: '図のとおりに箱を組み立ててください。', vi: 'Hãy lắp ráp chiếc hộp đúng theo hình vẽ.' },
          { jp: '先生が言ったとおりに書きました。', vi: 'Tôi đã viết đúng như lời thầy nói.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 地図（　）とおりに行けば、迷いません。',
            options: ['の', 'な', 'を', 'に'],
            correctAnswer: 'の',
            explanation: 'Danh từ 地図 nối với とおりに bằng の.',
          },
        ],
      },
      {
        pattern: '[Vた / N の] + あとで、V2',
        meaningVi: 'Sau khi V1 / Sau N thì làm V2',
        structure: '[Động từ thể た] + あとで  |  [Danh từ] + の あとで',
        explanation:
          'Trái ngược với まえに (dùng Vる), đứng trước あとで LUÔN dùng động từ quá khứ Vた (hoặc danh từ + の).',
        examples: [
          { jp: '新しい時計を買ったあとで、古いのが見つかりました。', vi: 'Sau khi mua đồng hồ mới xong thì lại tìm thấy cái cũ.' },
          { jp: '仕事のあとで飲みに行きませんか。', vi: 'Sau giờ làm đi uống không?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 映画を（　）あとで、晩ごはんを食べました。',
            options: ['見た', '見る', '見て', '見ない'],
            correctAnswer: '見た',
            explanation: 'Trước あとで luôn dùng thể quá khứ Vた -> 見たあとで.',
          },
        ],
      },
      {
        pattern: 'V1ないで、V2',
        meaningVi: 'Không làm V1 mà làm V2',
        structure: '[V1 thể ない] + で + V2',
        explanation:
          'Diễn tả việc thực hiện hành động V2 trong trạng thái bỏ qua không làm V1 (ví dụ: không ăn sáng mà đi làm, uống cà phê không cho đường).',
        examples: [
          { jp: '今朝、朝ごはんを食べないで会社へ来ました。', vi: 'Sáng nay tôi đã không ăn sáng mà đến công ty.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 砂糖を（　）コーヒーを飲みます。',
            options: ['入れないで', '入れなくて', '入れないて', '入れたで'],
            correctAnswer: '入れないで',
            explanation: 'Không làm V1 mà làm V2 dùng V1ないで + V2.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 35,
    slug: 'n4-bai-35',
    title: 'Bài 35: Điều kiện Vば (条件形), なら & ～ば～ほど',
    summary: 'Cách chia thể điều kiện Vば, giả định theo ngữ cảnh なら và càng... càng... (ば〜ほど).',
    isPro: true,
    objectives: [
      'Chia thành thạo thể điều kiện Vば cho Động từ & Tính từ',
      'Dùng なら để đưa lời khuyên hoặc phản hồi dựa trên thông tin vừa nghe',
      'Dùng cấu trúc nhấn mạnh tăng tiến ～ば～ほど (càng ... càng ...)',
    ],
    cultureTip: 'Vば thiên về điều kiện giả định chung, còn なら dùng để đáp lại chủ đề người đối diện vừa nhắc tới.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '京都へ行くなら、春がいいですよ。' }],
        romaji: 'Kyouto e iku nara, haru ga ii desu yo.',
        meaningVi: 'Nếu đi Kyoto thì mùa xuân là tuyệt nhất đấy.',
      },
      {
        speaker: 'Lan',
        segments: [{ text: '日本語は勉強すればするほど、面白くなりますね。' }],
        romaji: 'Nihongo wa benkyou sureba suru hodo, omoshiroku narimasu ne.',
        meaningVi: 'Tiếng Nhật càng học lại càng thấy thú vị nhỉ.',
      },
    ],
    vocabulary: [
      { word: '咲きます', reading: 'さきます', romaji: 'sakimasu', sinoVi: 'TIẾU', meaningVi: 'Nở (hoa)', exampleJp: '春になれば、花が咲きます。', exampleVi: 'Hễ đến mùa xuân hoa sẽ nở.' },
      { word: '変わります', reading: 'かわります', romaji: 'kawarimasu', sinoVi: 'BIẾN', meaningVi: 'Thay đổi', exampleJp: '季節が変わります。', exampleVi: 'Mùa thay đổi.' },
      { word: '困ります', reading: 'こまります', romaji: 'komarimasu', sinoVi: 'KHỐN', meaningVi: 'Gặp khó khăn, rắc rối', exampleJp: 'お金がなければ困ります。', exampleVi: 'Không có tiền thì rắc rối lắm.' },
      { word: '付けます', reading: 'つけます', romaji: 'tsukemasu', sinoVi: 'PHỤ', meaningVi: 'Đánh dấu, ghi chú', exampleJp: '丸を付けます。', exampleVi: 'Đánh dấu tròn.' },
      { word: '治ります', reading: 'なおります', romaji: 'naorimasu', sinoVi: 'TRỊ', meaningVi: 'Khỏi (bệnh)', exampleJp: '薬を飲めば治ります。', exampleVi: 'Uống thuốc thì sẽ khỏi.' },
      { word: '楽', reading: 'らく', romaji: 'raku', sinoVi: 'LẠC', meaningVi: 'Nhàn hạ, thoải mái', exampleJp: '近ければ楽ですね。', exampleVi: 'Nếu gần thì khỏe quá nhỉ.' },
      { word: '正しい', reading: 'ただしい', romaji: 'tadashii', sinoVi: 'CHÍNH', meaningVi: 'Đúng, chính xác', exampleJp: '正しい答えを選びます。', exampleVi: 'Chọn đáp án đúng.' },
      { word: '珍しい', reading: 'めずらしい', romaji: 'mezurashii', sinoVi: 'TRÂN', meaningVi: 'Hiếm, lạ', exampleJp: '珍しいお土産です。', exampleVi: 'Món quà hiếm có.' },
      { word: '歴史', reading: 'れきし', romaji: 'rekishi', sinoVi: 'LỊCH SỬ', meaningVi: 'Lịch sử', exampleJp: '日本の歴史に興味があります。', exampleVi: 'Tôi hứng thú với lịch sử Nhật.' },
      { word: '機会', reading: 'きかい', romaji: 'kikai', sinoVi: 'CƠ HỘI', meaningVi: 'Cơ hội', exampleJp: '機会があれば、ぜひ行きたいです。', exampleVi: 'Nếu có cơ hội nhất định tôi muốn đi.' },
    ],
    grammar: [
      {
        pattern: 'Thể điều kiện Vば (条件形)',
        meaningVi: 'Nếu V thì...',
        structure: 'N1: cột う → cột え + ば | N2: bỏ る + れば | Vない → なければ | A-い → ければ',
        explanation:
          'Diễn tả điều kiện cần để kết quả ở vế sau xảy ra. Phủ định của mọi động từ đổi ない thành なければ. Tính từ đuôi い đổi い → ければ (いい → よければ). Danh từ / tính từ な thêm なら.',
        examples: [
          { jp: 'ボタンを押せば、お釣りが出ます。', vi: 'Nếu ấn nút thì tiền thừa sẽ ra.' },
          { jp: '安ければ買います。', vi: 'Nếu rẻ thì tôi sẽ mua.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể ば đúng của いい (tốt): 天気が（　）、海へ行きましょう。',
            options: ['よければ', 'いければ', 'いいば', 'よけば'],
            correctAnswer: 'よければ',
            explanation: 'いい biến đổi từ gốc よ -> よければ.',
          },
        ],
      },
      {
        pattern: '[N / Thể thông thường] なら、...',
        meaningVi: 'Nếu nói về N / Nếu là ... thì...',
        structure: '[Danh từ / A-な] + なら  |  [V / A-い] + なら',
        explanation:
          'Dùng để tiếp nhận thông tin đối phương vừa đưa ra và đưa lời khuyên, gợi ý thích hợp nhất cho trường hợp đó.',
        examples: [
          { jp: 'パソコンを買うなら、秋葉原がいいですよ。', vi: 'Nếu định mua máy tính thì đến Akihabara là tốt nhất đấy.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án tự nhiên: 「来月日本へ行きます。」— 「日本（　）、京都がおすすめです。」',
            options: ['なら', 'ば', 'と', 'ても'],
            correctAnswer: 'なら',
            explanation: 'Tiếp lời nhắc lại chủ đề danh từ dùng N + なら.',
          },
        ],
      },
      {
        pattern: 'Vば Vほど / Aければ Aほど',
        meaningVi: 'Càng ... lại càng ...',
        structure: '[V thể ば] + [V thể từ điển] + ほど | [A-ければ] + [A-い] + ほど',
        explanation:
          'Lặp lại cùng một động từ hoặc tính từ ở dạng điều kiện + dạng nguyên mẫu đi kèm ほど để diễn tả sự biến đổi tỷ lệ thuận.',
        examples: [
          { jp: '練習すればするほど、上手になります。', vi: 'Càng luyện tập lại càng giỏi.' },
          { jp: '駅に近ければ近いほど、家賃が高いです。', vi: 'Càng gần ga thì tiền thuê nhà càng đắt.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 荷物は（　）ほどいいです。(Càng nhẹ càng tốt)',
            options: ['軽ければ軽い', '軽いば軽い', '軽くても軽い', '軽かったら軽い'],
            correctAnswer: '軽ければ軽い',
            explanation: 'Tính từ い dùng Aければ + Aい + ほど -> 軽ければ軽いほど.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 36,
    slug: 'n4-bai-36',
    title: 'Bài 36: Mục đích ように & Biến đổi thói quen ようになります・ようにしています',
    summary: 'Diễn đạt mục đích hướng tới trạng thái với ように và rèn luyện thói quen mới.',
    isPro: true,
    objectives: [
      'Diễn tả mục đích "để có thể / để không bị..." bằng Vる / Vない ように',
      'Phân biệt trạng thái đã thay đổi (ようになります) và sự cố gắng duy trì (ようにしています)',
      'Hiểu sự khác nhau giữa ように (mục tiêu trạng thái) và ために (ý chí chủ động)',
    ],
    cultureTip: 'Khi nói về cố gắng giữ sức khỏe hoặc học tập hằng ngày, người Nhật rất hay dùng ようにしています.',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [{ text: '日本語が上手になりましたね。' }],
        romaji: 'Nihongo ga jouzu ni narimashita ne.',
        meaningVi: 'Tiếng Nhật của bạn giỏi lên rồi nhỉ.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '毎日ニュースを聞くようにしていますから。' }],
        romaji: 'Mainichi nyuusu o kiku you ni shite imasu kara.',
        meaningVi: 'Tại vì tôi cố gắng nghe tin tức mỗi ngày đấy.',
      },
    ],
    vocabulary: [
      { word: '届きます', reading: 'とどきます', romaji: 'todokimasu', sinoVi: 'GIỚI', meaningVi: 'Được giao tới, gửi tới', exampleJp: '荷物が届くように頼みます。', exampleVi: 'Nhờ giao hàng tới nơi.' },
      { word: '打ちます', reading: 'うちます', romaji: 'uchimasu', sinoVi: 'ĐẢ', meaningVi: 'Đánh (máy), gõ', exampleJp: '速く打てるようになりました。', exampleVi: 'Tôi đã gõ phím nhanh được rồi.' },
      { word: '貯金します', reading: 'ちょきんします', romaji: 'chokin shimasu', sinoVi: 'TRỮ KIM', meaningVi: 'Tiết kiệm tiền', exampleJp: '毎月貯金するようにしています。', exampleVi: 'Tôi cố gắng tiết kiệm tiền mỗi tháng.' },
      { word: '太ります', reading: 'ふとります', romaji: 'futorimasu', sinoVi: 'THÁI', meaningVi: 'Béo lên, tăng cân', exampleJp: '太らないように気をつけます。', exampleVi: 'Chú ý để không bị tăng cân.' },
      { word: '痩せます', reading: 'やせます', romaji: 'yasemasu', sinoVi: 'SẤU', meaningVi: 'Gầy đi, giảm cân', exampleJp: '運動して少し痩せました。', exampleVi: 'Tập thể dục nên tôi gầy đi một chút.' },
      { word: '過ぎます', reading: 'すぎます', romaji: 'sugimasu', sinoVi: 'QUÁ', meaningVi: 'Trôi qua (thời gian)', exampleJp: '約束の時間を過ぎました。', exampleVi: 'Đã quá giờ hẹn.' },
      { word: '慣れます', reading: 'なれます', romaji: 'naremasu', sinoVi: 'QUÁN', meaningVi: 'Quen với (môi trường)', exampleJp: '日本の生活に慣れました。', exampleVi: 'Tôi đã quen với cuộc sống ở Nhật.' },
      { word: '硬い', reading: 'かたい', romaji: 'katai', sinoVi: 'NGẠNH', meaningVi: 'Cứng', exampleJp: 'この肉は少し硬いです。', exampleVi: 'Miếng thịt này hơi cứng.' },
      { word: '柔らかい', reading: 'やわらかい', romaji: 'yawarakai', sinoVi: 'NHU', meaningVi: 'Mềm mại', exampleJp: '柔らかくて食べやすいです。', exampleVi: 'Mềm và dễ ăn.' },
      { word: '電子辞書', reading: 'でんしじしょ', romaji: 'denshijisho', sinoVi: 'ĐIỆN TỬ TỪ THƯ', meaningVi: 'Kim từ điển điện tử', exampleJp: '電子辞書を買いました。', exampleVi: 'Tôi đã mua từ điển điện tử.' },
    ],
    grammar: [
      {
        pattern: '[Động từ khả năng / Vない] + ように、...',
        meaningVi: 'Để có thể... / Để không bị...',
        structure: '[V khả năng / Vない] + ように + [Hành động]',
        explanation:
          'Trước ように thường là động từ KHÔNG mang ý chí chủ động (động từ khả năng, tự động từ わかる・見える・間に合う, hoặc phủ định Vない) để chỉ mục đích mong muốn đạt được.',
        examples: [
          { jp: '忘れないように、メモしておきます。', vi: 'Để khỏi quên, tôi sẽ ghi chú lại sẵn.' },
          { jp: '後ろの人にも聞こえるように、大きい声で話します。', vi: 'Để người ngồi sau cũng nghe thấy được, tôi nói giọng to.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 風邪を（　）ように、毎日運動します。',
            options: ['引かない', '引きます', '引いて', '引いた'],
            correctAnswer: '引かない',
            explanation: 'Để không bị cảm dùng Vない + ように -> 引かないように.',
          },
        ],
      },
      {
        pattern: '[V khả năng / Vる / Vない] + ようになります',
        meaningVi: 'Đã trở nên có thể làm được... (biến đổi khả năng)',
        structure: '[V khả năng / Vる / Vない] + ようになります',
        explanation:
          'Diễn tả sự chuyển biến từ chỗ trước kia KHÔNG làm được sang hiện tại ĐÃ làm được (hoặc ngược lại).',
        examples: [
          { jp: '毎日練習して、漢字が書けるようになりました。', vi: 'Nhờ luyện mỗi ngày mà tôi đã viết được Kanji rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Đã biết bơi được rồi": やっと（　）ようになりました。',
            options: ['泳げる', '泳ぐ', '泳いで', '泳いだ'],
            correctAnswer: '泳げる',
            explanation: 'Biến đổi năng lực dùng động từ khả năng + ようになりました.',
          },
        ],
      },
      {
        pattern: 'Vる / Vない + ようにしています',
        meaningVi: 'Cố gắng duy trì thói quen làm (hoặc tránh làm) V',
        structure: '[Vる / Vない] + ようにしています',
        explanation:
          'Thể hiện nỗ lực có ý thức của bản thân nhằm tạo thói quen tốt (cố gắng ngủ sớm, cố gắng không ăn khuya).',
        examples: [
          { jp: '毎日水を二リットル飲むようにしています。', vi: 'Tôi cố gắng duy trì uống 2 lít nước mỗi ngày.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 夜は甘いものを（　）ようにしています。',
            options: ['食べない', '食べて', '食べた', '食べます'],
            correctAnswer: '食べない',
            explanation: 'Cố gắng tránh làm gì dùng Vない + ようにしています.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 37,
    slug: 'n4-bai-37',
    title: 'Bài 37: Thể bị động (受け身形)',
    summary: 'Quy tắc chia bị động; bị động trực tiếp, bị động làm phiền và bị động sáng tạo (によって).',
    isPro: true,
    objectives: [
      'Chia thành thạo động từ 3 nhóm sang thể bị động (〜られる / 〜あれる)',
      'Phân biệt câu bị động trực tiếp (được khen, bị mắng) và bị động gián tiếp gây phiền toái',
      'Dùng によって trong câu bị động chỉ tác giả / người phát minh / nhà sản xuất',
    ],
    cultureTip: 'Câu bị động gián tiếp (như 雨に降られた = bị trời mưa ướt) là nét đặc trưng của tiếng Nhật.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '昨日、部長に褒められましたよ。' }],
        romaji: 'Kinou, buchou ni homeraremashita yo.',
        meaningVi: 'Hôm qua tôi được trưởng phòng khen đấy.',
      },
      {
        speaker: 'Tanaka',
        segments: [{ text: 'すごいですね。わたしは先週遅刻して叱られました。' }],
        romaji: 'Sugoi desu ne. Watashi wa senshuu chikoku shite shikararemashita.',
        meaningVi: 'Tuyệt thế. Tuần trước tôi đi muộn nên bị mắng.',
      },
    ],
    vocabulary: [
      { word: '褒めます', reading: 'ほめます', romaji: 'homemasu', sinoVi: 'BAO', meaningVi: 'Khen ngợi', exampleJp: '先生に褒められました。', exampleVi: 'Tôi được thầy khen.' },
      { word: '叱ります', reading: 'しかります', romaji: 'shikarimasu', sinoVi: 'SẤT', meaningVi: 'Mắng, la rầy', exampleJp: '母に叱られました。', exampleVi: 'Tôi bị mẹ mắng.' },
      { word: '誘います', reading: 'さそいます', romaji: 'sasoimasu', sinoVi: 'DỤ', meaningVi: 'Rủ rê, mời', exampleJp: '友達に映画に誘われました。', exampleVi: 'Tôi được bạn rủ đi xem phim.' },
      { word: '招待します', reading: 'しょうたいします', romaji: 'shoutai shimasu', sinoVi: 'CHIÊU ĐÃI', meaningVi: 'Mời (tiệc, đám cưới)', exampleJp: '結婚式に招待されました。', exampleVi: 'Tôi được mời tới lễ cưới.' },
      { word: '頼みます', reading: 'たのみます', romaji: 'tanomimasu', sinoVi: 'LẠI', meaningVi: 'Nhờ vả', exampleJp: '部長に仕事を頼まれました。', exampleVi: 'Tôi được trưởng phòng nhờ việc.' },
      { word: '踏みます', reading: 'ふみます', romaji: 'fumimasu', sinoVi: 'ĐẠP', meaningVi: 'Giẫm lên', exampleJp: '電車の中で足を踏まれました。', exampleVi: 'Trên tàu tôi bị giẫm lên chân.' },
      { word: '盗みます', reading: 'ぬすみます', romaji: 'nusumimasu', sinoVi: 'ĐẠO', meaningVi: 'Ăn trộm', exampleJp: '自転車を盗まれました。', exampleVi: 'Tôi bị trộm mất xe đạp.' },
      { word: '建てます', reading: 'たてます', romaji: 'tatemasu', sinoVi: 'KIẾN', meaningVi: 'Xây dựng', exampleJp: 'このお寺は500年前に建てられました。', exampleVi: 'Ngôi chùa này được xây từ 500 năm trước.' },
      { word: '発明します', reading: 'はつめいします', romaji: 'hatsumei shimasu', sinoVi: 'PHÁT MINH', meaningVi: 'Phát minh', exampleJp: '電話はベルによって発明されました。', exampleVi: 'Điện thoại được phát minh bởi Bell.' },
      { word: '輸出します', reading: 'ゆしゅつします', romaji: 'yushutsu shimasu', sinoVi: 'DU XUẤT', meaningVi: 'Xuất khẩu', exampleJp: '日本の車は世界へ輸出されています。', exampleVi: 'Xe hơi Nhật được xuất khẩu ra thế giới.' },
    ],
    grammar: [
      {
        pattern: 'N1 は N2 に V(bị động)',
        meaningVi: 'N1 được / bị N2 làm V',
        structure: 'N1: cột あ + れる (い→わ) | N2: bỏ る + られる | する→される | 来る→来られる',
        explanation:
          'Người thực hiện hành động đi với trợ từ に. Nếu vật sở hữu của mình bị tác động gây phiền toái (ví dụ: bị giẫm lên chân, bị trộm ví), cấu trúc là わたしは [Người] に [Vật] を Vられる.',
        examples: [
          { jp: 'わたしは社長に褒められました。', vi: 'Tôi được giám đốc khen.' },
          { jp: 'わたしは犬に手をかまれました。', vi: 'Tôi bị con chó cắn vào tay.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia bị động của 踏みます (giẫm): 満員電車で足を（　）。',
            options: ['踏まれました', '踏みました', '踏められました', '踏ませました'],
            correctAnswer: '踏まれました',
            explanation: '踏みます nhóm 1 -> cột あ là ま + れる -> 踏まれました.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 弟は先生（　）叱られました。',
            options: ['に', 'を', 'へ', 'で'],
            correctAnswer: 'に',
            explanation: 'Tác nhân thực hiện hành động trong câu bị động đi với に.',
          },
        ],
      },
      {
        pattern: '[Sản phẩm / Tác phẩm] は [Tác giả] によって V(bị động)',
        meaningVi: 'Được sáng tạo / phát minh / viết bởi...',
        structure: '[Sự vật] + は + [Tác giả / Người sáng tạo] + によって + [V bị động]',
        explanation:
          'Khi chủ ngữ là sự vật, tác phẩm, công trình lịch sử hoặc phát minh, tác giả không dùng に mà dùng によって ("bởi...").',
        examples: [
          { jp: '「源氏物語」は紫式部によって書かれました。', vi: '"Truyện Genji" được viết bởi Murasaki Shikibu.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cụm từ đúng: この小説は有名な作家（　）書かれました。',
            options: ['によって', 'にから', 'ので', 'にとって'],
            correctAnswer: 'によって',
            explanation: 'Chủ ngữ là tác phẩm văn học dùng によって chỉ tác giả.',
          },
        ],
      },
      {
        pattern: '[Sự kiện / Công trình] が / は [Địa điểm] で / に V(bị động)',
        meaningVi: 'Được tổ chức / xây dựng / xuất khẩu...',
        structure: '[Sự kiện / Hàng hóa] + は + [Nơi chốn] + で / に + [V bị động]',
        explanation:
          'Dùng khi nói về sự kiện quốc tế được tổ chức hoặc hàng hóa được sản xuất mà không cần nhắc đến người thực hiện cụ thể.',
        examples: [
          { jp: '2020年のオリンピックは東京で開かれました。', vi: 'Thế vận hội 2020 được tổ chức tại Tokyo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu đúng: 日本のアニメは世界中で（　）。',
            options: ['見られています', '見ています', '見させます', '見られますた'],
            correctAnswer: '見られています',
            explanation: 'Được xem rộng rãi trên toàn thế giới dùng bị động tiếp diễn 見られています.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 38,
    slug: 'n4-bai-38',
    title: 'Bài 38: Danh từ hóa động từ với の (Vのは / Vのが / Vのを)',
    summary: 'Biến động từ thành cụm danh từ bằng の để kết hợp với tính từ, 忘れました, 知っていますか.',
    isPro: true,
    objectives: [
      'Phân biệt danh từ hóa với の và こと',
      'Dùng Vの は 楽しい / 難しい です để nhận xét hành động',
      'Dùng Vの を 忘れました (quên làm gì) và Vの を 知っていますか',
    ],
    cultureTip: 'Với cảm nhận trực tiếp và động từ 好き/上手/忘れる/見る/聞く, luôn dùng の thay cho こと.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: '絵を描くのは楽しいですね。' }],
        romaji: 'E o kaku no wa tanoshii desu ne.',
        meaningVi: 'Vẽ tranh vui thật đấy nhỉ.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'あ、電気を消すのを忘れました！' }],
        romaji: 'A, denki o kesu no o wasuremashita!',
        meaningVi: 'Á, tôi quên tắt đèn mất rồi!',
      },
    ],
    vocabulary: [
      { word: '育てます', reading: 'そだてます', romaji: 'sodatemasu', sinoVi: 'DỤC', meaningVi: 'Nuôi dưỡng, trồng trọt', exampleJp: '花を育てるのが好きです。', exampleVi: 'Tôi thích trồng hoa.' },
      { word: '運びます', reading: 'はこびます', romaji: 'hakobimasu', sinoVi: 'VẬN', meaningVi: 'Vận chuyển, khuân vác', exampleJp: '重い荷物を運ぶのは大変です。', exampleVi: 'Vận chuyển đồ nặng thật vất vả.' },
      { word: '亡くなります', reading: 'なくなります', romaji: 'nakunarimasu', sinoVi: 'VONG', meaningVi: 'Qua đời, mất', exampleJp: '祖父が亡くなったのを知りませんでした。', exampleVi: 'Tôi đã không biết tin ông nội qua đời.' },
      { word: '入院します', reading: 'にゅういんします', romaji: 'nyuuin shimasu', sinoVi: 'NHẬP VIỆN', meaningVi: 'Nhập viện', exampleJp: '友達が入院したのを聞きました。', exampleVi: 'Tôi nghe tin bạn phải nhập viện.' },
      { word: '退院します', reading: 'たいいんします', romaji: 'taiin shimasu', sinoVi: 'THOÁI VIỆN', meaningVi: 'Xuất viện', exampleJp: '来週退院する予定です。', exampleVi: 'Tuần sau dự kiến xuất viện.' },
      { word: '参加します', reading: 'さんかします', romaji: 'sanka shimasu', sinoVi: 'THAM GIA', meaningVi: 'Tham gia', exampleJp: '運動会に参加するのは楽しいです。', exampleVi: 'Tham gia đại hội thể thao rất vui.' },
      { word: '申し込みます', reading: 'もうしこみます', romaji: 'moushikomimasu', sinoVi: 'THÂN NHẬP', meaningVi: 'Đăng ký', exampleJp: '申し込むのを忘れました。', exampleVi: 'Tôi quên mất việc đăng ký.' },
      { word: '気持ちがいい', reading: 'きもちがいい', romaji: 'kimochi ga ii', sinoVi: 'KHÍ TRÌ', meaningVi: 'Dễ chịu, sảng khoái', exampleJp: '朝散歩するのは気持ちがいいです。', exampleVi: 'Sáng đi dạo thật dễ chịu.' },
      { word: '赤ちゃん', reading: 'あかちゃん', romaji: 'akachan', sinoVi: 'XÍCH', meaningVi: 'Em bé', exampleJp: '赤ちゃんが笑っているのを撮りました。', exampleVi: 'Chụp lúc em bé đang cười.' },
      { word: '嘘', reading: 'うそ', romaji: 'uso', sinoVi: '', meaningVi: 'Lời nói dối', exampleJp: '嘘をつくのはよくないです。', exampleVi: 'Nói dối là không tốt.' },
    ],
    grammar: [
      {
        pattern: 'Vる の は [Tính từ] です / Vる の が 好き・上手です',
        meaningVi: 'Việc làm V thì... / Thích・Giỏi việc làm V',
        structure: '[Động từ thể từ điển Vる] + の は Aです / の が 好き・上手・下手・速い',
        explanation:
          'Thêm の sau động từ thể từ điển biến hành động đó thành danh từ để làm chủ ngữ (のは) hoặc đối tượng của tính từ cảm xúc/năng lực (のが).',
        examples: [
          { jp: '日本語を話すのは面白いですが、書くのは難しいです。', vi: 'Nói tiếng Nhật thú vị nhưng viết thì khó.' },
          { jp: 'わたしは料理を作るのが好きです。', vi: 'Tôi thích nấu ăn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 漢字を（　）のは大変です。',
            options: ['覚える', '覚え', '覚えて', '覚えた'],
            correctAnswer: '覚える',
            explanation: 'Trước の danh từ hóa dùng động từ thể từ điển Vる.',
          },
        ],
      },
      {
        pattern: 'Vる の を 忘れました',
        meaningVi: 'Đã quên mất việc phải làm V',
        structure: '[Động từ thể từ điển Vる] + の を 忘れました',
        explanation:
          'Diễn tả sự sơ ý quên thực hiện một hành động đáng lẽ phải làm (quên khóa cửa, quên mang ví, quên nộp báo cáo).',
        examples: [
          { jp: '牛乳を買うのを忘れました。', vi: 'Tôi quên mua sữa mất rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cụm đúng: 傘を持って（　）のを忘れました。',
            options: ['来る', '来て', '来た', '来ます'],
            correctAnswer: '来る',
            explanation: 'Trước のを忘れました dùng Vる -> 来るのを忘れました.',
          },
        ],
      },
      {
        pattern: '[Thể thông thường] + の を 知っていますか',
        meaningVi: 'Bạn có biết chuyện... không?',
        structure: '[V / A-い / A-な(な) / N(な)] + の を 知っていますか',
        explanation:
          'Hỏi hoặc thông báo một sự thật, tin tức cho người nghe. Chú ý danh từ và tính từ な phải thêm な trước の (ví dụ: 休みだ → 休みなのを知っていますか).',
        examples: [
          { jp: 'ミラーさんが来月結婚するのを知っていますか。', vi: 'Bạn có biết tin tháng sau anh Miller kết hôn không?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng: 明日テストが（　）を知っていますか。',
            options: ['あるの', 'ありますの', 'あること', 'あっての'],
            correctAnswer: 'あるの',
            explanation: 'Dùng thể thông thường + の với 知っていますか.',
          },
        ],
      },
    ],
  },
];

