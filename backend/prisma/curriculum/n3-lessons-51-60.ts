import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N3_LESSONS_51_60: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N3,
    order: 51,
    slug: 'n3-bai-51-ke-hoach-va-quyet-dinh',
    title: 'Bài 51 · Ý định, Quyết định & Kế hoạch Trung cấp',
    summary:
      'Phân biệt sắc thái quyết định chủ quan (〜ことにする) và quy định khách quan (〜ことになる), diễn đạt ý định dứt khoát và dự kiến.',
    isPro: true,
    objectives: [
      'Phân biệt chính xác ことにする (tự mình quyết định) và ことになる (tổ chức/hoàn cảnh quyết định)',
      'Sử dụng thành thạo ～ようと思う và ～つもり trong ngữ cảnh N3',
      'Nắm 15 từ vựng chủ đề mục tiêu, nghề nghiệp và kế hoạch tương lai',
    ],
    cultureTip:
      'Trong công sở Nhật Bản, người Nhật rất hay dùng ことになる ("được quyết định là...") thay cho ことにする ngay cả khi họ tham gia quyết định, để giữ sự khiêm nhường và tính tập thể.',
    dialogue: [
      {
        speaker: 'Kaito',
        gender: 'male',
        segments: [
          { text: '来月', reading: 'らいげつ' },
          { text: 'から' },
          { text: '大阪', reading: 'おおさか' },
          { text: 'へ' },
          { text: '転勤', reading: 'てんきん' },
          { text: 'することになりました。' },
        ],
        romaji: 'Raigetsu kara Oosaka e tenkin suru koto ni narimashita.',
        meaningVi: 'Từ tháng sau tôi có quyết định chuyển công tác đến Osaka.',
      },
      {
        speaker: 'Minh Anh',
        gender: 'female',
        segments: [
          { text: 'そうですか。' },
          { text: '健康', reading: 'けんこう' },
          { text: 'のために' },
          { text: '毎日', reading: 'まいにち' },
          { text: '運動', reading: 'うんどう' },
          { text: 'することにしています。' },
        ],
        romaji: 'Sou desu ka. Kenkou no tame ni mainichi undou suru koto ni shite imasu.',
        meaningVi: 'Vậy ạ. Vì sức khỏe nên tôi duy trì thói quen tập thể dục mỗi ngày.',
      },
    ],
    vocabulary: [
      { word: '転勤', reading: 'てんきん', romaji: 'tenkin', sinoVi: 'CHUYỂN CẦN', meaningVi: 'Chuyển công tác', exampleJp: '来月、東京へ転勤することになりました。', exampleVi: 'Tháng sau tôi có quyết định chuyển công tác lên Tokyo.' },
      { word: '決心', reading: 'けっしん', romaji: 'kesshin', sinoVi: 'QUYẾT TÂM', meaningVi: 'Quyết tâm', exampleJp: '留学する決心をしました。', exampleVi: 'Tôi đã quyết tâm đi du học.' },
      { word: '目標', reading: 'もくひょう', romaji: 'mokuhyou', sinoVi: 'MỤC TIÊU', meaningVi: 'Mục tiêu', exampleJp: '今年の目標はN3合格です。', exampleVi: 'Mục tiêu năm nay là đỗ N3.' },
      { word: '計画', reading: 'けいかく', romaji: 'keikaku', sinoVi: 'KẾ HOẠCH', meaningVi: 'Kế hoạch', exampleJp: '旅行の計画を立てます。', exampleVi: 'Tôi lập kế hoạch du lịch.' },
      { word: '習慣', reading: 'しゅうかん', romaji: 'shuukan', sinoVi: 'TẬP QUÁN', meaningVi: 'Thói quen', exampleJp: '早起きの習慣を続けたい。', exampleVi: 'Tôi muốn duy trì thói quen dậy sớm.' },
      { word: '実現', reading: 'じつげん', romaji: 'jitsugen', sinoVi: 'THỰC HIỆN', meaningVi: 'Hiện thực hóa', exampleJp: '夢を実現するために努力する。', exampleVi: 'Nỗ lực để biến ước mơ thành hiện thực.' },
      { word: '資格', reading: 'しかく', romaji: 'shikaku', sinoVi: 'TƯ CÁCH', meaningVi: 'Chứng chỉ, bằng cấp', exampleJp: '日本語の資格を取るつもりだ。', exampleVi: 'Tôi dự định lấy chứng chỉ tiếng Nhật.' },
      { word: '募集', reading: 'ぼしゅう', romaji: 'boshuu', sinoVi: 'MỘ TẬP', meaningVi: 'Tuyển dụng, kêu gọi', exampleJp: '新しい社員を募集しています。', exampleVi: 'Công ty đang tuyển nhân viên mới.' },
      { word: '面接', reading: 'めんせつ', romaji: 'mensetsu', sinoVi: 'DIỆN TIẾP', meaningVi: 'Phỏng vấn', exampleJp: '来週、大切な面接がある。', exampleVi: 'Tuần sau tôi có buổi phỏng vấn quan trọng.' },
      { word: '採用', reading: 'さいよう', romaji: 'saiyou', sinoVi: 'THẢI DỤNG', meaningVi: 'Tuyển dụng, áp dụng', exampleJp: 'その会社に採用されました。', exampleVi: 'Tôi đã được công ty đó tuyển dụng.' },
      { word: '変更', reading: 'へんこう', romaji: 'henkou', sinoVi: 'BIẾN CANH', meaningVi: 'Thay đổi, điều chỉnh', exampleJp: '会議の日程が変更になりました。', exampleVi: 'Lịch họp đã được thay đổi.' },
      { word: '延期', reading: 'えんき', romaji: 'enki', sinoVi: 'DIÊN KỲ', meaningVi: 'Hoãn lại', exampleJp: '雨のため試合が延期された。', exampleVi: 'Trận đấu bị hoãn do trời mưa.' },
      { word: '中止', reading: 'ちゅうし', romaji: 'chuushi', sinoVi: 'TRUNG CHỈ', meaningVi: 'Hủy bỏ, đình chỉ', exampleJp: '台風でイベントが中止になった。', exampleVi: 'Sự kiện bị hủy vì bão.' },
      { word: '努力', reading: 'どりょく', romaji: 'doryoku', sinoVi: 'NỖ LỰC', meaningVi: 'Nỗ lực, cố gắng', exampleJp: '毎日の努力が大切です。', exampleVi: 'Sự nỗ lực mỗi ngày rất quan trọng.' },
      { word: '将来', reading: 'しょうらい', romaji: 'shourai', sinoVi: 'TƯƠNG LAI', meaningVi: 'Tương lai', exampleJp: '将来は日本企業で働きたい。', exampleVi: 'Tương lai tôi muốn làm việc ở công ty Nhật.' },
    ],
    grammar: [
      {
        pattern: '〜ことにする',
        meaningVi: 'Quyết định làm V (ý chí chủ quan của người nói)',
        structure: 'Vる / Vない + ことにする',
        explanation:
          'Bản chất: Diễn tả một quyết định xuất phát từ ý chí tự thân của người nói.\nQuy tắc ghép: Động từ thể từ điển (hoặc thể ない) + ことにする.\nLưu ý: ことにしている diễn tả thói quen tự đặt ra cho bản thân duy trì hàng ngày.\nBẫy thường gặp: Không dùng khi nói về lịch trình do công ty hay nhà trường sắp đặt (khi đó dùng ことになる).',
        examples: [
          { jp: '健康のために毎日歩くことにしました。', vi: 'Tôi đã quyết định đi bộ mỗi ngày vì sức khỏe.' },
          { jp: '寝る前にスマホを見ないことにしている。', vi: 'Tôi giữ thói quen không xem điện thoại trước khi ngủ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án diễn tả thói quen tự đặt ra: 私は毎日日本語を1時間勉強する（　）。',
            options: ['ことにしています', 'ことになっています', 'つもりでした', 'はずです'],
            correctAnswer: 'ことにしています',
            explanation: 'ことにしている diễn tả nguyên tắc/thói quen bản thân tự duy trì mỗi ngày.',
          },
        ],
      },
      {
        pattern: '〜ことになる',
        meaningVi: 'Được quyết định là / Trở thành kết quả là (khách quan)',
        structure: 'Vる / Vない + ことになる',
        explanation:
          'Bản chất: Diễn tả quyết định do tập thể, hoàn cảnh bên ngoài hoặc quy định mang lại.\nQuy tắc ghép: Vる / Vない + ことになる (〜ことになっている chỉ quy tắc hiện hành).\nMẹo nhớ N3: Tránh tự nhận công ở công ty Nhật bằng cách dùng ことになる khi thông báo kế hoạch nhóm.',
        examples: [
          { jp: '来月から東京本社で働くことになりました。', vi: 'Tôi có quyết định làm việc ở trụ sở Tokyo từ tháng sau.' },
          { jp: 'この寮では23時以降は静かにすることになっている。', vi: 'Ở ký túc xá này quy định phải giữ yên lặng sau 23 giờ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Quy định của trường học: この教室では日本語だけ話す（　）。',
            options: ['ことになっています', 'ことにしています', 'ようとします', 'つもりです'],
            correctAnswer: 'ことになっています',
            explanation: 'ことになっている diễn tả nội quy, quy định sẵn có của tổ chức.',
          },
        ],
      },
      {
        pattern: '〜ようとする',
        meaningVi: 'Cố gắng làm / Sắp sửa làm V',
        structure: 'V(ý chí: よう) + とする',
        explanation:
          'Bản chất: Diễn tả hành động đang nỗ lực thực hiện ngay tại thời điểm đó hoặc khoảnh khắc ngay trước khi việc xảy ra.\nQuy tắc ghép: Động từ chia thể ý chí (〜おう・よう) + とする / としたとき.\nPhân biệt: ～ようと思う là suy nghĩ trong đầu, còn ～ようとする là bắt tay vào làm hoặc suýt xảy ra.',
        examples: [
          { jp: '家を出ようとしたとき、雨が降り出した。', vi: 'Đúng lúc tôi định bước ra khỏi nhà thì trời đổ mưa.' },
          { jp: '彼は難しい問題を一人で解決しようとしている。', vi: 'Anh ấy đang cố gắng tự mình giải quyết vấn đề khó.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 電車に（　）としたとき、ドアが閉まった。',
            options: ['乗ろう', '乗る', '乗った', '乗って'],
            correctAnswer: '乗ろう',
            explanation: 'Động từ ý chí 乗ろう + としたとき diễn tả khoảnh khắc vừa định bước lên tàu.',
          },
        ],
      },
      {
        pattern: '〜つもりで / 〜つもりはない',
        meaningVi: 'Với tâm thế như... / Hoàn toàn không có ý định...',
        structure: 'Vる・Nの + つもりで | Vる + つもりはない',
        explanation:
          'Bản chất: Mở rộng mẫu N5 つもり, nhấn mạnh mức độ phủ định tuyệt đối ý định (つもりはない) hoặc làm việc với giả định tâm thế (つもりで).\nQuy tắc ghép: Vる / Vた + つもりで hoặc Vる + つもりはない.',
        examples: [
          { jp: '冗談で言っただけで、傷つけるつもりはありませんでした。', vi: 'Tôi chỉ nói đùa thôi, hoàn toàn không có ý làm bạn tổn thương.' },
          { jp: '今日は本番のつもりで練習しましょう。', vi: 'Hôm nay hãy luyện tập với tâm thế như thi thật nhé.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn nghĩa phù hợp: 文句を言う（　）が、少し気になりました。',
            options: ['つもりはありません', 'ことになります', 'ことにしました', 'ようとします'],
            correctAnswer: 'つもりはありません',
            explanation: 'つもりはありません diễn tả việc hoàn toàn không có ý định phàn nàn.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 52,
    slug: 'n3-bai-52-xu-huong-va-bien-doi',
    title: 'Bài 52 · Xu hướng, Biến đổi & Thói quen (N3)',
    summary:
      'Diễn tả xu hướng dễ mắc phải (〜がち), hơi có dấu hiệu (〜ぎみ) và quá trình cố gắng thay đổi (〜ようになる・〜ようにする).',
    isPro: true,
    objectives: [
      'Phân biệt sắc thái tiêu cực nhẹ giữa ～がち (hay bị) và ～ぎみ (hơi có dấu hiệu)',
      'Sử dụng thành thạo ～ようになる (biến đổi khả năng/trạng thái) và ～ようにする (cố gắng duy trì)',
      'Mở rộng vốn từ sức khỏe, tâm lý và biến đổi thường nhật N3',
    ],
    cultureTip:
      'Người Nhật đặc biệt nhạy cảm với thời tiết và thể trạng: cụm 疲れぎみ (hơi có dấu hiệu mệt) hoặc 風邪ぎみ (hơi cảm) xuất hiện hằng ngày trong hội thoại giao tiếp.',
    dialogue: [
      {
        speaker: 'Yuki',
        gender: 'female',
        segments: [
          { text: '最近', reading: 'さいきん' },
          { text: '、' },
          { text: '残業', reading: 'ざんぎょう' },
          { text: 'が多くて' },
          { text: '疲', reading: 'つか' },
          { text: 'れぎみなんです。' },
        ],
        romaji: 'Saikin, zangyou ga ookute tsukaregimi nan desu.',
        meaningVi: 'Gần đây tăng ca nhiều nên tôi hơi có dấu hiệu mệt mỏi.',
      },
      {
        speaker: 'Kenji',
        gender: 'male',
        segments: [
          { text: '忙しいと' },
          { text: '食事', reading: 'しょくじ' },
          { text: 'を' },
          { text: '抜', reading: 'ぬ' },
          { text: 'きがちですね。気をつけてください。' },
        ],
        romaji: 'Isogashii to shokuji o nukigachi desu ne. Ki o tsukete kudasai.',
        meaningVi: 'Khi bận rộn là rất hay bỏ bữa đấy. Cẩn thận giữ gìn sức khỏe nhé.',
      },
    ],
    vocabulary: [
      { word: '傾向', reading: 'けいこう', romaji: 'keikou', sinoVi: 'KHUYNH HƯỚNG', meaningVi: 'Khuynh hướng, xu hướng', exampleJp: '最近は外食が増える傾向がある。', exampleVi: 'Gần đây có xu hướng ăn ngoài nhiều hơn.' },
      { word: '変化', reading: 'へんか', romaji: 'henka', sinoVi: 'BIẾN HÓA', meaningVi: 'Sự biến đổi, thay đổi', exampleJp: '季節の変化を感じます。', exampleVi: 'Cảm nhận sự thay đổi của mùa.' },
      { word: '疲れ', reading: 'つかれ', romaji: 'tsukare', sinoVi: 'BÌ', meaningVi: 'Sự mệt mỏi', exampleJp: '仕事の疲れがたまっている。', exampleVi: 'Mệt mỏi công việc đang tích tụ.' },
      { word: '睡眠', reading: 'すいみん', romaji: 'suimin', sinoVi: 'THỤY MIÊN', meaningVi: 'Giấc ngủ', exampleJp: '十分な睡眠を取るようにしている。', exampleVi: 'Tôi cố gắng ngủ đủ giấc.' },
      { word: '栄養', reading: 'えいよう', romaji: 'eiyou', sinoVi: 'DINH DƯỠNG', meaningVi: 'Dinh dưỡng', exampleJp: '栄養のバランスを考える。', exampleVi: 'Cân nhắc sự cân bằng dinh dưỡng.' },
      { word: '症状', reading: 'しょうじょう', romaji: 'shoujou', sinoVi: 'CHỨNG TRẠNG', meaningVi: 'Triệu chứng', exampleJp: '風邪の症状が出てきた。', exampleVi: 'Bắt đầu xuất hiện triệu chứng cảm.' },
      { word: '予防', reading: 'よぼう', romaji: 'yobou', sinoVi: 'DỰ PHÒNG', meaningVi: 'Phòng ngừa', exampleJp: '手洗いで病気を予防する。', exampleVi: 'Phòng bệnh bằng cách rửa tay.' },
      { word: '改善', reading: 'かいぜん', romaji: 'kaizen', sinoVi: 'CẢI THIỆN', meaningVi: 'Cải thiện', exampleJp: '生活習慣を改善したい。', exampleVi: 'Tôi muốn cải thiện thói quen sinh hoạt.' },
      { word: '上達', reading: 'じょうたつ', romaji: 'joutatsu', sinoVi: 'THƯỢNG ĐẠT', meaningVi: 'Tiến bộ, thành thạo', exampleJp: '日本語がだいぶ上達した。', exampleVi: 'Tiếng Nhật đã tiến bộ lên nhiều.' },
      { word: '遅刻', reading: 'ちこく', romaji: 'chikoku', sinoVi: 'TRÌ KHẮC', meaningVi: 'Đi muộn', exampleJp: '冬は電車が遅れて遅刻しがちだ。', exampleVi: 'Mùa đông tàu hay trễ nên dễ bị đi muộn.' },
      { word: '不足', reading: 'ふそく', romaji: 'fusoku', sinoVi: 'BẤT TÚC', meaningVi: 'Thiếu hụt', exampleJp: '野菜不足になりがちです。', exampleVi: 'Rất dễ bị thiếu rau xanh.' },
      { word: '増加', reading: 'ぞうか', romaji: 'zouka', sinoVi: 'TĂNG GIA', meaningVi: 'Gia tăng', exampleJp: '外国人観光客が増加している。', exampleVi: 'Khách du lịch nước ngoài đang tăng.' },
      { word: '減少', reading: 'げんしょう', romaji: 'genshou', sinoVi: 'GIẢM THIỂU', meaningVi: 'Giảm sút', exampleJp: '日本の人口は減少している。', exampleVi: 'Dân số Nhật Bản đang giảm.' },
      { word: '回復', reading: 'かいふく', romaji: 'kaifuku', sinoVi: 'HỒI PHỤC', meaningVi: 'Hồi phục', exampleJp: 'やっと体力が回復した。', exampleVi: 'Cuối cùng thể lực cũng hồi phục.' },
      { word: '意識', reading: 'いしき', romaji: 'ishiki', sinoVi: 'Ý THỨC', meaningVi: 'Ý thức', exampleJp: '健康を意識して生活する。', exampleVi: 'Sống có ý thức về sức khỏe.' },
    ],
    grammar: [
      {
        pattern: '〜がちだ / 〜がちの',
        meaningVi: 'Thường hay / Dễ bị (khuynh hướng tiêu cực lặp lại)',
        structure: 'Vます(bỏ ます) / N + がちだ・がちのN',
        explanation:
          'Bản chất: Diễn tả một khuynh hướng xấu hoặc điều không mong muốn dễ xảy ra nhiều lần.\nQuy tắc ghép: Thể ます bỏ ます + がち (ví dụ: 忘れがち, 休みがち) hoặc Danh từ + がち (ví dụ: 病気がち hay ốm vặt).',
        examples: [
          { jp: '一人暮らしは野菜が不足しがちです。', vi: 'Sống một mình rất hay bị thiếu rau.' },
          { jp: '最近は約束を忘れがちなのです。', vi: 'Gần đây tôi rất hay quên lời hẹn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền hậu tố diễn tả tính chất dễ quên: 大事なメモをなくし（　）なので気をつけよう。',
            options: ['がち', 'ぎみ', 'ばかり', 'つつ'],
            correctAnswer: 'がち',
            explanation: 'なくしがち (hay làm mất) diễn tả thói quen xấu lặp đi lặp lại.',
          },
        ],
      },
      {
        pattern: '〜ぎみだ',
        meaningVi: 'Hơi có vẻ / Có dấu hiệu nhẹ của...',
        structure: 'Vます(bỏ ます) / N + ぎみだ',
        explanation:
          'Bản chất: Diễn tả trạng thái cơ thể hoặc sự việc bắt đầu xuất hiện dấu hiệu nhẹ (thường là mệt, cảm, tăng cân, chậm trễ).\nPhân biệt: ～がち là lặp lại nhiều lần (hay bị); ～ぎみ là trạng thái ngay lúc này (hơi bị).',
        examples: [
          { jp: '昨日から少し風邪ぎみです。', vi: 'Từ hôm qua tôi hơi có dấu hiệu bị cảm.' },
          { jp: '最近、仕事が遅れぎみなので焦っている。', vi: 'Gần đây công việc hơi có xu hướng chậm tiến độ nên tôi thấy lo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án tự nhiên nhất: 食べすぎて太り（　）だ。',
            options: ['ぎみ', 'べき', 'はず', 'つもり'],
            correctAnswer: 'ぎみ',
            explanation: '太りぎみ (hơi có dấu hiệu tăng cân) dùng rất chuẩn với động từ trạng thái tức thời.',
          },
        ],
      },
      {
        pattern: '〜ようになる (N3 mở rộng)',
        meaningVi: 'Trở nên có thể / Dần hình thành trạng thái mới',
        structure: 'Vる / Vない + ようになる',
        explanation:
          'Bản chất: Diễn tả sự thay đổi tự nhiên từ không thể/chưa có sang có thể/đã quen.\nLưu ý N3: Khi đi với Vない, mang nghĩa "không còn làm V như trước nữa".',
        examples: [
          { jp: '毎日聞いていたら、ニュースが聞き取れるようになった。', vi: 'Nhờ nghe mỗi ngày mà tôi đã nghe hiểu được bản tin.' },
          { jp: '夜遅くに間食を食べないようになりました。', vi: 'Tôi đã bỏ được thói quen ăn vặt lúc khuya.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 漢字を勉強して、新聞が（　）ようになりました。',
            options: ['読める', '読む', '読もう', '読んで'],
            correctAnswer: '読める',
            explanation: 'Động từ khả năng 読める + ようになる (đã có thể đọc được).',
          },
        ],
      },
      {
        pattern: '〜ようにする',
        meaningVi: 'Cố gắng / Tạo thói quen làm (hoặc không làm) V',
        structure: 'Vる / Vない + ようにする',
        explanation:
          'Bản chất: Nhấn mạnh sự nỗ lực, chú ý thực hiện đều đặn một hành vi tốt (khác với ことにする nhấn vào khoảnh khắc quyết định).',
        examples: [
          { jp: 'なるべくエレベーターを使わず階段を使うようにしています。', vi: 'Tôi cố gắng dùng thang bộ thay vì thang máy hết mức có thể.' },
          { jp: '約束の時間に遅れないようにしてください。', vi: 'Hãy cố gắng đừng đến trễ giờ hẹn nhé.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Lời khuyên sức khỏe: 毎日水を2リットル飲む（　）しましょう。',
            options: ['ように', 'ことに', 'ために', 'そうに'],
            correctAnswer: 'ように',
            explanation: 'ようにする dùng cho lời khuyên cố gắng duy trì thói quen.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 53,
    slug: 'n3-bai-53-nguyen-nhan-va-ly-do',
    title: 'Bài 53 · Nguyên nhân, Nhờ vào & Tại vì (N3)',
    summary:
      'Phân biệt tinh tế nguyên nhân tích cực (〜おかげで), đổ lỗi tiêu cực (〜せいで) và nguyên nhân khách quan (〜によって・〜ため).',
    isPro: true,
    objectives: [
      'Dùng đúng sắc thái cảm ơn ～おかげで và than phiền ～せいで',
      'Sử dụng ～によって diễn tả tác nhân bị động, nguyên nhân hoặc sự đa dạng',
      'Mở rộng vốn từ vựng xã hội, thời tiết và công nghệ',
    ],
    cultureTip:
      'Câu cửa miệng 「おかげさまで」 ("Nhờ ơn trời/nhờ có bạn...") được người Nhật dùng ngay cả khi đáp lời hỏi thăm sức khỏe: 「おかげさまで、元気です」。',
    dialogue: [
      {
        speaker: 'Lan',
        gender: 'female',
        segments: [
          { text: '先生', reading: 'せんせい' },
          { text: 'のおかげで、N3に' },
          { text: '合格', reading: 'ごうかく' },
          { text: 'できました。' },
        ],
        romaji: 'Sensei no okage de, N3 ni goukaku dekimashita.',
        meaningVi: 'Nhờ ơn thầy mà em đã thi đỗ N3 ạ.',
      },
      {
        speaker: 'Satou',
        gender: 'male',
        segments: [
          { text: 'それはよかった。' },
          { text: '人', reading: 'ひと' },
          { text: 'によって' },
          { text: '勉強法', reading: 'べんきょうほう' },
          { text: 'は違うから、自分のペースが大事ですよ。' },
        ],
        romaji: 'Sore wa yokatta. Hito ni yotte benkyouhou wa chigau kara, jibun no peesu ga daiji desu yo.',
        meaningVi: 'Thật tốt quá. Cách học khác nhau tùy từng người nên nhịp độ của bản thân mới là quan trọng.',
      },
    ],
    vocabulary: [
      { word: '原因', reading: 'げんいん', romaji: 'genin', sinoVi: 'NGUYÊN NHÂN', meaningVi: 'Nguyên nhân', exampleJp: '事故の原因を調査している。', exampleVi: 'Đang điều tra nguyên nhân tai nạn.' },
      { word: '結果', reading: 'けっか', romaji: 'kekka', sinoVi: 'KẾT QUẢ', meaningVi: 'Kết quả', exampleJp: '試験の結果が発表された。', exampleVi: 'Kết quả kỳ thi đã được công bố.' },
      { word: '影響', reading: 'えいきょう', romaji: 'eikyou', sinoVi: 'ẢNH HƯỞNG', meaningVi: 'Ảnh hưởng', exampleJp: '台風の影響で新幹線が止まった。', exampleVi: 'Tàu Shinkansen dừng vì ảnh hưởng bão.' },
      { word: '協力', reading: 'きょうりょく', romaji: 'kyouryoku', sinoVi: 'HIỆP LỰC', meaningVi: 'Hợp tác, chung sức', exampleJp: '皆さんの協力のおかげで成功した。', exampleVi: 'Nhờ sự hợp tác của mọi người mà đã thành công.' },
      { word: '失敗', reading: 'しっぱい', romaji: 'shippai', sinoVi: 'THẤT BẠI', meaningVi: 'Thất bại', exampleJp: '不注意のせいで失敗してしまった。', exampleVi: 'Tại bất cẩn nên đã thất bại.' },
      { word: '成功', reading: 'せいこう', romaji: 'seikou', sinoVi: 'THÀNH CÔNG', meaningVi: 'Thành công', exampleJp: 'プロジェクトが見事に成功した。', exampleVi: 'Dự án đã thành công mỹ mãn.' },
      { word: '習慣', reading: 'かんしゅう', romaji: 'kanshuu', sinoVi: 'QUÁN TẬP', meaningVi: 'Phong tục tập quán', exampleJp: '国によって習慣が異なる。', exampleVi: 'Tùy quốc gia mà tập quán khác nhau.' },
      { word: '種類', reading: 'しゅるい', romaji: 'shurui', sinoVi: 'CHỦNG LOẠI', meaningVi: 'Chủng loại, loại hình', exampleJp: 'お茶には多くの種類がある。', exampleVi: 'Trà có rất nhiều chủng loại.' },
      { word: '発見', reading: 'はっけん', romaji: 'hakken', sinoVi: 'PHÁT KIẾN', meaningVi: 'Phát hiện', exampleJp: '新しい治療法が発見された。', exampleVi: 'Phương pháp điều trị mới đã được phát hiện.' },
      { word: '発明', reading: 'はつめい', romaji: 'hatsumei', sinoVi: 'PHÁT MINH', meaningVi: 'Phát minh', exampleJp: 'インターネットによって世界が変わった。', exampleVi: 'Thế giới thay đổi nhờ Internet.' },
      { word: '交通', reading: 'こうつう', romaji: 'koutsuu', sinoVi: 'GIAO THÔNG', meaningVi: 'Giao thông', exampleJp: '大雪のため交通が乱れている。', exampleVi: 'Giao thông rối loạn do tuyết rơi lớn.' },
      { word: '渋滞', reading: 'じゅうたい', romaji: 'juutai', sinoVi: 'SÁP TRỆ', meaningVi: 'Tắc đường', exampleJp: '渋滞のせいで会議に遅れた。', exampleVi: 'Tại tắc đường nên tôi trễ họp.' },
      { word: '環境', reading: 'かんきょう', romaji: 'kankyou', sinoVi: 'HOÀN CẢNH', meaningVi: 'Môi trường', exampleJp: '環境によって性格が変わることがある。', exampleVi: 'Tính cách có lúc thay đổi tùy môi trường.' },
      { word: '被害', reading: 'ひがい', romaji: 'higai', sinoVi: 'BỊ HẠI', meaningVi: 'Thiệt hại', exampleJp: '地震による被害が大きかった。', exampleVi: 'Thiệt hại do động đất rất lớn.' },
      { word: '解決', reading: 'かいけつ', romaji: 'kaiketsu', sinoVi: 'GIẢI QUYẾT', meaningVi: 'Giải quyết', exampleJp: '話し合いによって問題を解決した。', exampleVi: 'Giải quyết vấn đề thông qua đối thoại.' },
    ],
    grammar: [
      {
        pattern: '〜おかげで / 〜おかげだ',
        meaningVi: 'Nhờ có... mà (kết quả tốt đẹp)',
        structure: 'V(thông thường) / Nの / Naな + おかげで',
        explanation:
          'Bản chất: Biểu lộ lòng biết ơn hoặc nguyên nhân dẫn đến kết quả tích cực.\nQuy tắc ghép: N + のおかげで, Na + なおかげで, Aい / V(thông thường) + おかげで.\nBẫy thường gặp: Không dùng おかげで cho kết quả xấu (trừ khi nói mỉa mai).',
        examples: [
          { jp: '早く出発したおかげで、渋滞に巻き込まれなかった。', vi: 'Nhờ xuất phát sớm nên không bị kẹt xe.' },
          { jp: '薬を飲んだおかげで、熱が下がりました。', vi: 'Nhờ uống thuốc mà cơn sốt đã hạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cấu trúc hợp sắc thái: 友達が手伝ってくれた（　）、引っ越しが早く終わった。',
            options: ['おかげで', 'せいで', 'ばかりに', 'くせに'],
            correctAnswer: 'おかげで',
            explanation: 'Chuyển nhà xong sớm là kết quả tốt, nên dùng おかげで (nhờ có).',
          },
        ],
      },
      {
        pattern: '〜せいで / 〜せいだ',
        meaningVi: 'Tại vì... mà (đổ lỗi / kết quả tiêu cực)',
        structure: 'V(thông thường) / Nの / Naな + せいで',
        explanation:
          'Bản chất: Đối lập với おかげで, dùng khi kết quả xấu và mang cảm giác trách móc, than phiền.',
        examples: [
          { jp: '寝坊したせいで、一限の授業に遅れてしまった。', vi: 'Tại ngủ quên nên tôi bị muộn tiết 1.' },
          { jp: 'スマホのせいで、目が悪くなった気がします。', vi: 'Tôi có cảm giác mắt kém đi tại dùng điện thoại nhiều.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: 大雨の（　）、試合は中止になった。',
            options: ['せいで', 'おかげで', 'はずで', 'ために'],
            correctAnswer: 'せいで',
            explanation: 'Trận đấu bị hủy là kết quả không mong muốn -> dùng せいで.',
          },
        ],
      },
      {
        pattern: '〜によって / 〜によっては / 〜による',
        meaningVi: 'Bởi / Tùy vào / Bằng phương tiện / Do nguyên nhân...',
        structure: 'N + によって / によるN',
        explanation:
          'Bản chất: Đa nghĩa cực kỳ quan trọng ở N3: (1) Tác nhân sáng tác/bị động; (2) Phương thức/nguyên nhân; (3) "Tùy thuộc vào..." (〜によって違う).',
        examples: [
          { jp: 'この小説は夏目漱石によって書かれました。', vi: 'Tiểu thuyết này được viết bởi Natsume Soseki.' },
          { jp: '文化は地域によって大きく異なります。', vi: 'Văn hóa khác biệt lớn tùy theo từng vùng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 国（　）言葉やマナーが違う。',
            options: ['によって', 'のおかげで', 'のせいで', 'にとって'],
            correctAnswer: 'によって',
            explanation: 'Nによって違う nghĩa là "khác nhau tùy theo N".',
          },
        ],
      },
      {
        pattern: '〜ために / 〜ため（に）',
        meaningVi: 'Vì nguyên nhân... (trang trọng) / Để thực hiện...',
        structure: 'V(thông thường) / Nの + ため(に)',
        explanation:
          'Bản chất: Hai nghĩa rõ rệt: khi đi với động từ ý chí Vる thì là "Để..."; khi đi với danh từ thiên tai/trạng thái không kiểm soát thì là "Do nguyên nhân...".',
        examples: [
          { jp: '台風のため、本日の電車はすべて運休です。', vi: 'Do bão nên toàn bộ tàu hôm nay ngừng chạy.' },
          { jp: '家を買うために、毎月貯金しています。', vi: 'Tôi tiết kiệm hàng tháng để mua nhà.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Thông báo nhà ga: 強風の（　）、運転を見合わせています。',
            options: ['ため', 'おかげ', 'つもり', 'わけ'],
            correctAnswer: 'ため',
            explanation: 'Thông báo khách quan trang trọng dùng ～ため.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 54,
    slug: 'n3-bai-54-suy-doan-va-phan-doan',
    title: 'Bài 54 · Suy đoán, Phủ định một phần & Chắc chắn (N3)',
    summary:
      'Làm chủ bộ suy đoán N3: ～はずだ (chắc chắn dựa trên căn cứ), ～わけではない (không hẳn là) và ～とは限らない (chưa chắc đã).',
    isPro: true,
    objectives: [
      'Phân biệt ～わけではない (phủ định toàn bộ/cách hiểu sai) và ～とは限らない (luôn có ngoại lệ)',
      'Sử dụng ～はずだ / ～はずがない để suy luận logic trong hội thoại và đọc hiểu',
      'Nắm 15 từ vựng về tư duy, bằng chứng và xác suất N3',
    ],
    cultureTip:
      'Trong tiếng Nhật, tránh khẳng định tuyệt đối 100% là phép lịch sự: cấu trúc ～とは限らない giúp lập luận mềm mỏng và khách quan hơn hẳn.',
    dialogue: [
      {
        speaker: 'Hana',
        gender: 'female',
        segments: [
          { text: '高いものほど' },
          { text: '品質', reading: 'ひんしつ' },
          { text: 'がいいとは' },
          { text: '限', reading: 'かぎ' },
          { text: 'りませんよ。' },
        ],
        romaji: 'Takai mono hodo hinshitsu ga ii to wa kagirimasen yo.',
        meaningVi: 'Đâu phải cứ đồ đắt tiền là chất lượng tốt đâu nhé.',
      },
      {
        speaker: 'Tuan',
        gender: 'male',
        segments: [
          { text: '確かに。でも、' },
          { text: '彼', reading: 'かれ' },
          { text: 'が選んだなら' },
          { text: '安心', reading: 'あんしん' },
          { text: 'なはずだよ。' },
        ],
        romaji: 'Tashika ni. Demo, kare ga eranda nara anshin na hazu da yo.',
        meaningVi: 'Đúng thế. Nhưng nếu là cậu ấy chọn thì chắc chắn yên tâm đấy.',
      },
    ],
    vocabulary: [
      { word: '理由', reading: 'りゆう', romaji: 'riyuu', sinoVi: 'LÝ DO', meaningVi: 'Lý do', exampleJp: '遅れた理由を説明してください。', exampleVi: 'Hãy giải thích lý do đi muộn.' },
      { word: '証拠', reading: 'しょうこ', romaji: 'shouko', sinoVi: 'CHỨNG CỨ', meaningVi: 'Chứng cứ', exampleJp: '明確な証拠はまだない。', exampleVi: 'Vẫn chưa có bằng chứng rõ ràng.' },
      { word: '予想', reading: 'よそう', romaji: 'yosou', sinoVi: 'DỰ TƯỞNG', meaningVi: 'Dự đoán', exampleJp: '予想どおりの結果になった。', exampleVi: 'Kết quả đúng như dự đoán.' },
      { word: '意見', reading: 'いけん', romaji: 'iken', sinoVi: 'Ý KIẾN', meaningVi: 'Ý kiến', exampleJp: '反対の意見も多い。', exampleVi: 'Ý kiến phản đối cũng nhiều.' },
      { word: '誤解', reading: 'ごかい', romaji: 'gokai', sinoVi: 'NGỘ GIẢI', meaningVi: 'Hiểu lầm', exampleJp: '誤解を解くために話した。', exampleVi: 'Tôi đã nói chuyện để giải tỏa hiểu lầm.' },
      { word: '納得', reading: 'なっとく', romaji: 'nattoku', sinoVi: 'NẠP ĐẮC', meaningVi: 'Thuyết phục, đồng tình', exampleJp: '説明を聞いて納得した。', exampleVi: 'Nghe giải thích xong tôi đã hiểu và đồng tình.' },
      { word: '確実', reading: 'かくじつ', romaji: 'kakujitsu', sinoVi: 'XÁC THỰC', meaningVi: 'Chắc chắn', exampleJp: '合格は確実だと言われた。', exampleVi: 'Được bảo là chắc chắn đỗ.' },
      { word: '不可能', reading: 'ふかのう', romaji: 'fukanou', sinoVi: 'BẤT KHẢ NĂNG', meaningVi: 'Bất khả thi', exampleJp: '不可能だと思われた仕事ができた。', exampleVi: 'Làm được việc từng tưởng là bất khả thi.' },
      { word: '例外', reading: 'れいがい', romaji: 'reigai', sinoVi: 'LỆ NGOẠI', meaningVi: 'Ngoại lệ', exampleJp: 'どのルールにも例外がある。', exampleVi: 'Quy tắc nào cũng có ngoại lệ.' },
      { word: '常識', reading: 'じょうしき', romaji: 'joushiki', sinoVi: 'THƯỜNG THỨC', meaningVi: 'Kiến thức thông thường, lẽ thường', exampleJp: '日本と海外では常識が違う。', exampleVi: 'Lẽ thường ở Nhật và nước ngoài khác nhau.' },
      { word: '判断', reading: 'はんだん', romaji: 'handan', sinoVi: 'PHÁN ĐOÁN', meaningVi: 'Phán đoán', exampleJp: '冷静な判断が求められる。', exampleVi: 'Đòi hỏi sự phán đoán bình tĩnh.' },
      { word: '品質', reading: 'ひんしつ', romaji: 'hinshitsu', sinoVi: 'PHẨM CHẤT', meaningVi: 'Chất lượng', exampleJp: 'この製品は品質が高い。', exampleVi: 'Sản phẩm này chất lượng cao.' },
      { word: '値段', reading: 'ねだん', romaji: 'nedan', sinoVi: 'TRỊ ĐOẠN', meaningVi: 'Giá cả', exampleJp: '値段が高いからいいとは限らない。', exampleVi: 'Giá cao chưa chắc đã tốt.' },
      { word: '安心', reading: 'あんしん', romaji: 'anshin', sinoVi: 'AN TÂM', meaningVi: 'An tâm, yên tâm', exampleJp: '無事を聞いて安心した。', exampleVi: 'Nghe tin bình an nên yên tâm rồi.' },
      { word: '疑う', reading: 'うたがう', romaji: 'utagau', sinoVi: 'NGHI', meaningVi: 'Nghi ngờ', exampleJp: '友達を疑いたくない。', exampleVi: 'Tôi không muốn nghi ngờ bạn mình.' },
    ],
    grammar: [
      {
        pattern: '〜わけではない',
        meaningVi: 'Không hẳn là / Không có nghĩa là (như bạn nghĩ)',
        structure: 'Thể thông thường (Naな・Nの/である) + わけではない',
        explanation:
          'Bản chất: Phủ định một suy luận tự nhiên hoặc đính chính sự hiểu lầm.\nVí dụ: "Không thích đồ ngọt không có nghĩa là ghét hoàn toàn".',
        examples: [
          { jp: '日本語が嫌いなわけではないが、漢字が難しい。', vi: 'Không phải tôi ghét tiếng Nhật đâu, chỉ là Kanji khó quá.' },
          { jp: '忙しいからといって、寝ないわけではない。', vi: 'Dù bận cũng không có nghĩa là không ngủ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn cách đính chính hiểu lầm: お金がない（　）が、今は節約したい。',
            options: ['わけではない', 'はずがない', 'にちがいない', 'べきではない'],
            correctAnswer: 'わけではない',
            explanation: 'わけではない diễn tả "không phải là không có tiền, mà chỉ là...".',
          },
        ],
      },
      {
        pattern: '〜とは限らない',
        meaningVi: 'Chưa chắc đã... / Không nhất thiết lúc nào cũng...',
        structure: 'Thể thông thường + とは限らない',
        explanation:
          'Bản chất: Nhấn mạnh rằng một nhận định chung vẫn có trường hợp ngoại lệ, thường đi kèm với いつも・みんな・必ずしも.',
        examples: [
          { jp: '有名な店がいつもおいしいとは限らない。', vi: 'Quán nổi tiếng chưa chắc lúc nào cũng ngon.' },
          { jp: '努力すれば必ず成功するとは限らないが、価値がある。', vi: 'Nỗ lực chưa chắc chắc chắn thành công, nhưng vẫn đáng giá.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 漢字が多ければ多いほど読みにくい（　）。',
            options: ['とは限らない', 'はずだ', 'ことにする', 'わけだ'],
            correctAnswer: 'とは限らない',
            explanation: 'Nhiều Kanji chưa chắc đã khó đọc -> dùng とは限らない.',
          },
        ],
      },
      {
        pattern: '〜はずだ / 〜はずがない',
        meaningVi: 'Chắc chắn là... / Không đời nào có chuyện... (suy luận logic)',
        structure: 'V/A(thông thường) · Naな · Nの + はずだ',
        explanation:
          'Bản chất: Kết luận suy đoán có căn cứ rõ ràng từ lịch trình, trí nhớ hoặc logic. Dạng phủ định はずがない nghĩa là "không thể nào có chuyện đó được".',
        examples: [
          { jp: '鍵はさっき机の上に置いたから、そこにあるはずだ。', vi: 'Chìa khóa lúc nãy tôi đặt trên bàn, nên chắc chắn đang ở đó.' },
          { jp: '真面目な彼が嘘をつくはずがない。', vi: 'Người nghiêm túc như anh ấy không đời nào nói dối được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Suy luận từ căn cứ: もうすぐ5時だから、田中さんは駅に着いている（　）。',
            options: ['はずだ', 'せいだ', 'つもりだ', 'わけがない'],
            correctAnswer: 'はずだ',
            explanation: 'Suy đoán chắc chắn dựa trên thời gian hiện tại -> はずだ.',
          },
        ],
      },
      {
        pattern: '〜わけがない',
        meaningVi: 'Làm gì có chuyện... / Tuyệt đối không thể...',
        structure: 'V(thông thường) / Aい / Naな / Nの + わけがない',
        explanation:
          'Bản chất: Phủ định hoàn toàn khả năng về mặt lý lẽ (mạnh hơn かもしれない nhiều, tương đương はずがない).',
        examples: [
          { jp: '1日で100個も漢字を覚えられるわけがない。', vi: 'Làm gì có chuyện một ngày nhớ nổi 100 chữ Kanji.' },
          { jp: 'そんな簡単な問題を彼が間違えるわけがない。', vi: 'Câu dễ thế làm sao cậu ấy sai được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án hợp lý: 練習もしないで試合に勝てる（　）。',
            options: ['わけがない', 'わけだ', 'ことになる', 'はずだ'],
            correctAnswer: 'わけがない',
            explanation: 'Không tập luyện mà thắng trận là điều bất khả thi về lý -> わけがない.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 55,
    slug: 'n3-bai-55-tien-trinh-va-xu-the',
    title: 'Bài 55 · Tiến trình, Diễn biến & Hoàn thành (N3)',
    summary:
      'Diễn tả sự việc đang diễn biến dần (〜つつある), xu hướng kéo dài về tương lai (〜ていく) và từ quá khứ tới hiện tại (〜てくる).',
    isPro: true,
    objectives: [
      'Phân biệt ～つつある (đang dần biến đổi trong văn viết/tin tức) với ～ている',
      'Sử dụng cặp hướng thời gian ～ていく và ～てくる một cách trực quan',
      'Nắm 15 từ vựng về môi trường, công nghệ và tiến bộ N3',
    ],
    cultureTip:
      'Bản tin NHK thường xuyên dùng ～つつある (như 回復しつつある "đang dần hồi phục") vì sắc thái khách quan và văn phong trang trọng hơn ～ている.',
    dialogue: [
      {
        speaker: 'Reporter',
        gender: 'female',
        segments: [
          { text: '近年' },
          { text: '、キャッシュレス' },
          { text: '決済', reading: 'けっさい' },
          { text: 'が' },
          { text: '急速', reading: 'きゅうそく' },
          { text: 'に' },
          { text: '普及', reading: 'ふきゅう' },
          { text: 'しつつあります。' },
        ],
        romaji: 'Kinnen, kyasshuresu kessai ga kyuusoku ni fukyuu shitsutsu arimasu.',
        meaningVi: 'Những năm gần đây thanh toán không tiền mặt đang phổ cập nhanh chóng.',
      },
      {
        speaker: 'Sora',
        gender: 'male',
        segments: [
          { text: 'これからも' },
          { text: '便利', reading: 'べんり' },
          { text: 'になっていくでしょうね。' },
        ],
        romaji: 'Kore kara mo benri ni natte iku deshou ne.',
        meaningVi: 'Từ nay về sau có lẽ sẽ còn tiếp tục tiện lợi hơn nữa nhỉ.',
      },
    ],
    vocabulary: [
      { word: '普及', reading: 'ふきゅう', romaji: 'fukyuu', sinoVi: 'PHỔ CẬP', meaningVi: 'Phổ cập, lan rộng', exampleJp: '電気自動車が普及しつつある。', exampleVi: 'Xe điện đang dần phổ biến.' },
      { word: '急速', reading: 'きゅうそく', romaji: 'kyuusoku', sinoVi: 'CẤP TỐC', meaningVi: 'Nhanh chóng', exampleJp: '技術が急速に発展している。', exampleVi: 'Công nghệ đang phát triển nhanh chóng.' },
      { word: '発展', reading: 'はってん', romaji: 'hatten', sinoVi: 'PHÁT TRIỂN', meaningVi: 'Phát triển', exampleJp: '都市が発展してきた。', exampleVi: 'Đô thị đã phát triển dần lên.' },
      { word: '温暖化', reading: 'おんだんか', romaji: 'ondanka', sinoVi: 'ÔN NOÃN HÓA', meaningVi: 'Sự nóng lên toàn cầu', exampleJp: '地球温暖化が進みつつある。', exampleVi: 'Sự nóng lên toàn cầu đang tiếp diễn.' },
      { word: '伝統', reading: 'でんとう', romaji: 'dentou', sinoVi: 'TRUYỀN THỐNG', meaningVi: 'Truyền thống', exampleJp: '日本の伝統を守っていく。', exampleVi: 'Tiếp tục gìn giữ truyền thống Nhật Bản.' },
      { word: '忘れ去る', reading: 'わすれさる', romaji: 'wasuresaru', sinoVi: 'VONG KHỨ', meaningVi: 'Quên bẵng mất', exampleJp: '古い習慣が忘れられていく。', exampleVi: 'Tập quán cũ đang dần bị lãng quên.' },
      { word: '進歩', reading: 'しんぽ', romaji: 'shinpo', sinoVi: 'TIẾN BỘ', meaningVi: 'Tiến bộ', exampleJp: '医学がめざましく進歩してきた。', exampleVi: 'Y học đã tiến bộ vượt bậc.' },
      { word: '状況', reading: 'じょうきょう', romaji: 'joukyou', sinoVi: 'TRẠNG HUỐNG', meaningVi: 'Tình hình, trạng huống', exampleJp: '状況が少しずつ良くなりつつある。', exampleVi: 'Tình hình đang dần tốt lên.' },
      { word: '高齢化', reading: 'こうれいか', romaji: 'koureika', sinoVi: 'CAO LINH HÓA', meaningVi: 'Già hóa dân số', exampleJp: '少子高齢化が深刻になってきた。', exampleVi: 'Già hóa dân số ngày càng nghiêm trọng.' },
      { word: '深刻', reading: 'しんこく', romaji: 'shinkoku', sinoVi: 'THÂM KHẮC', meaningVi: 'Nghiêm trọng', exampleJp: '深刻な問題に直面している。', exampleVi: 'Đang đối mặt với vấn đề nghiêm trọng.' },
      { word: '徐々に', reading: 'じょじょに', romaji: 'jojoni', sinoVi: 'TỪ TỪ', meaningVi: 'Dần dần, từng chút một', exampleJp: '痛みが徐々に消えてきた。', exampleVi: 'Cơn đau dần dần biến mất.' },
      { word: '継続', reading: 'けいぞく', romaji: 'keizoku', sinoVi: 'KẾ TỤC', meaningVi: 'Tiếp tục, duy trì', exampleJp: '研究を継続していく予定です。', exampleVi: 'Dự định tiếp tục nghiên cứu về sau.' },
      { word: '導入', reading: 'どうにゅう', romaji: 'dounyuu', sinoVi: 'ĐẠO NHẬP', meaningVi: 'Áp dụng, đưa vào', exampleJp: 'AIシステムが導入されつつある。', exampleVi: 'Hệ thống AI đang dần được đưa vào sử dụng.' },
      { word: '節約', reading: 'せつやく', romaji: 'setsuyaku', sinoVi: 'TIẾT ƯỚC', meaningVi: 'Tiết kiệm', exampleJp: '電気を節約していきたい。', exampleVi: 'Muốn tiếp tục tiết kiệm điện.' },
      { word: '景気', reading: 'けいき', romaji: 'keiki', sinoVi: 'CẢNH KHÍ', meaningVi: 'Tình hình kinh tế', exampleJp: '景気が少しずつ回復しつつある。', exampleVi: 'Kinh tế đang từng bước phục hồi.' },
    ],
    grammar: [
      {
        pattern: '〜つつある',
        meaningVi: 'Đang dần... (sự biến đổi liên tục đang diễn ra)',
        structure: 'Vます(bỏ ます) + つつある',
        explanation:
          'Bản chất: Diễn tả một xu hướng hoặc biến đổi đang tiến triển rõ rệt ở hiện tại (thường dùng trong tin tức, bài luận).\nQuy tắc ghép: Động từ thể ます bỏ ます + つつある (ví dụ: 増えつつある, 変わりつつある).',
        examples: [
          { jp: '桜の花が咲きつつあります。', vi: 'Hoa anh đào đang dần nở rộ.' },
          { jp: '働き方は大きく変わりつつある。', vi: 'Cách thức làm việc đang dần thay đổi mạnh mẽ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Tin tức kinh tế: 地元の産業が少しずつ回復し（　）。',
            options: ['つつある', 'てばかりいる', 'がちだ', 'べきだ'],
            correctAnswer: 'つつある',
            explanation: 'Động từ biến đổi 回復する + つつある diễn tả quá trình đang dần phục hồi.',
          },
        ],
      },
      {
        pattern: '〜ていく',
        meaningVi: 'Tiếp tục hướng về tương lai / Dần biến mất khỏi tầm mắt',
        structure: 'Vて + いく',
        explanation:
          'Bản chất: (1) Xu hướng tiếp tục từ hiện tại về tương lai (頑張っていく); (2) Càng ngày càng xa dần / mờ nhạt dần (消えていく).',
        examples: [
          { jp: 'これからも日本語の勉強を続けていきたい。', vi: 'Từ nay trở đi tôi vẫn muốn tiếp tục học tiếng Nhật.' },
          { jp: '鳥が遠い空へ飛んでいった。', vi: 'Con chim bay xa dần về phía bầu trời.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án hướng tương lai: これからもこの伝統を大切に守って（　）。',
            options: ['いきます', 'きました', 'おきます', 'みました'],
            correctAnswer: 'いきます',
            explanation: 'Tiếp tục duy trì từ hiện tại về tương lai -> ～ていきます.',
          },
        ],
      },
      {
        pattern: '〜てくる',
        meaningVi: 'Tiếp diễn từ quá khứ tới nay / Bắt đầu xuất hiện',
        structure: 'Vて + くる',
        explanation:
          'Bản chất: (1) Duy trì liên tục từ quá khứ đến hiện tại (学んできた); (2) Trạng thái mới bắt đầu nảy sinh (雨が降ってきた, わかってきた).',
        examples: [
          { jp: '今までずっと一人で頑張ってきた。', vi: 'Từ trước tới giờ tôi vẫn luôn cố gắng một mình.' },
          { jp: 'だんだん日本語の意味がわかってきました。', vi: 'Dần dần tôi đã bắt đầu hiểu nghĩa tiếng Nhật.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 寒くなって（　）から、コートを着ましょう。',
            options: ['きた', 'いった', 'おいた', 'しまった'],
            correctAnswer: 'きた',
            explanation: 'Trời bắt đầu trở lạnh dần đến hiện tại -> 寒くなってきた.',
          },
        ],
      },
      {
        pattern: '〜たばかり / 〜ところだ',
        meaningVi: 'Vừa mới làm xong V / Đang đúng lúc làm V',
        structure: 'Vた + ばかりだ | Vる・Vている・Vた + ところだ',
        explanation:
          'Bản chất: ところ nhấn mạnh mốc thời gian vật lý vừa mới xảy ra (chỉ vài giây/phút); ばかり nhấn mạnh cảm nhận chủ quan của người nói ("cảm giác mới đây thôi", có thể là vài tuần/tháng trước).',
        examples: [
          { jp: '先月日本に来たばかりで、まだ道がわかりません。', vi: 'Tôi mới đến Nhật tháng trước nên chưa rành đường.' },
          { jp: '今ちょうど資料を送り終えたところです。', vi: 'Tôi vừa mới gửi xong tài liệu ngay lúc này.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn mẫu phù hợp cảm nhận chủ quan dù đã qua 2 tháng: 二か月前に卒業した（　）です。',
            options: ['ばかり', 'ところ', 'つつ', 'はず'],
            correctAnswer: 'ばかり',
            explanation: 'Khi đã qua một khoảng thời gian (2 tháng) nhưng cảm giác vẫn mới, chỉ dùng ばかり (không dùng ところ).',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 56,
    slug: 'n3-bai-56-dieu-kien-va-gia-dinh-n3',
    title: 'Bài 56 · Giả định & Điều kiện nâng cao (N3)',
    summary:
      'Làm chủ giả thuyết thực tế & trái thực tế với ～としたら, nhượng bộ ～としても và điều kiện tối thiểu ～さえ〜ば.',
    isPro: true,
    objectives: [
      'Phân biệt ～としたら (giả sử trường hợp X xảy ra) và ～としても (cho dù X đúng đi nữa)',
      'Sử dụng cặp nhấn mạnh điều kiện duy nhất ～さえ〜ば ("chỉ cần X thì...")',
      'Nắm 15 từ vựng giả định, tình huống và cơ hội N3',
    ],
    cultureTip:
      'Người Nhật dùng cấu trúc ～さえ〜ば rất nhiều khi động viên: 「健康でさえあれば、何でもできる」(Chỉ cần khỏe mạnh thôi là làm được tất cả).',
    dialogue: [
      {
        speaker: 'Mai',
        gender: 'female',
        segments: [
          { text: 'もし1億円', reading: 'いちおくえん' },
          { text: '当たったとしたら、何をしたいですか。' },
        ],
        romaji: 'Moshi ichioku-en atatta to shitara, nani o shitai desu ka.',
        meaningVi: 'Giả sử trúng số 100 triệu yên thì bạn muốn làm gì?',
      },
      {
        speaker: 'Riku',
        gender: 'male',
        segments: [
          { text: 'たとえ当たったとしても、今の仕事は続けますよ。' },
        ],
        romaji: 'Tatoe atatta to shite mo, ima no shigoto wa tsuzukemasu yo.',
        meaningVi: 'Dù có trúng thật đi chăng nữa thì tôi vẫn tiếp tục công việc hiện tại.',
      },
    ],
    vocabulary: [
      { word: '仮に', reading: 'かりに', romaji: 'kari ni', sinoVi: 'GIẢ', meaningVi: 'Giả sử, tạm cho là', exampleJp: '仮に明日雨が降ったとしたら、中止にします。', exampleVi: 'Giả sử ngày mai trời mưa thì sẽ hủy.' },
      { word: 'たとえ', reading: 'たとえ', romaji: 'tatoe', sinoVi: 'THÍ DỤ', meaningVi: 'Cho dù (đi kèm 〜ても)', exampleJp: 'たとえ難しくてもあきらめない。', exampleVi: 'Cho dù khó cũng không bỏ cuộc.' },
      { word: '条件', reading: 'じょうけん', romaji: 'jouken', sinoVi: 'ĐIỀU KIỆN', meaningVi: 'Điều kiện', exampleJp: 'この条件さえ満たせば契約できる。', exampleVi: 'Chỉ cần đáp ứng điều kiện này là ký hợp đồng được.' },
      { word: '場合', reading: 'ばあい', romaji: 'baai', sinoVi: 'TRƯỜNG HỢP', meaningVi: 'Trường hợp', exampleJp: '緊急の場合は連絡してください。', exampleVi: 'Trường hợp khẩn cấp xin hãy liên hệ.' },
      { word: '可能性', reading: 'かのうせい', romaji: 'kanousei', sinoVi: 'KHẢ NĂNG TÍNH', meaningVi: 'Khả năng, xác suất', exampleJp: '成功する可能性は十分にある。', exampleVi: 'Khả năng thành công hoàn toàn có.' },
      { word: '機会', reading: 'きかい', romaji: 'kikai', sinoVi: 'CƠ HỘI', meaningVi: 'Cơ hội', exampleJp: 'もし機会があれば参加したい。', exampleVi: 'Nếu có cơ hội tôi muốn tham gia.' },
      { word: '万一', reading: 'まんいち', romaji: 'manichi', sinoVi: 'VẠN NHẤT', meaningVi: 'Nhỡ may, vạn nhất', exampleJp: '万一遅れたら連絡します。', exampleVi: 'Nhỡ may đến muộn tôi sẽ báo.' },
      { word: '実現', reading: 'じつげん', romaji: 'jitsugen', sinoVi: 'THỰC HIỆN', meaningVi: 'Thực hiện hóa', exampleJp: '協力さえあれば実現できる。', exampleVi: 'Chỉ cần có hợp tác là thực hiện được.' },
      { word: '想像', reading: 'そうぞう', romaji: 'souzou', sinoVi: 'TƯỞNG TƯỢNG', meaningVi: 'Tưởng tượng', exampleJp: 'もしスマホがなかったらと想像してみて。', exampleVi: 'Thử tưởng tượng nếu không có smartphone xem.' },
      { word: '納得', reading: 'なっとく', romaji: 'nattoku', sinoVi: 'NẠP ĐẮC', meaningVi: 'Chấp thuận', exampleJp: 'お互いに納得さえすれば問題ない。', exampleVi: 'Chỉ cần đôi bên đồng thuận là không sao.' },
      { word: '不足', reading: 'ふそく', romaji: 'fusoku', sinoVi: 'BẤT TÚC', meaningVi: 'Thiếu sót', exampleJp: '経験不足でもやる気があれば大丈夫。', exampleVi: 'Dù thiếu kinh nghiệm chỉ cần có nhiệt huyết là ổn.' },
      { word: '我慢', reading: 'がまん', romaji: 'gaman', sinoVi: 'NGÃ MẠN', meaningVi: 'Kiên nhẫn, chịu đựng', exampleJp: '少し我慢さえすれば終わる。', exampleVi: 'Chỉ cần nhịn một chút thôi là xong.' },
      { word: '後悔', reading: 'こうかい', romaji: 'koukai', sinoVi: 'HẬU HỐI', meaningVi: 'Hối hận', exampleJp: '挑戦しなければ後悔するかもしれない。', exampleVi: 'Không thử thách thì có khi sẽ hối hận.' },
      { word: '達成', reading: 'たっせい', romaji: 'tassei', sinoVi: 'ĐẠT THÀNH', meaningVi: 'Đạt được', exampleJp: '目標を達成したときの喜びは大きい。', exampleVi: 'Niềm vui khi đạt mục tiêu rất lớn.' },
      { word: '保証', reading: 'ほしょう', romaji: 'hoshou', sinoVi: 'BẢO CHỨNG', meaningVi: 'Bảo đảm', exampleJp: '安全さえ保証されれば出発する。', exampleVi: 'Chỉ cần an toàn được bảo đảm là lên đường.' },
    ],
    grammar: [
      {
        pattern: '〜としたら / 〜とすれば',
        meaningVi: 'Giả sử là / Nếu cho rằng X đúng thì...',
        structure: 'Thể thông thường + としたら / とすれば',
        explanation:
          'Bản chất: Đặt ra một giả thiết chưa xảy ra (hoặc tưởng tượng) để nêu nhận xét ở vế sau.\nHay đi kèm: もし / 仮に (Giả sử).',
        examples: [
          { jp: 'タイムマシンがあるとしたら、過去に戻りたい。', vi: 'Giả sử có cỗ máy thời gian, tôi muốn quay lại quá khứ.' },
          { jp: '彼の話が本当だとすれば、大変なことだ。', vi: 'Nếu lời cậu ấy nói là thật thì chuyện lớn rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu giả thiết tưởng tượng: もし動物と話せる（　）、犬と話してみたい。',
            options: ['としたら', 'せいで', 'ばかりに', 'ものの'],
            correctAnswer: 'としたら',
            explanation: 'Giả định tưởng tượng "nếu có thể nói chuyện với động vật" dùng としたら.',
          },
        ],
      },
      {
        pattern: '〜としても',
        meaningVi: 'Cho dù giả sử là X đi nữa thì (kết quả vẫn không đổi)',
        structure: 'Thể thông thường + としても',
        explanation:
          'Bản chất: Nhượng bộ giả định — công nhận tạm tình huống ở vế trước, nhưng khẳng định kết luận vế sau vẫn giữ nguyên.',
        examples: [
          { jp: 'どんなに忙しいとしても、食事は取るべきだ。', vi: 'Cho dù bận đến mấy đi nữa vẫn nên ăn uống đàng hoàng.' },
          { jp: '今すぐ出発したとしても、終電には間に合わない。', vi: 'Dù có xuất phát ngay bây giờ cũng không kịp chuyến tàu cuối.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: どんなに反対された（　）、自分の道を進む。',
            options: ['としても', 'としたら', 'おかげで', 'はずだ'],
            correctAnswer: 'としても',
            explanation: 'Nhượng bộ "cho dù bị phản đối" dùng としても.',
          },
        ],
      },
      {
        pattern: '〜さえ〜ば / 〜さえ〜なら',
        meaningVi: 'Chỉ cần mỗi X thôi là đủ...',
        structure: 'N(を) + さえ + Vば / Vます + さえすれば / Aく・Naで + さえあれば',
        explanation:
          'Bản chất: Nhấn mạnh điều kiện tối thiểu duy nhất; chỉ cần điều kiện này thỏa mãn thì mọi thứ khác tự nhiên giải quyết được.',
        examples: [
          { jp: 'パスポートさえあれば、海外旅行ができる。', vi: 'Chỉ cần có hộ chiếu thôi là đi du lịch nước ngoài được.' },
          { jp: '毎日練習さえすれば、きっと上手になる。', vi: 'Chỉ cần luyện tập mỗi ngày thôi là chắc chắn sẽ giỏi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cặp điều kiện tối thiểu: 時間（　）、ゆっくり本を読みたい。',
            options: ['さえあれば', 'だけなら', 'のせいで', 'ばかりに'],
            correctAnswer: 'さえあれば',
            explanation: 'Nさえあれば nghĩa là "chỉ cần có N thì...".',
          },
        ],
      },
      {
        pattern: '〜ばいいのに / 〜たらよかったのに',
        meaningVi: 'Giá mà làm V thì tốt biết mấy / Tiếc là đã không...',
        structure: 'Vば + いいのに / Vたら + よかったのに',
        explanation:
          'Bản chất: Bày tỏ sự tiếc nuối, trách nhẹ hoặc ước muốn khác với thực tế hiện tại/quá khứ.',
        examples: [
          { jp: 'もっと早く相談してくれればよかったのに。', vi: 'Giá mà bạn bàn với tôi sớm hơn thì đã tốt biết mấy.' },
          { jp: '天気予報を見ておけばよかったのに。', vi: 'Tiếc ghê, giá mà tôi xem trước dự báo thời tiết.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Diễn tả sự tiếc nuối quá khứ: 傘を持って（　）。',
            options: ['くればよかったのに', 'くればいいはずだ', 'くることにする', 'くるつもりだ'],
            correctAnswer: 'くればよかったのに',
            explanation: 'Tiếc việc đã không mang ô -> Vばよかったのに.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 57,
    slug: 'n3-bai-57-doi-lap-va-nhuong-bo-n3',
    title: 'Bài 57 · Đối lập, Nhượng bộ & Phản ứng (N3)',
    summary:
      'Phân biệt ～にもかかわらず (mặc dù trang trọng), ～くせに (thế mà lại - trách móc), ～わりに (so với...) và ～ものの.',
    isPro: true,
    objectives: [
      'Dùng chính xác ～くせに (chê bai thân mật) và tránh dùng với người trên',
      'Nắm chắc sắc thái so sánh thực tế và kỳ vọng trong ～わりに',
      'Hiểu ～にもかかわらず thường gặp trong đọc hiểu báo chí N3',
    ],
    cultureTip:
      'Tuyệt đối không dùng ～くせに ("...thế mà lại") với sếp hoặc người lớn tuổi vì mang sắc thái trách móc/coi thường khá rõ; thay vào đó dùng ～のに hoặc ～にもかかわらず.',
    dialogue: [
      {
        speaker: 'Ken',
        gender: 'male',
        segments: [
          { text: 'この店、' },
          { text: '値段', reading: 'ねだん' },
          { text: 'が安いわりに' },
          { text: '量', reading: 'りょう' },
          { text: 'も多くておいしいね！' },
        ],
        romaji: 'Kono mise, nedan ga yasui wari ni ryou mo ookute oishii ne!',
        meaningVi: 'Quán này so với giá rẻ thì lượng đồ ăn vừa nhiều vừa ngon ghê!',
      },
      {
        speaker: 'Yumi',
        gender: 'female',
        segments: [
          { text: 'ええ、雨にもかかわらずお客さんがいっぱいですね。' },
        ],
        romaji: 'Ee, ame ni mo kakawarazu okyakusan ga ippai desu ne.',
        meaningVi: 'Vâng, mặc dù trời mưa mà khách vẫn đông nghịt luôn.',
      },
    ],
    vocabulary: [
      { word: 'にもかかわらず', reading: 'にもかかわらず', romaji: 'ni mo kakawarazu', sinoVi: 'BẤT QUAN', meaningVi: 'Mặc dù, bất chấp', exampleJp: '警告にもかかわらず危険な場所へ行った。', exampleVi: 'Bất chấp cảnh báo vẫn đi vào nơi nguy hiểm.' },
      { word: '意外', reading: 'いがい', romaji: 'igai', sinoVi: 'Ý NGOẠI', meaningVi: 'Bất ngờ, ngoài dự đoán', exampleJp: '意外な結末に驚いた。', exampleVi: 'Bất ngờ trước cái kết ngoài dự đoán.' },
      { word: '実際', reading: 'じっさい', romaji: 'jissai', sinoVi: 'THỰC TẾ', meaningVi: 'Thực tế', exampleJp: '実際にやってみると難しい。', exampleVi: 'Thử làm thực tế mới thấy khó.' },
      { word: '見た目', reading: 'みため', romaji: 'mitame', sinoVi: 'KIẾN MỤC', meaningVi: 'Bề ngoài, diện mạo', exampleJp: '見た目のわりにとても軽い。', exampleVi: 'So với vẻ bề ngoài thì rất nhẹ.' },
      { word: '態度', reading: 'たいど', romaji: 'taido', sinoVi: 'THÁI ĐỘ', meaningVi: 'Thái độ', exampleJp: '彼は知らないくせに偉そうな態度を取る。', exampleVi: 'Không biết mà cậu ấy cứ làm ra vẻ.' },
      { word: '年齢', reading: 'ねんれい', romaji: 'nenrei', sinoVi: 'NIÊN LINH', meaningVi: 'Tuổi tác', exampleJp: '年齢のわりに若く見えますね。', exampleVi: 'Nhìn trẻ hơn so với tuổi đấy ạ.' },
      { word: '我慢', reading: 'がまん', romaji: 'gaman', sinoVi: 'NGÃ MẠN', meaningVi: 'Chịu đựng', exampleJp: '疲れているにもかかわらず笑顔を見せた。', exampleVi: 'Dù mệt nhưng vẫn nở nụ cười.' },
      { word: '後悔', reading: 'こうかい', romaji: 'koukai', sinoVi: 'HẬU HỐI', meaningVi: 'Hối tiếc', exampleJp: '自分で決めたのに後悔している。', exampleVi: 'Tự mình quyết định thế mà lại hối hận.' },
      { word: '矛盾', reading: 'むじゅん', romaji: 'mujun', sinoVi: 'MÂU THUẪN', meaningVi: 'Mâu thuẫn', exampleJp: '言っていることと行動が矛盾している。', exampleVi: 'Lời nói và hành động mâu thuẫn nhau.' },
      { word: '無理', reading: 'むり', romaji: 'muri', sinoVi: 'VÔ LÝ', meaningVi: 'Quá sức, bất khả thi', exampleJp: '体調が悪いのに無理をして働いた。', exampleVi: 'Người không khỏe thế mà vẫn cố làm quá sức.' },
      { word: '期待', reading: 'きたい', romaji: 'kitai', sinoVi: 'KỲ ĐÃI', meaningVi: 'Kỳ vọng', exampleJp: '期待していたわりに面白くなかった。', exampleVi: 'So với kỳ vọng thì không hay lắm.' },
      { word: '批判', reading: 'ひはん', romaji: 'hihan', sinoVi: 'PHÊ PHÁN', meaningVi: 'Phê bình, chỉ trích', exampleJp: '自分もできないくせに他人を批判する。', exampleVi: 'Bản thân cũng không làm được mà cứ đi chê người khác.' },
      { word: '表面', reading: 'ひょうめん', romaji: 'hyoumen', sinoVi: 'BIỂU DIỆN', meaningVi: 'Bề mặt', exampleJp: '表面は静かだが心は緊張している。', exampleVi: 'Bề ngoài điềm tĩnh nhưng trong lòng đang căng thẳng.' },
      { word: '評価', reading: 'ひょうか', romaji: 'hyouka', sinoVi: 'BÌNH GIÁ', meaningVi: 'Đánh giá', exampleJp: '努力したわりに評価が低かった。', exampleVi: 'So với công sức bỏ ra thì đánh giá hơi thấp.' },
      { word: '平気', reading: 'へいき', romaji: 'heiki', sinoVi: 'BÌNH KHÍ', meaningVi: 'Bình thản, không sao', exampleJp: '寒いのに半袖で平気な顔をしている。', exampleVi: 'Trời lạnh mà mặc áo cộc vẫn tỉnh bơ.' },
    ],
    grammar: [
      {
        pattern: '〜にもかかわらず',
        meaningVi: 'Mặc dù / Bất chấp (văn phong trang trọng)',
        structure: 'V/A(thông thường) · Na / N + にもかかわらず',
        explanation:
          'Bản chất: Phiên bản trang trọng của のに. Chú ý danh từ và tính từ đuôi な gắn TRỰC TIẾP にもかかわらず (không thêm な hoặc の).',
        examples: [
          { jp: '強い雨にもかかわらず、多くの人が集まった。', vi: 'Bất chấp mưa to, rất đông người vẫn tụ họp.' },
          { jp: '何度も注意したにもかかわらず、同じミスをした。', vi: 'Dù đã nhắc nhiều lần mà vẫn mắc lỗi cũ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn cách nối đúng với danh từ 忙しい/休み/病気: 大雪（　）、飛行機が飛んだ。',
            options: ['にもかかわらず', 'なくせに', 'のわりに', 'おかげで'],
            correctAnswer: 'にもかかわらず',
            explanation: 'N + にもかかわらず diễn tả sự kiện ngược với kỳ vọng thông thường một cách trang trọng.',
          },
        ],
      },
      {
        pattern: '〜くせに',
        meaningVi: 'Vậy mà / Thế mà lại... (sắc thái trách móc, chê bai)',
        structure: 'V/A(thông thường) · Naな · Nの + くせに',
        explanation:
          'Bản chất: Luôn mang hàm ý chê trách, khó chịu của người nói đối với mâu thuẫn ở người khác (không dùng cho chính mình hay người trên).',
        examples: [
          { jp: '自分で約束したくせに、守らない。', vi: 'Chính cậu ấy hứa thế mà chẳng giữ lời.' },
          { jp: '子どもくせに、大人のようなことを言う。', vi: 'Trẻ con mà nói chuyện như người lớn ấy.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu mang sắc thái trách móc: 本当は知っている（　）、知らないふりをしている。',
            options: ['くせに', 'わりに', 'おかげで', 'ために'],
            correctAnswer: 'くせに',
            explanation: 'Biết mà giả vờ không biết (trách móc) -> くせに.',
          },
        ],
      },
      {
        pattern: '〜わりに（は）',
        meaningVi: 'So với mức X thì (kết quả tốt/xấu hơn tưởng tượng)',
        structure: 'V/A(thông thường) · Naな · Nの + わりに(は)',
        explanation:
          'Bản chất: Đánh giá sự bất cân xứng giữa một tiêu chuẩn (tuổi, giá tiền, công sức) với kết quả thực tế.',
        examples: [
          { jp: 'この部屋は駅から近いわりに家賃が安い。', vi: 'Phòng này so với việc gần ga thì tiền thuê khá rẻ.' },
          { jp: '彼はよく食べるわりに太らない。', vi: 'Anh ấy ăn nhiều thế mà không bị béo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: あまり勉強しなかった（　）、テストの点数が良かった。',
            options: ['わりに', 'くせに', 'せいで', 'ばかり'],
            correctAnswer: 'わりに',
            explanation: 'So với việc ít học thì điểm lại cao -> わりに.',
          },
        ],
      },
      {
        pattern: '〜ものの',
        meaningVi: 'Tuy rằng... nhưng (nhượng bộ nhẹ nhàng)',
        structure: 'V/A(thông thường) · Naな・である + ものの',
        explanation:
          'Bản chất: Công nhận thực tế vế trước, rồi nêu điều trái ngược hoặc băn khoăn còn tồn tại ở vế sau (tương đương けれど, hơi trang trọng).',
        examples: [
          { jp: '新しいパソコンを買ったものの、まだ使い方がわからない。', vi: 'Tuy đã mua máy tính mới rồi nhưng vẫn chưa biết cách dùng.' },
          { jp: '春になったものの、まだ朝晩は寒い。', vi: 'Tuy đã sang xuân nhưng sáng tối vẫn còn lạnh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền liên từ nhượng bộ: ダイエットを始めた（　）、なかなか体重が減らない。',
            options: ['ものの', 'おかげで', 'せいで', 'はずで'],
            correctAnswer: 'ものの',
            explanation: 'Đã bắt đầu ăn kiêng nhưng cân mãi không giảm -> ものの.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 58,
    slug: 'n3-bai-58-muc-do-pham-vi-n3',
    title: 'Bài 58 · Mức độ, Giới hạn & Bổ sung (N3)',
    summary:
      'Diễn tả mức độ cao tới mức (〜ほど・〜くらい), chỉ toàn là (〜ばかり) và bổ sung tính chất (〜だけでなく・〜に加えて).',
    isPro: true,
    objectives: [
      'Phân biệt ～ほど (mức độ lớn, ấn tượng) và ～くらい (xấp xỉ, mức độ thường)',
      'Dùng ～だけでなく / ～ばかりでなく mở rộng thông tin trong đoạn văn',
      'Nắm 15 từ vựng định lượng, đánh giá mức độ và chất lượng N3',
    ],
    cultureTip:
      'Cụm 「泣きたいほど嬉しい」(Vui đến mức muốn khóc) là cách nói cường điệu đầy cảm xúc rất được ưa chuộng trong hội thoại và văn học Nhật.',
    dialogue: [
      {
        speaker: 'Taro',
        gender: 'male',
        segments: [
          { text: '今日のコンサートは' },
          { text: '涙', reading: 'なみだ' },
          { text: 'が出るほど' },
          { text: '感動', reading: 'かんどう' },
          { text: 'しました！' },
        ],
        romaji: 'Kyou no konsaato wa namida ga deru hodo kandou shimashita!',
        meaningVi: 'Buổi hòa nhạc hôm nay cảm động đến mức rơi nước mắt luôn!',
      },
      {
        speaker: 'Linh',
        gender: 'female',
        segments: [
          { text: '歌が上手なだけでなく、演出も最高でしたね。' },
        ],
        romaji: 'Uta ga jouzu na dake de naku, enshutsu mo saikou deshita ne.',
        meaningVi: 'Không chỉ hát hay mà dàn dựng cũng đỉnh thật đấy.',
      },
    ],
    vocabulary: [
      { word: '感動', reading: 'かんどう', romaji: 'kandou', sinoVi: 'CẢM ĐỘNG', meaningVi: 'Cảm động', exampleJp: '映画を見て深く感動した。', exampleVi: 'Xem phim xong cảm động sâu sắc.' },
      { word: '演出', reading: 'えんしゅつ', romaji: 'enshutsu', sinoVi: 'DIỄN XUẤT', meaningVi: 'Dàn dựng, đạo diễn', exampleJp: '舞台の演出が素晴らしかった。', exampleVi: 'Phần dàn dựng sân khấu rất tuyệt.' },
      { word: '涙', reading: 'なみだ', romaji: 'namida', sinoVi: 'LỆ', meaningVi: 'Nước mắt', exampleJp: '嬉しくて涙が出た。', exampleVi: 'Vui quá nên trào nước mắt.' },
      { word: '程度', reading: 'ていど', romaji: 'teido', sinoVi: 'TRÌNH ĐỘ', meaningVi: 'Mức độ, trình độ', exampleJp: '挨拶ができる程度の日本語力。', exampleVi: 'Trình độ tiếng Nhật cỡ chào hỏi được.' },
      { word: '範囲', reading: 'はんい', romaji: 'hani', sinoVi: 'PHẠM VI', meaningVi: 'Phạm vi', exampleJp: '試験の範囲を確認してください。', exampleVi: 'Hãy kiểm tra phạm vi bài thi.' },
      { word: '共通', reading: 'きょうつう', romaji: 'kyoutsuu', sinoVi: 'CỘNG THÔNG', meaningVi: 'Điểm chung, phổ thông', exampleJp: '二人には共通の趣味が多い。', exampleVi: 'Hai người có nhiều sở thích chung.' },
      { word: '魅力', reading: 'みりょく', romaji: 'miryoku', sinoVi: 'MỊ LỰC', meaningVi: 'Sức hấp dẫn, quyến rũ', exampleJp: '京都の魅力は文化だけでなく自然もだ。', exampleVi: 'Sức hút của Kyoto không chỉ ở văn hóa mà còn thiên nhiên.' },
      { word: '豊富', reading: 'ほうふ', romaji: 'houfu', sinoVi: 'PHONG PHÚ', meaningVi: 'Phong phú', exampleJp: '知識が豊富な先生です。', exampleVi: 'Là thầy giáo kiến thức phong phú.' },
      { word: '完璧', reading: 'かんぺき', romaji: 'kanpeki', sinoVi: 'HOÀN BÍCH', meaningVi: 'Hoàn hảo', exampleJp: '準備は完璧なほど整っている。', exampleVi: 'Sự chuẩn bị chu đáo đến mức hoàn hảo.' },
      { word: '限界', reading: 'げんかい', romaji: 'genkai', sinoVi: 'HẠN GIỚI', meaningVi: 'Giới hạn', exampleJp: 'もうこれ以上は限界だ。', exampleVi: 'Đến đây đã là giới hạn rồi.' },
      { word: '十分', reading: 'じゅうぶん', romaji: 'juubun', sinoVi: 'THẬP PHÂN', meaningVi: 'Đầy đủ', exampleJp: '説明は十分なほど分かりやすい。', exampleVi: 'Giải thích dễ hiểu quá đủ luôn.' },
      { word: '最低限', reading: 'さいていげん', romaji: 'saiteigen', sinoVi: 'TỐI ĐÊ HẠN', meaningVi: 'Tối thiểu', exampleJp: '最低限のマナーは守るべきだ。', exampleVi: 'Nên giữ phép lịch sự tối thiểu.' },
      { word: '比較', reading: 'ひかく', romaji: 'hikaku', sinoVi: 'TỶ GIÁC', meaningVi: 'So sánh', exampleJp: '去年に比べると今年は暑い。', exampleVi: 'So với năm ngoái năm nay nóng hơn.' },
      { word: '極端', reading: 'きょくたん', romaji: 'kyokutan', sinoVi: 'CỰC ĐOAN', meaningVi: 'Cực đoan, thái quá', exampleJp: '極端な意見ばかり聞かれる。', exampleVi: 'Toàn nghe thấy ý kiến cực đoan.' },
      { word: '印象', reading: 'いんしょう', romaji: 'inshou', sinoVi: 'ẤN TƯỢNG', meaningVi: 'Ấn tượng', exampleJp: '忘れられないほど強い印象を受けた。', exampleVi: 'Có ấn tượng mạnh đến mức không quên được.' },
    ],
    grammar: [
      {
        pattern: '〜ほど / 〜ぐらい・〜くらい',
        meaningVi: 'Đến mức / Cỡ khoảng (biểu thị mức độ cảm xúc hoặc định lượng)',
        structure: 'V/A(thông thường) · N + ほど / くらい',
        explanation:
          'Bản chất: Diễn tả mức độ bằng cách đưa ra một ví dụ hình ảnh (ví dụ: 死ぬほど "đến chết", 泣きたいほど "muốn khóc"). ほど trang trọng và mức độ cao hơn くらい.',
        examples: [
          { jp: '昨日は歩けないほど疲れていました。', vi: 'Hôm qua tôi mệt đến mức không đi nổi.' },
          { jp: '名前を書くくらいの漢字は読める。', vi: 'Kanji cỡ viết tên thì tôi đọc được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Diễn tả mức độ cực cao: おなかが痛くて立っていられない（　）だ。',
            options: ['ほど', 'だけ', 'ばかり', 'つつ'],
            correctAnswer: 'ほど',
            explanation: 'Đau đến mức không đứng nổi -> ほど.',
          },
        ],
      },
      {
        pattern: '〜ばかりだ / 〜てばかりいる',
        meaningVi: 'Cứ ngày càng... / Suốt ngày chỉ làm mỗi V',
        structure: 'Vる + ばかりだ (xu hướng xấu tăng dần) | Vて + ばかりいる (chỉ toàn làm V)',
        explanation:
          'Bản chất: Vる + ばかりだ mang nghĩa tình hình xấu cứ tiếp tục tăng mạnh (物価は上がるばかりだ). Vて + ばかりいる nghĩa là chỉ suốt ngày làm một việc (chê trách).',
        examples: [
          { jp: '物価は上がるばかりで、生活が大変だ。', vi: 'Vật giá cứ tăng vùn vụt, cuộc sống thật vất vả.' },
          { jp: '弟はゲームをしてばかりいる。', vi: 'Em trai tôi suốt ngày chỉ chơi game.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Xu hướng liên tục: 忙しくなる（　）で、休む暇がない。',
            options: ['ばかり', 'どころ', 'くせ', 'ため'],
            correctAnswer: 'ばかり',
            explanation: 'Vる + ばかりで diễn tả xu hướng ngày càng gia tăng.',
          },
        ],
      },
      {
        pattern: '〜だけでなく / 〜ばかりでなく',
        meaningVi: 'Không chỉ X mà còn Y',
        structure: 'V/A(thông thường) · Naな · N(である) + だけでなく',
        explanation:
          'Bản chất: Mở rộng bổ sung thông tin (A, và thêm cả B nữa). Vế sau thường dùng với trợ từ も.',
        examples: [
          { jp: '彼は英語だけでなく、中国語も話せます。', vi: 'Anh ấy không chỉ nói được tiếng Anh mà cả tiếng Trung.' },
          { jp: 'この街は便利なばかりでなく、緑も多い。', vi: 'Thành phố này không chỉ tiện lợi mà còn nhiều cây xanh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cụm bổ sung: このアプリは無料（　）、広告もなくて使いやすい。',
            options: ['なだけでなく', 'のせいで', 'ばかりに', 'にもかかわらず'],
            correctAnswer: 'なだけでなく',
            explanation: '無料 (tính từ Na) -> なだけでなく (không chỉ miễn phí mà còn...).',
          },
        ],
      },
      {
        pattern: '〜ほど〜ない',
        meaningVi: 'Không... bằng X (so sánh bậc nhất/kém hơn)',
        structure: 'N / Vる + ほど〜ない',
        explanation:
          'Bản chất: So sánh khẳng định X là nhất (Không gì bằng X) hoặc B không bằng A.',
        examples: [
          { jp: '今年の夏は去年ほど暑くありません。', vi: 'Mùa hè năm nay không nóng bằng năm ngoái.' },
          { jp: '健康ほど大切なものはない。', vi: 'Không có gì quý giá bằng sức khỏe.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: 日本語は思っていた（　）難しくなかった。',
            options: ['ほど', 'だけ', 'まで', 'から'],
            correctAnswer: 'ほど',
            explanation: '思っていたほど難しくなかった (không khó như tôi từng nghĩ).',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 59,
    slug: 'n3-bai-59-kinh-ngu-cong-so-n3',
    title: 'Bài 59 · Kính ngữ Công sở & Cho – Nhận Trung cấp (N3)',
    summary:
      'Làm chủ bộ kính ngữ giao tiếp nơi làm việc tại Nhật: ～させていただく, おVになる, ごNになる và phân biệt rõ cấp bậc いただく・くださる.',
    isPro: true,
    objectives: [
      'Dùng chuẩn ～させていただく khi xin phép làm việc gì đó một cách lịch sự',
      'Chuyển đổi mượt mà các động từ tôn kính – khiêm nhường phổ biến (いらっしゃる, おっしゃる, 申す, 拝見する)',
      'Nắm 15 từ vựng thương mại và văn hóa công sở Nhật Bản (N3)',
    ],
    cultureTip:
      'Cụm 「確認させていただきます」(Tôi xin phép kiểm tra) và 「承知いたしました」(Tôi đã rõ ạ) là hai câu vàng bạn nghe hàng chục lần mỗi ngày tại văn phòng Nhật.',
    dialogue: [
      {
        speaker: 'Khách hàng',
        gender: 'male',
        segments: [
          { text: '先ほど' },
          { text: '資料', reading: 'しりょう' },
          { text: 'をお送りしました。' },
        ],
        romaji: 'Sakihodo shiryou o ookuri shimashita.',
        meaningVi: 'Lúc nãy tôi vừa gửi tài liệu rồi ạ.',
      },
      {
        speaker: 'Nhân viên',
        gender: 'female',
        segments: [
          { text: 'ありがとうございます。すぐ' },
          { text: '拝見', reading: 'はいけん' },
          { text: 'させていただきます。' },
        ],
        romaji: 'Arigatou gozaimasu. Sugu haiken sasete itadakimasu.',
        meaningVi: 'Xin cảm ơn. Tôi xin phép xem ngay bây giờ ạ.',
      },
    ],
    vocabulary: [
      { word: '拝見', reading: 'はいけん', romaji: 'haiken', sinoVi: 'BÁI KIẾN', meaningVi: 'Xin phép xem (khiêm nhường của 見る)', exampleJp: 'メールを拝見いたしました。', exampleVi: 'Tôi đã đọc email của ngài rồi ạ.' },
      { word: '承知', reading: 'しょうち', romaji: 'shouchi', sinoVi: 'THỪA TRI', meaningVi: 'Rõ rồi, tiếp nhận (lịch sự)', exampleJp: '承知いたしました。すぐ対応します。', exampleVi: 'Tôi đã rõ ạ. Tôi xử lý ngay.' },
      { word: '伺う', reading: 'うかがう', romaji: 'ukagau', sinoVi: 'TÝ', meaningVi: 'Hỏi / Đến thăm (khiêm nhường)', exampleJp: '明日、御社へ伺います。', exampleVi: 'Ngày mai tôi xin phép đến quý công ty.' },
      { word: 'おっしゃる', reading: 'おっしゃる', romaji: 'ossharu', sinoVi: 'NGÔN', meaningVi: 'Nói (tôn kính của 言う)', exampleJp: '部長がおっしゃるとおりです。', exampleVi: 'Đúng như trưởng phòng đã nói ạ.' },
      { word: 'ご覧になる', reading: 'ごらんになる', romaji: 'goran ni naru', sinoVi: 'LÃM', meaningVi: 'Xem (tôn kính của 見る)', exampleJp: '資料をご覧になりましたか。', exampleVi: 'Ngài đã xem tài liệu chưa ạ?' },
      { word: '召し上がる', reading: 'めしあがる', romaji: 'meshiagaru', sinoVi: 'TRIỆU THƯỢNG', meaningVi: 'Ăn / Uống (tôn kính)', exampleJp: 'どうぞお召し上がりください。', exampleVi: 'Xin mời quý khách dùng bữa.' },
      { word: '参る', reading: 'まいる', romaji: 'mairu', sinoVi: 'THAM', meaningVi: 'Đi / Đến (khiêm nhường)', exampleJp: 'ただいま参ります。', exampleVi: 'Tôi xin phép tới ngay ạ.' },
      { word: '申す', reading: 'もうす', romaji: 'mousu', sinoVi: 'THÂN', meaningVi: 'Tên là / Nói (khiêm nhường)', exampleJp: '田中と申します。', exampleVi: 'Tôi tên là Tanaka ạ.' },
      { word: 'いらっしゃる', reading: 'いらっしゃる', romaji: 'irassharu', sinoVi: 'TÔN KÍNH', meaningVi: 'Ở / Đi / Đến (tôn kính)', exampleJp: '社長はいらっしゃいますか。', exampleVi: 'Giám đốc có ở đây không ạ?' },
      { word: '御社', reading: 'おんしゃ', romaji: 'onsha', sinoVi: 'NGỰ XÃ', meaningVi: 'Quý công ty (văn nói)', exampleJp: '御社の事業に興味があります。', exampleVi: 'Tôi hứng thú với lĩnh vực của quý công ty.' },
      { word: '弊社', reading: 'へいしゃ', romaji: 'heisha', sinoVi: 'TỆ XÃ', meaningVi: 'Công ty chúng tôi (khiêm nhường)', exampleJp: '弊社のサービスをご紹介します。', exampleVi: 'Xin giới thiệu dịch vụ của công ty chúng tôi.' },
      { word: '失礼', reading: 'しつれい', romaji: 'shitsurei', sinoVi: 'THẤT LỄ', meaningVi: 'Thất lễ, xin phép', exampleJp: 'お先に失礼いたします。', exampleVi: 'Tôi xin phép về trước ạ.' },
      { word: '対応', reading: 'たいおう', romaji: 'taiou', sinoVi: 'ĐỐI ỨNG', meaningVi: 'Xử lý, phản hồi', exampleJp: '丁寧に対応してくださった。', exampleVi: 'Ngài đã hỗ trợ rất chu đáo.' },
      { word: '担当', reading: 'たんとう', romaji: 'tantou', sinoVi: 'ĐẢM ĐƯƠNG', meaningVi: 'Phụ trách', exampleJp: '私が担当させていただいております。', exampleVi: 'Tôi xin phép được phụ trách việc này.' },
      { word: '連絡', reading: 'れんらく', romaji: 'renraku', sinoVi: 'LIÊN LẠC', meaningVi: 'Liên lạc', exampleJp: '後ほどご連絡いたします。', exampleVi: 'Tôi xin phép liên lạc lại sau ạ.' },
    ],
    grammar: [
      {
        pattern: '〜させていただく',
        meaningVi: 'Xin phép được làm V (khiêm nhường lịch sự nhất)',
        structure: 'V(sai khiến bỏ る) + ていただく',
        explanation:
          'Bản chất: Xin phép đối phương cho mình làm hành động gì đó với thái độ biết ơn và trang trọng.\nQuy tắc ghép: Động từ thể sai khiến (〜て) + いただく / いただきます.',
        examples: [
          { jp: '本日は少し早く帰らせていただきます。', vi: 'Hôm nay tôi xin phép được về sớm một chút ạ.' },
          { jp: '私から詳しく説明させていただきます。', vi: 'Tôi xin phép được giải thích chi tiết từ phía tôi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn cách nói khiêm nhường công sở: 明日、改めてお電話（　）。',
            options: ['させていただきます', 'されていただきます', 'なさいます', 'くださいます'],
            correctAnswer: 'させていただきます',
            explanation: 'Cho chính mình thực hiện một cách lịch sự -> させていただきます.',
          },
        ],
      },
      {
        pattern: 'お + Vます + になる / ご + N + になる',
        meaningVi: 'Tôn kính ngữ cho hành động của người trên / khách hàng',
        structure: 'お + Vます(bỏ ます) + になる | ご + Hán tự (2 âm tiết) + になる',
        explanation:
          'Bản chất: Nâng cao vị thế hành động của cấp trên, thầy cô, khách hàng.\nLưu ý: Không dùng với các từ có dạng tôn kính đặc biệt như 見る -> ご覧になる, 言う -> おっしゃる.',
        examples: [
          { jp: 'お客様はもうお帰りになりました。', vi: 'Quý khách đã ra về rồi ạ.' },
          { jp: 'どうぞこちらでお待ちになってください。', vi: 'Xin mời ngài đợi ở phía này ạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền tôn kính ngữ của 読む: 先生、この本をもう（　）か。',
            options: ['お読みになりました', 'お読みしました', 'お読みいたしました', '拝見しました'],
            correctAnswer: 'お読みになりました',
            explanation: 'お + 読み + になる là tôn kính ngữ chuẩn.',
          },
        ],
      },
      {
        pattern: 'お + Vます + する / いたす',
        meaningVi: 'Khiêm nhường ngữ hành động của mình hướng tới người trên',
        structure: 'お + Vます(bỏ ます) + する / いたします',
        explanation:
          'Bản chất: Hạ mình xuống khi bản thân thực hiện hành động giúp đỡ hoặc liên quan đến người trên (lấy đồ, hướng dẫn, gửi tài liệu).',
        examples: [
          { jp: 'お荷物を私がお持ちいたします。', vi: 'Hành lý này để tôi xin phép xách giúp ngài ạ.' },
          { jp: 'すぐご案内いたしますのでお待ちください。', vi: 'Tôi sẽ hướng dẫn ngay nên xin ngài vui lòng đợi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nhân viên nói với khách: 駅まで車で（　）。',
            options: ['お送りいたします', 'お送りになります', 'お送りくださいます', 'いらっしゃいます'],
            correctAnswer: 'お送りいたします',
            explanation: 'Mình tiễn khách -> dùng khiêm nhường お〜いたします.',
          },
        ],
      },
      {
        pattern: '〜てくださる / 〜ていただく',
        meaningVi: 'Ngài làm giúp tôi (〜てくださる) | Tôi nhận được ơn ngài làm giúp (〜ていただく)',
        structure: 'Vて + くださる / いただく',
        explanation:
          'Bản chất: Phiên bản kính ngữ của くれる và もらう trong cặp Cho – Nhận.',
        examples: [
          { jp: '先生は丁寧に教えてくださいました。', vi: 'Thầy đã chỉ dạy cho em rất tận tình.' },
          { jp: '先輩にチェックしていただきました。', vi: 'Tôi đã được anh chị khóa trên kiểm tra giúp.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đúng chủ ngữ 部長 (trưởng phòng là người làm giúp): 部長が助けて（　）。',
            options: ['くださいました', 'いただきました', 'さしあげました', 'まいりました'],
            correctAnswer: 'くださいました',
            explanation: 'Chủ ngữ là người trên tặng hành động giúp đỡ cho mình -> くださいました.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N3,
    order: 60,
    slug: 'n3-bai-60-tong-hop-nghi-luan-n3',
    title: 'Bài 60 · Tổng hợp N3 — Quan điểm, Chủ đề & Truyền đạt',
    summary:
      'Tổng kết N3 với nhóm ngữ pháp lập luận đọc hiểu JLPT: ～について, ～にとって, ～からこそ và ～と言われている.',
    isPro: true,
    objectives: [
      'Phân biệt ～にとって ("đối với X mà nói") và ～について ("về vấn đề X")',
      'Nhấn mạnh lý do đặc biệt với ～からこそ ("chính vì X nên mới Y")',
      'Hoàn thiện vốn từ học thuật cơ bản sẵn sàng chinh phục JLPT N3 & bước lên N2',
    ],
    cultureTip:
      'Trong phần Đọc hiểu N3 (読解), nắm chắc bộ khung câu ～にとって (góc nhìn), ～によると (nguồn tin) và ～からこそ (nhấn lý do) giúp bạn xác định luận điểm tác giả chỉ trong 10 giây.',
    dialogue: [
      {
        speaker: 'Senpai',
        gender: 'male',
        segments: [
          { text: '語学', reading: 'ごがく' },
          { text: 'は' },
          { text: '難', reading: 'むずか' },
          { text: 'しいからこそ、' },
          { text: '面白', reading: 'おもしろ' },
          { text: 'いんですよ。' },
        ],
        romaji: 'Gogaku wa muzukashii kara koso, omoshiroi n desu yo.',
        meaningVi: 'Ngôn ngữ chính vì khó nên mới thú vị đấy.',
      },
      {
        speaker: 'An',
        gender: 'female',
        segments: [
          { text: '私にとって、毎日の' },
          { text: '学習', reading: 'がくしゅう' },
          { text: 'が' },
          { text: '自信', reading: 'じしん' },
          { text: 'につながっています。' },
        ],
        romaji: 'Watashi ni totte, mainichi no gakushuu ga jishin ni tsunagatte imasu.',
        meaningVi: 'Đối với tôi, việc học mỗi ngày đang tạo nên sự tự tin.',
      },
    ],
    vocabulary: [
      { word: '立場', reading: 'たちば', romaji: 'tachiba', sinoVi: 'LẬP TRƯỜNG', meaningVi: 'Lập trường, vị trí', exampleJp: '相手の立場になって考える。', exampleVi: 'Đặt mình vào vị trí đối phương để suy nghĩ.' },
      { word: '価値', reading: 'かち', romaji: 'kachi', sinoVi: 'GIÁ TRỊ', meaningVi: 'Giá trị', exampleJp: '失敗にも学ぶ価値がある。', exampleVi: 'Trong thất bại cũng có giá trị để học hỏi.' },
      { word: '自信', reading: 'じしん', romaji: 'jishin', sinoVi: 'TỰ TÍN', meaningVi: 'Tự tin', exampleJp: '少しずつ自信がついてきた。', exampleVi: 'Dần dần tôi đã tự tin hơn.' },
      { word: '主張', reading: 'しゅちょう', romaji: 'shuchou', sinoVi: 'CHỦ TRƯƠNG', meaningVi: 'Chủ trương, lập luận', exampleJp: '自分の主張をはっきり述べる。', exampleVi: 'Trình bày rõ ràng lập luận của mình.' },
      { word: '調査', reading: 'ちょうさ', romaji: 'chousa', sinoVi: 'ĐIỀU TRA', meaningVi: 'Điều tra, khảo sát', exampleJp: '最新の調査によると利用者が増えている。', exampleVi: 'Theo khảo sát mới nhất, số người dùng đang tăng.' },
      { word: '存在', reading: 'そんざい', romaji: 'sonzai', sinoVi: 'TỒN TẠI', meaningVi: 'Sự tồn tại', exampleJp: '家族は私にとって大切な存在だ。', exampleVi: 'Gia đình là sự tồn tại quý giá đối với tôi.' },
      { word: '成長', reading: 'せいちょう', romaji: 'seichou', sinoVi: 'TRƯỞNG THÀNH', meaningVi: 'Trưởng thành, phát triển', exampleJp: '苦労するからこそ成長できる。', exampleVi: 'Chính vì trải qua vất vả mới trưởng thành được.' },
      { word: '情報', reading: 'じょうほう', romaji: 'jouhou', sinoVi: 'TÌNH BÁO', meaningVi: 'Thông tin', exampleJp: '正確な情報を見極める力が必要だ。', exampleVi: 'Cần năng lực phân biệt thông tin chính xác.' },
      { word: '表現', reading: 'ひょうげん', romaji: 'hyougen', sinoVi: 'BIỂU HIỆN', meaningVi: 'Diễn đạt, biểu hiện', exampleJp: '適切な表現を選ぶのが難しい。', exampleVi: 'Việc chọn cách diễn đạt thích hợp thật khó.' },
      { word: '対象', reading: 'たいしょう', romaji: 'taishou', sinoVi: 'ĐỐI TƯỢNG', meaningVi: 'Đối tượng', exampleJp: 'この講座は中級者を対象にしている。', exampleVi: 'Khóa học này hướng tới đối tượng trung cấp.' },
      { word: '特徴', reading: 'とくちょう', romaji: 'tokuchou', sinoVi: 'ĐẶC TRƯNG', meaningVi: 'Đặc trưng, nét đặc biệt', exampleJp: 'この地域ならではの特徴がある。', exampleVi: 'Có những nét đặc trưng chỉ vùng này mới có.' },
      { word: '関係', reading: 'かんけい', romaji: 'kankei', sinoVi: 'QUAN HỆ', meaningVi: 'Mối quan hệ', exampleJp: '人間関係について相談したい。', exampleVi: 'Tôi muốn tâm sự về mối quan hệ giữa người với người.' },
      { word: 'テーマ', reading: 'てーま', romaji: 'teema', sinoVi: 'ĐỀ TÀI', meaningVi: 'Chủ đề', exampleJp: '今日のテーマについて議論する。', exampleVi: 'Thảo luận về chủ đề hôm nay.' },
      { word: '意義', reading: 'いぎ', romaji: 'igi', sinoVi: 'Ý NGHĨA', meaningVi: 'Ý nghĩa sâu xa', exampleJp: 'この体験には大きな意義がある。', exampleVi: 'Trải nghiệm này mang ý nghĩa rất lớn.' },
      { word: '達成感', reading: 'たっせいかん', romaji: 'tasseikan', sinoVi: 'ĐẠT THÀNH CẢM', meaningVi: 'Cảm giác hoàn thành mục tiêu', exampleJp: '大変な仕事だからこそ達成感がある。', exampleVi: 'Chính vì việc vất vả nên mới có cảm giác đạt được thành tựu.' },
    ],
    grammar: [
      {
        pattern: '〜にとって',
        meaningVi: 'Đối với (xét từ lập trường / góc nhìn của N)',
        structure: 'N + にとって(は・も・のN)',
        explanation:
          'Bản chất: Nêu rõ đánh giá, cảm nhận hoặc ý nghĩa đứng trên lập trường của một đối tượng cụ thể.\nBẫy thường gặp: Phân biệt với に対して (hướng tới đối tượng, ví dụ đối xử với ai) và について (nói về chủ đề nào).',
        examples: [
          { jp: '留学生にとって、敬語は特に難しい。', vi: 'Đối với du học sinh, kính ngữ đặc biệt khó.' },
          { jp: 'これは会社にとって大きなチャンスだ。', vi: 'Đây là cơ hội lớn đối với công ty.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn góc nhìn: 私（　）、家族との時間が一番大切です。',
            options: ['にとって', 'について', 'によって', 'にわたって'],
            correctAnswer: 'にとって',
            explanation: 'Đánh giá tầm quan trọng đối với cá nhân tôi -> にとって.',
          },
        ],
      },
      {
        pattern: '〜からこそ',
        meaningVi: 'Chính vì X nên mới Y (nhấn mạnh lý do đặc biệt)',
        structure: 'Thể thông thường (Na・Nだ) + からこそ',
        explanation:
          'Bản chất: Nhấn mạnh mạnh mẽ nguyên nhân thực sự đằng sau kết quả, thường kết nối hai điều tưởng chừng trái ngược (ví dụ: chính vì vất vả nên mới đáng trân trọng).',
        examples: [
          { jp: '愛しているからこそ、厳しいことも言うのです。', vi: 'Chính vì thương yêu nên mới nói những lời nghiêm khắc.' },
          { jp: '失敗したからこそ、多くのことを学べた。', vi: 'Chính vì đã thất bại nên mới học được nhiều điều.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền liên từ nhấn mạnh: 忙しい（　）、時間の使い方が上手くなる。',
            options: ['からこそ', 'せいで', 'ばかりに', 'ものの'],
            correctAnswer: 'からこそ',
            explanation: 'Chính vì bận rộn nên mới biết quản lý thời gian giỏi hơn -> からこそ.',
          },
        ],
      },
      {
        pattern: '〜について / 〜に関して',
        meaningVi: 'Về vấn đề / Liên quan đến X',
        structure: 'N + について(は・も・のN) | N + に関して',
        explanation:
          'Bản chất: Xác định chủ đề để bàn luận, suy nghĩ, nghiên cứu. に関して mang sắc thái văn viết trang trọng hơn và mở rộng phạm vi liên quan rộng hơn.',
        examples: [
          { jp: '日本の働き方についてレポートを書きました。', vi: 'Tôi đã viết báo cáo về cách làm việc ở Nhật.' },
          { jp: '詳細に関してはホームページをご確認ください。', vi: 'Về thông tin chi tiết, xin vui lòng kiểm tra trên trang chủ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng ngữ pháp: 今後のスケジュール（　）話し合いましょう。',
            options: ['について', 'にとって', 'のおかげで', 'にあたり'],
            correctAnswer: 'について',
            explanation: 'Thảo luận VỀ lịch trình sắp tới -> について.',
          },
        ],
      },
      {
        pattern: '〜と言われている / 〜とされている',
        meaningVi: 'Người ta nói rằng / Được cho là (trích dẫn phổ biến)',
        structure: 'Thể thông thường + と言われている / とされている',
        explanation:
          'Bản chất: Trích dẫn nhận định được số đông công nhận, truyền thuyết, nghiên cứu khoa học hoặc quan điểm phổ biến trong xã hội.',
        examples: [
          { jp: '緑茶は健康に良いと言われています。', vi: 'Trà xanh được cho là tốt cho sức khỏe.' },
          { jp: '睡眠不足は集中力を下げるとされている。', vi: 'Thiếu ngủ được xem là làm giảm khả năng tập trung.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu nhận định chung: 笑うことは体にいいと（　）。',
            options: ['言われている', '言っている', '言わせる', '言うはずだ'],
            correctAnswer: '言われている',
            explanation: 'Nhận định chung của xã hội ("người ta nói là...") dùng と言われている.',
          },
        ],
      },
    ],
  },
];

