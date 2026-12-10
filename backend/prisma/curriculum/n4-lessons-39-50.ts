import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N4_LESSONS_39_50: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N4,
    order: 39,
    slug: 'n4-bai-39',
    title: 'Bài 39: Nguyên nhân khách quan Vて / ので',
    summary: 'Diễn đạt nguyên nhân dẫn đến kết quả tâm trạng/trạng thái với Vて・Aくて và liên từ ので.',
    isPro: true,
    objectives: [
      'Dùng Vて / Aくて / Nで diễn tả nguyên nhân gây ra cảm xúc hoặc sự cố',
      'Phân biệt sắc thái nhẹ nhàng, lịch sự của ので với から',
      'Dùng 途中で (trên đường đi) và Vないで trước nguyên nhân',
    ],
    cultureTip: 'Khi xin phép nghỉ hoặc giải thích lý do với sếp, dùng ので lịch sự và mềm mại hơn から rất nhiều.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '風邪を引いたので、今日は早く帰ってもいいですか。' }],
        romaji: 'Kaze o hiita node, kyou wa hayaku kaette mo ii desu ka?',
        meaningVi: 'Vì tôi bị cảm nên hôm nay cho tôi về sớm được không ạ?',
      },
      {
        speaker: 'Trưởng phòng',
        segments: [{ text: 'ええ、無理をしないでゆっくり休んでください。' }],
        romaji: 'Ee, muri o shinaide yukkuri yasunde kudasai.',
        meaningVi: 'Ừ, đừng cố quá, hãy nghỉ ngơi cho khỏe nhé.',
      },
    ],
    vocabulary: [
      { word: '答えます', reading: 'こたえます', romaji: 'kotaemasu', sinoVi: 'ĐÁP', meaningVi: 'Trả lời', exampleJp: '質問に答えられなくて困りました。', exampleVi: 'Không trả lời được câu hỏi nên tôi bối rối.' },
      { word: '倒れます', reading: 'たおれます', romaji: 'taoremasu', sinoVi: 'ĐẢO', meaningVi: 'Đổ, sập, ngã', exampleJp: '台風で木が倒れました。', exampleVi: 'Cây bị đổ vì bão.' },
      { word: '焼けます', reading: 'やけます', romaji: 'yakemasu', sinoVi: 'THIÊU', meaningVi: 'Bị cháy, bị nướng', exampleJp: '火事で家が焼けました。', exampleVi: 'Ngôi nhà bị cháy vì hỏa hoạn.' },
      { word: '通ります', reading: 'とおります', romaji: 'toorimasu', sinoVi: 'THÔNG', meaningVi: 'Đi qua', exampleJp: '事故があって車が通れません。', exampleVi: 'Vì có tai nạn nên xe không qua được.' },
      { word: '安心します', reading: 'あんしんします', romaji: 'anshin shimasu', sinoVi: 'AN TÂM', meaningVi: 'Yên tâm', exampleJp: 'ニュースを聞いて安心しました。', exampleVi: 'Nghe tin xong tôi yên tâm hẳn.' },
      { word: '遅刻します', reading: 'ちこくします', romaji: 'chikoku shimasu', sinoVi: 'TRÌ KHẮC', meaningVi: 'Đi muộn', exampleJp: '寝坊して遅刻しました。', exampleVi: 'Ngủ quên nên đi muộn.' },
      { word: '台風', reading: 'たいふう', romaji: 'taifuu', sinoVi: 'ĐÀI PHONG', meaningVi: 'Cơn bão', exampleJp: '台風が来るので注意しましょう。', exampleVi: 'Vì bão sắp đến nên hãy cẩn thận.' },
      { word: '火事', reading: 'かじ', romaji: 'kaji', sinoVi: 'HỎA SỰ', meaningVi: 'Hỏa hoạn, vụ cháy', exampleJp: '火事でビルが焼けました。', exampleVi: 'Tòa nhà cháy vì hỏa hoạn.' },
      { word: '地震', reading: 'じしん', romaji: 'jishin', sinoVi: 'ĐỊA CHẤN', meaningVi: 'Động đất', exampleJp: '地震でびっくりしました。', exampleVi: 'Tôi giật mình vì động đất.' },
      { word: 'びっくりします', reading: 'びっくりします', romaji: 'bikkuri shimasu', sinoVi: '', meaningVi: 'Giật mình, ngạc nhiên', exampleJp: '大きい音を聞いてびっくりしました。', exampleVi: 'Nghe tiếng động lớn tôi giật cả mình.' },
    ],
    grammar: [
      {
        pattern: 'Vて / Vなくて / Aくて / Nで、[Cảm xúc / Kết quả]',
        meaningVi: 'Vì ... nên (cảm thấy vui, buồn, bối rối, không thể...)',
        structure: '[Vて / Vなくて / A-くて / A-な で / N で] + [安心・びっくり・困ります・できません]',
        explanation:
          'Vế trước chỉ nguyên nhân, vế sau thường là các động từ chỉ cảm xúc (vui, buồn, giật mình, yên tâm) hoặc kết quả không mang tính ý chí (không đi được, bị muộn). KHÔNG dùng mệnh lệnh/ý chí ở vế sau.',
        examples: [
          { jp: '家族に会えて、とても嬉しいです。', vi: 'Được gặp gia đình nên tôi rất vui.' },
          { jp: '道が複雑で、よくわかりません。', vi: 'Đường phức tạp quá nên tôi không rõ lắm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 合格の知らせを聞いて、（　）。',
            options: ['安心しました', '安心してください', '安心したい', '安心しましょう'],
            correctAnswer: '安心しました',
            explanation: 'Vế sau của nguyên nhân Vて dùng động từ cảm xúc/trạng thái tự nhiên (安心しました).',
          },
        ],
      },
      {
        pattern: '[Thể thông thường] + ので、...',
        meaningVi: 'Vì ... nên ... (lịch sự, khách quan)',
        structure: '[V / A-い] + ので  |  [A-な / N] + な + ので',
        explanation:
          'Diễn tả mối quan hệ nhân quả khách quan, tự nhiên nên sắc thái nhẹ nhàng và lịch sự hơn から (rất phù hợp khi xin lỗi hoặc xin phép). Danh từ và tính từ な nhớ giữ な trước ので.',
        examples: [
          { jp: '用事があるので、お先に失礼します。', vi: 'Vì có việc bận nên tôi xin phép về trước.' },
          { jp: '日曜日は道がすいているので、車で行きます。', vi: 'Chủ nhật đường vắng nên tôi đi ô tô.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 駅が近い（　）、とても便利です。',
            options: ['ので', 'なので', 'で', 'からに'],
            correctAnswer: 'ので',
            explanation: '近い là tính từ đuôi い nên gắn trực tiếp với ので -> 近いので.',
          },
        ],
      },
      {
        pattern: 'N の 途中で / Vる 途中で',
        meaningVi: 'Giữa chừng / Trên đường đang làm gì',
        structure: '[Danh từ] + の 途中で  |  [Vる] + 途中で',
        explanation:
          'Chỉ thời điểm giữa lúc đang di chuyển hoặc giữa một quá trình nào đó.',
        examples: [
          { jp: '会社へ行く途中で友達に会いました。', vi: 'Trên đường đi công ty tôi đã gặp bạn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 帰宅の（　）、スーパーに寄りました。',
            options: ['途中で', 'あとで', 'まえに', 'とおりに'],
            correctAnswer: '途中で',
            explanation: 'Trên đường về nhà ghé siêu thị dùng 途中で.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 40,
    slug: 'n4-bai-40',
    title: 'Bài 40: Câu hỏi lồng trong câu (~か / ~かどうか) & Thử làm Vてみます',
    summary: 'Đặt câu hỏi gián tiếp có từ để hỏi (~か), câu hỏi Có/Không (~かどうか) và Vてみます.',
    isPro: true,
    objectives: [
      'Lồng câu hỏi có từ để hỏi vào trong câu bằng [Từ hỏi ... Thể thông thường] + か',
      'Lồng câu hỏi Yes/No vào trong câu bằng [Thể thông thường] + かどうか',
      'Diễn tả hành động làm thử để kiểm nghiệm kết quả bằng Vて みます',
    ],
    cultureTip: 'Trước か và かどうか, danh từ và tính từ な KHÔNG thêm だ (ví dụ: 誰か biết, 暇かどうか không biết).',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: '明日雨が降るかどうか、知っていますか。' }],
        romaji: 'Ashita ame ga furu ka dou ka, shitte imasu ka?',
        meaningVi: 'Bạn có biết ngày mai trời có mưa hay không không?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'さあ、天気予報を見てみます。' }],
        romaji: 'Saa, tenkiyohou o mite mimasu.',
        meaningVi: 'Chà, để tôi xem thử dự báo thời tiết xem sao.',
      },
    ],
    vocabulary: [
      { word: '数えます', reading: 'かぞえます', romaji: 'kazoemasu', sinoVi: 'SỔ', meaningVi: 'Đếm', exampleJp: 'いくつあるか数えてみます。', exampleVi: 'Tôi thử đếm xem có bao nhiêu cái.' },
      { word: '測ります', reading: 'はかります', romaji: 'hakarimasu', sinoVi: 'TRẮC', meaningVi: 'Đo (chiều dài, cân nặng)', exampleJp: '重さを測ってみます。', exampleVi: 'Tôi cân thử trọng lượng xem.' },
      { word: '確かめます', reading: 'たしかめます', romaji: 'tashikamemasu', sinoVi: 'XÁC', meaningVi: 'Xác nhận lại cho chắc', exampleJp: '間違いがないかどうか確かめます。', exampleVi: 'Kiểm tra lại xem có sai sót không.' },
      { word: '合います', reading: 'あいます', romaji: 'aimasu', sinoVi: 'HỢP', meaningVi: 'Vừa vặn, hợp', exampleJp: 'サイズが合うかどうかはいてみます。', exampleVi: 'Thử xỏ vào xem cỡ có vừa không.' },
      { word: '出発します', reading: 'しゅっぱつします', romaji: 'shuppatsu shimasu', sinoVi: 'XUẤT PHÁT', meaningVi: 'Xuất phát, khởi hành', exampleJp: '何時に出発するか教えてください。', exampleVi: 'Hãy cho biết mấy giờ xuất phát.' },
      { word: '到着します', reading: 'とうちゃくします', romaji: 'touchaku shimasu', sinoVi: 'ĐÁO TRƯỚC', meaningVi: 'Đến nơi', exampleJp: '何時に到着するかわかりません。', exampleVi: 'Không rõ mấy giờ mới đến nơi.' },
      { word: '酔います', reading: 'よいます', romaji: 'yoimasu', sinoVi: 'TÚY', meaningVi: 'Say (rượu, xe)', exampleJp: 'お酒を飲みすぎて酔いました。', exampleVi: 'Uống nhiều quá nên say rồi.' },
      { word: 'サイズ', reading: 'さいず', romaji: 'saizu', sinoVi: '', meaningVi: 'Kích cỡ', exampleJp: 'サイズがちょうどいいです。', exampleVi: 'Kích cỡ vừa vặn luôn.' },
      { word: '間違い', reading: 'まちがい', romaji: 'machigai', sinoVi: 'GIAN VI', meaningVi: 'Lỗi sai, sự nhầm lẫn', exampleJp: '間違いがないか調べます。', exampleVi: 'Kiểm tra xem có lỗi nào không.' },
      { word: 'テスト', reading: 'てすと', romaji: 'tesuto', sinoVi: '', meaningVi: 'Bài kiểm tra', exampleJp: 'テストが簡単かどうか聞いてみます。', exampleVi: 'Hỏi thử xem bài kiểm tra có dễ không.' },
    ],
    grammar: [
      {
        pattern: '[Từ để hỏi ... Thể thông thường] + か (Câu hỏi lồng)',
        meaningVi: '(Không biết / Hãy xem thử) ... cái gì / khi nào / ở đâu...',
        structure: '[Từ hỏi + Mệnh đề thông thường (bỏ だ)] + か + 知っていますか / わかりません',
        explanation:
          'Lồng một câu hỏi chứa từ để hỏi (いつ, どこ, だれ, なに, どう) thành một cụm danh từ làm tân ngữ cho động từ biết, nhớ, hỏi, xác nhận.',
        examples: [
          { jp: '会議が何時に始まるか知っていますか。', vi: 'Bạn có biết cuộc họp bắt đầu lúc mấy giờ không?' },
          { jp: '誰が来るかまだわかりません。', vi: 'Tôi vẫn chưa biết ai sẽ đến.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: ミラーさんがどこに住んでいる（　）知っていますか。',
            options: ['か', 'かどうか', 'のを', 'ことを'],
            correctAnswer: 'か',
            explanation: 'Câu hỏi có từ để hỏi どこ dùng か (không dùng かどうか).',
          },
        ],
      },
      {
        pattern: '[Thể thông thường (bỏ だ)] + かどうか',
        meaningVi: '...có hay không',
        structure: '[V / A-い / A-な / N (không だ)] + かどうか + わかりません / 確かめます',
        explanation:
          'Dùng khi lồng câu hỏi Yes/No (không có từ để hỏi) vào trong câu, mang nghĩa "có ... hay không".',
        examples: [
          { jp: 'この料理はおいしいかどうか食べてみます。', vi: 'Tôi sẽ ăn thử xem món này có ngon hay không.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 田中さんが今日パーティーに来る（　）わかりません。',
            options: ['かどうか', 'か', 'のが', 'ことを'],
            correctAnswer: 'かどうか',
            explanation: 'Không có từ để hỏi, phân vân Có/Không dùng かどうか.',
          },
        ],
      },
      {
        pattern: 'Vて みます',
        meaningVi: 'Làm thử V xem sao',
        structure: '[Động từ thể て] + みます / みてください',
        explanation:
          'Diễn tả hành động thử nghiệm để biết kết quả hoặc cảm nhận (mặc thử, ăn thử, hỏi thử, làm thử).',
        examples: [
          { jp: '新しい靴をはいてみました。', vi: 'Tôi đã xỏ thử đôi giày mới.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Mời bạn ăn thử món mình nấu: とてもおいしいですよ。食べて（　）。',
            options: ['みてください', 'みってください', 'みるください', 'みたください'],
            correctAnswer: 'みてください',
            explanation: 'Làm thử đi nào dùng Vて + みてください.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 41,
    slug: 'n4-bai-41',
    title: 'Bài 41: Cho nhận kính trọng (いただきます・くださいます・やります)',
    summary: 'Nâng cấp hệ thống cho nhận theo vai vế trên–dưới và lời nhờ lịch sự Vて いただけますか.',
    isPro: true,
    objectives: [
      'Phân biệt sắc thái trang trọng của いただきます, くださいます, さしあげます và やります',
      'Sử dụng thành thạo Vて くださいます và Vて いただきます',
      'Nhờ người trên giúp đỡ cực kỳ lịch sự bằng Vて いただけますか',
    ],
    cultureTip: 'やります dùng cho đối tượng dưới hẳn (trẻ nhỏ, em út, thú cưng, cây cối); với cây cối dùng 水をやります (tưới nước).',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '課長、この書類を見ていただけませんか。' }],
        romaji: 'Kachou, kono shorui o mite itadakemasen ka?',
        meaningVi: 'Trưởng phòng ơi, anh có thể xem giúp tôi tài liệu này được không ạ?',
      },
      {
        speaker: 'Trưởng phòng',
        segments: [{ text: 'いいですよ。後で確認しますね。' }],
        romaji: 'Ii desu yo. Ato de kakunin shimasu ne.',
        meaningVi: 'Được chứ. Lát nữa tôi kiểm tra nhé.',
      },
    ],
    vocabulary: [
      { word: 'いただきます', reading: 'いただきます', romaji: 'itadakimasu', sinoVi: 'ĐÍNH', meaningVi: 'Nhận (từ người trên - khiêm nhường của もらいます)', exampleJp: '社長に時計をいただきました。', exampleVi: 'Tôi được giám đốc tặng đồng hồ.' },
      { word: 'くださいます', reading: 'くださいます', romaji: 'kudasaimasu', sinoVi: 'HẠ', meaningVi: 'Cho, tặng (người trên cho mình - kính trọng của くれます)', exampleJp: '先生が本をくださいました。', exampleVi: 'Thầy giáo đã tặng sách cho tôi.' },
      { word: 'やります', reading: 'やります', romaji: 'yarimasu', sinoVi: '', meaningVi: 'Cho (cây cối, thú cưng, em nhỏ)', exampleJp: '花に水をやります。', exampleVi: 'Tôi tưới nước cho hoa.' },
      { word: '呼びます', reading: 'よびます', romaji: 'yobimasu', sinoVi: 'HÔ', meaningVi: 'Mời, gọi đến', exampleJp: '友達を家に呼びました。', exampleVi: 'Tôi mời bạn đến nhà.' },
      { word: '取り替えます', reading: 'とりかえます', romaji: 'torikaemasu', sinoVi: 'THỦ THẾ', meaningVi: 'Đổi, thay thế', exampleJp: '新しいのと取り替えてください。', exampleVi: 'Xin đổi cho tôi cái mới.' },
      { word: '親切にします', reading: 'しんせつにします', romaji: 'shinsetsu ni shimasu', sinoVi: 'THÂN THIẾT', meaningVi: 'Đối xử tốt bụng', exampleJp: '先生はいつも親切にしてくださいます。', exampleVi: 'Thầy luôn đối xử rất tốt với tôi.' },
      { word: 'お祝い', reading: 'おいわい', romaji: 'oiwai', sinoVi: 'CHÚC', meaningVi: 'Quà mừng, lễ chúc mừng', exampleJp: '入学のお祝いをいただきました。', exampleVi: 'Tôi nhận được quà mừng nhập học.' },
      { word: 'お見舞い', reading: 'おみまい', romaji: 'omimai', sinoVi: 'KIẾN VŨ', meaningVi: 'Thăm người ốm', exampleJp: 'お見舞いに花を持って行きました。', exampleVi: 'Tôi mang hoa đi thăm người ốm.' },
      { word: '書類', reading: 'しょるい', romaji: 'shorui', sinoVi: 'THƯ LOẠI', meaningVi: 'Tài liệu, hồ sơ', exampleJp: '書類をチェックしていただきました。', exampleVi: 'Tôi đã nhờ sếp kiểm tra hồ sơ.' },
      { word: '課長', reading: 'かちょう', romaji: 'kachou', sinoVi: 'KHÓA TRƯỞNG', meaningVi: 'Trưởng phòng', exampleJp: '課長が案内してくださいました。', exampleVi: 'Trưởng phòng đã dẫn đi tham quan.' },
    ],
    grammar: [
      {
        pattern: 'いただきます / くださいます / やります',
        meaningVi: 'Nhận từ người trên / Người trên cho mình / Cho bậc dưới-vật nuôi',
        structure: 'わたしは [Người trên] に いただきます | [Người trên] は わたしに くださいます',
        explanation:
          'Nâng cấp lịch sự của cặp もらいます – くれます – あげます. Lưu ý くださいます chia thể ます hơi đặc biệt: くださいます (không có chữ り).',
        examples: [
          { jp: 'わたしは部長にお土産をいただきました。', vi: 'Tôi đã nhận quà lưu niệm từ trưởng phòng.' },
          { jp: '先生はわたしに辞書をくださいました。', vi: 'Thầy giáo đã tặng từ điển cho tôi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chủ ngữ là thầy giáo (先生が): 先生が日本の絵葉書を（　）。',
            options: ['くださいました', 'いただきました', 'あげました', 'やりました'],
            correctAnswer: 'くださいました',
            explanation: 'Người bề trên tặng cho mình dùng くださいます -> くださいました.',
          },
        ],
      },
      {
        pattern: 'Vて いただきます / Vて くださいます',
        meaningVi: 'Nhờ người trên làm giúp / Người trên làm giúp mình',
        structure: '[Mình] は [Người trên] に Vていただきます | [Người trên] は Vてくださいます',
        explanation:
          'Thể hiện sự biết ơn sâu sắc khi được cấp trên, thầy cô hoặc khách hàng giúp đỡ một việc gì đó.',
        examples: [
          { jp: 'わたしは田中先生に推薦状を書いていただきました。', vi: 'Tôi đã nhờ thầy Tanaka viết thư giới thiệu giúp.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành: 部長が駅まで車で送って（　）。',
            options: ['くださいました', 'いただきました', 'やりました', 'あげました'],
            correctAnswer: 'くださいました',
            explanation: 'Chủ ngữ 部長が là người trên làm giúp mình -> てくださいました.',
          },
        ],
      },
      {
        pattern: 'Vて いただけますか / Vて いただけませんか',
        meaningVi: 'Ngài có thể làm giúp tôi V được không ạ?',
        structure: '[Động từ thể て] + いただけますか / いただけませんか',
        explanation:
          'Dạng khả năng của いただきます, dùng để nhờ vả một cách kính trọng nhất với cấp trên hoặc người lạ.',
        examples: [
          { jp: 'すみませんが、もう少し大きい声で話していただけませんか。', vi: 'Xin lỗi, anh có thể nói to hơn một chút được không ạ?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nhờ giáo viên kiểm tra giúp phát âm: 発音を（　）いただけませんか。',
            options: ['聞いて', '聞いた', '聞く', '聞かれて'],
            correctAnswer: '聞いて',
            explanation: 'Cấu trúc nhờ vả dùng Vて + いただけませんか.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 42,
    slug: 'n4-bai-42',
    title: 'Bài 42: Mục đích ために & Công dụng のに',
    summary: 'Phân biệt mục đích ý chí Vる ために (N の ために) và mục đích công dụng Vる のに.',
    isPro: true,
    objectives: [
      'Diễn đạt mục đích rõ ràng bằng Vる ために / N の ために ("để / vì...")',
      'Diễn đạt công dụng, đánh giá mức độ tiện ích bằng Vる のに ("dùng để...")',
      'Phân biệt ために (ý chí chủ động) với ように (trạng thái khả năng ở Bài 36)',
    ],
    cultureTip: 'ために luôn dùng với động từ có ý chí chủ động (貯金する, 買う, 行く), còn ように dùng với động từ khả năng/phủ định.',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: 'どうしてそんなに貯金しているんですか。' }],
        romaji: 'Dou shite sonna ni chokin shite iru n desu ka?',
        meaningVi: 'Sao bạn tiết kiệm tiền nhiều thế?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '自分の店を持つために、お金を貯めています。' }],
        romaji: 'Jibun no mise o motsu tame ni, okane o tamete imasu.',
        meaningVi: 'Để mở cửa hàng của riêng mình, tôi đang tích góp tiền.',
      },
    ],
    vocabulary: [
      { word: '包みます', reading: 'つつみます', romaji: 'tsutsumimasu', sinoVi: 'BAO', meaningVi: 'Gói, bọc', exampleJp: 'プレゼントをきれいな紙で包みます。', exampleVi: 'Gói quà bằng giấy đẹp.' },
      { word: '沸かします', reading: 'わかします', romaji: 'wakashimasu', sinoVi: 'PHÍ', meaningVi: 'Đun sôi (nước)', exampleJp: 'お湯を沸かすのに使います。', exampleVi: 'Dùng để đun sôi nước.' },
      { word: '混ぜます', reading: 'まぜます', romaji: 'mazemasu', sinoVi: 'HỖN', meaningVi: 'Trộn lẫn', exampleJp: '材料をよく混ぜます。', exampleVi: 'Trộn đều nguyên liệu.' },
      { word: '計算します', reading: 'けいさんします', romaji: 'keisan shimasu', sinoVi: 'KẾ TOÁN', meaningVi: 'Tính toán', exampleJp: '計算するのにパソコンは便利です。', exampleVi: 'Máy tính tiện cho việc tính toán.' },
      { word: '厚い', reading: 'あつい', romaji: 'atsui', sinoVi: 'HẬU', meaningVi: 'Dày', exampleJp: '厚い辞書は持ちにくいです。', exampleVi: 'Từ điển dày khó mang theo.' },
      { word: '薄い', reading: 'うすい', romaji: 'usui', sinoVi: 'BẠC', meaningVi: 'Mỏng, nhạt', exampleJp: 'この紙は薄いです。', exampleVi: 'Tờ giấy này mỏng.' },
      { word: '弁護士', reading: 'べんごし', romaji: 'bengoshi', sinoVi: 'BIỆN HỘ SĨ', meaningVi: 'Luật sư', exampleJp: '弁護士になるために勉強しています。', exampleVi: 'Tôi đang học để trở thành luật sư.' },
      { word: '将来', reading: 'しょうらい', romaji: 'shourai', sinoVi: 'TƯƠNG LAI', meaningVi: 'Tương lai', exampleJp: '将来のために貯金します。', exampleVi: 'Tiết kiệm vì tương lai.' },
      { word: '平和', reading: 'へいわ', romaji: 'heiwa', sinoVi: 'BÌNH HÒA', meaningVi: 'Hòa bình', exampleJp: '世界平和のために働きます。', exampleVi: 'Làm việc vì hòa bình thế giới.' },
      { word: '健康', reading: 'けんこう', romaji: 'kenkou', sinoVi: 'KIỆN KHANG', meaningVi: 'Sức khỏe', exampleJp: '健康のために毎日歩いています。', exampleVi: 'Vì sức khỏe nên tôi đi bộ mỗi ngày.' },
    ],
    grammar: [
      {
        pattern: 'Vる ために / N の ために',
        meaningVi: 'Để làm V / Vì lợi ích của N',
        structure: '[Động từ thể từ điển Vる] + ために  |  [Danh từ] + の ために',
        explanation:
          'Diễn tả mục tiêu trực tiếp đòi hỏi sự nỗ lực ý chí của chủ ngữ (hai vế phải cùng chủ ngữ khi dùng với động từ), hoặc làm vì lợi ích của ai/điều gì (Nのために).',
        examples: [
          { jp: '日本へ留学するために、日本語を勉強しています。', vi: 'Để đi du học Nhật, tôi đang học tiếng Nhật.' },
          { jp: '家族のために一生懸命働きます。', vi: 'Tôi làm việc chăm chỉ vì gia đình.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 新しい車を（　）ために、貯金しています。',
            options: ['買う', '買って', '買った', '買える'],
            correctAnswer: '買う',
            explanation: 'Trước ために dùng động từ ý chí thể từ điển Vる -> 買うために.',
          },
        ],
      },
      {
        pattern: 'Vる のに [使います / 便利です / 時間がかかります]',
        meaningVi: 'Dùng để làm V / Tiện cho việc làm V / Tốn thời gian để làm V',
        structure: '[Động từ Vる] + のに + [Tính từ đánh giá / 使います / 必要です]',
        explanation:
          'Diễn đạt công dụng của một đồ vật hoặc nhận xét mức độ tiện lợi, cần thiết, chi phí cho một mục đích cụ thể.',
        examples: [
          { jp: 'このはさみは花を切るのに使います。', vi: 'Cái kéo này dùng để cắt hoa.' },
          { jp: 'ここは買い物をするのにとても便利です。', vi: 'Chỗ này rất tiện cho việc mua sắm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: このアプリは漢字を覚える（　）役に立ちます。',
            options: ['のに', 'ために', 'ように', 'ので'],
            correctAnswer: 'のに',
            explanation: 'Đánh giá sự có ích/tiện lợi cho việc gì dùng Vる + のに + 役に立ちます.',
          },
        ],
      },
      {
        pattern: 'Phân biệt ために vs ように',
        meaningVi: 'Mục đích có ý chí chủ động vs Mục đích khả năng / trạng thái',
        structure: 'V(ý chí) + ために  vs  V(khả năng / Vない) + ように',
        explanation:
          'Khi nói "để thi đỗ (合格する)" có thể dùng ために nếu nhấn mạnh hành động cố gắng, nhưng nếu là "để CÓ THỂ nói được (話せる)" hoặc "để KHÔNG quên (忘れない)" thì BẮT BUỘC dùng ように.',
        examples: [
          { jp: '速く走れるように練習します。', vi: 'Luyện tập để có thể chạy nhanh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn: 遅れない（　）、早く家を出ました。',
            options: ['ように', 'ために', 'のに', 'からに'],
            correctAnswer: 'ように',
            explanation: 'Động từ phủ định Vない (遅れない) luôn đi với ように.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 43,
    slug: 'n4-bai-43',
    title: 'Bài 43: Phỏng đoán trực quan そうです (Sắp/Trông có vẻ) & Vて きます',
    summary: 'Cấu trúc Vます そうです (sắp sửa), Aそうです (trông có vẻ) và đi làm rồi quay lại Vて きます.',
    isPro: true,
    objectives: [
      'Nói sự việc sắp sửa xảy ra ngay trước mắt bằng [V bỏ ます] + そうです',
      'Nhận xét vẻ bề ngoài của sự vật bằng [A-い bỏ い / A-な] + そうです',
      'Dùng Vて きます khi đi làm một việc gì đó rồi sẽ quay lại chỗ cũ',
    ],
    cultureTip: 'Tính từ いい chuyển sang そうです là よさそうです (trông có vẻ tốt), ない chuyển thành なさそうです.',
    dialogue: [
      {
        speaker: 'Lan',
        segments: [{ text: '空が暗くなりましたね。今にも雨が降りそうですよ。' }],
        romaji: 'Sora ga kuraku narimashita ne. Ima ni mo ame ga furi sou desu yo.',
        meaningVi: 'Bầu trời tối sầm lại rồi. Trông sắp mưa tới nơi rồi đấy.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ちょっとコンビニで傘を買ってきます。' }],
        romaji: 'Chotto konbini de kasa o katte kimasu.',
        meaningVi: 'Tôi chạy qua cửa hàng tiện lợi mua ô rồi quay lại ngay.',
      },
    ],
    vocabulary: [
      { word: '増えます', reading: 'ふえます', romaji: 'fuemasu', sinoVi: 'TĂNG', meaningVi: 'Tăng lên', exampleJp: 'これから車が増えそうです。', exampleVi: 'Có vẻ sắp đông xe lên rồi.' },
      { word: '減ります', reading: 'へります', romaji: 'herimasu', sinoVi: 'GIẢM', meaningVi: 'Giảm xuống', exampleJp: '人口が減りそうです。', exampleVi: 'Dân số có vẻ sẽ giảm.' },
      { word: '上がります', reading: 'あがります', romaji: 'agarimasu', sinoVi: 'THƯỢNG', meaningVi: 'Tăng lên (giá, nhiệt độ)', exampleJp: '物価が上がりそうです。', exampleVi: 'Vật giá có vẻ sắp tăng.' },
      { word: '下がります', reading: 'さがります', romaji: 'sagarimasu', sinoVi: 'HẠ', meaningVi: 'Giảm xuống, hạ xuống', exampleJp: '熱が下がりました。', exampleVi: 'Cơn sốt đã hạ.' },
      { word: '切れます', reading: 'きれます', romaji: 'kiremasu', sinoVi: 'THIẾT', meaningVi: 'Đứt, hết hạn', exampleJp: 'ボタンが取れそうです。', exampleVi: 'Cúc áo sắp đứt ra rồi.' },
      { word: '落ちます', reading: 'おちます', romaji: 'ochimasu', sinoVi: 'LẠC', meaningVi: 'Rơi xuống, rớt', exampleJp: '荷物が落ちそうです。', exampleVi: 'Hành lý sắp rơi rồi kìa.' },
      { word: '変', reading: 'へん', romaji: 'hen', sinoVi: 'BIẾN', meaningVi: 'Kỳ lạ, bất thường', exampleJp: '変な音がします。', exampleVi: 'Có tiếng động lạ.' },
      { word: '今にも', reading: 'いまにも', romaji: 'ima ni mo', sinoVi: 'KIM', meaningVi: 'Bất cứ lúc nào, sắp sửa ngay', exampleJp: '今にも泣きそうです。', exampleVi: 'Trông sắp khóc tới nơi rồi.' },
      { word: 'ガソリン', reading: 'がそりん', romaji: 'gasorin', sinoVi: '', meaningVi: 'Xăng dầu', exampleJp: 'ガソリンを入れてきます。', exampleVi: 'Tôi đi đổ xăng rồi quay lại.' },
      { word: 'バラ', reading: 'ばら', romaji: 'bara', sinoVi: '', meaningVi: 'Hoa hồng', exampleJp: 'きれいなバラが咲いています。', exampleVi: 'Hoa hồng đẹp đang nở.' },
    ],
    grammar: [
      {
        pattern: '[V bỏ ます] + そうです / [A-い bỏ い / A-な] + そうです',
        meaningVi: 'Sắp sửa V / Trông có vẻ A',
        structure: '[V bỏ ます] + そうです  |  [A-い bỏ い] + そうです  |  [A-な] + そうです',
        explanation:
          'Dựa vào quan sát trực quan bằng mắt để phỏng đoán sự việc sắp xảy ra ngay trước mắt (sắp rơi, sắp mưa) hoặc đánh giá tính chất qua vẻ ngoài (trông có vẻ ngon, trông có vẻ vui). Không dùng trực tiếp với danh từ.',
        examples: [
          { jp: 'このケーキはとてもおいしそうですね。', vi: 'Chiếc bánh này trông ngon quá nhỉ.' },
          { jp: '空が暗いから、雨が降りそうです。', vi: 'Trời tối sầm nên trông sắp mưa rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nhìn bề ngoài chiếc bánh và khen: このパンはおいし（　）ですね。',
            options: ['そう', 'よう', 'みたい', 'らしい'],
            correctAnswer: 'そう',
            explanation: 'Phỏng đoán trực quan qua vẻ ngoài: bỏ い của おいしい + そう -> おいしそう.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia そうです cho tính từ いい (trông có vẻ tốt):',
            options: ['よさそうです', 'いいそうです', 'いくそうです', 'よかったそうです'],
            correctAnswer: 'よさそうです',
            explanation: 'Ngoại lệ bắt buộc nhớ của N4: いい → よさそうです.',
          },
        ],
      },
      {
        pattern: 'Vて きます (Đi làm gì rồi quay lại)',
        meaningVi: 'Đi làm V một lát rồi quay lại ngay',
        structure: '[Động từ thể て] + きます / きました',
        explanation:
          'Diễn tả hành động người nói rời khỏi vị trí hiện tại để đi làm một việc gì đó (mua đồ, gọi điện, rửa tay) rồi quay trở về chỗ ban đầu.',
        examples: [
          { jp: 'ちょっとコーヒーを買ってきます。', vi: 'Tôi đi mua cà phê một chút rồi quay lại ngay.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Xin phép đi rửa tay rồi quay lại lớp: ちょっと手を洗って（　）。',
            options: ['きます', 'いきます', 'みます', 'しまいます'],
            correctAnswer: 'きます',
            explanation: 'Đi làm việc gì đó rồi quay về chỗ cũ dùng Vて きます.',
          },
        ],
      },
      {
        pattern: 'Bổ nghĩa danh từ với そうな N',
        meaningVi: 'Danh từ trông có vẻ...',
        structure: '[A-い bỏ い / V bỏ ます] + そうな + [Danh từ]',
        explanation:
          'Khi cụm そうです đứng trước bổ nghĩa cho danh từ, nó chia giống tính từ đuôi な (thêm な trước danh từ).',
        examples: [
          { jp: '優しそうな人ですね。', vi: 'Trông có vẻ là một người hiền lành nhỉ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng: おもしろ（　）映画ですね。',
            options: ['そうな', 'そうに', 'そうだ', 'そうの'],
            correctAnswer: 'そうな',
            explanation: 'Trước danh từ 映画 dùng そうな.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 44,
    slug: 'n4-bai-44',
    title: 'Bài 44: Quá mức すぎます & Dễ・Khó (やすい・にくい) & Quyết định にします',
    summary: 'Đuôi động từ/tính từ すぎます, tính chất やすい・にくい và chọn lựa Nにします.',
    isPro: true,
    objectives: [
      'Diễn tả mức độ quá đà bằng [V bỏ ます / A] + すぎます',
      'Nói việc gì dễ làm / khó làm bằng [V bỏ ます] + やすいです / にくいです',
      'Gọi món hoặc đưa ra lựa chọn quyết định bằng N に します / Aく・に します',
    ],
    cultureTip: 'Khi gọi món ở nhà hàng Nhật, người Nhật thường nói コーヒーにします (Tôi chọn cà phê).',
    dialogue: [
      {
        speaker: 'Nhân viên',
        segments: [{ text: 'ご注文は何になさいますか。' }],
        romaji: 'Gochuumon wa nani ni nasaimasu ka?',
        meaningVi: 'Quý khách muốn gọi món gì ạ?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'わたしは温かい紅茶にします。' }],
        romaji: 'Watashi wa atatakai koucha ni shimasu.',
        meaningVi: 'Tôi chọn hồng trà nóng ạ.',
      },
    ],
    vocabulary: [
      { word: '泣きます', reading: 'なきます', romaji: 'nakimasu', sinoVi: 'KHẤP', meaningVi: 'Khóc', exampleJp: '感動して泣きすぎました。', exampleVi: 'Cảm động quá nên khóc hơi nhiều.' },
      { word: '笑います', reading: 'わらいます', romaji: 'waraimasu', sinoVi: 'TIẾU', meaningVi: 'Cười', exampleJp: '笑いすぎてお腹が痛いです。', exampleVi: 'Cười nhiều quá đau cả bụng.' },
      { word: '乾きます', reading: 'かわきます', romaji: 'kawakimasu', sinoVi: 'CÀN', meaningVi: 'Khô (quần áo)', exampleJp: 'このシャツは乾きやすいです。', exampleVi: 'Áo này rất dễ khô.' },
      { word: '濡れます', reading: 'ぬれます', romaji: 'nuremasu', sinoVi: 'NHU', meaningVi: 'Bị ướt', exampleJp: '雨に濡れてしまいました。', exampleVi: 'Bị mưa làm ướt mất rồi.' },
      { word: '滑ります', reading: 'すべります', romaji: 'suberimasu', sinoVi: 'HOẠT', meaningVi: 'Trơn trượt', exampleJp: '雨の日は滑りやすいです。', exampleVi: 'Ngày mưa đường dễ trơn trượt.' },
      { word: '調節します', reading: 'ちょうせつします', romaji: 'chousetsu shimasu', sinoVi: 'ĐIỀU TIẾT', meaningVi: 'Điều chỉnh', exampleJp: '部屋を涼しくします。', exampleVi: 'Làm cho phòng mát hơn.' },
      { word: '安全', reading: 'あんぜん', romaji: 'anzen', sinoVi: 'AN TOÀN', meaningVi: 'An toàn', exampleJp: 'この町は安全で住みやすいです。', exampleVi: 'Thị trấn này an toàn và dễ sống.' },
      { word: '丁寧', reading: 'ていねい', romaji: 'teinei', sinoVi: 'ĐINH NINH', meaningVi: 'Lịch sự, cẩn thận', exampleJp: '店員の説明がわかりやすかったです。', exampleVi: 'Giải thích của nhân viên rất dễ hiểu.' },
      { word: '濃い', reading: 'こい', romaji: 'koi', sinoVi: 'NỒNG', meaningVi: 'Đậm, đặc', exampleJp: 'このお茶は濃すぎます。', exampleVi: 'Trà này đặc quá.' },
      { word: '倍', reading: 'ばい', romaji: 'bai', sinoVi: 'BỘI', meaningVi: 'Gấp đôi, lần', exampleJp: '値段が二倍になりました。', exampleVi: 'Giá tăng gấp đôi.' },
    ],
    grammar: [
      {
        pattern: '[V bỏ ます / A-い bỏ い / A-な] + すぎます',
        meaningVi: 'Quá ... (vượt mức bình thường)',
        structure: '[V bỏ ます] + すぎます | [A-い bỏ い] + すぎます | [A-な] + すぎます',
        explanation:
          'Diễn tả hành động hay tính chất vượt quá mức cho phép, thường mang sắc thái tiêu cực (ăn quá nhiều, đắt quá, phức tạp quá). Động từ すぎます chia như động từ nhóm 2.',
        examples: [
          { jp: '昨日お酒を飲みすぎました。', vi: 'Hôm qua tôi đã uống quá nhiều rượu.' },
          { jp: 'この問題は難しすぎます。', vi: 'Câu hỏi này khó quá mức.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Phòng này nhỏ quá": この部屋は（　）。',
            options: ['狭すぎます', '狭いすぎます', '狭くすぎます', '狭なすぎます'],
            correctAnswer: '狭すぎます',
            explanation: 'Tính từ 狭い bỏ い thêm すぎます -> 狭すぎます.',
          },
        ],
      },
      {
        pattern: '[V bỏ ます] + やすいです / にくいです',
        meaningVi: 'Dễ làm V / Khó làm V',
        structure: '[V bỏ ます] + やすいです (dễ) / にくいです (khó)',
        explanation:
          'Miêu tả tính chất của sự vật/người khiến hành động dễ hoặc khó thực hiện (dễ hiểu, khó viết, dễ vỡ, dễ sống). Kết hợp xong sẽ trở thành tính từ đuôi い.',
        examples: [
          { jp: '先生の日本語はとてもわかりやすいです。', vi: 'Tiếng Nhật của thầy rất dễ hiểu.' },
          { jp: 'この漢字は書きにくいです。', vi: 'Chữ Kanji này khó viết.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói "Cốc thủy tinh dễ vỡ": ガラスのコップは（　）。',
            options: ['割れやすいです', '割れますやすい', '割れてやすい', '割れにくいです'],
            correctAnswer: '割れやすいです',
            explanation: '割れます bỏ ます + やすいです -> 割れやすいです.',
          },
        ],
      },
      {
        pattern: 'N に します / A-く(に) します',
        meaningVi: 'Chọn quyết định N / Làm cho trở nên A',
        structure: '[Danh từ] + に します  |  [A-い bỏ い] + く します  |  [A-な / N] + に します',
        explanation:
          'Nにします dùng khi gọi món, chọn lựa mua sắm hoặc chốt lịch họp. Còn Aく/に します là tác động chủ ý làm cho đối tượng thay đổi (khác với なります tự nhiên).',
        examples: [
          { jp: '飲み物はオレンジジュースにします。', vi: 'Đồ uống tôi chọn nước cam.' },
          { jp: 'テレビの音を小さくします。', vi: 'Tôi vặn nhỏ tiếng tivi xuống.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn món trong nhà hàng: わたしは天ぷら定食（　）。',
            options: ['にします', 'になります', 'をなります', 'がします'],
            correctAnswer: 'にします',
            explanation: 'Quyết định lựa chọn món ăn/đồ vật dùng Nにします.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 45,
    slug: 'n4-bai-45',
    title: 'Bài 45: Trong trường hợp 場合は & Mặc dù のに',
    summary: 'Giả định tình huống cụ thể bằng 場合は và diễn tả sự trái ngược bất ngờ bằng のに.',
    isPro: true,
    objectives: [
      'Nêu cách xử lý khi gặp tình huống phát sinh bằng 場合は',
      'Diễn tả sự bất ngờ, trách móc, tiếc nuối "thế mà / mặc dù" với のに',
      'Phân biệt のに với ても và ですが',
    ],
    cultureTip: 'のに luôn mang cảm xúc bất mãn, ngạc nhiên hoặc thất vọng của người nói (khác với が/けれども trung tính).',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '毎日練習したのに、まだ上手になりません。' }],
        romaji: 'Mainichi renshuu shita noni, mada jouzu ni narimasen.',
        meaningVi: 'Mặc dù ngày nào cũng luyện tập thế mà vẫn chưa giỏi lên.',
      },
      {
        speaker: 'Tanaka',
        segments: [{ text: 'わからない場合は、いつでも聞いてくださいね。' }],
        romaji: 'Wakaranai baai wa, itsudemo kiite kudasai ne.',
        meaningVi: 'Trong trường hợp không hiểu thì cứ hỏi bất cứ lúc nào nhé.',
      },
    ],
    vocabulary: [
      { word: '謝ります', reading: 'あやまります', romaji: 'ayamarimasu', sinoVi: 'TẠ', meaningVi: 'Xin lỗi', exampleJp: '間違えた場合はすぐ謝ります。', exampleVi: 'Trường hợp làm sai thì xin lỗi ngay.' },
      { word: '信じます', reading: 'しんじます', romaji: 'shinjimasu', sinoVi: 'TÍN', meaningVi: 'Tin tưởng', exampleJp: '約束したのに信じてくれません。', exampleVi: 'Đã hứa rồi thế mà không tin.' },
      { word: 'キャンセルします', reading: 'きゃんせるします', romaji: 'kyanseru shimasu', sinoVi: '', meaningVi: 'Hủy bỏ', exampleJp: 'キャンセルする場合は連絡してください。', exampleVi: 'Trường hợp hủy hãy liên lạc.' },
      { word: '間に合います', reading: 'まにあいます', romaji: 'maniaimasu', sinoVi: 'GIAN HỢP', meaningVi: 'Kịp', exampleJp: '走ったのに間に合いませんでした。', exampleVi: 'Chạy rồi thế mà vẫn không kịp.' },
      { word: '領収書', reading: 'りょうしゅうしょ', romaji: 'ryoushuusho', sinoVi: 'LĨNH THU THƯ', meaningVi: 'Biên lai, hóa đơn', exampleJp: '領収書が必要な場合は言ってください。', exampleVi: 'Trường hợp cần hóa đơn hãy báo nhé.' },
      { word: 'パスポート', reading: 'ぱすぽーと', romaji: 'pasupooto', sinoVi: '', meaningVi: 'Hộ chiếu', exampleJp: 'パスポートをなくした場合は大使館へ行きます。', exampleVi: 'Trường hợp mất hộ chiếu thì đến đại sứ quán.' },
      { word: '火事', reading: 'かじ', romaji: 'kaji', sinoVi: 'HỎA SỰ', meaningVi: 'Hỏa hoạn', exampleJp: '火事の場合はエレベーターを使わないでください。', exampleVi: 'Trong trường hợp hỏa hoạn đừng dùng thang máy.' },
      { word: '地震', reading: 'じしん', romaji: 'jishin', sinoVi: 'ĐỊA CHẤN', meaningVi: 'Động đất', exampleJp: '地震のときは机の下に入ります。', exampleVi: 'Khi động đất thì chui xuống gầm bàn.' },
      { word: '一生懸命', reading: 'いっしょうけんめい', romaji: 'isshoukenmei', sinoVi: 'NHẤT SINH HUYỀN MỆNH', meaningVi: 'Hết sức, chăm chỉ hết mình', exampleJp: '一生懸命勉強したのに落ちました。', exampleVi: 'Học hết mình thế mà vẫn trượt.' },
      { word: '故障', reading: 'こしょう', romaji: 'koshou', sinoVi: 'CỐ CHƯỚNG', meaningVi: 'Hỏng hóc', exampleJp: '故障の場合はこちらへお電話ください。', exampleVi: 'Nếu hỏng hóc vui lòng gọi số này.' },
    ],
    grammar: [
      {
        pattern: '[Vる / Vない / Vた / A-な(な) / N(の)] + 場合は',
        meaningVi: 'Trong trường hợp ... thì ...',
        structure: '[Mệnh đề bổ nghĩa] + 場合は (に)、[Cách xử lý]',
        explanation:
          'Dùng trong quy định, hướng dẫn khẩn cấp hoặc điều kiện giả định trang trọng ("trong trường hợp xảy ra sự cố...", "trường hợp đến trễ..."). Danh từ nối bằng の, tính từ な giữ な.',
        examples: [
          { jp: '会議に遅れる場合は、連絡してください。', vi: 'Trường hợp đến họp muộn hãy liên lạc nhé.' },
          { jp: '雨の場合は、運動会は中止です。', vi: 'Trong trường hợp trời mưa, đại hội thể thao sẽ hủy.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng: 都合が悪い（　）、メールでお知らせください。',
            options: ['場合は', 'のに', 'ために', 'からには'],
            correctAnswer: '場合は',
            explanation: 'Nêu tình huống giả định để đưa phương án xử lý dùng 場合は.',
          },
        ],
      },
      {
        pattern: '[Thể thông thường] + のに、...',
        meaningVi: 'Mặc dù ... thế mà lại ...',
        structure: '[V / A-い] + のに  |  [A-な / N] + な + のに',
        explanation:
          'Nối hai vế trái ngược với kỳ vọng thông thường, bộc lộ sự ngạc nhiên, tiếc nuối hoặc trách móc của người nói. Danh từ và tính từ な phải thêm な trước のに. KHÔNG dùng câu mệnh lệnh, ý chí ở vế sau.',
        examples: [
          { jp: '約束したのに、彼は来ませんでした。', vi: 'Đã hẹn rồi thế mà anh ấy lại không đến.' },
          { jp: '日曜日なのに、仕事をしなければなりません。', vi: 'Mặc dù là Chủ nhật thế mà vẫn phải làm việc.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: この店は安い（　）、あまり人が来ません。',
            options: ['のに', 'なので', 'ために', 'ばあいは'],
            correctAnswer: 'のに',
            explanation: 'Vế sau trái với kỳ vọng ("rẻ thế mà ít khách") dùng のに.',
          },
        ],
      },
      {
        pattern: 'Phân biệt ～のに (Mặc dù - Bài 45) vs ～のに (Mục đích - Bài 42) vs ～ので (Vì - Bài 39)',
        meaningVi: 'Phân biệt 2 cách dùng của のに và liên từ ので',
        structure: 'V1る のに [Nhận xét tiện ích] (Bài 42)  vs  [Mệnh đề] のに [Trái ngược] (Bài 45)',
        explanation:
          'Để không nhầm giữa Bài 42 và Bài 45: nếu vế sau là "cần, tiện, mất thời gian, dùng để..." thì のに là "để làm V1". Nếu hai vế đối lập gây hụt hẫng thì のに là "thế mà".',
        examples: [
          { jp: '薬を飲んだのに、熱が下がりません。', vi: 'Uống thuốc rồi thế mà vẫn không hạ sốt.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn nghĩa đúng cho のに trong "目覚まし時計をかけたのに、起きられませんでした":',
            options: ['Mặc dù ... thế mà', 'Để mà', 'Vì ... nên', 'Trong trường hợp'],
            correctAnswer: 'Mặc dù ... thế mà',
            explanation: 'Đặt báo thức rồi nhưng không dậy được -> trái kỳ vọng -> "Mặc dù... thế mà".',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 46,
    slug: 'n4-bai-46',
    title: 'Bài 46: Đúng lúc ところです & Vừa mới ばかりです & Chắc chắn はずです',
    summary: 'Phân biệt 3 thì của ところです (sắp/đang/vừa xong), ばかりです và suy luận logic はずです.',
    isPro: true,
    objectives: [
      'Diễn tả thời điểm hành động cực chính xác với Vる / Vている / Vた + ところです',
      'Phân biệt Vた ところです (vừa tức thì) và Vた ばかりです (vừa mới theo cảm giác)',
      'Diễn đạt suy luận chắc chắn có cơ sở logic bằng はずです',
    ],
    cultureTip: 'Chỉ dùng Vた ところです khi việc vừa kết thúc được vài giây/vài phút; còn việc xảy ra vài tuần trước nhưng cảm thấy mới thì dùng Vた ばかりです.',
    dialogue: [
      {
        speaker: 'Tanaka',
        segments: [{ text: 'バスはもう行きましたか。' }],
        romaji: 'Basu wa mou ikimashita ka?',
        meaningVi: 'Xe buýt đi mất rồi à?',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'ええ、今出たところです。次のバスはすぐ来るはずです。' }],
        romaji: 'Ee, ima deta tokoro desu. Tsugi no basu wa sugu kuru hazu desu.',
        meaningVi: 'Ừ, vừa mới chạy khỏi bến tức thì xong. Chuyến sau chắc chắn sắp tới rồi.',
      },
    ],
    vocabulary: [
      { word: '焼きます', reading: 'やきます', romaji: 'yakimasu', sinoVi: 'THIÊU', meaningVi: 'Nướng', exampleJp: '今パンが焼けたところです。', exampleVi: 'Bánh mì vừa mới nướng xong tức thì.' },
      { word: '渡します', reading: 'わたします', romaji: 'watashimasu', sinoVi: 'ĐỘ', meaningVi: 'Trao, đưa tận tay', exampleJp: '先生にレポートを渡したところです。', exampleVi: 'Tôi vừa nộp báo cáo cho thầy xong.' },
      { word: '帰ってきます', reading: 'かえってきます', romaji: 'kaette kimasu', sinoVi: 'QUY LAI', meaningVi: 'Trở về', exampleJp: '日本から帰ってきたばかりです。', exampleVi: 'Tôi vừa mới từ Nhật trở về.' },
      { word: '出ます', reading: 'でます', romaji: 'demasu', sinoVi: 'XUẤT', meaningVi: 'Khởi hành, rời đi', exampleJp: '電車は今出たところです。', exampleVi: 'Tàu vừa mới chạy khỏi ga.' },
      { word: '届きます', reading: 'とどきます', romaji: 'todokimasu', sinoVi: 'GIỚI', meaningVi: 'Đến nơi (bưu kiện)', exampleJp: '荷物はお昼ごろ届くはずです。', exampleVi: 'Bưu kiện chắc chắn tầm trưa sẽ tới.' },
      { word: '入学します', reading: 'にゅうがくします', romaji: 'nyuugaku shimasu', sinoVi: 'NHẬP HỌC', meaningVi: 'Nhập học', exampleJp: '先月大学に入学したばかりです。', exampleVi: 'Tôi vừa mới nhập học tháng trước.' },
      { word: '卒業します', reading: 'そつぎょうします', romaji: 'sotsugyou shimasu', sinoVi: 'TỐT NGHIỆP', meaningVi: 'Tốt nghiệp', exampleJp: '来年卒業するはずです。', exampleVi: 'Chắc chắn năm sau sẽ tốt nghiệp.' },
      { word: '留守', reading: 'るす', romaji: 'rusu', sinoVi: 'LƯU THỦ', meaningVi: 'Vắng nhà', exampleJp: '今日は日曜日ですから、留守のはずがありません。', exampleVi: 'Hôm nay Chủ nhật nên không thể nào vắng nhà được.' },
      { word: '宅配便', reading: 'たくはいびん', romaji: 'takuhaibin', sinoVi: 'TRẠCH PHỐI TIỆN', meaningVi: 'Chuyển phát nhanh tận nhà', exampleJp: '宅配便が来たところです。', exampleVi: 'Nhân viên giao hàng vừa tới.' },
      { word: '原因', reading: 'げんいん', romaji: 'genin', sinoVi: 'NGUYÊN NHÂN', meaningVi: 'Nguyên nhân', exampleJp: '原因を調べているところです。', exampleVi: 'Đang đúng lúc điều tra nguyên nhân.' },
    ],
    grammar: [
      {
        pattern: 'Vる / Vている / Vた + ところです',
        meaningVi: 'Sắp sửa làm / Đang đúng lúc làm / Vừa mới làm xong tức thì',
        structure: 'これから Vる ところです | 今 Vている ところです | たった今 Vた ところです',
        explanation:
          'Nhấn mạnh điểm thời gian chính xác của hành động: Vる ところです (chuẩn bị bắt đầu ngay bây giờ), Vている ところです (đang làm giữa chừng), Vた ところです (vừa mới kết thúc tức thì).',
        examples: [
          { jp: 'これから昼ごはんを食べるところです。', vi: 'Bây giờ tôi chuẩn bị ăn trưa đây.' },
          { jp: '今、資料をコピーしているところです。', vi: 'Hiện tôi đang photo tài liệu.' },
          { jp: 'たった今、駅に着いたところです。', vi: 'Tôi vừa mới đến ga xong.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Đáp lại "Khi nào bạn ăn cơm? — Bây giờ tôi đang chuẩn bị ăn đây": これから（　）ところです。',
            options: ['食べる', '食べている', '食べた', '食べない'],
            correctAnswer: '食べる',
            explanation: 'Chuẩn bị làm ngay bây giờ đi với これから dùng Vる + ところです.',
          },
        ],
      },
      {
        pattern: 'Vた ばかりです',
        meaningVi: 'Vừa mới V xong (theo cảm nhận của người nói)',
        structure: '[Động từ thể た] + ばかりです',
        explanation:
          'Diễn tả thời gian mới xảy ra không lâu theo cảm nhận chủ quan (có thể là vài ngày, vài tuần hoặc vài tháng trước như "vừa mới vào công ty tháng trước", "vừa tốt nghiệp năm nay").',
        examples: [
          { jp: '先月この会社に入ったばかりです。', vi: 'Tôi vừa mới vào công ty này tháng trước.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng cho mốc 2 tuần trước: 二週間前に日本へ来た（　）。',
            options: ['ばかりです', 'ところです', 'はずです', 'そうです'],
            correctAnswer: 'ばかりです',
            explanation: 'Khoảng thời gian vài tuần/tháng trước chỉ dùng Vた ばかりです (không dùng ところです).',
          },
        ],
      },
      {
        pattern: '[Thể thông thường] + はずです / はずがありません',
        meaningVi: 'Chắc chắn là... / Không đời nào lại...',
        structure: '[V / A-い] + はずです | [A-な + な / N + の] + はずです',
        explanation:
          'Suy luận logic dựa trên căn cứ, bằng chứng hoặc lịch trình rõ ràng ("vì đã gửi từ tuần trước nên hôm nay chắc chắn phải tới"). Phủ định hoàn toàn dùng はずがありません.',
        examples: [
          { jp: '田中さんは日本語がペラペラだから、この漢字も読めるはずです。', vi: 'Anh Tanaka nói tiếng Nhật lưu loát nên chữ Kanji này chắc chắn đọc được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng: 今日は日曜日ですから、銀行は休み（　）はずです。',
            options: ['の', 'な', 'だ', 'で'],
            correctAnswer: 'の',
            explanation: 'Danh từ 休み đứng trước はずです nối bằng trợ từ の.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 47,
    slug: 'n4-bai-47',
    title: 'Bài 47: Nghe nói そうです & Có vẻ như ようです',
    summary: 'Phân biệt truyền đạt thông tin そうです (nghe nói) và suy đoán chủ quan ようです (dường như).',
    isPro: true,
    objectives: [
      'Truyền đạt lại thông tin nghe được từ nguồn khác bằng [Thể thông thường] + そうです',
      'Suy đoán dựa trên cảm giác/dấu hiệu bằng [Mệnh đề] + ようです',
      'Phân biệt 2 mẫu そうです ở Bài 43 (vẻ ngoài) và Bài 47 (nghe nói)',
    ],
    cultureTip: 'そうです (nghe nói) giữ nguyên thể thông thường đầy đủ kể cả だ (例: 休みだそうです).',
    dialogue: [
      {
        speaker: 'Kenji',
        segments: [{ text: 'ニュースによると、明日は台風が来るそうですよ。' }],
        romaji: 'Nyuusu ni yoru to, ashita wa taifuu ga kuru sou desu yo.',
        meaningVi: 'Theo tin tức thì nghe nói ngày mai bão sẽ đến đấy.',
      },
      {
        speaker: 'Minh Anh',
        segments: [{ text: '外が賑やかですね。誰か来たようです。' }],
        romaji: 'Soto ga nigiyaka desu ne. Dareka kita you desu.',
        meaningVi: 'Bên ngoài ồn ào nhỉ. Hình như có ai đó vừa đến thì phải.',
      },
    ],
    vocabulary: [
      { word: '集まります', reading: 'あつまります', romaji: 'atsumarimasu', sinoVi: 'TẬP', meaningVi: 'Tập hợp, tụ tập', exampleJp: '駅前に人がたくさん集まっているようです。', exampleVi: 'Hình như trước ga có nhiều người đang tụ tập.' },
      { word: '別れます', reading: 'わかれます', romaji: 'wakaremasu', sinoVi: 'BIỆT', meaningVi: 'Chia tay, tách ra', exampleJp: '二人は別れたそうです。', exampleVi: 'Nghe nói hai người đó chia tay rồi.' },
      { word: '長生きします', reading: 'ながいきします', romaji: 'nagaiki shimasu', sinoVi: 'TRƯỜNG SINH', meaningVi: 'Sống lâu, trường thọ', exampleJp: 'よく笑う人は長生きするそうです。', exampleVi: 'Nghe nói người hay cười sẽ sống thọ.' },
      { word: '音がします', reading: 'おとがします', romaji: 'oto ga shimasu', sinoVi: 'ÂM', meaningVi: 'Có âm thanh phát ra', exampleJp: '外で変な音がします。', exampleVi: 'Ngoài kia có tiếng động lạ.' },
      { word: '味がします', reading: 'あじがします', romaji: 'aji ga shimasu', sinoVi: 'VỊ', meaningVi: 'Có vị', exampleJp: '少し甘い味がします。', exampleVi: 'Có vị hơi ngọt.' },
      { word: 'においがします', reading: 'においがします', romaji: 'nioi ga shimasu', sinoVi: '', meaningVi: 'Có mùi', exampleJp: 'いいにおいがしますね。', exampleVi: 'Có mùi thơm quá nhỉ.' },
      { word: '天気予報', reading: 'てんきよほう', romaji: 'tenkiyohou', sinoVi: 'THIÊN KHÍ DỰ BÁO', meaningVi: 'Dự báo thời tiết', exampleJp: '天気予報によると、午後晴れるそうです。', exampleVi: 'Theo dự báo thời tiết, nghe nói chiều trời nắng.' },
      { word: '厳しい', reading: 'きびしい', romaji: 'kibishii', sinoVi: 'NGHIÊM', meaningVi: 'Nghiêm khắc, khắc nghiệt', exampleJp: 'あの先生は厳しいそうです。', exampleVi: 'Nghe nói thầy giáo kia nghiêm khắc lắm.' },
      { word: 'ひどい', reading: 'ひどい', romaji: 'hidoi', sinoVi: '', meaningVi: 'Tồi tệ, kinh khủng', exampleJp: 'ひどい事故があったようです。', exampleVi: 'Hình như đã có một vụ tai nạn nghiêm trọng.' },
      { word: 'どうも', reading: 'どうも', romaji: 'doumo', sinoVi: '', meaningVi: 'Hình như là, không hiểu sao', exampleJp: 'どうも風邪を引いたようです。', exampleVi: 'Hình như tôi bị cảm rồi thì phải.' },
    ],
    grammar: [
      {
        pattern: '[Nguồn tin] によると、[Thể thông thường] + そうです',
        meaningVi: 'Theo [nguồn tin], nghe nói rằng...',
        structure: '[Danh từ nguồn tin] によると、[V / A-い / A-な だ / N だ] + そうです',
        explanation:
          'Truyền đạt lại thông tin đọc được từ báo chí, tivi hoặc nghe từ người khác kể lại. KHÁC HẲN Bài 43: trước そうです (nghe nói) dùng nguyên vẹn thể thông thường (có cả だ: 美味しいです → 美味しいそうです, 休みだ → 休みだそうです).',
        examples: [
          { jp: '田中さんの話によると、あの店は安いそうです。', vi: 'Theo lời anh Tanaka thì nghe nói quán kia rẻ lắm.' },
          { jp: '来週の月曜日は休みだそうです。', vi: 'Nghe nói thứ Hai tuần sau được nghỉ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển sang dạng "Nghe nói mai mưa": 天気予報によると、明日は雨（　）そうです。',
            options: ['だ', 'な', 'の', 'で'],
            correctAnswer: 'だ',
            explanation: 'Nghe nói (truyền đạt) giữ nguyên thể thông thường kể cả だ -> 雨だそうです.',
          },
        ],
      },
      {
        pattern: '[Thể thông thường] + ようです',
        meaningVi: 'Hình như / Dường như là...',
        structure: '[V / A-い] + ようです | [A-な な / N の] + ようです',
        explanation:
          'Phỏng đoán mang tính chủ quan của người nói dựa trên các dấu hiệu giác quan quan sát được xung quanh (nghe tiếng, ngửi mùi, nhìn hành động). Thường đi kèm phó từ どうも.',
        examples: [
          { jp: '玄関に靴があるから、誰か帰ってきたようです。', vi: 'Vì có giày ở cửa nên hình như có ai về rồi.' },
          { jp: '隣の部屋は留守のようです。', vi: 'Phòng bên cạnh dường như đi vắng rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng: 外は風が強い（　）。',
            options: ['ようです', 'だようです', 'なようです', 'のようです'],
            correctAnswer: 'ようです',
            explanation: 'Tính từ đuôi い gắn trực tiếp với ようです -> 強いようです.',
          },
        ],
      },
      {
        pattern: '音がします / においがします / 味がします',
        meaningVi: 'Cảm nhận thấy tiếng / mùi / vị',
        structure: '[Từ mô tả] + 音 / 声 / におい / 味 + が します',
        explanation:
          'Dùng động từ します với trợ từ が để diễn tả cảm giác giác quan (nghe thấy tiếng, ngửi thấy mùi, nếm thấy vị).',
        examples: [
          { jp: '台所からおいしいにおいがします。', vi: 'Từ bếp tỏa ra mùi thơm ngon.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền động từ đúng: このスープは変な味が（　）。',
            options: ['します', 'あります', 'います', 'なります'],
            correctAnswer: 'します',
            explanation: 'Cảm nhận mùi vị, âm thanh dùng 味がします.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 48,
    slug: 'n4-bai-48',
    title: 'Bài 48: Thể sai khiến (使役形) & Xin phép させていただけませんか',
    summary: 'Quy tắc chia thể sai khiến (〜させる / 〜あせる) và mẫu xin phép cực kỳ lịch sự trong công sở.',
    isPro: true,
    objectives: [
      'Chia thành thạo động từ 3 nhóm sang thể sai khiến',
      'Phân biệt trợ từ を (với tự động từ) và に (với ngoại động từ) trong câu sai khiến',
      'Xin phép lịch sự bằng [Thể sai khiến thể て] + いただけませんか',
    ],
    cultureTip: 'Câu xin phép 休ませていただけませんか ("Cho phép tôi nghỉ được không ạ?") rất chuẩn mực khi xin nghỉ phép với sếp Nhật.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: '部長、明日一日休ませていただけませんか。' }],
        romaji: 'Buchou, ashita ichinichi yasumasete itadakemasen ka?',
        meaningVi: 'Trưởng phòng ơi, ngày mai cho phép tôi nghỉ 1 ngày được không ạ?',
      },
      {
        speaker: 'Trưởng phòng',
        segments: [{ text: 'いいですよ。ゆっくり休んでください。' }],
        romaji: 'Ii desu yo. Yukkuri yasunde kudasai.',
        meaningVi: 'Được chứ. Hãy nghỉ ngơi cho thoải mái nhé.',
      },
    ],
    vocabulary: [
      { word: 'おろします', reading: 'おろします', romaji: 'oroshimasu', sinoVi: 'HẠ', meaningVi: 'Cho xuống (khách xuống xe)', exampleJp: '駅の前でおろしてください。', exampleVi: 'Cho tôi xuống trước nhà ga.' },
      { word: '届けます', reading: 'とどけます', romaji: 'todokemasu', sinoVi: 'GIỚI', meaningVi: 'Giao tới, nộp tới', exampleJp: '新入社員に書類を届けさせます。', exampleVi: 'Bảo nhân viên mới đi giao tài liệu.' },
      { word: '世話をします', reading: 'せわをします', romaji: 'sewa o shimasu', sinoVi: 'THẾ THOẠI', meaningVi: 'Chăm sóc', exampleJp: '子どもに犬の世話をさせます。', exampleVi: 'Cho con chăm sóc chú chó.' },
      { word: '記録します', reading: 'きろくします', romaji: 'kiroku shimasu', sinoVi: 'KÝ LỤC', meaningVi: 'Ghi chép, lưu lại', exampleJp: '会議の内容を記録させます。', exampleVi: 'Giao việc ghi chép nội dung cuộc họp.' },
      { word: '自由', reading: 'じゆう', romaji: 'jiyuu', sinoVi: 'TỰ DO', meaningVi: 'Tự do', exampleJp: '子どもに自由に選ばせます。', exampleVi: 'Để cho trẻ tự do lựa chọn.' },
      { word: '塾', reading: 'じゅく', romaji: 'juku', sinoVi: 'THỤC', meaningVi: 'Lớp học thêm', exampleJp: '親は子どもを塾に通わせます。', exampleVi: 'Bố mẹ cho con đi học thêm.' },
      { word: '生徒', reading: 'せいと', romaji: 'seito', sinoVi: 'SINH ĐỒ', meaningVi: 'Học sinh', exampleJp: '先生は生徒に発表させました。', exampleVi: 'Thầy cho học sinh thuyết trình.' },
      { word: '部長', reading: 'ぶちょう', romaji: 'buchou', sinoVi: 'BỘ TRƯỞNG', meaningVi: 'Trưởng phòng / Trưởng bộ phận', exampleJp: '部長に許可をいただきました。', exampleVi: 'Tôi đã xin phép trưởng phòng.' },
      { word: '出張', reading: 'しゅっちょう', romaji: 'shucchou', sinoVi: 'XUẤT TRƯƠNG', meaningVi: 'Đi công tác', exampleJp: 'わたしを出張させてください。', exampleVi: 'Xin hãy cho tôi đi công tác.' },
      { word: '楽しみ', reading: 'たのしみ', romaji: 'tanoshimi', sinoVi: 'LẠC', meaningVi: 'Niềm vui, háo hức mong đợi', exampleJp: '旅行を楽しみにしています。', exampleVi: 'Tôi rất mong chờ chuyến du lịch.' },
    ],
    grammar: [
      {
        pattern: 'Thể sai khiến (使役形): Bắt / Cho phép ai làm V',
        meaningVi: 'Bắt ai làm / Cho phép ai làm V',
        structure: 'N1: cột あ + せる (い→わ) | N2: bỏ る + させる | する→させる | 来る→来させる',
        explanation:
          'Thể hiện người có quyền (bố mẹ, sếp, thầy cô) yêu cầu hoặc cho phép người dưới làm gì. Khi động từ gốc là Tự động từ (đi, cười, nghỉ) -> người bị sai khiến dùng を; khi là Ngoại động từ (ăn cơm, đọc sách - đã có を) -> người bị sai khiến dùng に.',
        examples: [
          { jp: '母は子どもに野菜を食べさせました。', vi: 'Mẹ bắt con ăn rau.' },
          { jp: '先生は生徒を早く帰らせました。', vi: 'Thầy giáo cho phép học sinh về sớm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia thể sai khiến lịch sự của 行く (cho đi): 娘を一人で東京へ（　）。',
            options: ['行かせました', '行かれました', '行けました', '行きさせました'],
            correctAnswer: '行かせました',
            explanation: '行く (nhóm 1) -> cột あ là か + せる -> 行かせる -> 行かせました.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng cho người thực hiện: 部長はミラーさん（　）資料を作らせました。',
            options: ['に', 'を', 'が', 'で'],
            correctAnswer: 'に',
            explanation: '作ります là ngoại động từ đã có 資料を nên người làm dùng に.',
          },
        ],
      },
      {
        pattern: 'V(sai khiến thể て) + いただけませんか / ください',
        meaningVi: 'Xin hãy cho phép tôi làm V được không ạ?',
        structure: '[V sai khiến thể て] + いただけませんか / ください',
        explanation:
          'Ứng dụng cực kỳ thực tế khi xin phép cấp trên cho bản thân làm việc gì (xin phép nghỉ, xin phép phát biểu, xin phép về sớm).',
        examples: [
          { jp: '少し考えさせていただけませんか。', vi: 'Cho phép tôi suy nghĩ thêm một chút được không ạ?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Xin phép "Cho tôi làm thử công việc đó": わたしにその仕事を（　）ください。',
            options: ['やらせて', 'やられて', 'やって', 'やれて'],
            correctAnswer: 'やらせて',
            explanation: 'やる -> sai khiến やらせる -> やらせて + ください.',
          },
        ],
      },
      {
        pattern: '～を 楽しみにしています',
        meaningVi: 'Đang rất mong chờ / háo hức điều gì',
        structure: '[Danh từ / Vること] + を 楽しみにしています',
        explanation:
          'Mẫu câu lịch sự bày tỏ sự mong đợi vui vẻ trước một sự kiện sắp tới.',
        examples: [
          { jp: 'またお会いできるのを楽しみにしています。', vi: 'Tôi rất mong chờ ngày được gặp lại anh.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền trợ từ đúng: 明日のパーティー（　）楽しみにしています。',
            options: ['を', 'が', 'に', 'で'],
            correctAnswer: 'を',
            explanation: 'Đối tượng mong chờ đi với trợ từ を.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 49,
    slug: 'n4-bai-49',
    title: 'Bài 49: Tôn kính ngữ (尊敬語)',
    summary: 'Nâng tầm hành động của cấp trên/khách hàng bằng động từ kính ngữ đặc biệt và おVになります.',
    isPro: true,
    objectives: [
      'Thuộc bảng động từ tôn kính ngữ đặc biệt (いらっしゃる, おっしゃる, 召し上がる, ご覧になる...)',
      'Dùng cấu trúc chung お + [V bỏ ます] + になります',
      'Dùng dạng bị động để tạo kính ngữ nhẹ nhàng (Vられます)',
    ],
    cultureTip: 'Tôn kính ngữ CHỈ dùng cho hành động của người khác (sếp, khách hàng, thầy cô), KHÔNG BAO GIỜ dùng cho bản thân mình!',
    dialogue: [
      {
        speaker: 'Lễ tân',
        segments: [{ text: '社長はもうお帰りになりました。' }],
        romaji: 'Shachou wa mou okaeri ni narimashita.',
        meaningVi: 'Giám đốc đã về rồi ạ.',
      },
      {
        speaker: 'Khách hàng',
        segments: [{ text: 'そうですか。では、また明日伺います。' }],
        romaji: 'Sou desu ka. Dewa, mata ashita ukagaimasu.',
        meaningVi: 'Thế ạ. Vậy ngày mai tôi lại ghé qua.',
      },
    ],
    vocabulary: [
      { word: 'いらっしゃいます', reading: 'いらっしゃいます', romaji: 'irasshaimasu', sinoVi: '', meaningVi: 'Đi / Đến / Ở (kính ngữ của 行・来・い)', exampleJp: '先生は研究室にいらっしゃいます。', exampleVi: 'Thầy giáo đang ở phòng nghiên cứu.' },
      { word: 'おっしゃいます', reading: 'おっしゃいます', romaji: 'osshaimasu', sinoVi: '', meaningVi: 'Nói (kính ngữ của 言います)', exampleJp: '社長がおっしゃったとおりです。', exampleVi: 'Đúng như những gì giám đốc đã nói.' },
      { word: '召し上がります', reading: 'めしあがります', romaji: 'meshiagarimasu', sinoVi: 'TRIỆU THƯỢNG', meaningVi: 'Ăn / Uống (kính ngữ của 食べ・飲み)', exampleJp: 'どうぞ召し上がってください。', exampleVi: 'Xin mời quý khách dùng bữa.' },
      { word: 'ご覧になります', reading: 'ごらんになります', romaji: 'goran ni narimasu', sinoVi: 'LÃM', meaningVi: 'Xem, nhìn (kính ngữ của 見ます)', exampleJp: 'この資料をご覧になりましたか。', exampleVi: 'Ngài đã xem qua tài liệu này chưa ạ?' },
      { word: 'なさいます', reading: 'なさいます', romaji: 'nasaimasu', sinoVi: '', meaningVi: 'Làm (kính ngữ của します)', exampleJp: '明日は何をなさいますか。', exampleVi: 'Ngày mai ngài định làm gì ạ?' },
      { word: 'ご存じです', reading: 'ごぞんじです', romaji: 'gozonji desu', sinoVi: 'TỒN TRI', meaningVi: 'Biết (kính ngữ của 知っています)', exampleJp: '電話番号をご存じですか。', exampleVi: 'Ngài có biết số điện thoại không ạ?' },
      { word: 'お休みになります', reading: 'おやすみになります', romaji: 'oyasumi ni narimasu', sinoVi: 'HƯU', meaningVi: 'Nghỉ ngơi / Đi ngủ', exampleJp: '何時ごろお休みになりますか。', exampleVi: 'Khoảng mấy giờ ngài đi nghỉ ạ?' },
      { word: 'お客様', reading: 'おきゃくさま', romaji: 'okyakusama', sinoVi: 'KHÁCH DẠNG', meaningVi: 'Quý khách', exampleJp: 'お客様がいらっしゃいました。', exampleVi: 'Quý khách đã đến ạ.' },
      { word: 'ご主人', reading: 'ごしゅじん', romaji: 'goshujin', sinoVi: 'CHỦ NHÂN', meaningVi: 'Chồng (của người khác)', exampleJp: 'ご主人はお元気ですか。', exampleVi: 'Anh nhà có khỏe không ạ?' },
      { word: '奥様', reading: 'おくさま', romaji: 'okusama', sinoVi: 'ÁO DẠNG', meaningVi: 'Vợ (của người khác)', exampleJp: '奥様によろしくお伝えください。', exampleVi: 'Cho tôi gửi lời hỏi thăm tới phu nhân.' },
    ],
    grammar: [
      {
        pattern: 'Động từ Tôn kính ngữ đặc biệt',
        meaningVi: 'Nâng cao sự tôn trọng hành động của đối phương',
        structure: '行く・来る・いる→いらっしゃる | 言う→おっしゃる | 食べる・飲む→召し上がる | 見る→ご覧になる | する→なさる',
        explanation:
          'Các động từ thông dụng nhất có dạng tôn kính ngữ riêng. Chú ý đuôi る của いらっしゃる, おっしゃる, なさる, くださる khi chia ます sẽ bỏ る thêm い (いらっしゃいます, おっしゃいます).',
        examples: [
          { jp: 'コーヒーを召し上がりますか。', vi: 'Ngài có dùng cà phê không ạ?' },
          { jp: '先生はもうお帰りになりましたか。', vi: 'Thầy giáo đã về chưa ạ?' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn kính ngữ đúng của 食べます khi mời khách: どうぞ、ケーキを（　）。',
            options: ['召し上がってください', 'いただいてください', '申してください', '参ってください'],
            correctAnswer: '召し上がってください',
            explanation: 'Tôn kính ngữ của 食べます / 飲みます là 召し上がります.',
          },
        ],
      },
      {
        pattern: 'お [V bỏ ます] に なります',
        meaningVi: 'Mẫu tôn kính ngữ tổng quát cho động từ',
        structure: 'お + [V bỏ ます] + に なります (hoặc ご + [Danh động từ] + に なります)',
        explanation:
          'Áp dụng cho hầu hết các động từ nhóm 1 & 2 không có dạng đặc biệt (tuy nhiên không dùng cho động từ 1 âm tiết như 見る, 寝る, 着る).',
        examples: [
          { jp: '社長はこの本をお読みになりました。', vi: 'Giám đốc đã đọc quyển sách này rồi ạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chuyển 待ちます sang mẫu tôn kính ngữ: こちらで少々（　）ください / なります。',
            options: ['お待ちに', 'お待ってに', 'ご待ちに', '待ちられに'],
            correctAnswer: 'お待ちに',
            explanation: 'お + 待ち (bỏ ます) + に なります.',
          },
        ],
      },
      {
        pattern: 'Thể bị động dùng làm Tôn kính ngữ (Vられます)',
        meaningVi: 'Hình thức tôn kính ngữ nhẹ nhàng',
        structure: '[Động từ chia giống bị động] + ます',
        explanation:
          'Cách tạo kính ngữ rất phổ biến trong hội thoại vì ngắn gọn và không rườm rà (ví dụ: 先生は明日来られますか = Ngày mai thầy có đến không ạ?).',
        examples: [
          { jp: '部長は明日大阪へ行かれます。', vi: 'Ngày mai trưởng phòng sẽ đi Osaka.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Dùng kính ngữ dạng bị động cho 帰ります: 社長は何時に（　）か。',
            options: ['帰られます', '帰らせます', '帰れます', '帰ります'],
            correctAnswer: '帰られます',
            explanation: '帰ります -> 帰られます.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N4,
    order: 50,
    slug: 'n4-bai-50',
    title: 'Bài 50: Khiêm nhường ngữ (謙譲語) — Hoàn thiện N4',
    summary: 'Hạ thấp hành động của bản thân khi giao tiếp với cấp trên/khách hàng: 参ります, 申します, いたします, おVします.',
    isPro: true,
    objectives: [
      'Thuộc lòng động từ khiêm nhường ngữ (参ります, 申します, いたします, 伺います, 拝見します, 存じ上げております)',
      'Dùng cấu trúc chung お [V bỏ ます] します / ご [Danh động từ] します',
      'Phân biệt dứt khoát Tôn kính ngữ (cho đối phương) và Khiêm nhường ngữ (cho bản thân)',
    ],
    cultureTip: 'Bài 50 khép lại toàn bộ lộ trình N5–N4! Thành thạo kính ngữ và khiêm nhường ngữ là chìa khóa để phỏng vấn và làm việc tại công ty Nhật.',
    dialogue: [
      {
        speaker: 'Minh Anh',
        segments: [{ text: 'はじめまして、ベトナムから参りましたミンと申します。' }],
        romaji: 'Hajimemashite, Betonamu kara mairimashita Min to moushimasu.',
        meaningVi: 'Xin chào, tôi là Minh đến từ Việt Nam.',
      },
      {
        speaker: 'Khách hàng',
        segments: [{ text: 'こちらこそ、よろしくお願いいたします。' }],
        romaji: 'Kochira koso, yoroshiku onegai itashimasu.',
        meaningVi: 'Tôi cũng rất mong nhận được sự hợp tác ạ.',
      },
    ],
    vocabulary: [
      { word: '参ります', reading: 'まいります', romaji: 'mairimasu', sinoVi: 'THAM', meaningVi: 'Đi / Đến (khiêm nhường của 行・来)', exampleJp: '明日十時にそちらへ参ります。', exampleVi: 'Ngày mai 10 giờ tôi xin phép đến chỗ ngài.' },
      { word: 'おります', reading: 'おります', romaji: 'orimasu', sinoVi: 'CƯ', meaningVi: 'Ở (khiêm nhường của います)', exampleJp: '今、東京に住んでおります。', exampleVi: 'Hiện tôi đang sống ở Tokyo ạ.' },
      { word: '申します', reading: 'もうします', romaji: 'moushimasu', sinoVi: 'THÂN', meaningVi: 'Nói / Tên là (khiêm nhường của 言います)', exampleJp: 'わたしはミンと申します。', exampleVi: 'Tôi tên là Minh ạ.' },
      { word: 'いたします', reading: 'いたします', romaji: 'itashimasu', sinoVi: 'TRÍ', meaningVi: 'Làm (khiêm nhường của します)', exampleJp: 'すぐ確認いたします。', exampleVi: 'Tôi xin phép kiểm tra ngay ạ.' },
      { word: '拝見します', reading: 'はいけんします', romaji: 'haiken shimasu', sinoVi: 'BÁI KIẾN', meaningVi: 'Xin phép xem (khiêm nhường của 見ます)', exampleJp: 'お写真を拝見しました。', exampleVi: 'Tôi đã được xem ảnh của ngài rồi ạ.' },
      { word: '伺います', reading: 'うかがいます', romaji: 'ukagaimasu', sinoVi: 'TỨ', meaningVi: 'Hỏi / Đến thăm (khiêm nhường của 聞・行)', exampleJp: '明日の午後お宅へ伺います。', exampleVi: 'Chiều mai tôi xin phép đến thăm nhà ngài.' },
      { word: '存じ上げます', reading: 'ぞんじあげます', romaji: 'zonjiagemasu', sinoVi: 'TỒN THƯỢNG', meaningVi: 'Biết (ai đó - khiêm nhường)', exampleJp: '田中先生をよく存じ上げております。', exampleVi: 'Tôi có quen biết thầy Tanaka ạ.' },
      { word: 'お目にかかります', reading: 'おめにかかります', romaji: 'ome ni kakarimasu', sinoVi: 'MỤC', meaningVi: 'Được gặp gỡ (khiêm nhường của 会います)', exampleJp: 'お目にかかれて嬉しいです。', exampleVi: 'Tôi rất vinh hạnh được gặp ngài.' },
      { word: 'ガイド', reading: 'がいど', romaji: 'gaido', sinoVi: '', meaningVi: 'Hướng dẫn viên', exampleJp: 'わたしがご案内いたします。', exampleVi: 'Tôi xin phép được dẫn đường ạ.' },
      { word: 'メール', reading: 'めーる', romaji: 'meeru', sinoVi: '', meaningVi: 'Thư điện tử (Email)', exampleJp: '後ほどメールをお送りします。', exampleVi: 'Lát nữa tôi xin phép gửi email ạ.' },
    ],
    grammar: [
      {
        pattern: 'Động từ Khiêm nhường ngữ đặc biệt (謙譲語)',
        meaningVi: 'Hạ mình tôn trọng đối phương khi nói về hành động của bản thân',
        structure: '行く・来る→参る | いる→おる | 言う→申す | する→いたす | 見る→拝見する | 聞く・訪問→伺う',
        explanation:
          'CHỈ dùng cho hành động của BẢN THÂN hoặc người bên phía mình (công ty mình, gia đình mình) khi nói chuyện với khách hàng, cấp trên. Tuyệt đối không gắn cho hành động của khách.',
        examples: [
          { jp: '昨日社長のお宅へ伺いました。', vi: 'Hôm qua tôi đã đến thăm nhà giám đốc.' },
          { jp: 'お送りいただいた資料を拝見いたしました。', vi: 'Tôi đã xem qua tài liệu ngài gửi rồi ạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Giới thiệu tên trong buổi phỏng vấn: はじめまして、ランと（　）。',
            options: ['申します', 'おっしゃいます', 'なさいます', 'いらっしゃいます'],
            correctAnswer: '申します',
            explanation: 'Khiêm nhường ngữ tự giới thiệu tên mình dùng と申します.',
          },
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói với khách hàng "Tôi sẽ xem tài liệu ngay": すぐ資料を（　）。',
            options: ['拝見します', 'ご覧になります', '召し上がります', 'おっしゃいます'],
            correctAnswer: '拝見します',
            explanation: 'Hành động xem của bản thân mình dùng khiêm nhường ngữ 拝見します.',
          },
        ],
      },
      {
        pattern: 'お [V bỏ ます] します / ご [N] します',
        meaningVi: 'Tôi xin phép làm V giúp ngài',
        structure: 'お + [V bỏ ます] + します / いたします | ご + [Danh động từ] + します',
        explanation:
          'Dùng khi bản thân làm một việc có liên quan hoặc phục vụ đối phương (xách đồ giúp, gửi thư cho ngài, hướng dẫn ngài).',
        examples: [
          { jp: 'お荷物をお持ちしましょうか。', vi: 'Để tôi xin phép xách hành lý giúp ngài nhé?' },
          { jp: '駅までご案内いたします。', vi: 'Tôi xin phép đưa ngài ra ga ạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nói lịch sự "Tôi sẽ gọi điện liên lạc sau": 後ほどお電話（　）。',
            options: ['いたします', 'なさいます', 'くださいます', 'おっしゃいます'],
            correctAnswer: 'いたします',
            explanation: 'Hành động của bản thân làm cho khách dùng khiêm nhường いたします.',
          },
        ],
      },
      {
        pattern: '～て おります / ～て ございます (Thể trang trọng 丁寧語)',
        meaningVi: 'Đang ... ạ / Có sẵn ... ạ',
        structure: 'Vて おります (thay Vて います) | ございます (thay あります)',
        explanation:
          'おります và ございます là ngôn ngữ lịch sự bậc cao dùng trong tiếp khách, tổng đài, giới thiệu cửa hàng/công ty.',
        examples: [
          { jp: 'お手洗いは二階にございます。', vi: 'Nhà vệ sinh ở tầng 2 ạ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Nhân viên cửa hàng chỉ đường cho khách: エレベーターはあちらに（　）。',
            options: ['ございます', 'いらっしゃいます', 'おります', 'まいります'],
            correctAnswer: 'ございます',
            explanation: 'Đồ vật/nơi chốn lịch sự bậc cao dùng ございます.',
          },
        ],
      },
    ],
  },
];

