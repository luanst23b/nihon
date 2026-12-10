import { ExerciseType } from '@prisma/client';
import type { GrammarSeedItem } from './types';

export const EXTRA_FULL_N5_GRAMMAR: Record<number, GrammarSeedItem[]> = {
  1: [
    {
      pattern: '～は だれ / どなた ですか',
      meaningVi: 'Ai đó là ai? (Hỏi tên / danh tính)',
      structure: '[Danh từ / あの人・あの方] + は + だれ / どなた + ですか',
      explanation:
        'Dùng だれ để hỏi "ai" với người ngang hàng hoặc thân mật, và dùng どなた (lịch sự, trang trọng) khi hỏi về người lớn tuổi, cấp trên hoặc khách. Chú ý đi với あの方 (vị kia) luôn dùng どなた.',
      examples: [
        { jp: 'あの人はだれですか。— ミラーさんです。', vi: 'Người kia là ai thế? — Là anh Miller.' },
        { jp: 'あの方はどなたですか。— 山田先生です。', vi: 'Vị kia là ai ạ? — Là thầy Yamada.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn từ để hỏi lịch sự đi với あの方: あの方は（　）ですか。',
          options: ['どなた', 'だれ', 'なん', 'どこ'],
          correctAnswer: 'どなた',
          explanation: 'あの方 là cách gọi lịch sự nên phải đi cùng đại từ nghi vấn lịch sự どなた.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi nói về người khác luôn thêm hậu tố lịch sự nào sau tên?',
          options: ['～さん', '～わたし', '～あなた', '～です'],
          correctAnswer: '～さん',
          explanation: '～さん đặt sau tên người khác để tỏ lòng tôn trọng (không dùng cho chính mình).',
        },
      ],
    },
    {
      pattern: '～歳 / 何歳ですか / おいくつですか',
      meaningVi: 'Hỏi và nói tuổi tác',
      structure: '[Chủ ngữ] + は + [Số đếm] + 歳（さい） + です  |  何歳 / おいくつ + ですか',
      explanation:
        'Đọc tuổi có biến âm ở 1歳 (いっさい), 8歳 (はっさい), 10歳 (じゅっさい), và đặc biệt 20 tuổi đọc là はたち (không đọc là にじゅっさい). Hỏi tuổi lịch sự dùng おいくつですか.',
      examples: [
        { jp: 'わたしは二十歳（はたち）です。', vi: 'Tôi 20 tuổi.' },
        { jp: 'おいくつですか。— 二十五歳です。', vi: 'Bạn bao nhiêu tuổi? — Tôi 25 tuổi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cách đọc đúng của "20 tuổi" trong tiếng Nhật là:',
          options: ['はたち', 'にじゅうさい', 'にさい', 'じゅっさい'],
          correctAnswer: 'はたち',
          explanation: '20 tuổi là trường hợp đọc đặc biệt: はたち (二十歳).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: '8 tuổi đọc là gì?',
          options: ['はっさい', 'はちさい', 'やっさい', 'ぱっさい'],
          correctAnswer: 'はっさい',
          explanation: '8歳 biến âm thành はっさい (1歳 いっさい, 8歳 はっさい, 10歳 じゅっさい).',
        },
      ],
    },
  ],
  2: [
    {
      pattern: 'S1ですか、S2ですか (Câu hỏi lựa chọn A hay B) & そうですか',
      meaningVi: 'Là S1 hay là S2? / Ồ, thế à!',
      structure: '[N1] ですか、[N2] ですか  |  そうですか。',
      explanation:
        'Theo chuẩn Minna no Nihongo Bài 2: khi muốn hỏi đồ vật trước mặt là thứ A hay thứ B, ghép hai vế câu hỏi bằng dấu phẩy và trả lời thẳng danh từ đáp án (không dùng はい/いいえ). Còn そうですか (xuống giọng) mang nghĩa "Ồ, thế à!" khi tiếp nhận thông tin mới.',
      examples: [
        { jp: 'これは「１」ですか、「７」ですか。—「７」です。', vi: 'Đây là số 1 hay số 7 vậy? — Là số 7 ạ.' },
        { jp: 'それは日本語の辞書ですか、英語の辞書ですか。— 日本語の辞書です。', vi: 'Đó là từ điển tiếng Nhật hay tiếng Anh? — Là từ điển tiếng Nhật.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trả lời đúng cho câu hỏi lựa chọn "これはボールペンですか、シャープペンシルですか":',
          options: ['ボールペンです。', 'はい、そうです。', 'いいえ、ボールペンです。', 'ちがいます。'],
          correctAnswer: 'ボールペンです。',
          explanation: 'Câu hỏi lựa chọn N1ですか、N2ですか trả lời thẳng đáp án được chọn, không mở đầu bằng はい hay いいえ.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Phản hồi tự nhiên khi mới biết bạn mình là sinh viên: あ、そうです（　）。',
          options: ['か', 'よ', 'ね', 'は'],
          correctAnswer: 'か',
          explanation: 'そうですか (xuống giọng) mang nghĩa "Ồ, vậy à".',
        },
      ],
    },
    {
      pattern: 'N1 の N2 (Giải thích nội dung / Xuất xứ / Sở hữu)',
      meaningVi: 'N2 về N1 / N2 của N1',
      structure: '[N1: Lĩnh vực / Tác giả / Chủ sở hữu] + の + [N2]',
      explanation:
        'Ngoài chỉ sở hữu, N1 の N2 còn diễn tả chủ đề nội dung (日本語の本: sách tiếng Nhật, コンピューターの本: sách về máy tính) hoặc rút gọn thành [Tên người] の để tránh lặp danh từ.',
      examples: [
        { jp: 'これはコンピューターの本です。', vi: 'Đây là quyển sách về máy tính.' },
        { jp: 'そのノートはだれのですか。— わたしのです。', vi: 'Quyển vở đó của ai? — Của tôi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dịch "Từ điển tiếng Anh":',
          options: ['英語の辞書', '辞書の英語', '英語は辞書', '英語も辞書'],
          correctAnswer: '英語の辞書',
          explanation: 'Nội dung 英語 bổ nghĩa cho 辞書 thông qua trợ từ の.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Câu trả lời ngắn gọn đúng cho "この鍵は誰のですか":',
          options: ['わたしのです。', 'わたしの鍵のです。', 'わたしです。', 'わたしのものですか。'],
          correctAnswer: 'わたしのです。',
          explanation: 'Lược danh từ lặp lại sau の, giữ lại わたしのです.',
        },
      ],
    },
  ],
  3: [
    {
      pattern: 'こちら / そちら / あちら (Chỉ phương hướng & nơi chốn lịch sự)',
      meaningVi: 'Phía này / phía đó / phía kia (lịch sự)',
      structure: 'こちら / そちら / あちら + は + [Địa điểm] + です',
      explanation:
        'Ngoài nghĩa chỉ hướng (phía này/đó/kia), こちら・そちら・あちら còn là cách nói lịch sự của ここ・そこ・あそこ khi chỉ đường cho khách hoặc hỏi về cơ quan, trường học, đất nước của đối phương.',
      examples: [
        { jp: 'エレベーターはこちらです。', vi: 'Thang máy ở phía này ạ.' },
        { jp: 'お国はどちらですか。— ベトナムです。', vi: 'Đất nước của bạn ở đâu ạ? — Việt Nam.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi lịch sự tên công ty / đất nước của đối phương: 会社は（　）ですか。',
          options: ['どちら', 'だれ', 'なん', 'これ'],
          correctAnswer: 'どちら',
          explanation: 'Dùng どちら (hoặc どこ) để hỏi tên trường học, công ty, quê hương.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nhân viên lễ tân chỉ thang máy lịch sự: エレベーターは（　）です。',
          options: ['あちら', 'あれ', 'あの', 'どれ'],
          correctAnswer: 'あちら',
          explanation: 'Chỉ hướng/nơi chốn lịch sự dùng こちら・そちら・あちら.',
        },
      ],
    },
    {
      pattern: 'N1 は N2 (Nơi sản xuất / Xuất xứ) の N3 です',
      meaningVi: 'Sản phẩm của hãng / nước nào',
      structure: '[Đồ vật] + は + [Nước / Công ty] + の + [Loại sản phẩm] + です',
      explanation:
        'Dùng để giới thiệu nguồn gốc xuất xứ hoặc thương hiệu của sản phẩm, có thể kèm câu hỏi どこの～ですか (của nước nào / hãng nào?).',
      examples: [
        { jp: 'それはどこの靴ですか。— イタリアの靴です。', vi: 'Đó là giày của nước nào? — Giày của Ý.' },
        { jp: 'このカメラは日本のです。', vi: 'Chiếc máy ảnh này là hàng Nhật.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi xuất xứ của chiếc xe: あれは（　）の車ですか。',
          options: ['どこ', 'だれ', 'いくら', 'なん'],
          correctAnswer: 'どこ',
          explanation: 'どこの + N nghĩa là "của hãng nào / của nước nào".',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trả lời "Là rượu vang của Pháp": フランス（　）ワインです。',
          options: ['の', 'は', 'に', 'で'],
          correctAnswer: 'の',
          explanation: 'の nối tên quốc gia/hãng sản xuất với tên sản phẩm.',
        },
      ],
    },
  ],
  4: [
    {
      pattern: '今 ～時 ～分 ですか (Hỏi và nói giờ phút)',
      meaningVi: 'Bây giờ là mấy giờ mấy phút?',
      structure: '今 + [Giờ] 時 + [Phút] 分 + です  |  半 (rưỡi)  |  午前 (sáng) / 午後 (chiều)',
      explanation:
        'Chú ý các giờ đọc đặc biệt: 4時 (よじ), 7時 (しちじ), 9時 (くじ). Phút chia 2 nhóm: ふん (2,5,7,9) và ぷん (1,3,4,6,8,10), hỏi phút dùng なんぷん.',
      examples: [
        { jp: '今、何時ですか。— 午前十時半です。', vi: 'Bây giờ là mấy giờ? — 10 giờ rưỡi sáng.' },
        { jp: 'ニューヨークは今、午後九時十五分です。', vi: 'Ở New York bây giờ là 9 giờ 15 phút tối.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cách đọc đúng của 9時 và 4時 là:',
          options: ['くじ・よじ', 'きゅうじ・よんじ', 'くうじ・しじ', 'きゅうじ・しじ'],
          correctAnswer: 'くじ・よじ',
          explanation: '4 giờ đọc よじ, 7 giờ đọc しちじ, 9 giờ đọc くじ.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: '6 phút đọc là gì?',
          options: ['ろっぷん', 'ろくふん', 'ろくぷん', 'ろっふん'],
          correctAnswer: 'ろっぷん',
          explanation: '1 いっぷん, 3 さんぷん, 4 よんぷん, 6 ろっぷん, 8 はっぷん, 10 じゅっぷん.',
        },
      ],
    },
    {
      pattern: 'N1 と N2 (Nối hai danh từ) / ～ね (Xác nhận đồng cảm)',
      meaningVi: 'N1 và N2 / ...nhỉ!',
      structure: '[Danh từ 1] + と + [Danh từ 2]  |  [Câu] + ね',
      explanation:
        'Trợ từ と nối liệt kê đầy đủ 2 hay nhiều danh từ ("và"). Trợ từ cuối câu ね dùng để bày tỏ sự đồng cảm hoặc xác nhận lại thông tin với người nghe ("nhỉ / vất vả nhỉ").',
      examples: [
        { jp: '銀行の休みは土曜日と日曜日です。', vi: 'Ngày nghỉ của ngân hàng là thứ Bảy và Chủ Nhật.' },
        { jp: '毎日十時まで働きますか。大変ですね。', vi: 'Ngày nào cũng làm đến 10 giờ à? Vất vả nhỉ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối 2 ngày nghỉ: 休みは水曜日（　）日曜日です。',
          options: ['と', 'も', 'に', 'で'],
          correctAnswer: 'と',
          explanation: 'Dùng と để nối danh từ với nghĩa "và".',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền tiểu từ đồng cảm cuối câu: 毎朝六時に起きますか。早い（　）。',
          options: ['ですね', 'ですか', 'ですよ', 'でね'],
          correctAnswer: 'ですね',
          explanation: 'ね đứng cuối câu để chia sẻ cảm xúc đồng tình với người nghe.',
        },
      ],
    },
  ],
  5: [
    {
      pattern: 'いつ [Động từ] か (Hỏi thời điểm: Khi nào?)',
      meaningVi: 'Khi nào làm hành động gì?',
      structure: 'いつ + [Động từ / Cụm câu] + か  (Không dùng に sau いつ)',
      explanation:
        'いつ (Khi nào) là từ để hỏi thời gian chung (ngày, tháng, năm, mùa) nên KHÔNG bao giờ thêm trợ từ に phía sau いつ. Ngược lại, các mốc thời gian cụ thể như ngày tháng (3月25日) thì vẫn dùng に.',
      examples: [
        { jp: 'いつ日本へ来ましたか。— 去年の九月に来ました。', vi: 'Bạn đến Nhật khi nào? — Tôi đến vào tháng 9 năm ngoái.' },
        { jp: '誕生日はいつですか。— 十月五日です。', vi: 'Sinh nhật bạn khi nào? — Ngày 5 tháng 10.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Câu hỏi "Khi nào bạn về nước?" đúng chuẩn ngữ pháp:',
          options: ['いつ国へ帰りますか。', 'いつに国へ帰りますか。', 'いつで国へ帰りますか。', 'いつは国へ帰りますか。'],
          correctAnswer: 'いつ国へ帰りますか。',
          explanation: 'Không thêm に sau いつ.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Ngày 14 tháng 3 đến Nhật: 三月十四日（　）日本へ来ました。',
          options: ['に', 'で', 'へ', 'と'],
          correctAnswer: 'に',
          explanation: 'Ngày tháng cụ thể (3月14日) cần trợ từ に.',
        },
      ],
    },
    {
      pattern: '歩いて (Đi bộ) / 何で (Bằng phương tiện gì) / よ (Nhấn mạnh)',
      meaningVi: 'Hỏi phương tiện di chuyển & thông tin mới cho người nghe',
      structure: '何（なん）で + [Động từ di chuyển] + か  |  歩いて + V  |  [Câu] + よ',
      explanation:
        'Hỏi đi bằng phương tiện gì dùng 何で (なんで) + 行きますか. Nếu đi bộ không dùng で mà dùng 歩いて (あるいて). Cuối câu thêm よ để nhấn mạnh thông tin người nghe chưa biết.',
      examples: [
        { jp: '何で駅へ行きますか。— 歩いて行きます。', vi: 'Bạn ra ga bằng gì? — Tôi đi bộ.' },
        { jp: 'この電車は京都へ行きますよ。', vi: 'Chuyến tàu này có đi Kyoto đấy nhé.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng cho "Tôi đi bộ đến trường": 学校へ（　）行きます。',
          options: ['歩いて', '歩きで', '足で', '歩いてで'],
          correctAnswer: '歩いて',
          explanation: 'Đi bộ dùng 歩いて, tuyệt đối không thêm trợ từ で.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi đi làm bằng phương tiện gì: 毎日（　）会社へ行きますか。',
          options: ['何で', 'どこで', 'だれで', 'いつで'],
          correctAnswer: '何で',
          explanation: '何で (nande) dùng để hỏi phương tiện di chuyển.',
        },
      ],
    },
  ],
  6: [
    {
      pattern: '何を Vますか / N を します (Hỏi làm gì & danh động từ)',
      meaningVi: 'Làm cái gì? / Chơi môn gì / Làm việc gì',
      structure: '何（なに）を + Vますか  |  [Danh từ hoạt động: テニス・パーティー・宿題] + を + します',
      explanation:
        'Trước を đọc là なに (không đọc なん). Động từ します rất linh hoạt, kết hợp với danh từ thể thao, sự kiện, bài tập để thành động từ hành động.',
      examples: [
        { jp: '今朝、何を食べましたか。— パンと卵を食べました。', vi: 'Sáng nay bạn đã ăn gì? — Tôi ăn bánh mì và trứng.' },
        { jp: '日曜日、友達とサッカーをします。', vi: 'Chủ nhật tôi đá bóng với bạn.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cách đọc đúng của 何をしますか là:',
          options: ['なにをしますか', 'なんをしますか', 'どれをしますか', 'どこをしますか'],
          correctAnswer: 'なにをしますか',
          explanation: 'Trước trợ từ を luôn đọc là なに.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành câu: 毎晩部屋で日本語の宿題（　）します。',
          options: ['を', 'で', 'に', 'と'],
          correctAnswer: 'を',
          explanation: '宿題 là tân ngữ trực tiếp của します nên dùng trợ từ を.',
        },
      ],
    },
    {
      pattern: '何（なに） vs 何（なん） & Đáp lại lời mời (ええ / すみません、ちょっと…)',
      meaningVi: 'Phân biệt cách đọc なに・なん và cách nhận/từ chối lời rủ rê',
      structure: '何を Vますか  |  何ですか  |  Vませんか。— ええ、いいですね / すみません、ちょっと…',
      explanation:
        'Cùng viết là 何 nhưng trước trợ từ を đọc là なに (何を 飲みますか), còn trước で・と・の・ですか・bộ đếm đọc là なん (何ですか・何時). Khi đáp lại lời mời Vませんか: đồng ý nhiệt tình nói 「ええ、いいですね。Vましょう。」; từ chối lịch sự nói 「すみません、ちょっと…」.',
      examples: [
        { jp: 'いっしょにお茶を飲みませんか。— ええ、いいですね。', vi: 'Cùng đi uống trà không? — Ừ, hay quá.' },
        { jp: '明日映画を見ませんか。— すみません、明日はちょっと…。', vi: 'Mai đi xem phim nhé? — Xin lỗi, ngày mai tôi hơi bận chút...' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cách từ chối lời mời lịch sự nhất của người Nhật là:',
          options: ['すみません、ちょっと…。', 'いいえ、飲みません。', 'だめです。', 'ちがいます。'],
          correctAnswer: 'すみません、ちょっと…。',
          explanation: 'Người Nhật từ chối gián tiếp bằng すみません、ちょっと… để giữ hòa khí.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Rủ bạn cùng chụp ảnh: いっしょに写真を（　）。',
          options: ['撮りませんか', '撮ります', '撮りましたか', '撮るでしょう'],
          correctAnswer: '撮りませんか',
          explanation: 'Vませんか dùng để rủ rê lịch sự.',
        },
      ],
    },
  ],
  7: [
    {
      pattern: '[Từ/Câu] は [Ngôn ngữ] で 何ですか',
      meaningVi: 'Từ/câu này trong tiếng [Nhật/Anh/Việt] là gì?',
      structure: '「Từ / Câu」+ は + [Ngôn ngữ] + で + 何（なん）ですか',
      explanation:
        'Trợ từ で ngoài chỉ công cụ còn chỉ ngôn ngữ/phương tiện truyền đạt. Mẫu này cực hữu ích khi học ngoại ngữ để hỏi cách nói của một từ trong tiếng Nhật hoặc tiếng khác.',
      examples: [
        { jp: '「ありがとう」は英語で何ですか。— "Thank you" です。', vi: '"Arigatou" trong tiếng Anh là gì? — Là "Thank you".' },
        { jp: '日本語でレポートを書きます。', vi: 'Tôi viết báo cáo bằng tiếng Nhật.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi "Cảm ơn trong tiếng Nhật nói thế nào?": 「Cảm ơn」は日本語（　）何ですか。',
          options: ['で', 'を', 'に', 'は'],
          correctAnswer: 'で',
          explanation: 'Ngôn ngữ sử dụng làm phương tiện luôn đi với trợ từ で.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Đọc đúng mẫu câu hỏi trên là:',
          options: ['なんですか', 'なにですか', 'どこですか', 'だれですか'],
          correctAnswer: 'なんですか',
          explanation: 'Trước です đọc là なん.',
        },
      ],
    },
    {
      pattern: 'から もらいます / 借ります / 習います',
      meaningVi: 'Nhận / Mượn / Học từ ai hoặc từ tổ chức nào',
      structure: '[Người / Tổ chức] + から / に + [N] + を + もらいます / 借ります / 習います',
      explanation:
        'Với các động từ nhận vào (もらいます, 借ります, 習います), ngoài trợ từ に có thể dùng から ("từ"). Đặc biệt nếu nguồn cho là TỔ CHỨC (công ty, ngân hàng, trường học) thì BẮT BUỘC dùng から (không dùng に).',
      examples: [
        { jp: '銀行からお金を借りました。', vi: 'Tôi đã vay tiền từ ngân hàng.' },
        { jp: '先輩から日本語を習いました。', vi: 'Tôi đã học tiếng Nhật từ tiền bối.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Mượn tiền từ ngân hàng (tổ chức): 銀行（　）お金を借りました。',
          options: ['から', 'を', 'へ', 'で'],
          correctAnswer: 'から',
          explanation: 'Khi nguồn cho là cơ quan/tổ chức dùng から, không dùng に.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Tôi dạy tiếng Việt cho bạn Nhật: 日本人の友達（　）ベトナム語を教えます。',
          options: ['に', 'から', 'を', 'で'],
          correctAnswer: 'に',
          explanation: 'Hành động hướng ra cho đối phương (教えます, あげます, 貸します) chỉ dùng に.',
        },
      ],
    },
  ],
  8: [
    {
      pattern: 'S1 が、S2 (Nhưng mà... - Mệnh đề tương phản)',
      meaningVi: 'Tính chất 1 nhưng mà tính chất 2',
      structure: '[Mệnh đề 1] + が、[Mệnh đề 2]',
      explanation:
        'Liên từ が nối hai mệnh đề có sắc thái đối lập ("tuy... nhưng...", ví dụ: ngon nhưng đắt) hoặc nối hai ý trái chiều nhẹ nhàng trong hội thoại.',
      examples: [
        { jp: '日本の食べ物は高いですが、おいしいです。', vi: 'Đồ ăn Nhật đắt nhưng mà ngon.' },
        { jp: 'わたしの部屋は狭いですが、きれいです。', vi: 'Phòng tôi hẹp nhưng sạch đẹp.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối 2 ý tương phản: 日本語は難しいです（　）、面白いです。',
          options: ['が', 'から', 'と', 'も'],
          correctAnswer: 'が',
          explanation: 'が ở cuối vế 1 đóng vai trò liên từ "nhưng".',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi nói "Không thú vị lắm", tính từ 面白い chia thế nào?',
          options: ['あまり面白くないです', 'あまり面白いです', 'あまり面白いじゃありません', 'とても面白くないです'],
          correctAnswer: 'あまり面白くないです',
          explanation: 'あまり luôn đi kèm thể phủ định: tính từ い bỏ い + くないです.',
        },
      ],
    },
    {
      pattern: 'N は どうですか (Hỏi cảm nhận / đánh giá)',
      meaningVi: '[N] thì như thế nào?',
      structure: '[Danh từ / Sự việc] + は + どうですか',
      explanation:
        'Dùng どうですか để hỏi cảm nhận, ấn tượng của người nghe về một sự việc, đồ ăn, nơi ở, công việc. Đừng nhầm với どんな Nですか (hỏi tính chất cụ thể của N).',
      examples: [
        { jp: '日本の生活はどうですか。— 楽しいです。', vi: 'Cuộc sống ở Nhật thế nào? — Rất vui.' },
        { jp: 'このお茶はどうですか。— とてもおいしいですね。', vi: 'Trà này thế nào? — Rất ngon đấy.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi cảm nhận về công việc mới: 新しい仕事は（　）ですか。',
          options: ['どう', 'どんな', 'どれ', 'どこ'],
          correctAnswer: 'どう',
          explanation: 'Đứng độc lập trước ですか để hỏi cảm nhận dùng どう.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi tính chất thành phố trước danh từ 町: ハノイは（　）町ですか。',
          options: ['どんな', 'どう', 'どれ', 'いくら'],
          correctAnswer: 'どんな',
          explanation: 'Trước danh từ 町 dùng どんな + N.',
        },
      ],
    },
  ],
  9: [
    {
      pattern: 'どうしてですか (Hỏi lý do: Tại sao?)',
      meaningVi: 'Tại sao vậy? — Vì...',
      structure: 'どうして + [Câu] + か  /  どうしてですか。— [Lý do] + からです。',
      explanation:
        'Dùng どうして để hỏi nguyên nhân, lý do ("Tại sao"). Khi trả lời câu hỏi どうして, đặt から ngay cuối lý do và có thể kết bằng からです.',
      examples: [
        { jp: 'どうして昨日休みましたか。— 用事がありましたから。', vi: 'Tại sao hôm qua bạn nghỉ? — Vì tôi có việc bận.' },
        { jp: 'どうして日本語を勉強しますか。— 日本のアニメが好きですから。', vi: 'Sao bạn học tiếng Nhật? — Vì tôi thích anime Nhật.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi lý do không ăn sáng: （　）朝ご飯を食べませんでしたか。',
          options: ['どうして', 'どんな', 'いくら', 'どれ'],
          correctAnswer: 'どうして',
          explanation: 'どうして nghĩa là "tại sao".',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Kết thúc câu trả lời lý do ngắn gọn: 時間がありません（　）。',
          options: ['から', 'が', 'を', 'に'],
          correctAnswer: 'から',
          explanation: 'から đặt sau mệnh đề nguyên nhân.',
        },
      ],
    },
    {
      pattern: 'どんな N が 好きですか (Sở thích cụ thể)',
      meaningVi: 'Thích thể loại N nào?',
      structure: 'どんな + [Danh từ] + が + 好きですか / 上手ですか',
      explanation:
        'Hỏi cụ thể về thể loại âm nhạc, thể thao, món ăn mà đối phương thích hoặc giỏi. Lưu ý danh từ sau どんな vẫn dùng trợ từ が trước 好き/上手/わかります.',
      examples: [
        { jp: 'どんな音楽が好きですか。— J-POP が好きです。', vi: 'Bạn thích thể loại nhạc nào? — Tôi thích J-POP.' },
        { jp: 'どんなスポーツが上手ですか。— サッカーが上手です。', vi: 'Bạn chơi giỏi môn thể thao nào? — Tôi đá bóng giỏi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành câu: どんな料理（　）好きですか。',
          options: ['が', 'を', 'に', 'で'],
          correctAnswer: 'が',
          explanation: 'Tính từ 好き・嫌い・上手・下手 luôn đi với trợ từ が.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Tôi hoàn toàn không hiểu chữ Kanji": 漢字が（　）分かりません。',
          options: ['ぜんぜん', 'よく', 'だいたい', 'たくさん'],
          correctAnswer: 'ぜんぜん',
          explanation: 'ぜんぜん đi với phủ định mang nghĩa "hoàn toàn không".',
        },
      ],
    },
  ],
  10: [
    {
      pattern: 'N1 の [Từ chỉ vị trí] に N2 が あります / います',
      meaningVi: 'Ở phía trên/dưới/trong/ngoài/cạnh của N1 có N2',
      structure: '[Vật mốc] + の + [上・下・前・後ろ・右・左・中・外・隣・近く・間] + に + N2 + が あります/います',
      explanation:
        'Danh từ chỉ vị trí được xem như danh từ, nối với vật mốc qua trợ từ の. Chú ý と...の間 (ở giữa A và B): [N1] と [N2] の 間に.',
      examples: [
        { jp: '銀行と郵便局の間に本屋があります。', vi: 'Giữa ngân hàng và bưu điện có hiệu sách.' },
        { jp: '箱の中に古い写真があります。', vi: 'Trong hộp có bức ảnh cũ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng cho "Ở giữa bàn và ghế": 机（　）椅子の間に鞄があります。',
          options: ['と', 'や', 'の', 'に'],
          correctAnswer: 'と',
          explanation: 'Cấu trúc "giữa A và B": A と B の 間に.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn động từ đúng: 庭に大きい犬が（　）。',
          options: ['います', 'あります', 'です', 'します'],
          correctAnswer: 'います',
          explanation: 'Con chó là động vật có sự sống nên dùng います.',
        },
      ],
    },
    {
      pattern: '[Nơi chốn] に だれも いません / なにも ありません',
      meaningVi: 'Không có ai cả / Không có gì cả',
      structure: 'だれも + いません  |  なにも + ありません',
      explanation:
        'Kết hợp từ để hỏi với も và động từ dạng phủ định để phủ định toàn bộ: だれもいません (không có ai), なにもありません (không có gì), どこにも行きません (không đi đâu cả).',
      examples: [
        { jp: '教室にだれもいません。', vi: 'Trong lớp học không có ai cả.' },
        { jp: '冷蔵庫の中に何もありません。', vi: 'Trong tủ lạnh chẳng có gì cả.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dịch "Trong phòng không có ai": 部屋に（　）いません。',
          options: ['だれも', 'だれが', 'なにも', 'どれも'],
          correctAnswer: 'だれも',
          explanation: 'Phủ định hoàn toàn người dùng だれも + phủ định.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối liệt kê tiêu biểu: 机の上に本（　）ペンなどがあります。',
          options: ['や', 'と', 'も', 'に'],
          correctAnswer: 'や',
          explanation: 'Cấu trúc liệt kê không hết: N1 や N2 など.',
        },
      ],
    },
  ],
  11: [
    {
      pattern: 'Đếm người, đồ vật & lượng từ thông dụng (つ・人・台・枚・回)',
      meaningVi: 'Phân biệt bộ đếm thuần Nhật và Hán Nhật',
      structure: 'ひとつ〜とお (đồ vật chung)  |  ひとり・ふたり・さんにん...  |  だい (máy) / まい (tờ)',
      explanation:
        'Bộ đếm thuần Nhật ひとつ〜とお chỉ đếm đến 10 (sau 10 dùng số đếm bình thường). Đếm người: 1 người ひとり, 2 người ふたり, từ 3 người trở lên dùng + にん (nhưng 4 người là よにん).',
      examples: [
        { jp: '兄はシャツを三枚買いました。', vi: 'Anh trai tôi đã mua 3 chiếc áo sơ mi.' },
        { jp: '教室に学生が四人います。', vi: 'Trong lớp học có 4 sinh viên.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Đếm "4 người" đọc đúng là:',
          options: ['よにん', 'よんにん', 'しにん', 'よったり'],
          correctAnswer: 'よにん',
          explanation: '4 người đọc là よにん (tránh し vì đồng âm chữ tử).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Đơn vị đếm ô tô, máy tính, xe đạp là:',
          options: ['～台（だい）', '～枚（まい）', '～本（ほん）', '～冊（さつ）'],
          correctAnswer: '～台（だい）',
          explanation: '～台 dùng cho máy móc, phương tiện xe cộ.',
        },
      ],
    },
    {
      pattern: 'Khoảng thời gian + Vます / だけ (Chỉ ~)',
      meaningVi: 'Làm gì trong bao lâu / Chỉ có...',
      structure: '[Khoảng thời gian: 1時間・2週間] + Vます (Không dùng に)  |  [Lượng từ / N] + だけ',
      explanation:
        'Khoảng thời gian kéo dài hành động (học 2 tiếng, ở Nhật 1 năm) KHÔNG thêm trợ từ に. Hậu tố だけ đứng sau danh từ hoặc lượng từ mang nghĩa "chỉ..." (dùng được cả câu khẳng định và phủ định).',
      examples: [
        { jp: '国で二年日本語を勉強しました。', vi: 'Tôi đã học tiếng Nhật ở nước mình 2 năm.' },
        { jp: '休みは日曜日だけです。', vi: 'Ngày nghỉ chỉ có Chủ nhật thôi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn câu đúng cho "Tôi đã ngủ 8 tiếng":',
          options: ['8時間寝ました。', '8時間に寝ました。', '8時間から寝ました。', '8時間を寝ました。'],
          correctAnswer: '8時間寝ました。',
          explanation: 'Khoảng thời gian thực hiện hành động không gắn trợ từ に.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng: クラスにベトナム人はわたし（　）です。',
          options: ['だけ', 'しか', 'ほど', 'ごろ'],
          correctAnswer: 'だけ',
          explanation: 'Câu khẳng định dùng だけ (chỉ).',
        },
      ],
    },
  ],
  12: [
    {
      pattern: 'Tính từ đuôi い / な phủ định quá khứ',
      meaningVi: 'Đã không ~ (quá khứ phủ định)',
      structure: 'A-い bỏ い + くなかったです  |  A-な / N + じゃありませんでした',
      explanation:
        'Đây là phần dễ nhầm nhất khi chia quá khứ: Tính từ い quá khứ phủ định là くなかったです (ví dụ: 暑くなかったです = đã không nóng), đặc biệt いい -> よくなかったです.',
      examples: [
        { jp: '昨日のテストは難しくなかったです。', vi: 'Bài kiểm tra hôm qua đã không khó.' },
        { jp: '先週は暇じゃありませんでした。', vi: 'Tuần trước tôi không rảnh.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Quá khứ phủ định của いい (tốt) là:',
          options: ['よくなかったです', 'いくなかったです', 'いいじゃありませんでした', 'よかったです'],
          correctAnswer: 'よくなかったです',
          explanation: 'いい luôn biến đổi gốc thành よ trước khi chia -> よくなかったです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Quá khứ phủ định của 静か (yên tĩnh):',
          options: ['静かじゃありませんでした', '静かくなかったです', '静かでした', '静かなかったです'],
          correctAnswer: '静かじゃありませんでした',
          explanation: 'Tính từ đuôi な chia giống danh từ -> じゃありませんでした.',
        },
      ],
    },
    {
      pattern: '何 / だれ / どこ / いつ が 一番 Aですか',
      meaningVi: 'Trong nhóm, thứ gì / ai / đâu / khi nào là nhất?',
      structure: '[Phạm vi] の中で + [何・だれ・どこ・いつ] + が 一番 + Aですか',
      explanation:
        'Chọn từ để hỏi phù hợp với phạm vi so sánh từ 3 đối tượng trở lên trong Minna Bài 12: đồ vật/món ăn (何 - なに), người (だれ), nơi chốn (どこ), thời gian (いつ). Trong câu trả lời giữ trợ từ が trước 一番.',
      examples: [
        { jp: '一年でいつが一番寒いですか。— 1月が一番寒いです。', vi: 'Trong 1 năm khi nào lạnh nhất? — Tháng 1 lạnh nhất.' },
        { jp: 'スポーツの中で何がいちばん面白いですか。', vi: 'Trong các môn thể thao môn nào thú vị nhất?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi món nào ngon nhất trong món Nhật: 日本料理の中で（　）が一番おいしいですか。',
          options: ['何（なに）', 'どこ', 'だれ', 'いつ'],
          correctAnswer: '何（なに）',
          explanation: 'Trong một tập hợp đồ ăn/thể thao/âm nhạc (Minna Bài 12), từ hỏi chuẩn là 何（なに）.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng cho "Nhanh hơn nhiều so với xe buýt": 電車はバス（　）ずっと速いです。',
          options: ['より', 'ほど', 'と', 'のほうが'],
          correctAnswer: 'より',
          explanation: 'N1 は N2 より + ずっと + Aです: N1 hơn hẳn N2.',
        },
      ],
    },
  ],
  13: [
    {
      pattern: 'N が ほしいです vs Vたいです (Phân biệt mong muốn sở hữu và hành động)',
      meaningVi: 'Muốn có đồ vật N vs Muốn làm hành động V',
      structure: '[Danh từ] + が ほしいです  |  [V bỏ ます] + たいです (Tân ngữ có thể dùng を hoặc が)',
      explanation:
        'ほしい là tính từ đuôi い nên chia phủ định là ほしくないです, quá khứ là ほしかったです. Vたい cũng chia y hệt tính từ đuôi い (Vたくないです, Vたかったです). Cả hai dùng để nói mong muốn của bản thân (ngôi thứ nhất).',
      examples: [
        { jp: '疲れたから、今は休みたいです。', vi: 'Vì mệt rồi nên giờ tôi muốn nghỉ ngơi.' },
        { jp: '子どもが小さいときは車がほしかったです。', vi: 'Hồi con còn nhỏ tôi đã muốn có ô tô.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chia thể phủ định của "Muốn đi" (行きたい):',
          options: ['行きたくないです', '行きないです', '行きたじゃありません', '行きたいくないです'],
          correctAnswer: '行きたくないです',
          explanation: 'Vたい chia như tính từ đuôi い: bỏ い thêm くないです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi "Bây giờ bạn muốn có cái gì?": 今（　）がほしいですか。',
          options: ['何（なに）', 'どれ', 'どこ', 'だれ'],
          correctAnswer: '何（なに）',
          explanation: '何がほしいですか = Bạn muốn gì?',
        },
      ],
    },
    {
      pattern: 'N / V bỏ ます + に 行きます / 来ます / 帰ります',
      meaningVi: 'Đi / đến / về để làm gì (chỉ mục đích di chuyển)',
      structure: '[Địa điểm] へ + [V bỏ ます / Danh động từ] + に + 行きます/来ます/帰ります',
      explanation:
        'Trợ từ に đứng sau V bỏ ます (hoặc danh động từ như 買い物, 食事, 散歩) để nêu mục đích của động từ di chuyển. Không dùng với động từ ăn mặc bình thường mà chỉ với 行きます/来ます/帰ります.',
      examples: [
        { jp: '日本へ経済を勉強しに来ました。', vi: 'Tôi đến Nhật để học kinh tế.' },
        { jp: '週末、海へ泳ぎに行きませんか。', vi: 'Cuối tuần đi biển bơi không?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành "Tôi ra siêu thị mua sắm": スーパーへ買い物（　）行きます。',
          options: ['に', 'を', 'で', 'へ'],
          correctAnswer: 'に',
          explanation: 'Danh động từ 買い物 đi với trợ từ mục đích に.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dịch "Đến nhà hàng ăn cơm" đúng dạng động từ:',
          options: ['レストランへ食べに行きます', 'レストランへ食べるに行きます', 'レストランへ食べてに行きます', 'レストランへ食べますに行きます'],
          correctAnswer: 'レストランへ食べに行きます',
          explanation: 'Động từ bỏ ます (食べます -> 食べ) + に 行きます.',
        },
      ],
    },
  ],
  14: [
    {
      pattern: 'Vましょうか (Đề nghị giúp đỡ)',
      meaningVi: 'Để tôi làm giúp bạn nhé?',
      structure: '[V bỏ ます] + ましょうか',
      explanation:
        'Khác với Bài 6 (Vましょう = Chúng ta cùng làm), Vましょうか mang nghĩa người nói chủ động đề nghị làm giúp người nghe một việc gì đó. Đáp lại đồng ý dùng 「すみません、お願いします。」.',
      examples: [
        { jp: '荷物を持ちましょうか。— ええ、すみません。お願いします。', vi: 'Để tôi xách hành lý giúp bạn nhé? — Vâng, phiền bạn quá.' },
        { jp: '駅まで迎えに行きましょうか。', vi: 'Để tôi ra ga đón bạn nhé?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Bạn thấy cô giáo đang tìm bản đồ, nói giúp cô: 地図を（　）。',
          options: ['書きましょうか', '書いてください', '書きますか', '書いています'],
          correctAnswer: '書きましょうか',
          explanation: 'Đề nghị làm giúp người khác dùng Vましょうか.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể て của 急ぎます (vội vàng) là:',
          options: ['急いで', '急いて', '急んで', '急って'],
          correctAnswer: '急いで',
          explanation: 'Nhóm 1 đuôi ぎ chuyển sang いで.',
        },
      ],
    },
    {
      pattern: 'N が V (Hiện tượng tự nhiên) & すみませんが (Mở đầu lịch sự)',
      meaningVi: 'Mô tả hiện tượng trực tiếp trước mắt / Mở đầu lời nhờ vả',
      structure: '[Hiện tượng: 雨・雪・タクシー] + が + Vています / Vました  |  すみませんが、...',
      explanation:
        'Theo chuẩn Minna no Nihongo Bài 14: khi miêu tả hiện tượng tự nhiên hoặc cảnh tượng vừa đập vào mắt (trời đang mưa, xe đến rồi), chủ ngữ đi với trợ từ が. Đồng thời trước lời nhờ Vて ください luôn thêm 「すみませんが…」 để giữ lịch sự.',
      examples: [
        { jp: 'あ、雨が降っていますよ。', vi: 'Ôi, trời đang mưa kìa.' },
        { jp: 'すみませんが、もう少しゆっくり話してください。', vi: 'Xin lỗi, vui lòng nói chậm hơn một chút ạ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền trợ từ đúng mô tả thời tiết trước mắt: 外で雨（　）降っています。',
          options: ['が', 'を', 'へ', 'で'],
          correctAnswer: 'が',
          explanation: 'Miêu tả hiện tượng tự nhiên trước mắt dùng trợ từ が (雨が降っています).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể て của 消します (tắt) là:',
          options: ['消して', '消って', '消いで', '消んで'],
          correctAnswer: '消して',
          explanation: 'Động từ nhóm 1 đuôi し chuyển thành して.',
        },
      ],
    },
  ],
  15: [
    {
      pattern: 'Vて いません / 知りません (Phủ định trạng thái & "Không biết")',
      meaningVi: 'Chưa biết / Không biết / Đang không làm gì',
      structure: '知っています (Biết)  ↔  知りません (Không biết — KHÔNG dùng 知っていません)',
      explanation:
        'Một lỗi kinh điển ở N5: khẳng định "tôi biết" phải dùng 知っています, nhưng phủ định "tôi không biết" lại dùng 知りません (KHÔNG nói 知っていません). Với tình trạng hôn nhân "chưa kết hôn" dùng 結婚していません.',
      examples: [
        { jp: 'ミラーさんの電話番号を知っていますか。— いいえ、知りません。', vi: 'Bạn có biết số điện thoại anh Miller không? — Không, tôi không biết.' },
        { jp: '姉はまだ結婚していません。', vi: 'Chị gái tôi vẫn chưa kết hôn.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trả lời đúng cho "Bạn có biết địa chỉ của anh Tanaka không?": いいえ、（　）。',
          options: ['知りません', '知っていません', '知れません', '知らなくています'],
          correctAnswer: '知りません',
          explanation: 'Phủ định của 知っています luôn là 知りません.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Tôi vẫn chưa kết hôn": まだ（　）。',
          options: ['結婚していません', '結婚しません', '結婚しませんでした', '結婚しなかった'],
          correctAnswer: '結婚していません',
          explanation: 'Tình trạng chưa kết hôn tính đến hiện tại dùng 結婚していません.',
        },
      ],
    },
    {
      pattern: 'Vて います (Nghề nghiệp, nơi sống & Kết quả kéo dài) vs Vます',
      meaningVi: 'Phân biệt trạng thái công việc/cư trú đang kéo dài và thói quen thông thường',
      structure: '家族と住んでいます  |  ITの会社で働いています  |  結婚しています',
      explanation:
        'Trong Minna Bài 15, Vて います không còn là "đang làm ngay lúc này" (Bài 14) mà diễn tả nghề nghiệp, nơi cư trú, trạng thái sở hữu hoặc kết quả hành động duy trì dài hạn (持っている, 売っている, 住んでいる).',
      examples: [
        { jp: '家族はハノイに住んでいます。', vi: 'Gia đình tôi đang sống ở Hà Nội.' },
        { jp: 'このスーパーで日本の食品を売っています。', vi: 'Siêu thị này có bán thực phẩm Nhật Bản.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Bố tôi đang làm việc ở công ty Nhật": 父は日本の会社で（　）。',
          options: ['働いています', '働きません', '働いてください', '働きましょう'],
          correctAnswer: '働いています',
          explanation: 'Nghề nghiệp cố định / nơi làm việc hiện tại dùng Vて います.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Xin phép ngồi vào ghế: ここに（　）もいいですか。',
          options: ['座って', '座て', '座んで', '座いて'],
          correctAnswer: '座って',
          explanation: '座ります nhóm 1 đuôi り -> 座って.',
        },
      ],
    },
  ],
  16: [
    {
      pattern: 'どうやって [Động từ] か (Hỏi cách thức / đường đi)',
      meaningVi: 'Làm bằng cách nào? Đi như thế nào?',
      structure: 'どうやって + [Hành động] + か',
      explanation:
        'Dùng どうやって để hỏi trình tự các bước thao tác một máy móc (máy ATM, máy bán vé) hoặc cách di chuyển từ điểm A đến điểm B, câu trả lời thường nối bằng V1て、V2て、V3ます.',
      examples: [
        { jp: '大学までどうやって行きますか。— 駅で電車に乗って、四つ目で降ります。', vi: 'Đến trường đại học đi thế nào? — Lên tàu ở ga rồi xuống ở bến thứ 4.' },
        { jp: 'この機械はどうやって使いますか。', vi: 'Máy này dùng như thế nào thế?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi cách rút tiền từ cây ATM: お金は（　）引き出しますか。',
          options: ['どうやって', 'どれ', 'どこ', 'どんな'],
          correctAnswer: 'どうやって',
          explanation: 'どうやって hỏi cách thức thực hiện từng bước.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Phân biệt lên tàu (乗ります) và xuống tàu (降ります) với trợ từ:',
          options: ['電車に乗って、駅で降ります', '電車で乗って、駅に降ります', '電車を乗って、駅へ降ります', '電車に乗って、駅を降ります'],
          correctAnswer: '電車に乗って、駅で降ります',
          explanation: '乗ります dùng に (lên phương tiện), 降ります dùng を (xuống khỏi xe) hoặc で (xuống tại ga).',
        },
      ],
    },
    {
      pattern: 'どれ / どの N (Chỉ định lựa chọn trong từ 3 vật trở lên)',
      meaningVi: 'Cái nào / N nào (Chuẩn Minna Bài 16)',
      structure: 'どれ + ですか  |  どの + [Danh từ] + ですか',
      explanation:
        'Theo đúng tiến trình Minna no Nihongo Bài 16: sau khi đã biết miêu tả đặc điểm tính từ (Bài 8 + nối tính từ Bài 16), ta học cách hỏi nhận diện giữa từ 3 vật/người trở lên bằng どれ (đứng một mình) và どの + Danh từ (kèm danh từ), trả lời bằng câu mô tả đặc điểm vừa học.',
      examples: [
        { jp: 'ミンさんの傘はどれですか。— あの青い傘です。', vi: 'Chiếc ô của Minh là cái nào? — Là chiếc ô màu xanh kia.' },
        { jp: '佐藤さんはどの人ですか。— あの背が高くて、親切そうな人です。', vi: 'Chị Sato là người nào vậy? — Là người dáng cao và trông thân thiện kia.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn từ hỏi đúng trước danh từ 本: あなたの辞書は（　）辞書ですか。',
          options: ['どの', 'どれ', 'なに', 'どう'],
          correctAnswer: 'どの',
          explanation: 'Trước danh từ phải dùng どの + N; nếu không có danh từ sau thì mới dùng どれ.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối tính từ いい (tốt) với tính từ tiếp theo: このパソコンは（　）、軽いです。',
          options: ['よくて', 'いくて', 'いいで', 'よくで'],
          correctAnswer: 'よくて',
          explanation: 'いい khi chia sang て luôn đổi thành よくて.',
        },
      ],
    },
  ],
  17: [
    {
      pattern: 'N まで vs N までに (Phân biệt "đến" và "trước hạn")',
      meaningVi: 'Làm liên tục đến mốc N vs Hoàn thành trước hạn chót N',
      structure: '[Mốc thời gian] + まで (Liên tục)  |  [Mốc thời gian] + までに (Hạn chót)',
      explanation:
        'Đây là cặp ngữ pháp rất hay ra thi JLPT! まで đi với hành động kéo dài liên tục (làm việc đến 5 giờ). までに đi với hành động kết thúc 1 lần mang tính hạn chót (nộp báo cáo trước 5 giờ).',
      examples: [
        { jp: '5時まで会社で働きます。', vi: 'Tôi làm việc ở công ty đến 5 giờ (liên tục).' },
        { jp: '5時までにレポートを出さなければなりません。', vi: 'Tôi phải nộp báo cáo trước 5 giờ (hạn chót).' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành câu hạn chót: 土曜日（　）本を返さなければなりません。',
          options: ['までに', 'まで', 'に', 'で'],
          correctAnswer: 'までに',
          explanation: '返します là hành động hạn chót hoàn thành 1 lần nên dùng までに.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể ない của 脱ぎます (cởi) và 払います (trả tiền) là:',
          options: ['脱がない・払わない', '脱がない・払いない', '脱ぎない・払わない', '脱かない・払あない'],
          correctAnswer: '脱がない・払わない',
          explanation: 'Nhóm 1 đuôi ぎ -> がない; đuôi い (払います) -> わない (không phải あない).',
        },
      ],
    },
    {
      pattern: 'Vなければなりません vs Vなくてもいいです (Nghĩa vụ vs Miễn trừ)',
      meaningVi: 'Phân biệt bắt buộc phải làm và không cần làm cũng được',
      structure: '～なければなりませんか。— はい、しなければなりません / いいえ、しなくてもいいです',
      explanation:
        'Chú ý cách trả lời câu hỏi nghĩa vụ "~なければなりませんか" (Có phải làm không?): Nếu không cần thì TUYỆT ĐỐI không dùng Vない でください ("xin đừng làm"), mà phải dùng Vなくてもいいです ("không làm cũng được").',
      examples: [
        { jp: '土曜日に出勤しなければなりませんか。— いいえ、来なくてもいいですよ。', vi: 'Thứ Bảy có phải đi làm không? — Không, không cần đến cũng được.' },
        { jp: 'パスポートを見せなければなりません。', vi: 'Phải xuất trình hộ chiếu.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể ない đúng của 吸います (hút) là:',
          options: ['吸わない', '吸あない', '吸いらない', '吸いない'],
          correctAnswer: '吸わない',
          explanation: 'Động từ nhóm 1 có chữ い trước ます luôn đổi thành わ + ない.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dịch "Không cần cởi giày cũng được": 靴を（　）。',
          options: ['脱がなくてもいいです', '脱がないでください', '脱がなければなりません', '脱いでください'],
          correctAnswer: '脱がなくてもいいです',
          explanation: 'Vなくてもいいです = Không làm V cũng được.',
        },
      ],
    },
  ],
  18: [
    {
      pattern: 'Thể từ điển Vる — Quy tắc chuyển từ thể ます sang Vる',
      meaningVi: 'Cách chia nguyên thể của 3 nhóm động từ',
      structure: 'Nhóm 1: cột い -> cột う  |  Nhóm 2: bỏ ます + る  |  Nhóm 3: します -> する / 来ます -> くる',
      explanation:
        'Nhóm 1: 買います -> 買う, 待ちます -> 待つ, 泳ぎます -> 泳ぐ, 読みます -> 読む, 話します -> 話す. Lưu ý các ngoại lệ nhóm 2 giống nhóm 1 như できます -> できる, 浴びます -> 浴びる, 起きます -> 起きる.',
      examples: [
        { jp: '漢字を読むことができます。', vi: 'Tôi có thể đọc được chữ Hán.' },
        { jp: 'この部屋でカードを使うことができますか。', vi: 'Ở phòng này có dùng được thẻ không?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể từ điển của 浴びます (tắm) và 泳ぎます (bơi) lần lượt là:',
          options: ['浴びる・泳ぐ', '浴びる・泳ぎる', '浴ぶ・泳ぐ', '浴びう・泳ぎう'],
          correctAnswer: '浴びる・泳ぐ',
          explanation: '浴びます là động từ nhóm 2 (bỏ ます + る); 泳ぎます là nhóm 1 (ぎ -> ぐ).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể từ điển của 来ます (đến) là:',
          options: ['くる（来る）', 'きる', 'くう', 'きまする'],
          correctAnswer: 'くる（来る）',
          explanation: 'Động từ bất quy tắc nhóm 3: 来ます -> くる.',
        },
      ],
    },
    {
      pattern: 'なかなか ～ない / ぜひ (Phó từ mức độ & mong muốn)',
      meaningVi: 'Mãi mà không thể... / Nhất định hãy...',
      structure: 'なかなか + [Phủ định]  |  ぜひ + [Vたい / Vてください]',
      explanation:
        'なかなか khi đi với động từ phủ định (chủ yếu thể khả năng hoặc chưa đạt) mang nghĩa "mãi mà không dễ dàng...". Phó từ ぜひ biểu thị mong muốn thiết tha ("nhất định nhé!").',
      examples: [
        { jp: '日本ではなかなか馬を見ることができません。', vi: 'Ở Nhật khó mà (mãi mà không) thấy được ngựa.' },
        { jp: 'ぜひ北海道へ行ってみたいです。', vi: 'Tôi rất muốn nhất định phải đi Hokkaido một lần.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn phó từ đi với phủ định "khó mà gặp được": 日本では（　）会うことができません。',
          options: ['なかなか', 'ぜひ', 'よく', 'もうすぐ'],
          correctAnswer: 'なかなか',
          explanation: 'なかなか + phủ định = khó mà, mãi mà không.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối đúng thứ tự thời gian: 食事の（　）、手を洗います。',
          options: ['まえに', 'あとで', 'ながら', 'とき'],
          correctAnswer: 'まえに',
          explanation: 'Danh từ + の + まえに: trước khi làm gì.',
        },
      ],
    },
  ],
  19: [
    {
      pattern: 'Thể た (Ta-form) — Quy tắc chia giống hệt thể て',
      meaningVi: 'Cách chuyển động từ sang thể た (đổi て -> た, で -> だ)',
      structure: '書いて -> 書いた  |  飲んで -> 飲んだ  |  して -> した  |  来て -> 来た',
      explanation:
        'Nếu đã thuộc cách chia thể て thì thể た cực kỳ đơn giản: chỉ cần thay chữ cái cuối て thành た, và で thành だ (例: 泳いで -> 泳いだ, 待って -> 待った, 読んで -> 読んだ).',
      examples: [
        { jp: '富士山に登ったことがあります。', vi: 'Tôi đã từng leo núi Phú Sĩ.' },
        { jp: 'すもうを見たことがありますか。— いいえ、一度もありません。', vi: 'Bạn từng xem Sumo chưa? — Chưa, chưa lần nào cả.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể た của 泊まります (ở trọ) và 泳ぎます (bơi) là:',
          options: ['泊まった・泳いだ', '泊まりた・泳ぎた', '泊まって・泳いで', '泊まんだ・泳いだ'],
          correctAnswer: '泊まった・泳いだ',
          explanation: 'り -> った, ぎ -> いだ.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trả lời phủ định nhấn mạnh "Chưa từng một lần nào" cho Vたことがありますか:',
          options: ['いいえ、一度もありません。', 'いいえ、したことがありませんでした。', 'いいえ、ありません。', 'いいえ、一度ありません。'],
          correctAnswer: 'いいえ、一度もありません。',
          explanation: '一度も + phủ định = chưa từng 1 lần nào.',
        },
      ],
    },
    {
      pattern: 'だんだん A-く / A-に なります (Biến đổi theo thời gian)',
      meaningVi: 'Dần dần trở nên / trở thành (Chuẩn Minna Bài 19)',
      structure: 'だんだん + A-く / A-に + なります',
      explanation:
        'Động từ なります (trở nên/thành) thường đi với phó từ だんだん (dần dần) để diễn tả sự biến đổi tự nhiên theo thời gian (ấm dần lên, giỏi dần lên). Khác với thì quá khứ Vました ở chỗ Vた ことがあります chỉ nói trải nghiệm sống.',
      examples: [
        { jp: '毎日練習して、日本語がだんだん上手になりました。', vi: 'Luyện tập mỗi ngày nên tiếng Nhật tôi giỏi dần lên.' },
        { jp: 'もうすぐ春になりますね。', vi: 'Sắp sang mùa xuân rồi nhỉ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Biến đổi tính từ 眠い (buồn ngủ) với なります:',
          options: ['眠くなりました', '眠いになりました', '眠になりました', '眠くりました'],
          correctAnswer: '眠くなりました',
          explanation: 'Tính từ い bỏ い thêm く + なります.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chia đúng cho "Con trai đã trở thành bác sĩ": 息子は医者（　）なりました。',
          options: ['に', 'く', 'で', 'を'],
          correctAnswer: 'に',
          explanation: 'Danh từ + に + なります.',
        },
      ],
    },
  ],
  20: [
    {
      pattern: 'Thể thông thường của động từ đặc biệt (ある・いる・している)',
      meaningVi: 'Rút gọn trong văn nói thân mật (Vている -> Vてる, ない -> ない)',
      structure: 'あります -> ある  |  ありません -> ない  |  Vています -> Vている (nói nhanh: Vてる)',
      explanation:
        'Trong câu thân mật, ありません KHÔNG chia thành あらない mà phải dùng ない! Động từ đang diễn ra Vています -> Vている (trong khẩu ngữ thường nuốt chữ い thành Vてる, ví dụ: 知ってる？).',
      examples: [
        { jp: '今、お金ある？ — ううん、今月はない。', vi: 'Giờ có tiền không? — Không, tháng này hết rồi.' },
        { jp: '田中さんの電話番号、知ってる？ — うん、知ってるよ。', vi: 'Biết số anh Tanaka không? — Ừ, biết chứ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể thông thường của ありません là:',
          options: ['ない', 'あらない', 'あれない', 'ありませんだ'],
          correctAnswer: 'ない',
          explanation: 'Thể phủ định thông thường của あります là ない.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chuyển sang thân mật: 明日は暇じゃありません。',
          options: ['明日は暇じゃない。', '明日は暇じゃなかった。', '明日は暇ない。', '明日は暇だない。'],
          correctAnswer: '明日は暇じゃない。',
          explanation: 'Danh từ / Tính từ な: じゃありません -> じゃない.',
        },
      ],
    },
    {
      pattern: 'Lược bỏ trợ từ và だ trong hội thoại thân mật',
      meaningVi: 'Quy tắc bỏ は・を・か và だ ở câu tính từ な/danh từ',
      structure: 'ご飯（を）食べる？  |  これ、おいしい（ね）  |  明日、暇？（Không dùng だ trước か/lên giọng)',
      explanation:
        'Trong câu hỏi thân mật với Danh từ hoặc Tính từ な, KHÔNG thêm だ trước dấu hỏi (nói 明日、暇？ chứ không nói 暇だ？). Phái nam có thể giữ だ ở câu khẳng định, còn câu trả lời nhẹ nhàng thường lược だ.',
      examples: [
        { jp: '明日、暇？ — うん、暇だよ。', vi: 'Mai rảnh không? — Ừ, rảnh đấy.' },
        { jp: 'コーヒー飲む？ — ううん、いま要らない。', vi: 'Uống cà phê không? — Không, giờ tớ không cần.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Câu hỏi thân mật đúng của "Hôm nay cậu có rảnh không?":',
          options: ['今日、暇？', '今日、暇だ？', '今日、暇な？', '今日、暇か？'],
          correctAnswer: '今日、暇？',
          explanation: 'Câu hỏi thân mật với tính từ な / danh từ bỏ だ và bỏ か, chỉ lên giọng.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Đáp lại "Không" trong văn nói thân mật bạn bè:',
          options: ['ううん', 'うん', 'いいえです', 'だめ'],
          correctAnswer: 'ううん',
          explanation: 'Thân mật: うん = はい (Có/Vâng), ううん = いいえ (Không).',
        },
      ],
    },
  ],
  21: [
    {
      pattern: 'Thể thông thường + と思います (Phủ định & So sánh quan điểm)',
      meaningVi: 'Tôi nghĩ là không... (～ないと思います)',
      structure: '[Thể thông thường (phủ định)] + と 思います',
      explanation:
        'Khi muốn nói "Tôi nghĩ là không ~", trong tiếng Nhật chia mệnh đề bên trong sang thể phủ định (～ないと思います) chứ không phủ định ở động từ ngoài (không nói ～と思いません nếu chỉ dự đoán sự việc).',
      examples: [
        { jp: '明日は雨が降らないと思います。', vi: 'Tôi nghĩ ngày mai trời sẽ không mưa.' },
        { jp: 'その仕事は無理じゃないと思います。', vi: 'Tôi nghĩ việc đó không đến mức bất khả thi đâu.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Tôi nghĩ anh ấy sẽ không đến": 彼は（　）と思います。',
          options: ['来ない', '来ます', '来る', '来ません'],
          correctAnswer: '来ない',
          explanation: 'Trước と 思います phải dùng Thể thông thường (来ません -> 来ない).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Với danh từ ở hiện tại trước と思います: 彼は日本人（　）と思います。',
          options: ['だ', 'です', 'な', 'の'],
          correctAnswer: 'だ',
          explanation: 'Danh từ / Tính từ な hiện tại khẳng định PHẢI giữ だ trước と 思います.',
        },
      ],
    },
    {
      pattern: 'N に ついて どう思いますか (Hỏi ý kiến về chủ đề N)',
      meaningVi: 'Bạn nghĩ sao về vấn đề N?',
      structure: '[Chủ đề N] + に ついて + どう思いますか',
      explanation:
        'Cấu trúc hỏi quan điểm của người khác về một vấn đề xã hội, sự kiện hoặc quy định. Có thể đồng tình bằng 「わたしもそう思います」 hoặc phản đối lịch sự bằng 「わたしはそう思いません」.',
      examples: [
        { jp: '日本の交通についてどう思いますか。— とても便利だと思います。', vi: 'Bạn nghĩ sao về giao thông Nhật? — Tôi thấy rất tiện lợi.' },
        { jp: '新しいデザインについて意見があります。', vi: 'Tôi có ý kiến về thiết kế mới.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng cụm từ "về": 日本の物価（　）どう思いますか。',
          options: ['について', 'によって', 'にとって', 'として'],
          correctAnswer: 'について',
          explanation: 'について nghĩa là "về (chủ đề)".',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trước でしょう？ với tính từ な (便利): 地下鉄は（　）でしょう？',
          options: ['便利', '便利だ', '便利な', '便利です'],
          correctAnswer: '便利',
          explanation: 'Trước でしょう？ danh từ và tính từ な BỎ だ.',
        },
      ],
    },
  ],
  22: [
    {
      pattern: 'Mệnh đề bổ nghĩa có chủ ngữ riêng: [N が V(thể thông thường)] + N2',
      meaningVi: 'Chuyển trợ từ は thành が trong mệnh đề bổ nghĩa danh từ',
      structure: '[Chủ ngữ trong mệnh đề] + が + [Động từ/Tính từ] + [Danh từ chính]',
      explanation:
        'Quy tắc vàng của mệnh đề định ngữ: bên trong mệnh đề bổ nghĩa cho danh từ, chủ ngữ phụ KHÔNG dùng trợ từ は mà bắt buộc phải dùng trợ từ が (hoặc の).',
      examples: [
        { jp: 'これは母が作ったケーキです。', vi: 'Đây là chiếc bánh mẹ tôi đã làm.' },
        { jp: 'わたしが住んでいる町は静かです。', vi: 'Thành phố nơi tôi đang sống rất yên tĩnh.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền trợ từ đúng cho chủ ngữ trong mệnh đề bổ nghĩa: これは田中さん（　）撮った写真です。',
          options: ['が', 'は', 'を', 'へ'],
          correctAnswer: 'が',
          explanation: 'Chủ ngữ trong mệnh đề định ngữ luôn dùng が (không dùng は).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trước danh từ 人 khi bổ nghĩa với tính từ な (親切): （　）人が好きです。',
          options: ['親切な', '親切だ', '親切に', '親切'],
          correctAnswer: '親切な',
          explanation: 'Tính từ な giữ な khi bổ nghĩa cho danh từ.',
        },
      ],
    },
    {
      pattern: 'どんな人が ～ですか (Miêu tả nhận diện người qua trang phục)',
      meaningVi: 'Người đang mặc / đội / đeo gì là ai?',
      structure: '[Trang phục] + を + 着ている / はいている / かぶっている / かけている + 人',
      explanation:
        'Để chỉ và nhận diện người đang mặc đồ gì ngay lúc nói, phải dùng thì tiếp diễn Vている trước danh từ 人 (chứ không dùng thì tương lai Vる).',
      examples: [
        { jp: 'あそこで眼鏡をかけている人はだれですか。', vi: 'Người đang đeo kính ở đằng kia là ai vậy?' },
        { jp: '白い帽子をかぶっている人が佐藤さんです。', vi: 'Người đang đội mũ trắng là anh Sato.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn động từ đúng cho giày và quần (靴・ズボン): 黒い靴を（　）人が兄です。',
          options: ['はいている', '着ている', 'かぶっている', 'かけている'],
          correctAnswer: 'はいている',
          explanation: 'Đồ mặc từ thắt lưng trở xuống (quần, váy, giày, tất) dùng はきます.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn động từ đúng cho mũ (帽子): 赤い帽子を（　）子どもがかわいいです。',
          options: ['かぶっている', 'かけている', 'はいている', '着ている'],
          correctAnswer: 'かぶっている',
          explanation: 'Đồ đội lên đầu (mũ, nón) dùng かぶります.',
        },
      ],
    },
  ],
  23: [
    {
      pattern: '[Vる vs Vた] + とき (Phân biệt hành động trước và sau mốc thời điểm)',
      meaningVi: 'Phân biệt nghĩa của Vる とき ("trước/lúc sắp") và Vた とき ("sau khi đã")',
      structure: 'Vる とき (Trước khi làm V)  ≠  Vた とき (Sau khi đã làm xong V)',
      explanation:
        'Sự khác biệt tinh tế nhưng rất quan trọng: 「日本へ行くとき、お土産を買います」 = Mua quà ở Việt Nam trước khi đi Nhật. 「日本へ行ったとき、カメラを買います」 = Sang đến Nhật rồi mới mua máy ảnh!',
      examples: [
        { jp: '国へ帰るとき、お土産を買います。', vi: 'Khi sắp về nước (lúc còn ở Nhật), tôi mua quà.' },
        { jp: '国へ帰ったとき、家族に会います。', vi: 'Khi đã về tới nước rồi, tôi gặp gia đình.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Lúc chuẩn bị ra ngoài, tôi nói いってきます": うちを（　）とき、「いってきます」と言います。',
          options: ['出る', '出た', '出て', '出ない'],
          correctAnswer: '出る',
          explanation: 'Nói trước khi bước ra khỏi nhà nên dùng thể từ điển Vる とき.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Sau khi về tới nhà, tôi nói ただいま": うちへ（　）とき、「ただいま」と言います。',
          options: ['帰った', '帰る', '帰って', '帰らない'],
          correctAnswer: '帰った',
          explanation: 'Về đến nhà rồi mới nói nên dùng thể quá khứ Vた とき.',
        },
      ],
    },
    {
      pattern: 'Vる と (Kết quả tất yếu — Tránh dùng với ý chí/mệnh lệnh)',
      meaningVi: 'Hễ cứ làm V1 thì tự nhiên dẫn tới V2',
      structure: '[V1る / V1ない] + と、[Kết quả tự nhiên / Chỉ đường / Máy móc vận hành]',
      explanation:
        'Mệnh đề sau と KHÔNG được chứa ý chí, mời rủ, mệnh lệnh (Vたい, Vてください, Vましょう). Nó chỉ diễn tả quy luật tự nhiên (mùa xuân đến thì hoa nở), máy móc (ấn nút thì vé ra) hoặc kết quả thấy ngay khi chỉ đường.',
      examples: [
        { jp: 'このボタンを押すと、お釣りが出ます。', vi: 'Ấn nút này thì tiền thừa rơi ra.' },
        { jp: 'まっすぐ行くと、右に駅があります。', vi: 'Đi thẳng thì bên phải có nhà ga.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Câu nào SAI ngữ pháp vì vế sau と mang ý nhờ vả?',
          options: ['駅に着くと、電話してください。', '春になると、花が咲きます。', '右へ曲がると、銀行があります。', 'ここを押すと、ドアが開きます。'],
          correctAnswer: '駅に着くと、電話してください。',
          explanation: 'Sau と không được dùng Vてください (phải dùng たら).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trợ từ dùng với động từ đi xuyên qua không gian (橋を渡ります・道を歩きます):',
          options: ['を', 'に', 'で', 'へ'],
          correctAnswer: 'を',
          explanation: 'Các động từ di chuyển qua một không gian (渡ります, 歩きます, 曲がります) dùng を.',
        },
      ],
    },
  ],
  24: [
    {
      pattern: '誰に Vて もらいましたか / 誰が Vて くれましたか',
      meaningVi: 'Đặt câu hỏi trong cấu trúc cho nhận hành động',
      structure: '誰に [Vてもらい]ましたか  |  誰が [Vてくれ]ましたか',
      explanation:
        'Chú ý chủ ngữ: với もらいます chủ ngữ là người nhận (わたし), người giúp đi với に (誰に). Với くれます chủ ngữ chính là người làm giúp, nên người làm giúp đi với trợ từ が (誰が).',
      examples: [
        { jp: '誰に日本語を教えてもらいましたか。— 田中さんに教えてもらいました。', vi: 'Bạn được ai dạy tiếng Nhật cho thế? — Được anh Tanaka dạy cho.' },
        { jp: '誰が駅まで送ってくれましたか。— 部長が送ってくれました。', vi: 'Ai đã tiễn bạn ra ga thế? — Trưởng phòng đã tiễn tôi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng trợ từ cho chủ thể thực hiện với くれます: 姉（　）セーターを買ってくれました。',
          options: ['が', 'に', 'を', 'から'],
          correctAnswer: 'が',
          explanation: 'Với くれます / Vてくれます, người thực hiện hành động cho mình luôn làm chủ ngữ đi với が (hoặc は).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Đổi chiều: わたしは姉（　）セーターを買ってもらいました。',
          options: ['に', 'が', 'を', 'へ'],
          correctAnswer: 'に',
          explanation: 'Với もらいます / Vてもらいます, người làm cho mình đi với trợ từ に (hoặc から).',
        },
      ],
    },
    {
      pattern: 'Vて あげます — Lưu ý phép lịch sự khi đề nghị giúp người trên',
      meaningVi: 'Cách nói khéo léo tránh hàm ý ban ơn',
      structure: 'Không dùng ～てあげます trực tiếp với cấp trên/người lạ  →  Dùng Vましょうか',
      explanation:
        'Vて あげます có sắc thái "làm ơn cho người khác", chỉ phù hợp với bạn thân, người nhà, người nhỏ tuổi hơn hoặc động vật. Với cấp trên/người lạ hãy dùng Vましょうか.',
      examples: [
        { jp: '妹に自転車を直してあげました。', vi: 'Tôi đã sửa xe đạp giúp em gái.' },
        { jp: '先生、荷物をお持ちしましょうか。（✖ 持ってあげます）', vi: 'Thầy ơi, để em xách đồ giúp thầy nhé?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Đề nghị giúp đỡ người lạ hoặc sếp nên dùng mẫu nào?',
          options: ['Vましょうか', 'Vてあげます', 'Vてくれます', 'Vてください'],
          correctAnswer: 'Vましょうか',
          explanation: 'Tránh dùng Vてあげます với người trên để khỏi bị coi là bề trên/ban ơn.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Bạn dẫn khách từ sân bay về khách sạn: 空港からホテルまで（　）あげました。',
          options: ['案内して', '案内し', '案内した', '案内する'],
          correctAnswer: '案内して',
          explanation: 'Động từ chia về thể て trước あげます.',
        },
      ],
    },
  ],
  25: [
    {
      pattern: 'もし ～たら / いくら ～ても (Cặp phó từ nhấn mạnh giả định & nhượng bộ)',
      meaningVi: 'Nếu giả sử ~ / Cho dù có ~ bao nhiêu đi nữa cũng...',
      structure: 'もし + [Câu] + たら  |  いくら + [Vても / Aくても / Nでも] + [Kết quả trái ngược]',
      explanation:
        'もし đặt đầu câu báo hiệu một giả thiết ít khả năng hoặc tưởng tượng ("giả sử như"). いくら đặt trước thể nhượng bộ để nhấn mạnh mức độ dù cao đến đâu kết quả vẫn không đổi.',
      examples: [
        { jp: 'もし1億円あったら、世界旅行をしたいです。', vi: 'Nếu giả sử có 100 triệu yên, tôi muốn đi du lịch vòng quanh thế giới.' },
        { jp: 'いくら高くても、必要なら買います。', vi: 'Cho dù đắt đến mấy, nếu cần thì tôi vẫn mua.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng cho cặp nhượng bộ: （　）頑張っても、間に合いませんでした。',
          options: ['いくら', 'もし', 'たぶん', 'ぜひ'],
          correctAnswer: 'いくら',
          explanation: 'いくら luôn đi cặp với ～ても (Cho dù... thế nào đi nữa).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chia thể nhượng bộ của tính từ な (便利) và danh từ (雨):',
          options: ['便利でも・雨でも', '便利ても・雨ても', '便利くても・雨くても', '便利なても・雨のても'],
          correctAnswer: '便利でも・雨でも',
          explanation: 'Tính từ な và Danh từ chia sang nhượng bộ dùng でも.',
        },
      ],
    },
    {
      pattern: 'Tổng hợp phân biệt ～と (Bài 23) vs ～たら (Bài 25)',
      meaningVi: 'Điều kiện tự nhiên tất yếu vs Điều kiện giả định & Ý chí',
      structure: 'Vる と (Kết quả tự động, KHÔNG dùng ý chí)  vs  Vたら (Mọi tình huống, CÓ dùng ý chí/nhờ vả)',
      explanation:
        'Tổng kết hai mẫu điều kiện quan trọng nhất N5: ～と (Bài 23) chỉ kết quả tất yếu như quy luật tự nhiên hoặc máy móc, không đi với ください/ましょう; còn ～たら (Bài 25) linh hoạt dùng cho cả giả thuyết tưởng tượng, mốc tương lai và hoàn toàn đi được với lời khuyên, rủ rê, mệnh lệnh.',
      examples: [
        { jp: '12時になったら、昼ご飯を食べに行きましょう。', vi: 'Khi nào tới 12 giờ thì chúng ta đi ăn trưa nhé.' },
        { jp: '仕事が終わったら、すぐ帰ります。', vi: 'Xong việc là tôi về ngay.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chia たら cho tính từ い (いい) và 高い:',
          options: ['よかったら・高かったら', 'いかったら・高いかったら', 'よくたら・高くたら', 'いいだら・高いだら'],
          correctAnswer: 'よかったら・高かったら',
          explanation: 'Quá khứ よかった + ら -> よかったら; 高かった + ら -> 高かったら.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Nếu trời mưa thì không đi nữa": 雨が（　）、行きません。',
          options: ['降ったら', '降ると', '降って', '降るたら'],
          correctAnswer: '降ったら',
          explanation: '降ります -> 降った + ら -> 降ったら.',
        },
      ],
    },
  ],
};

