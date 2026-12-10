import { ExerciseType } from '@prisma/client';
import type { GrammarSeedItem } from './types';

export const EXTRA_FULL_N4_GRAMMAR: Record<number, GrammarSeedItem[]> = {
  26: [
    {
      pattern: '～んですか (Hỏi xác nhận điều vừa nhìn thấy / nghe thấy)',
      meaningVi: 'Bạn đang làm gì thế à? / Có chuyện gì thế?',
      structure: '[Thể thông thường (Aな / N + な)] + んですか',
      explanation:
        'Khác với んです để giải thích lý do, ～んですか dùng khi người nói nhận thấy dấu hiệu rõ ràng từ người nghe (cầm ô, mặc vest, sắc mặt kém) muốn hỏi xác nhận hoặc hỏi nguyên nhân đằng sau tình huống đó.',
      examples: [
        { jp: 'どこかへ出かけるんですか。', vi: 'Bạn sắp đi đâu đấy à?' },
        { jp: 'どうして遅れたんですか。— バスが来なかったんです。', vi: 'Sao bạn lại đến muộn thế? — Tại xe buýt không tới ạ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thấy bạn đeo túi lớn, hỏi xác nhận: 旅行に（　）んですか。',
          options: ['行く', '行きます', '行って', '行くだ'],
          correctAnswer: '行く',
          explanation: 'Trước んです dùng Thể thông thường.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Với Danh từ / Tính từ な ở hiện tại khẳng định trước んです:',
          options: ['な + んです', 'だ + んです', 'の + んです', 'に + んです'],
          correctAnswer: 'な + んです',
          explanation: 'Danh từ và Tính từ な đổi だ thành な trước んです (ví dụ: 病気なんです).',
        },
      ],
    },
    {
      pattern: '～んですが、Vて いただけませんか (Mở đầu lịch sự khi nhờ vả / xin lời khuyên)',
      meaningVi: 'Tôi đang gặp vấn đề là..., anh/chị có thể ~ giúp tôi được không?',
      structure: '[Trình bày tình huống] + んですが、+ [Vて いただけませんか / ～たら いいですか]',
      explanation:
        '～んですが đứng ở cuối vế dẫn nhập giúp câu nhờ vả hoặc câu hỏi xin chỉ dẫn trở nên mềm mại, có ngữ cảnh rõ ràng và rất tự nhiên trong tiếng Nhật.',
      examples: [
        { jp: '日本語の新聞を読みたいんですが、いい辞書がありませんか。', vi: 'Tôi muốn đọc báo tiếng Nhật, không biết có cuốn từ điển nào hay không?' },
        { jp: 'ゴミを出したいんですが、どこに出したらいいですか。', vi: 'Tôi muốn đổ rác thì bỏ ở đâu được ạ?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Xin phép sếp xem giúp tài liệu: ちょっと見て（　）。',
          options: ['いただけませんか', 'くれませんか', 'あげませんか', 'もらいませんか'],
          correctAnswer: 'いただけませんか',
          explanation: 'Vて いただけませんか là cách nhờ vả kính trọng hơn Vて くれませんか.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi xin lời khuyên "Nên mua ở đâu?": どこで（　）いいですか。',
          options: ['買ったら', '買うたら', '買って', '買いたら'],
          correctAnswer: '買ったら',
          explanation: 'Từ để hỏi + Vたら いいですか = Nên làm V như thế nào?',
        },
      ],
    },
  ],
  27: [
    {
      pattern: 'Thể khả năng + Trợ từ が (Thay を thành が)',
      meaningVi: 'Năng lực làm được một hành động nào đó',
      structure: '[Danh từ] + が + [Động từ thể khả năng] (Phủ định: ～ません)',
      explanation:
        'Khi động từ chuyển sang thể khả năng (đọc được, viết được, nói được, làm được), tân ngữ đi kèm thường dùng trợ từ が thay vì を (ví dụ: 日本語が話せます). Riêng các động từ như わかります・できます cũng luôn đi với が.',
      examples: [
        { jp: '田中さんは漢字が書けます。', vi: 'Anh Tanaka viết được chữ Hán.' },
        { jp: 'この店でクレジットカードが使えますか。', vi: 'Ở tiệm này có dùng được thẻ tín dụng không?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể khả năng của 食べます và 来ます lần lượt là:',
          options: ['食べられます・こられます', '食べれます・きれます', '食べえます・くれます', '食べます・きます'],
          correctAnswer: '食べられます・こられます',
          explanation: 'Nhóm 2: bỏ ます + られる; Nhóm 3 来ます -> こられる.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng trợ từ trước động từ khả năng: ひらがな（　）読めます。',
          options: ['が', 'で', 'へ', 'と'],
          correctAnswer: 'が',
          explanation: 'Động từ thể khả năng dùng が cho đối tượng thực hiện.',
        },
      ],
    },
    {
      pattern: 'は (Tương phản) — A は できますが、B は できません',
      meaningVi: 'A thì được nhưng B thì không (Nhấn mạnh đối lập)',
      structure: '[N1] は [Khả năng khẳng định] が、[N2] は [Khả năng phủ định]',
      explanation:
        'Khi so sánh hai đối tượng tương phản (hôm nay bận nhưng ngày mai rảnh, bia uống được nhưng rượu thì không), thay trợ từ が/を bằng は để làm nổi bật sự đối lập.',
      examples: [
        { jp: 'ひらがなは書けますが、漢字は書けません。', vi: 'Hiragana thì viết được nhưng Kanji thì không viết được.' },
        { jp: 'ビールは飲めますが、ワインは飲めません。', vi: 'Bia thì uống được chứ rượu vang thì không uống được.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dùng trợ từ đối lập: 英語は話せます（　）、フランス語は話せません。',
          options: ['が', 'から', 'ので', 'と'],
          correctAnswer: 'が',
          explanation: 'Liên từ が nối 2 vế đối lập.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Phân biệt "Tự nhiên nhìn thấy từ cửa sổ": 海が（　）。',
          options: ['見えます', '見られます', '見ます', '見せます'],
          correctAnswer: '見えます',
          explanation: 'Cảnh vật tự đập vào mắt không cần cố gắng dùng 見えます.',
        },
      ],
    },
  ],
  28: [
    {
      pattern: 'それに / それで (Từ nối thêm lý do và kết quả tự nhiên)',
      meaningVi: 'Hơn nữa, thêm vào đó (それに) / Vì vậy, thế nên (それで)',
      structure: '[Câu 1]。それに、[Câu 2 (bổ sung cùng chiều)]  |  [Câu 1]。それで、[Kết quả]',
      explanation:
        'Thường đi cặp với mẫu ～し、～し: dùng それに để cộng thêm ý cùng chiều ("thêm vào đó lại còn..."), còn それで nêu kết quả tự nhiên dẫn tới từ những lý do vừa kể ("bởi thế nên...").',
      examples: [
        { jp: 'このレストランは安いし、おいしいです。それに、駅からも近いです。', vi: 'Nhà hàng này vừa rẻ vừa ngon. Hơn nữa lại gần ga.' },
        { jp: '給料も安いし、休みも少ないです。それで、会社を辞めました。', vi: 'Lương thấp mà ngày nghỉ lại ít. Vì thế tôi đã nghỉ việc.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền liên từ hợp lý: 彼は優しいし、頭もいいです。（　）、歌も上手です。',
          options: ['それに', 'それで', 'しかし', 'でも'],
          correctAnswer: 'それに',
          explanation: 'Thêm một ưu điểm cùng chiều dùng それに (hơn nữa).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi nối 2 mệnh đề với ～し、～し, thể trước し phải là:',
          options: ['Thể thông thường', 'Thể ます', 'Thể て', 'Thể ý định'],
          correctAnswer: 'Thể thông thường',
          explanation: 'Cấu trúc ～し dùng Thể thông thường (khẳng định danh từ/tính từ な dùng だ + し).',
        },
      ],
    },
    {
      pattern: 'よく ～ます / いつも ～ています (Thói quen & công việc hiện tại)',
      meaningVi: 'Hay làm gì / Thường xuyên duy trì hoạt động gì',
      structure: 'いつも / 毎週 + [Vている / Vています]',
      explanation:
        'Ở N4, Vています ngoài diễn tả hành động đang xảy ra ngay lúc nói còn diễn tả thói quen lặp đi lặp lại trong giai đoạn hiện tại (như đi làm thêm, tập thể dục mỗi sáng, dạy học tại trường).',
      examples: [
        { jp: 'わたしは毎日日本語を勉強しています。', vi: 'Ngày nào tôi cũng đang duy trì học tiếng Nhật.' },
        { jp: '休みにはよく音楽を聞きながら散歩しています。', vi: 'Ngày nghỉ tôi hay vừa nghe nhạc vừa đi dạo.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Ghép 2 hành động xảy ra đồng thời: コーヒーを（　）、新聞を読みます。',
          options: ['飲みながら', '飲んでながら', '飲むながら', '飲んだながら'],
          correctAnswer: '飲みながら',
          explanation: 'Động từ bỏ ます + ながら.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn đáp án đúng cho câu có động từ hành động chính ở ながら:',
          options: ['テレビを見ながら食事します', '食事しながらテレビを見ます (nếu hành động chính là ăn)', 'テレビを見って食事します', 'テレビを見ますながら食事します'],
          correctAnswer: 'テレビを見ながら食事します',
          explanation: 'V2 (đứng sau) luôn là hành động chính, V1 trước ながら là hành động phụ đi kèm.',
        },
      ],
    },
  ],
  29: [
    {
      pattern: 'Tự động từ vs Ngoại động từ (Nhấn mạnh trạng thái hiện tại)',
      meaningVi: 'Trạng thái không có chủ thể tác động (Tự động từ + が + ている)',
      structure: '[Vật] + が + [Tự động từ thể て] + います',
      explanation:
        'Khi mô tả hiện tượng đang tồn tại trước mắt (cửa đang mở, đèn đang tắt, cốc đang vỡ, túi đang rách) mà không nhắc tới ai làm, bắt buộc dùng TỰ ĐỘNG TỪ + が + ています.',
      examples: [
        { jp: 'あ、部屋の電気がついていますよ。', vi: 'Ồ, đèn phòng đang bật kìa.' },
        { jp: 'この椅子の足が折れています。', vi: 'Chân chiếc ghế này đang bị gãy.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn tự động từ đúng: 窓が（　）います。',
          options: ['開いて', '開けて', '締めて', '消して'],
          correctAnswer: '開いて',
          explanation: '開きます (tự động từ: mở ra) đi với が ています.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn câu diễn tả sự tiếc nuối: 財布を（　）。',
          options: ['なくしてしまいました', 'なくしています', 'なくなってあります', 'なくします'],
          correctAnswer: 'なくしてしまいました',
          explanation: 'Vて しまいました thể hiện sự lỡ/tiếc nuối không mong muốn.',
        },
      ],
    },
    {
      pattern: 'どこかに / どこかで (Bất định trong sự cố quên/mất)',
      meaningVi: 'Quên hoặc làm rơi ở một nơi nào đó không nhớ rõ',
      structure: 'どこかに [Vật] を 忘れました / 落としました',
      explanation:
        'Dùng どこか để chỉ địa điểm không xác định. Chú ý động từ 忘れます (để quên) và 落とします (làm rơi) gắn với nơi vật bị bỏ lại dùng trợ từ に.',
      examples: [
        { jp: '電車の中に傘を忘れてしまいました。', vi: 'Tôi lỡ để quên ô trên tàu mất rồi.' },
        { jp: 'どこかに鍵を落としてしまいました。', vi: 'Tôi lỡ làm rơi chìa khóa ở đâu đó mất rồi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền trợ từ nơi để quên đồ: タクシー（　）かばんを忘れてしまいました。',
          options: ['に', 'を', 'から', 'と'],
          correctAnswer: 'に',
          explanation: 'Động từ 忘れます dùng trợ từ に chỉ nơi để quên đồ.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Đọc xong hết quyển sách rồi": この本は全部（　）。',
          options: ['読んでしまいました', '読んでありました', '読んでおきました', '読まれました'],
          correctAnswer: '読んでしまいました',
          explanation: 'Vてしまいます còn mang nghĩa "hoàn thành trọn vẹn, dứt điểm".',
        },
      ],
    },
  ],
  30: [
    {
      pattern: 'Vて あります vs Vて います (Phân biệt trạng thái có chủ ý và tự nhiên)',
      meaningVi: 'Ai đó đã làm sẵn nên đang có trạng thái đó vs Trạng thái tự nhiên',
      structure: '[Vật] + が + [Ngoại động từ thể て] + あります  ≠  [Vật] + が + [Tự động từ thể て] + います',
      explanation:
        'Cùng nhìn một bông hoa cắm trong bình: nói 「花が飾ってあります」 = Có ai đó cố ý cắm trang trí sẵn ở đó. Còn thấy cửa sổ tự mở: 「窓が開いています」 = Tự động từ + ています.',
      examples: [
        { jp: '黒板に新しい漢字が書いてあります。', vi: 'Trên bảng có viết sẵn chữ Hán mới.' },
        { jp: '壁に大きい地図が貼ってあります。', vi: 'Trên tường có dán sẵn bản đồ lớn.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Ngoại động từ 並べます (xếp hàng) dùng với あります thế nào?',
          options: ['いすが並べてあります', 'いすが並んでいます', 'いすを並べてあります', 'いすに並べてあります'],
          correctAnswer: 'いすが並べてあります',
          explanation: 'Với [Nơi chốn] に [Vật] が [Ngoại động từ thể て] あります, vật dùng trợ từ が.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Phòng khách đã có khách đến, bạn giữ nguyên đồ dùng: そのままに（　）おいてください。',
          options: ['して', 'なって', 'ある', 'いる'],
          correctAnswer: 'して',
          explanation: 'そのままにしておきます = Giữ nguyên trạng thái như vậy.',
        },
      ],
    },
    {
      pattern: 'Vて おきます (Chuẩn bị trước 3 tình huống chính)',
      meaningVi: 'Làm trước để chuẩn bị / Làm sẵn sau khi kết thúc / Giữ nguyên',
      structure: '[Ngoại/Nội động từ thể て] + おきます',
      explanation:
        '3 sắc thái của Vておきます: (1) Chuẩn bị trước cho việc sắp tới (mua vé trước, ôn bài trước); (2) Dọn dẹp gọn gàng sau khi dùng xong (cất kéo lại chỗ cũ); (3) Cứ để nguyên trạng thái đó (mở sẵn cửa sổ cho mát).',
      examples: [
        { jp: '旅行のまえにホテルを予約しておきます。', vi: 'Trước chuyến đi tôi đặt trước khách sạn.' },
        { jp: '会議が終わったら、椅子を片付けておいてください。', vi: 'Họp xong hãy thu dọn ghế gọn gàng lại nhé.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trước khi thi hãy ôn tập sẵn: 試験のまえに（　）。',
          options: ['復習しておきます', '復習してあります', '復習してしまいます', '復習してきます'],
          correctAnswer: '復習しておきます',
          explanation: 'Hành động chuẩn bị trước cho một mục đích tương lai dùng Vておきます.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Trả lời "Vẫn chưa quyết định": まだ（　）。',
          options: ['決めていません', '決めませんでした', '決めてありません', '決めません'],
          correctAnswer: '決めていません',
          explanation: 'Chưa hoàn thành hành động tính tới hiện tại dùng まだ Vていません.',
        },
      ],
    },
  ],
  31: [
    {
      pattern: 'Thể ý định (意向形) — Quy tắc chia đầy đủ 3 nhóm & Dùng rủ rê thân mật',
      meaningVi: 'Chia thể ý định Vよう và dùng thay Vましょう trong văn nói thân mật',
      structure: 'Nhóm 1: cột い -> cột お + う (行こう)  |  Nhóm 2: bỏ ます + よう  |  Nhóm 3: しよう・こよう',
      explanation:
        'Ngoài mẫu ～ようと思っています (dự định kéo dài), thể ý định đứng một mình còn dùng như dạng thân mật của Vましょう ("Chúng mình cùng... đi!", "Để tớ... giúp cho!").',
      examples: [
        { jp: 'ちょっと休憩しようか。— うん、そうしよう。', vi: 'Nghỉ giải lao chút nhé? — Ừ, làm thế đi.' },
        { jp: '将来、自分の会社を作ろうと思っています。', vi: 'Tôi đang ấp ủ dự định tương lai sẽ lập công ty riêng.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể ý định của 休みます và 来ます lần lượt là:',
          options: ['休もう・こよう', '休みよう・きよう', '休もう・きよう', '休まう・こよう'],
          correctAnswer: '休もう・こよう',
          explanation: 'Nhóm 1 み -> もう (休もう); Nhóm 3 来ます -> こよう.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Tôi dự định không đi đâu vào kỳ nghỉ": 休みにどこへも（　）つもりです。',
          options: ['行かない', '行こう', '行く', '行った'],
          correctAnswer: '行かない',
          explanation: 'Dự định không làm gì: Vない + つもりです.',
        },
      ],
    },
    {
      pattern: 'まだ Vて いません (Diễn tả việc vẫn chưa thực hiện) & もうすぐ',
      meaningVi: 'Phân biệt kế hoạch cá nhân つもり và lịch trình khách quan 予定',
      structure: '[Vる / N の] + 予定です (Lịch trình công ty, chuyến bay, hội nghị)',
      explanation:
        'つもりです mang ý chí chủ quan của cá nhân ("tôi định"). 予定です diễn tả lịch trình, kế hoạch đã được ấn định rõ ràng (chuyến bay lúc 9h, tốt nghiệp tháng 6, dự kiến công tác).',
      examples: [
        { jp: '会議は3時に終わる予定です。', vi: 'Cuộc họp dự kiến kết thúc lúc 3 giờ.' },
        { jp: '来週から一週間出張の予定です。', vi: 'Theo lịch trình từ tuần sau tôi đi công tác 1 tuần.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Danh từ 出張 đi với 予定です dùng trợ từ gì?',
          options: ['出張の予定です', '出張予定です', '出張を予定です', '出張に予定です'],
          correctAnswer: '出張の予定です',
          explanation: 'Danh từ + の + 予定です.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể ý định của 続けます (tiếp tục) là:',
          options: ['続けよう', '続けおう', '続けろう', '続きよう'],
          correctAnswer: '続けよう',
          explanation: '続けます là động từ nhóm 2 nên bỏ ます thêm よう -> 続けよう.',
        },
      ],
    },
  ],
  32: [
    {
      pattern: 'Thể thông thường + でしょう vs かもしれません (Mức độ chắc chắn)',
      meaningVi: 'So sánh でしょう (chắc khoảng 70-80%) và かもしれません (có lẽ 40-50%)',
      structure: '[Thể thông thường (Aな / N bỏ だ)] + でしょう / かもしれません',
      explanation:
        'Cả hai đều là suy đoán không khẳng định 100%, nhưng でしょう có căn cứ tin cậy cao hơn (dựa vào dự báo thời tiết, kinh nghiệm), còn かもしれません thiên về khả năng xảy ra bất trắc/lo lắng ("biết đâu đấy").',
      examples: [
        { jp: '明日は晴れるでしょう。', vi: 'Ngày mai trời chắc sẽ nắng.' },
        { jp: '電車に遅れるかもしれませんから、急ぎましょう。', vi: 'Biết đâu sẽ bị trễ tàu đấy, nhanh lên thôi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn đáp án đúng với Danh từ 雨 trước かもしれません:',
          options: ['雨かもしれません', '雨だかもしれません', '雨なかもしれません', '雨のかもしれません'],
          correctAnswer: '雨かもしれません',
          explanation: 'Danh từ và Tính từ な BỎ だ trước かもしれません và でしょう.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Lời khuyên "Không nên thức khuya": 夜遅くまで（　）ほうがいいです。',
          options: ['起きない', '起きた', '起きる', '起きて'],
          correctAnswer: '起きない',
          explanation: 'Khuyên không nên làm gì: Vない + ほうがいいです.',
        },
      ],
    },
    {
      pattern: 'もしかしたら ～かもしれません / きっと ～でしょう',
      meaningVi: 'Cặp phó từ đi cùng mức độ suy đoán',
      structure: 'きっと + ... + でしょう (Chắc hẳn)  |  もしかしたら + ... + かもしれません (Có khi nào)',
      explanation:
        'Khi câu có từ khóa もしかしたら (biết đâu chừng) ở đầu câu thì cuối câu thường kết thúc bằng かもしれません. Ngược lại きっと (chắc chắn) hay đi cùng でしょう hoặc と思います.',
      examples: [
        { jp: 'もしかしたら、彼は来ないかもしれません。', vi: 'Có khi nào anh ấy không đến cũng nên.' },
        { jp: '毎日勉強しているから、きっと合格するでしょう。', vi: 'Vì học mỗi ngày nên chắc chắn sẽ đỗ thôi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Từ khóa đầu câu nào luôn đi cặp với かもしれません?',
          options: ['もしかしたら', 'ぜひ', '必ず', 'ぜったいに'],
          correctAnswer: 'もしかしたら',
          explanation: 'もしかしたら ～かもしれません = Biết đâu chừng có lẽ...',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Giới hạn tiền tối đa "Chỉ khoảng 3 vạn yên là mua được": 3万円（　）買えます。',
          options: ['で', 'に', 'を', 'から'],
          correctAnswer: 'で',
          explanation: 'Số lượng/giá tiền/thời gian + で biểu thị giới hạn tối đa để thực hiện việc gì.',
        },
      ],
    },
  ],
  33: [
    {
      pattern: 'Vなさい (Cách nói ra lệnh nhẹ hơn mệnh lệnh — Giáo viên / Cha mẹ)',
      meaningVi: 'Hãy làm V đi (Mệnh lệnh của thầy cô với học sinh, cha mẹ với con cái)',
      structure: '[V bỏ ます] + なさい',
      explanation:
        'Ngoài thể mệnh lệnh cứng rắn (Vろ/Vえ) dùng trong tình huống khẩn cấp hoặc biển báo, Vなさい (ghép V bỏ ます + なさい) dùng khi người trên bảo người dưới/học sinh/con cái làm việc gì đó.',
      examples: [
        { jp: 'テストを始めます。名前を書きなさい。', vi: 'Bắt đầu kiểm tra. Các em hãy viết tên vào.' },
        { jp: 'もう遅いですから、早く寝なさい。', vi: 'Muộn rồi đấy, mau đi ngủ đi con.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể mệnh lệnh của 逃げます (chạy trốn) và 急ぎます (nhanh lên) là:',
          options: ['逃げろ・急げ', '逃げな・急ぐな', '逃げろう・急ごう', '逃げますろ・急ぎえ'],
          correctAnswer: '逃げろ・急げ',
          explanation: 'Nhóm 2 bỏ ます + ろ (逃げろ); Nhóm 1 đổi cột い -> cột え (急げ).',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cô giáo dặn học sinh đọc kỹ đề: 問題をよく（　）。',
          options: ['読みなさい', '読めな', '読むな', '読まれて'],
          correctAnswer: '読みなさい',
          explanation: 'V bỏ ます + なさい (読みなさい) dùng cho giáo viên/bố mẹ.',
        },
      ],
    },
    {
      pattern: '[Câu trích dẫn] と 言って いました (Truyền đạt lại lời người khác nói)',
      meaningVi: 'Ai đó đã nói rằng... (Báo cáo lại lời nhắn)',
      structure: '[Người] は [Thể thông thường / Câu trực tiếp] + と 言っていました',
      explanation:
        'Dùng Vていました (thì tiếp diễn quá khứ) để truyền đạt lại lời nhắn hoặc thông báo của một người thứ ba cho người nghe. Rất hay dùng trong môi trường công sở Nhật Bản.',
      examples: [
        { jp: '田中さんは「明日休みます」と言っていました。', vi: 'Anh Tanaka bảo là "Ngày mai tôi xin nghỉ".' },
        { jp: '部長は会議が遅れると言っていました。', vi: 'Trưởng phòng nói là cuộc họp sẽ bị lùi giờ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể cấm chỉ "Không được hút thuốc ở đây": ここでたばこを（　）。',
          options: ['吸うな', '吸わないな', '吸え', '吸いしろ'],
          correctAnswer: '吸うな',
          explanation: 'Thể cấm chỉ: Thể từ điển (Vる) + な.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi ý nghĩa chữ Kanji trên biển báo: 「立入禁止」は（　）意味ですか。',
          options: ['どういう', 'どんな', 'なに', 'いくら'],
          correctAnswer: 'どういう',
          explanation: 'Hỏi giải thích định nghĩa dùng 「どういう意味ですか」.',
        },
      ],
    },
  ],
  34: [
    {
      pattern: 'Phân biệt V1ないで vs V1なくて (Trạng thái vs Nguyên nhân)',
      meaningVi: 'Làm V2 trong trạng thái không V1 vs Vì không V1 nên V2',
      structure: 'V1ないで、V2 (Hành động chọn lựa)  vs  V1なくて、V2 (Nguyên nhân tâm trạng/khó khăn)',
      explanation:
        '～ないで dùng khi nói "không làm V1 mà làm V2" (một lựa chọn/trạng thái kèm theo như không cho đường mà uống cà phê, không mang ô mà ra ngoài). Còn ～なくて là nguyên nhân không ý chí (học ở Bài 39 như không hiểu nên bối rối).',
      examples: [
        { jp: '砂糖を入れないで、コーヒーを飲みます。', vi: 'Tôi uống cà phê không cho đường.' },
        { jp: '昨日はどこへも行かないで、うちで休みました。', vi: 'Hôm qua tôi không đi đâu cả mà nghỉ ở nhà.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn dạng đúng cho "Không che ô mà đi học": 傘を（　）、学校へ行きました。',
          options: ['ささないで', 'ささなくて', 'ささない', 'さして'],
          correctAnswer: 'ささないで',
          explanation: 'Trạng thái không làm V1 để làm V2 dùng Vないで.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dùng "Sau khi làm việc A thì làm B" với danh từ 食事:',
          options: ['食事のあとで', '食事したあとで', '食事あとで', '食事にあとで'],
          correctAnswer: '食事のあとで',
          explanation: 'Danh từ + の + あとで; Động từ chia Vた + あとで.',
        },
      ],
    },
    {
      pattern: 'Phân biệt Vた あとで (Bài 34) vs Vて から (Bài 16)',
      meaningVi: 'Trình tự thời gian cách quãng hay nối tiếp liên hoàn',
      structure: '[Vた / N の] + あとで、V2  vs  V1て + から、V2',
      explanation:
        'Vて から (Bài 16) nhấn mạnh hai hành động nối liền mạch ngay sau khi V1 xong mới được làm V2; còn Vた あとで (Bài 34) linh hoạt hơn, chỉ đơn thuần sự việc V2 diễn ra sau mốc V1/danh từ N (có thể cách xa về thời gian).',
      examples: [
        { jp: 'わたしが言ったとおりに、書いてください。', vi: 'Hãy viết đúng theo như những gì tôi đã nói.' },
        { jp: '説明書を読んだあとで、組み立てました。', vi: 'Sau khi đọc sách hướng dẫn, tôi đã lắp ráp.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành câu "Hãy gấp theo đường nét đứt": 線（　）、折ってください。',
          options: ['のとおりに', 'とおりに', 'あとで', 'まえに'],
          correctAnswer: 'のとおりに',
          explanation: 'Danh từ 線 kết nối với とおりに bằng の.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Động từ trước あとで phải chia ở thể nào?',
          options: ['Thể た (Vた)', 'Thể từ điển (Vる)', 'Thể ない (Vない)', 'Thể て (Vて)'],
          correctAnswer: 'Thể た (Vた)',
          explanation: 'Vた + あとで (ngược với Vる + まえに).',
        },
      ],
    },
  ],
  35: [
    {
      pattern: 'Quy tắc chia Thể điều kiện ば cho Động từ, Tính từ い/な & Danh từ',
      meaningVi: 'Bảng chia tổng hợp Vば・Vなければ・Aければ・Nなら',
      structure: 'V nhóm 1: い->え+ば | V nhóm 2: る->れば | Vない: ない->なければ | Aい: い->ければ | Aな/N: なら',
      explanation:
        'Điểm cần nhớ: động từ phủ định chuyển sang điều kiện là ～なければ (行く -> 行けば, 行かない -> 行かなければ). Tính từ いい luôn chia thành よければ!',
      examples: [
        { jp: '安ければ、買います。高ければ、買いません。', vi: 'Nếu rẻ thì mua, nếu đắt thì không mua.' },
        { jp: '天気がよければ、花見に行きましょう。', vi: 'Nếu thời tiết đẹp thì chúng ta đi ngắm hoa nhé.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể điều kiện ば của いい (tốt) và 咲きます (nở) lần lượt là:',
          options: ['よければ・咲けば', 'いければ・咲けば', 'よければ・咲きますば', 'いいなら・咲くれば'],
          correctAnswer: 'よければ・咲けば',
          explanation: 'いい -> よければ; 咲きます (nhóm 1) -> 咲けば.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể điều kiện phủ định của わかります (hiểu):',
          options: ['分からなければ', '分からば', '分からなけば', '分かりないば'],
          correctAnswer: '分からなければ',
          explanation: '分からない -> 分からなければ.',
        },
      ],
    },
    {
      pattern: 'Từ để hỏi + Vば いいですか (Hỏi xin lời khuyên: Làm thế nào thì được?)',
      meaningVi: 'Nên làm thế nào thì ổn ạ? (Lịch sự hơn Vたらいいですか)',
      structure: '[Từ để hỏi: どう・どこへ・いつ・だれに] + Vば いいですか',
      explanation:
        'So với mẫu Bài 26 (Vたら いいですか), dùng thể điều kiện Vば いいですか mang sắc thái trang trọng, khách quan hơn khi hỏi nhân viên cửa hàng, giáo viên hoặc thủ tục hành chính.',
      examples: [
        { jp: 'パソコンが壊れたんですが、どこへ持って行けばいいですか。', vi: 'Máy tính hỏng rồi, tôi nên mang tới đâu sửa thì được ạ?' },
        { jp: 'この書類はどう書けばいいですか。', vi: 'Tài liệu này phải viết như thế nào ạ?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hỏi "Làm thế nào thì đỗ kỳ thi N4?": どう（　）、合格できますか。',
          options: ['勉強すれば', '勉強したらば', '勉強するば', '勉強しれば'],
          correctAnswer: '勉強すれば',
          explanation: 'します (nhóm 3) chuyển sang thể ば là すれば.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cấu trúc "Càng ~ càng ~": 日本語は勉強（　）面白くなります。',
          options: ['すればするほど', 'するばするほど', 'するとするほど', 'したらするほど'],
          correctAnswer: 'すればするほど',
          explanation: 'Vば Vほど: càng làm V càng...',
        },
      ],
    },
  ],
  36: [
    {
      pattern: 'N が できるようになります (Có thể làm được điều trước đây chưa làm được)',
      meaningVi: 'Sự biến đổi về năng lực mới hình thành',
      structure: '[Danh từ / Vること] + が できるようになります',
      explanation:
        'Diễn tả một kỹ năng hoặc trạng thái khả năng mà trước đây không có, nay đã đạt được nhờ luyện tập hoặc thời gian (từ không biết bơi thành bơi được, từ chưa nói được thành nói được tiếng Nhật).',
      examples: [
        { jp: '半年練習して、やっと日本語が話せるようになりました。', vi: 'Luyện tập nửa năm cuối cùng tôi cũng nói được tiếng Nhật rồi.' },
        { jp: '子どもが一人で着物を着られるようになりました。', vi: 'Con tôi đã tự mặc được Kimono một mình rồi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Gần đây đã đọc được báo tiếng Nhật": 最近日本の新聞が（　）。',
          options: ['読めるようになりました', '読むようにしています', '読むことができますでした', '読まれるようになりました'],
          correctAnswer: '読めるようになりました',
          explanation: 'Biến đổi từ chưa làm được sang làm được dùng V(khả năng) + ようになりました.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể hiện sự cố gắng duy trì thói quen "Cố gắng không ăn đồ ngọt": 甘いものを（　）。',
          options: ['食べないようにしています', '食べないようになります', '食べないように', '食べなくなります'],
          correctAnswer: '食べないようにしています',
          explanation: 'Vる / Vない + ようにしています = Cố gắng duy trì thói quen.',
        },
      ],
    },
    {
      pattern: 'Vない ように / ようにしてください (Mục đích tránh rủi ro & Nhắc nhở nhẹ nhàng)',
      meaningVi: 'Để không bị... / Hãy chú ý cố gắng làm (hoặc không làm)...',
      structure: '[V không ý chí / Vない] + ように、...  |  [Vる / Vない] + ようにしてください',
      explanation:
        '～ようにしてください là cách nhắc nhở, khuyên bảo lịch sự giúp người nghe duy trì thói quen (Hãy cố gắng đến đúng giờ nhé, hãy chú ý đừng quên hộ chiếu nhé).',
      examples: [
        { jp: 'パスポートを忘れないように、気をつけてください。', vi: 'Hãy cẩn thận để không quên hộ chiếu nhé.' },
        { jp: '毎日少しでも日本語を話すようにしてください。', vi: 'Mỗi ngày hãy cố gắng nói tiếng Nhật dù chỉ một chút nhé.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nhắc nhở lịch sự "Hãy cố gắng không đi muộn": 遅刻（　）。',
          options: ['しないようにしてください', 'しないようになってください', 'するなください', 'しなくてもいいです'],
          correctAnswer: 'しないようにしてください',
          explanation: 'Khuyên nhủ duy trì nỗ lực dùng Vないようにしてください.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng: 前がよく（　）、眼鏡をかけます。',
          options: ['見えるように', '見るように', '見られるために', '見えたように'],
          correctAnswer: '見えるように',
          explanation: 'Động từ không ý chí 見えます đi với ように để chỉ mục đích.',
        },
      ],
    },
  ],
  37: [
    {
      pattern: 'Bị động sở hữu / bị động gây phiền toái (迷惑の受身)',
      meaningVi: 'Bị ai đó làm ảnh hưởng đến đồ vật/bộ phận của mình hoặc bị tác động ngoài ý muốn',
      structure: '[Nạn nhân] は [Người gây ra] に [Đồ vật/Bộ phận] を V(bị động)',
      explanation:
        'Điểm đặc biệt của tiếng Nhật: ngay cả khi người ta giẫm vào CHÂN của mình hoặc trộm ĐỒ của mình, chủ ngữ vẫn là TÔI (わたしは), còn chân/đồ giữ trợ từ を (足を踏まれました, 財布を盗まれました). Kể cả tự động từ cũng chia bị động gây phiền: 雨に降られました (Bị dính mưa).',
      examples: [
        { jp: '電車の中で隣の人に足を踏まれました。', vi: 'Trên tàu điện tôi bị người bên cạnh giẫm lên chân.' },
        { jp: '帰る途中で雨に降られて、濡れてしまいました。', vi: 'Giữa đường về bị dính mưa nên ướt hết cả.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chuyển câu "Tôi bị em làm hỏng máy ảnh": わたしは弟にカメラ（　）。',
          options: ['を壊されました', 'が壊されました', 'に壊れました', 'を壊しました'],
          correctAnswer: 'を壊されました',
          explanation: 'Bị động gián tiếp/sở hữu giữ nguyên tân ngữ カメラ を và chia động từ sang bị động.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể bị động của 盗みます (trộm) và 招待します (mời) là:',
          options: ['盗まれる・招待される', '盗みれる・招待しれる', '盗まれる・招待させる', '盗ませる・招待される'],
          correctAnswer: '盗まれる・招待される',
          explanation: 'Nhóm 1 (み -> ま + れる); Nhóm 3 (します -> される).',
        },
      ],
    },
    {
      pattern: 'N1 から 造られます (Sản xuất từ nguyên liệu thô đã biến đổi chất)',
      meaningVi: 'Phân biệt から (biến đổi chất) và で (giữ nguyên chất liệu)',
      structure: '[Sản phẩm] + は + [Nguyên liệu] + から / で + 造られます',
      explanation:
        'Khi nói về vật liệu chế tạo sản phẩm ở thể bị động: dùng から khi nguyên liệu biến đổi tính chất không còn nhận ra (rượu từ gạo, giấy từ gỗ), dùng で khi nhìn thấy rõ chất liệu (bàn bằng gỗ, nhẫn bằng vàng).',
      examples: [
        { jp: '日本酒はお米から造られます。', vi: 'Rượu Sake Nhật được làm từ gạo.' },
        { jp: '昔の日本の家は木で建てられました。', vi: 'Nhà cổ Nhật Bản được xây dựng bằng gỗ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Bia làm từ lúa mạch (biến chất hoàn toàn): ビールは麦（　）造られます。',
          options: ['から', 'で', 'によって', 'に'],
          correctAnswer: 'から',
          explanation: 'Nguyên liệu lên men/biến đổi chất dùng から.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Tác giả sáng tác nên kiệt tác dùng cụm từ nào?',
          options: ['によって', 'から', 'について', 'ために'],
          correctAnswer: 'によって',
          explanation: 'Tác phẩm văn học/kiến trúc bị động bởi tác giả dùng によって.',
        },
      ],
    },
  ],
  38: [
    {
      pattern: 'Vる の は [Tính từ] です (Đánh giá tính chất hành động) vs Vこと',
      meaningVi: 'Việc làm V thì khó / vui / vất vả / nguy hiểm...',
      structure: '[Thể thông thường (hiện tại Vる)] + の + は + [A-い / A-な] + です',
      explanation:
        'の đứng sau động từ biến cụm động từ thành danh từ ("việc..."). Với các tính từ đánh giá cảm giác (楽しい, 難しい, 大変, 危険, 面白い) thường dùng のは hơn là ことは.',
      examples: [
        { jp: '漢字を覚えるのは難しいですが、面白いです。', vi: 'Việc nhớ chữ Hán khó nhưng thú vị.' },
        { jp: '一人で外国に住むのは大変でしょう。', vi: 'Việc sống một mình ở nước ngoài chắc vất vả nhỉ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền trợ từ danh từ hóa trước 好きです: わたしは星を見る（　）好きです。',
          options: ['のが', 'のを', 'のは', 'ことに'],
          correctAnswer: 'のが',
          explanation: '好き・嫌い・上手・下手 luôn đi với trợ từ が -> のが.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối với động từ 忘れました (quên việc gì): 電気を消す（　）忘れました。',
          options: ['のを', 'のが', 'のは', 'のに'],
          correctAnswer: 'のを',
          explanation: '忘れました là ngoại động từ cần tân ngữ を -> のを.',
        },
      ],
    },
    {
      pattern: 'Aが Vしたのは N です (Câu chẻ nhấn mạnh thông tin)',
      meaningVi: 'Chính [N] là thứ / nơi / lúc mà A đã làm V',
      structure: '[Chủ thể] が [Hành động] + のは + [Thông tin muốn nhấn mạnh] + です',
      explanation:
        'Cấu trúc câu chẻ (Cleft sentence) cực kỳ thông dụng để nhấn mạnh thời điểm, địa điểm hoặc đối tượng thực hiện hành động nào đó ("Nơi tôi sinh ra là Việt Nam", "Người viết bức thư này là anh ấy").',
      examples: [
        { jp: 'わたしが生まれたのはベトナムの小さい町です。', vi: 'Nơi tôi sinh ra là một thị trấn nhỏ ở Việt Nam.' },
        { jp: '兄が結婚したのは去年の10月です。', vi: 'Thời điểm anh trai tôi kết hôn là tháng 10 năm ngoái.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành câu nhấn mạnh nơi gặp mặt: 初めて会った（　）東京の駅です。',
          options: ['のは', 'のが', 'のを', 'ことは'],
          correctAnswer: 'のは',
          explanation: 'Câu chẻ nhấn mạnh dùng [Mệnh đề] のは [N] です.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Với tính từ な (静か) trước のを知っていますか (biết sự thật nào đó):',
          options: ['静かなのを', '静かだのを', '静かのを', '静かにのを'],
          correctAnswer: '静かなのを',
          explanation: 'Danh từ và Tính từ な đổi だ -> な trước の (ví dụ: 田中さんが病気なのを知っていますか).',
        },
      ],
    },
  ],
  39: [
    {
      pattern: 'Vて・Vなくて vs ので (Giới hạn nghiêm ngặt của vế sau Vて)',
      meaningVi: 'Phân biệt nguyên nhân Vて (chỉ đi với kết quả không ý chí) và ので',
      structure: 'Vて、[Cảm xúc / Phản ứng tự nhiên / Không thể]  ≠  Vので、[Ý chí / Mời rủ / Nhờ vả]',
      explanation:
        'Vế sau nguyên nhân Vて/Vなくて/Aくて/Nで CHỈ được dùng các từ biểu thị cảm xúc (嬉しい, びっくりした), trạng thái (困っている) hoặc bất khả năng (行けなかった). TUYỆT ĐỐI KHÔNG dùng mệnh lệnh/rủ rê/ý chí ở vế sau Vて (trường hợp đó phải dùng ので hoặc から)!',
      examples: [
        { jp: 'ニュースを聞いて、安心しました。', vi: 'Nghe tin xong tôi đã yên tâm.' },
        { jp: '用事があるので、お先に失礼します。（✖ 用事があって、お先に...）', vi: 'Vì có việc bận nên tôi xin phép về trước.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Câu nào ĐÚNG khi xin phép về sớm (ý chí cá nhân)?',
          options: ['熱があるので、早退します。', '熱があって、早退します。', '熱があるて、早退します。', '熱がなて、早退します。'],
          correctAnswer: '熱があるので、早退します。',
          explanation: 'Vế sau mang ý chí cá nhân (xin về sớm) phải dùng ので hoặc から, không dùng Vて.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chia nguyên nhân phủ định của わかりません (Không hiểu nên lo):',
          options: ['分からなくて心配です', '分からないで心配です', '分からず心配です', '分かりなくて心配です'],
          correctAnswer: '分からなくて心配です',
          explanation: 'Nguyên nhân phủ định luôn dùng ～なくて (không dùng ～ないで).',
        },
      ],
    },
    {
      pattern: 'N で、[Sự kiện / Thiên tai] & Aなくて / Nで',
      meaningVi: 'Vì nguyên nhân khách quan (bão, động đất, tai nạn, hỏng hóc)',
      structure: '[Danh từ sự cố: 台風・地震・事故・病気] + で、[Kết quả bị ảnh hưởng]',
      explanation:
        'Danh từ chỉ thiên tai, sự cố hay bệnh tật đi trực tiếp với trợ từ で để chỉ nguyên nhân gây ra hậu quả (tàu trễ, trường nghỉ, cây đổ).',
      examples: [
        { jp: '台風で飛行機が飛びませんでした。', vi: 'Vì bão nên máy bay không thể cất cánh.' },
        { jp: 'インフルエンザで学校を休みました。', vi: 'Vì bị cúm nên tôi đã nghỉ học.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng trợ từ nguyên nhân cho danh từ sự cố: 地震（　）、電車が止まりました。',
          options: ['で', 'を', 'に', 'へ'],
          correctAnswer: 'で',
          explanation: 'Danh từ thiên tai/sự cố + で chỉ nguyên nhân.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Cấu trúc với Danh từ/Tính từ な trước ので:',
          options: ['なので', 'だので', 'ので', 'にの'],
          correctAnswer: 'なので',
          explanation: 'Danh từ / Tính từ な đổi だ thành な trước ので (ví dụ: 日曜日なので).',
        },
      ],
    },
  ],
  40: [
    {
      pattern: 'A/N + かどうか vs [Từ để hỏi] + か (Quy tắc lược だ trong câu hỏi lồng)',
      meaningVi: 'Biết / Quên / Kiểm tra xem sự việc là gì hoặc có hay không',
      structure: '[N / Aな (bỏ だ)] + か / かどうか + [Động từ nhận thức: 分かります・知っています・確かめます]',
      explanation:
        'Bên trong câu hỏi lồng ～か hoặc ～かどうか, danh từ và tính từ な hiện tại khẳng định KHÔNG dùng だ (nói 誰が犯人か分かりません chứ không nói 犯人だか).',
      examples: [
        { jp: 'この薬が安全かどうか、調べてみます。', vi: 'Tôi sẽ thử kiểm tra xem thuốc này có an toàn không.' },
        { jp: '駅まで何分かかるか、教えてください。', vi: 'Hãy cho tôi biết mất mấy phút để ra đến ga.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn câu đúng với danh từ 休み (ngày nghỉ): 明日が（　）分かりません。',
          options: ['休みかどうか', '休みだかどうか', '休みなかどうか', '休みのどうか'],
          correctAnswer: '休みかどうか',
          explanation: 'Danh từ và Tính từ な BỎ だ trước か và かどうか.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi câu hỏi lồng ĐÃ CÓ từ để hỏi (いつ・どこ・だれ・なに) thì dùng gì?',
          options: ['Chỉ dùng か (không dùng かどうか)', 'Dùng かどうか', 'Dùng のか', 'Dùng と'],
          correctAnswer: 'Chỉ dùng か (không dùng かどうか)',
          explanation: 'Từ để hỏi đi với か; câu hỏi Yes/No không có từ để hỏi mới dùng かどうか.',
        },
      ],
    },
    {
      pattern: 'Vて みます — Chia trong lời mời và lời khuyên',
      meaningVi: 'Thử làm xem sao / Hãy thử làm xem nhé',
      structure: 'Vて みませんか (Thử làm không?)  |  Vて みてください (Hãy thử làm xem)  |  Vて みたいです (Muốn thử)',
      explanation:
        'Vì みます là động từ nhóm 2 nên rất hay được chia tiếp sang みます -> みたい (muốn thử), みてください (hãy thử đi), みました (đã thử và thấy kết quả).',
      examples: [
        { jp: 'おいしいですから、食べてみてください。', vi: 'Ngon lắm đấy, bạn ăn thử xem.' },
        { jp: '一度富士山に登ってみたいです。', vi: 'Tôi muốn một lần thử leo núi Phú Sĩ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Tôi muốn thử mặc Kimono": 着物を（　）です。',
          options: ['着てみたい', '着ってみる', '着てみる', '着てみない'],
          correctAnswer: '着てみたい',
          explanation: '着ます (nhóm 2) -> 着て + みます -> 着てみたいです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khách hàng thử cỡ giày: この靴を（　）もいいですか。',
          options: ['履いてみて', '履いてみって', '履いてあって', '履いておいて'],
          correctAnswer: '履いてみて',
          explanation: 'Thử làm hành động (đi thử giày) dùng Vてみます -> 履いてみて.',
        },
      ],
    },
  ],
  41: [
    {
      pattern: 'Động từ cho nhận phân tầng kính trọng (さしあげます・あげます・やります)',
      meaningVi: 'Phân biệt cấp bậc khi TẶNG ĐỒ (Trên - Ngang - Dưới/Động vật/Cây)',
      structure: 'Người trên: さしあげます  |  Ngang/Bạn bè: あげます  |  Con nhỏ/Động vật/Cây cối: やります',
      explanation:
        'Bảng quy chiếu N4 hoàn chỉnh: Cho đi (さしあげます > あげます > やります); Nhận vào (いただきます > もらいます); Người khác cho mình (くださいます > くれます). Lưu ý: 花に水をやります (Tưới nước cho hoa) luôn dùng やります.',
      examples: [
        { jp: '犬にえさをやりました。', vi: 'Tôi đã cho chó ăn.' },
        { jp: '社長にワインをさしあげました。', vi: 'Tôi đã biếu giám đốc chai rượu vang.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Tưới nước cho hoa dùng động từ nào?',
          options: ['花に水をやります', '花に水をさしあげます', '花に水をくださいます', '花に水をいただきます'],
          correctAnswer: '花に水をやります',
          explanation: 'Với thực vật, động vật, con cháu nhỏ dùng やります.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chuyển đúng câu "Tôi được thầy sửa lỗi phát âm cho": 先生に発音を（　）。',
          options: ['直していただきました', '直してくださりました', '直してあげました', '直してもらいました (kém kính trọng hơn)'],
          correctAnswer: '直していただきました',
          explanation: 'Chủ ngữ là bản thân nhận sự giúp đỡ từ thầy giáo (bề trên) dùng Vていただきました.',
        },
      ],
    },
    {
      pattern: 'Vて くださいませんか / Vて いただけませんか (Cấp độ lịch sự khi nhờ)',
      meaningVi: 'So sánh 3 mức độ nhờ vả từ lịch sự đến trang trọng',
      structure: 'Vて くれませんか (Thân mật-lịch sự)  <  Vて くださいませんか (Lịch sự)  <  Vて いただけませんか (Trang trọng)',
      explanation:
        'Dùng Vて くださいませんか khi nhờ đồng nghiệp/người lạ một cách lịch sự. Dùng Vて いただけませんか khi nhờ cấp trên, thầy cô, khách hàng.',
      examples: [
        { jp: 'すみませんが、コピー機の使い方を教えていただけませんか。', vi: 'Xin lỗi, anh/chị có thể chỉ giúp tôi cách dùng máy photo được không ạ?' },
        { jp: 'お忙しいところすみませんが、これを見てくださいませんか。', vi: 'Xin lỗi lúc anh đang bận, anh xem giúp tôi cái này được không ạ?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Mức độ nhờ vả trang trọng nhất đối với thầy cô hoặc giám đốc là:',
          options: ['Vて いただけませんか', 'Vて くれませんか', 'Vて ください', 'Vて あげませんか'],
          correctAnswer: 'Vて いただけませんか',
          explanation: 'Vていただけませんか là mức kính trọng nhất trong bộ ba nhờ vả.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thầy giáo đã chỉ đường cho tôi (chủ ngữ là 先生): 先生（　）駅まで送ってくださいました。',
          options: ['が', 'に', 'を', 'から'],
          correctAnswer: 'が',
          explanation: 'Với くださいます, người bề trên thực hiện hành động làm chủ ngữ đi với が/は.',
        },
      ],
    },
  ],
  42: [
    {
      pattern: 'N の ために (Vì lợi ích của N) vs Vる ために (Mục đích ý chí)',
      meaningVi: 'Vì gia đình / vì tương lai / vì hòa bình',
      structure: '[Danh từ] + の + ために  |  [V từ điển (có ý chí)] + ために',
      explanation:
        'Ngoài chỉ mục đích "để...", N の ために còn mang nghĩa "vì lợi ích của ai/cái gì" (家族のために働く = làm việc vì gia đình, 健康のために走る = chạy bộ vì sức khỏe). Chú ý trước ために luôn là V từ điển (Vる) hoặc Danh từ + の.',
      examples: [
        { jp: '家族のために、一生懸命働いています。', vi: 'Tôi đang làm việc chăm chỉ vì gia đình.' },
        { jp: '健康のために、毎日野菜を食べています。', vi: 'Vì sức khỏe, mỗi ngày tôi đều ăn rau.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng sau danh từ 留学: 留学（　）、お金を貯めています。',
          options: ['のために', 'ために', 'のに', 'ように'],
          correctAnswer: 'のために',
          explanation: 'Danh từ + の + ために.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn đúng cho công dụng của đồ vật: この鍋はスープを作る（　）使います。',
          options: ['のに', 'ために', 'ように', 'ので'],
          correctAnswer: 'のに',
          explanation: 'Vる + のに + 使います / 便利です / 役に立ちます (công dụng, đánh giá).',
        },
      ],
    },
    {
      pattern: 'Vる のに [Khoảng thời gian / Tiền] が かかります',
      meaningVi: 'Tốn bao nhiêu thời gian / tiền bạc để làm việc V',
      structure: '[V từ điển] + のに + [Thời gian / Tiền bạc] + が かかります',
      explanation:
        'Dùng Vるのに kết hợp với động từ かかります hoặc 要ります để tính toán chi phí/thời gian cần thiết hoàn thành một việc gì đó.',
      examples: [
        { jp: '大学を卒業するのに4年かかります。', vi: 'Để tốt nghiệp đại học mất 4 năm.' },
        { jp: 'この料理を作るのに30分しかかかりません。', vi: 'Để làm món ăn này chỉ mất 30 phút thôi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành: 日本へ行く（　）、飛行機のチケット代がたくさんかかります。',
          options: ['のに', 'ために', 'ように', 'から'],
          correctAnswer: 'のに',
          explanation: 'Mất thời gian/chi phí cho việc gì dùng Vる + のに + かかります.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Phân biệt: ように dùng với động từ khả năng (聞こえるように), còn ために dùng với:',
          options: ['Động từ mang ý chí chủ động (Vる)', 'Tính từ đuôi い', 'Động từ bị động', 'Động từ Vない'],
          correctAnswer: 'Động từ mang ý chí chủ động (Vる)',
          explanation: 'ために nối với V có ý chí và chủ ngữ 2 vế giống nhau.',
        },
      ],
    },
  ],
  43: [
    {
      pattern: 'Động từ bỏ ます + そうです (Sắp sửa xảy ra ngay trước mắt)',
      meaningVi: 'Dấu hiệu nhận biết sắp mưa, sắp rơi, sắp đứt, sắp gãy',
      structure: '今にも + [V bỏ ます] + そうです (Thường đi cùng phó từ 今にも)',
      explanation:
        'Khác với tính từ + そうです ("trông có vẻ"), khi gắn vào ĐỘNG TỪ bỏ ます thì そうです mang nghĩa "sắp sửa xảy ra ngay trước mắt" (mây đen kéo tới -> sắp mưa; cúc áo lỏng -> sắp rơi). Không dùng với trạng thái kéo dài mà dùng với biến cố tức thời.',
      examples: [
        { jp: 'あ、ボタンが取れそうですよ。', vi: 'Á, cúc áo sắp rơi ra rồi kìa!' },
        { jp: '空が暗くなりました。今にも雨が降りそうです。', vi: 'Bầu trời tối sầm lại rồi. Trời sắp sửa mưa đến nơi rồi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Phó từ thường đi kèm với Vそうです ("ngay lúc này sắp...") là:',
          options: ['今にも', 'もうすぐ (chỉ với Vる)', 'やっと', 'なかなか'],
          correctAnswer: '今にも',
          explanation: '今にも + V bỏ ます + そうです diễn tả sắp sửa tức thì.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Ngoại lệ của いい (tốt) và ない (không có) khi ghép với そうです:',
          options: ['よさそう・なさそう', 'いそう・ないそう', 'よそう・なそう', 'いさそう・なくそう'],
          correctAnswer: 'よさそう・なさそう',
          explanation: 'Đây là 2 ngoại lệ quan trọng nhất: いい -> よさそう, ない -> なさそう.',
        },
      ],
    },
    {
      pattern: 'そうです (Phủ định: ～そうもありません / ～そうにありません)',
      meaningVi: 'Chắc là không thể / Có vẻ không sắp xảy ra đâu',
      structure: '[V bỏ ます] + そうもありません / そうにありません  |  A + くなさそうです / じゃなさそうです',
      explanation:
        'Khi phủ định dự đoán động từ ("trời có vẻ chưa tạnh mưa đâu", "xe buýt có vẻ không kịp giờ đâu"), chuyển そうです thành そうもありません hoặc そうにありません.',
      examples: [
        { jp: '雨はまだやみそうもありません。', vi: 'Trời có vẻ vẫn chưa sắp tạnh mưa đâu.' },
        { jp: '電車が遅れているので、会議に間に合いそうにありません。', vi: 'Vì tàu đang trễ nên có vẻ không kịp họp rồi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Dịch "Kiện hàng có vẻ sẽ chưa đến hôm nay đâu": 荷物は今日（　）。',
          options: ['着きそうもありません', '着くそうじゃありません', '着きたそうです', '着いてきません'],
          correctAnswer: '着きそうもありません',
          explanation: 'Phủ định dự đoán động từ dùng V(bỏ ます) + そうもありません / そうにありません.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Sắc thái của Vて きます trong "ちょっと電話をかけてきます" là:',
          options: ['Đi làm việc gì rồi quay trở lại chỗ cũ', 'Làm từ quá khứ tới nay', 'Làm xong hẳn rồi về', 'Nhờ ai làm giùm'],
          correctAnswer: 'Đi làm việc gì rồi quay trở lại chỗ cũ',
          explanation: 'Vて きます ở Bài 43 mang nghĩa "đi (làm V) rồi quay lại ngay".',
        },
      ],
    },
  ],
  44: [
    {
      pattern: 'Vて しまいます / A-く(に) します vs なります',
      meaningVi: 'So sánh tác động chủ ý します và biến đổi tự nhiên なります',
      structure: '音を大きくします (Tôi vặn to âm lên)  ≠  音が大きくなります (Âm thanh tự to lên)',
      explanation:
        'A-くします / A-にします / Nにします diễn tả người nói CHỦ ĐỘNG tác động thay đổi trạng thái (cắt ngắn tóc, giảm giá xuống một nửa, chọn món cà ri). Còn なります đi với が cho sự biến đổi tự nhiên.',
      examples: [
        { jp: '髪をもう少し短くしてください。', vi: 'Hãy cắt tóc ngắn hơn một chút giúp tôi.' },
        { jp: '部屋をきれいにしました。', vi: 'Tôi đã dọn phòng sạch sẽ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Ở nhà hàng, khi gọi món "Tôi chọn món cơm cà ri": カレーライス（　）。',
          options: ['にします', 'になります', 'をなります', 'がします'],
          correctAnswer: 'にします',
          explanation: 'N に します diễn tả quyết định lựa chọn một món/phương án.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Chiếc máy này rất dễ sử dụng": この機械はとても（　）。',
          options: ['使いやすいです', '使うやすいです', '使ってやすいです', '使いにくい'],
          correctAnswer: '使いやすいです',
          explanation: 'V bỏ ます + やすい (dễ làm V) / にくい (khó làm V), chia như tính từ đuôi い.',
        },
      ],
    },
    {
      pattern: 'V bỏ ます + すぎます (Quá mức ở thể quá khứ / Tính từ cảm quan)',
      meaningVi: 'Quá mức chịu đựng hoặc tiêu chuẩn cho phép (Không dùng cho khen ngợi)',
      structure: '[V bỏ ます / A-い bỏ い / A-な] + すぎます (Nhóm 2 -> すぎます chia như V thường)',
      explanation:
        'Cảnh báo ngữ nghĩa: すぎます thường mang sắc thái chê bai/tiêu cực hoặc vượt mức cho phép (ăn quá nhiều nên đau bụng, đắt quá nên không mua), ít khi dùng để khen ngợi ("ngon quá" dùng とてもおいしい chứ hạn chế nói おいしすぎます). Ngoại lệ: いい -> よすぎます, ない -> なさすぎます.',
      examples: [
        { jp: '昨日お酒を飲みすぎて、頭が痛いです。', vi: 'Hôm qua uống rượu quá chén nên giờ đau đầu.' },
        { jp: 'この部屋は暗すぎて、本が読みにくいです。', vi: 'Phòng này tối quá nên rất khó đọc sách.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Số lượng ít quá": 数が（　）。',
          options: ['少なすぎます', '少ないすぎます', '少なくすぎます', '少なすぎるです'],
          correctAnswer: '少なすぎます',
          explanation: 'Tính từ い bỏ い thêm すぎます -> 少なすぎます.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Động từ 働きます ghép với すぎます thành:',
          options: ['働きすぎます', '働くすぎます', '働いてすぎます', '働かさすぎます'],
          correctAnswer: '働きすぎます',
          explanation: 'Động từ bỏ ます + すぎます.',
        },
      ],
    },
  ],
  45: [
    {
      pattern: 'N の 場合は / Aな 場合は (Phòng ngừa & quy định theo tình huống)',
      meaningVi: 'Trong trường hợp N / tình huống đặc biệt thì phải làm gì',
      structure: '[Vる / Vた / Vない / A-い / A-な + な / N + の] + 場合は、...',
      explanation:
        '場合は trang trọng hơn たら và とき, rất hay dùng trong hướng dẫn xử lý sự cố (cháy, động đất, trễ hẹn, mất thẻ) hoặc nội quy công ty/khách sạn. Danh từ nối bằng の場合は, tính từ な nối bằng な場合は.',
      examples: [
        { jp: '地震の場合は、エレベーターを使わないでください。', vi: 'Trong trường hợp có động đất, xin đừng sử dụng thang máy.' },
        { jp: '会議に遅れそうな場合は、事前に連絡してください。', vi: 'Trường hợp có vẻ sắp muộn họp, hãy liên lạc trước.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng sau danh từ 雨: 雨（　）、運動会は中止です。',
          options: ['の場合は', 'な場合は', 'だ場合は', '場合は'],
          correctAnswer: 'の場合は',
          explanation: 'Danh từ + の + 場合は.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Với tính từ な (暇) trước のに ("Mặc dù rảnh nhưng..."):',
          options: ['暇なのに', '暇だのに', '暇のに', '暇てのに'],
          correctAnswer: '暇なのに',
          explanation: 'Danh từ và Tính từ な đổi だ -> な trước のに (ví dụ: 日曜日なのに).',
        },
      ],
    },
    {
      pattern: 'のに (Phê phán, tiếc nuối hoặc ngạc nhiên trái với kỳ vọng)',
      meaningVi: 'Vậy mà / Thế mà lại... (Sắc thái trách móc, thất vọng hoặc bất ngờ)',
      structure: '[Thể thông thường (Aな / N + な)] + のに、[Kết quả trái ngược kỳ vọng]',
      explanation:
        'Khác với が/けれども trung tính, のに luôn chứa cảm xúc ngạc nhiên, bất mãn hoặc tiếc nuối của người nói ("rõ ràng đã dặn thế mà...", "tốn bao công thế mà..."). Đặc biệt: KHÔNG dùng ý chí/mệnh lệnh/rủ rê ở vế sau のに.',
      examples: [
        { jp: '何度も練習したのに、試合に負けてしまいました。', vi: 'Đã luyện tập bao nhiêu lần rồi vậy mà vẫn thua trận.' },
        { jp: '約束の時間なのに、まだ来ません。', vi: 'Đã tới giờ hẹn rồi thế mà vẫn chưa thấy đâu.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn câu ĐÚNG sắc thái tiếc nuối của のに:',
          options: ['薬を飲んだのに、熱が下がりません。', '薬を飲んだのに、休んでください。', '薬を飲んだのに、治るでしょう。', '薬を飲みますのに、治りません。'],
          correctAnswer: '薬を飲んだのに、熱が下がりません。',
          explanation: 'Vế sau のに không đi với mệnh lệnh (てください) và trước のに là Thể thông thường.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi nói "Dù là ngày nghỉ nhưng vẫn phải làm việc": 休み（　）、働かなければなりません。',
          options: ['なのに', 'だのに', 'ので', 'ために'],
          correctAnswer: 'なのに',
          explanation: 'Danh từ 休み + なのに.',
        },
      ],
    },
  ],
  46: [
    {
      pattern: 'Vた ところです vs Vた ばかりです (Phân biệt "vừa mới" tức thì và tâm lý)',
      meaningVi: 'So sánh sự khác nhau về khoảng thời gian thực tế và thời gian cảm nhận',
      structure: 'Vた ところです (Vừa mới vài giây/phút)  ≠  Vた ばかりです (Vừa mới - kể cả vài tuần/tháng)',
      explanation:
        'Điểm hay thi JLPT nhất ở Bài 46: Vた ところです chỉ dùng cho việc vừa dứt vài giây/phút trước (vừa đặt bút xuống, vừa tới cửa). Vた ばかりです dùng theo CẢM NHẬN tâm lý nên có thể dùng cho "mới đến Nhật tháng trước", "mới mua xe tuần trước", và chia tiếp như danh từ (ばかりなので, ばかりの).',
      examples: [
        { jp: 'たった今、新幹線が東京駅に着いたところです。', vi: 'Tàu Shinkansen vừa mới cập bến ga Tokyo ngay tức thì.' },
        { jp: '先月日本へ来たばかりなので、日本語がまだよく分かりません。', vi: 'Vì mới sang Nhật tháng trước nên tiếng Nhật tôi vẫn chưa hiểu rõ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn đáp án đúng cho "Tháng trước tôi mới tốt nghiệp đại học": 先月大学を（　）。',
          options: ['卒業したばかりです', '卒業したところです', '卒業するところです', '卒業しているところです'],
          correctAnswer: '卒業したばかりです',
          explanation: 'Khoảng thời gian đã qua vài tuần/tháng theo cảm nhận tâm lý phải dùng Vた ばかりです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Cuộc họp sắp bắt đầu ngay bây giờ": 会議はこれから（　）。',
          options: ['始まるところです', '始まったところです', '始まっているところです', '始まったばかりです'],
          correctAnswer: '始まるところです',
          explanation: 'Sắp sửa bắt đầu ngay tức thì dùng Vる + ところです.',
        },
      ],
    },
    {
      pattern: 'はずがありません (Chắc chắn không thể có chuyện đó)',
      meaningVi: 'Phủ định suy luận chắc chắn dựa trên căn cứ hợp lý',
      structure: '[Thể thông thường (Aな + な / N + の)] + はずがありません',
      explanation:
        'Nếu はずです là "Chắc chắn là đúng như vậy" thì はずがありません là "Chắc chắn không thể có chuyện đó được" (ví dụ: anh ấy vốn rất đúng giờ nên không thể có chuyện đi muộn được; khóa cửa rồi nên không thể mất được).',
      examples: [
        { jp: '鍵を掛けたから、泥棒が入るはずがありません。', vi: 'Đã khóa cửa cẩn thận rồi nên không thể có chuyện trộm vào được.' },
        { jp: '彼は真面目だから、うそをつくはずがありません。', vi: 'Anh ấy nghiêm túc như vậy nên chắc chắn không nói dối đâu.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi ghép danh từ 日曜日 (Chủ nhật) trước はずです dùng trợ từ gì?',
          options: ['日曜日の', '日曜日な', '日曜日だ', '日曜日'],
          correctAnswer: '日曜日の',
          explanation: 'Danh từ + の + はずです; Tính từ な + な + はずです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Hoàn thành: 毎日練習したから、できない（　）。',
          options: ['はずがありません', 'ところがあります', 'ばかりです', 'ようです'],
          correctAnswer: 'はずがありません',
          explanation: 'Không thể có chuyện không làm được -> はずがありません.',
        },
      ],
    },
  ],
  47: [
    {
      pattern: 'Phân biệt ～そうです (Nghe nói - Bài 47) vs ～そうです (Trông có vẻ - Bài 43)',
      meaningVi: 'Cẩn thận cách nối hoàn toàn khác nhau của hai mẫu そうです',
      structure: '[Thể thông thường đầy đủ (Aい / Aなだ / Nだ)] + そうです (Nghe nói)  ≠  [Bỏ ます / Bỏ い] + そうです (Trông có vẻ)',
      explanation:
        'Đây là cặp dễ nhầm nhất toàn khóa N4: (1) NGHE NÓI dùng THỂ THÔNG THƯỜNG đầy đủ (còn giữ い và だ): おいしいそうです (nghe nói ngon), きれいだそうです (nghe nói đẹp). (2) TRÔNG CÓ VẺ phải BỎ い / BỎ だ: おいしそうです (trông có vẻ ngon), きれいそうです (trông có vẻ đẹp).',
      examples: [
        { jp: '田中さんの話によると、あの店のラーメンはおいしいそうです。', vi: 'Theo lời anh Tanaka, nghe nói mì Ramen ở quán kia ngon lắm.' },
        { jp: 'あそこのケーキ、とてもおいしそうですね！', vi: 'Bánh ở đằng kia trông ngon quá nhỉ!' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt "Nghe nói mùa đông ở Hokkaido rất lạnh": 北海道の冬は（　）。',
          options: ['とても寒いそうです', 'とても寒そうです', 'とても寒いだそうです', 'とても寒いようです'],
          correctAnswer: 'とても寒いそうです',
          explanation: 'Nghe nói (truyền đạt tin) giữ nguyên chữ い trước そうです -> 寒いそうです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Với Danh từ 雨 ở dạng "Nghe nói mai trời mưa": 明日は（　）。',
          options: ['雨だそうです', '雨そうです', '雨なそうです', '雨のようです'],
          correctAnswer: '雨だそうです',
          explanation: 'Nghe nói giữ nguyên だ trước そうです -> 雨だそうです.',
        },
      ],
    },
    {
      pattern: 'どうやら ～ようです / まるで ～ようです (Phó từ & So sánh ví von)',
      meaningVi: 'Hình như có vẻ là... / Trông giống như thể...',
      structure: 'どうやら + [Thể thông thường (N + の / Aな + な)] + ようです',
      explanation:
        'Phó từ どうやら thường đi cùng ようです khi người nói suy đoán dè dặt từ các dấu hiệu quan sát thấy ("hình như là..."). Còn với danh từ nối trước ようです luôn phải dùng の (春のようです = cứ như mùa xuân vậy).',
      examples: [
        { jp: 'どうやら外は雨が降っているようです。', vi: 'Hình như bên ngoài trời đang mưa thì phải.' },
        { jp: '今日は暖かくて、春のようです。', vi: 'Hôm nay ấm áp cứ như mùa xuân ấy.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nối Danh từ 風邪 (cảm cúm) trước ようです:',
          options: ['風邪のようです', '風邪なようです', '風邪だようです', '風邪ようです'],
          correctAnswer: '風邪のようです',
          explanation: 'Danh từ + の + ようです; Tính từ な + な + ようです.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Diễn đạt cảm giác giác quan "Có mùi cháy khét": 何か焦げる（　）。',
          options: ['においがします', '味がします', '音がします', '声がします'],
          correctAnswer: 'においがします',
          explanation: 'Mùi hương/mùi vị dùng においがします; Âm thanh dùng 音がします; Vị giác dùng 味がします.',
        },
      ],
    },
  ],
  48: [
    {
      pattern: 'Quy tắc chia Thể sai khiến (使役形) & Trợ từ に vs を',
      meaningVi: 'Phân biệt khi nào người bị sai đi với に và khi nào đi với を',
      structure: 'Tự động từ (行きます・帰ります): [Người] を Vさせ  |  Ngoại động từ (食べます・書きます): [Người] に [Vật] を Vさせ',
      explanation:
        'Quy tắc cực quan trọng của câu sai khiến: (1) Nếu động từ là TỰ ĐỘNG TỪ (không có を khác), người bị sai khiến dùng trợ từ を (子どもを留学させる). (2) Nếu động từ là NGOẠI ĐỘNG TỪ (đã có tân ngữ を), người bị sai khiến bắt buộc dùng に để tránh lặp 2 chữ を (子どもに野菜を食べさせる).',
      examples: [
        { jp: '母は妹を買い物に行かせました。', vi: 'Mẹ bắt/sai em gái đi mua đồ.' },
        { jp: '先生は学生に日本語で作文を書かせました。', vi: 'Thầy giáo cho sinh viên viết bài văn bằng tiếng Nhật.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Điền đúng trợ từ trước ngoại động từ 掃除します (dọn phòng): 先生は生徒（　）教室を掃除させました。',
          options: ['に', 'を', 'が', 'から'],
          correctAnswer: 'に',
          explanation: 'Vì đã có tân ngữ 教室を nên người thực hiện dùng trợ từ に.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thể sai khiến của 来ます (đến) và 待ちます (đợi) lần lượt là:',
          options: ['こさせる・待たせる', 'きさせる・待たせる', 'こられる・待たれる', 'くさせる・待ちさせる'],
          correctAnswer: 'こさせる・待たせる',
          explanation: '来ます -> こさせる; 待ちます (nhóm 1) -> 待たせる.',
        },
      ],
    },
    {
      pattern: 'V(sai khiến thể て) + くれませんか / ください (Xin phép thân mật / cấp dưới)',
      meaningVi: 'Hãy cho phép tôi làm V nhé!',
      structure: '[V sai khiến thể て] + いただけませんか (Trang trọng)  |  くれませんか / ください (Thân mật)',
      explanation:
        'Khi xin phép ai đó cho mình làm một việc gì (xin nghỉ phép, xin phát biểu, xin đi cùng), ta chia động từ về sai khiến thể て rồi ghép いただけませんか (với sếp/thầy) hoặc くれませんか (với bố mẹ/người thân).',
      examples: [
        { jp: '来週、大阪の展示会に行かせていただけませんか。', vi: 'Tuần sau cho phép tôi được đi triển lãm ở Osaka được không ạ?' },
        { jp: 'もう遅いから、今日だけは遊ばせてください。', vi: 'Cho phép con chơi nốt hôm nay thôi nhé.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Xin phép trưởng phòng cho mình phát biểu: ちょっと（　）いただけませんか。',
          options: ['話させて', '話されて', '話して', '話させられて'],
          correctAnswer: '話させて',
          explanation: '話します (nhóm 1) -> 話させる -> thể て là 話させて.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Nói "Tôi đang rất mong chờ chuyến du lịch": 旅行（　）楽しみにしています。',
          options: ['を', 'が', 'に', 'で'],
          correctAnswer: 'を',
          explanation: 'Cụm cố định: [N] を 楽しみにしています.',
        },
      ],
    },
  ],
  49: [
    {
      pattern: 'Kính ngữ của Vています (いらっしゃる) & Vてください (お～ください)',
      meaningVi: 'Cách nói đang làm gì & mời khách làm gì thật lịch sự',
      structure: 'Vて + いらっしゃいます (Đang làm gì)  |  お [V bỏ ます] + ください (Xin mời làm)',
      explanation:
        'Khi tường thuật việc sếp/thầy giáo ĐANG làm, đổi います thành いらっしゃいます (ví dụ: 社長は今資料を読んでいらっしゃいます). Khi mời khách hàng làm gì trang trọng, dùng お + V bỏ ます + ください (お入りください = Xin mời vào, お待ちください = Xin vui lòng đợi).',
      examples: [
        { jp: 'お忙しいところ、お越しいただきありがとうございます。どうぞお掛けください。', vi: 'Cảm ơn quý khách đã ghé thăm dù đang bận. Xin mời ngồi ạ.' },
        { jp: '山田先生は今、図書館で本を読んでいらっしゃいます。', vi: 'Thầy Yamada hiện đang đọc sách ở thư viện.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Mời khách hàng chờ một chút thật lịch sự (待ちます): 少々（　）。',
          options: ['お待ちください', 'お待ってなります', '待ってください', 'お待ちします'],
          correctAnswer: 'お待ちください',
          explanation: 'お + V bỏ ます + ください = Xin quý khách vui lòng...',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Thầy giáo đang uống trà (tôn kính ngữ đặc biệt): 先生がお茶を（　）。',
          options: ['召し上がっています', 'いただいています', '飲まれています', 'お飲みしています'],
          correctAnswer: '召し上がっています',
          explanation: 'Tôn kính ngữ đặc biệt của 食べます / 飲みます là 召し上がります.',
        },
      ],
    },
    {
      pattern: 'Các quy tắc cấm kỵ khi dùng Tôn kính ngữ (Không dùng cho mình & ご+N)',
      meaningVi: 'Phân biệt お (thuần Nhật) và ご (từ Hán-Nhật します) trong kính ngữ',
      structure: 'お + [Động từ thuần Nhật bỏ ます] + になります  |  ご + [Danh động từ Hán-Nhật] + になります / ください',
      explanation:
        'Tuyệt đối KHÔNG bao giờ dùng tôn kính ngữ (いらっしゃいます, おっしゃいます, ご覧になります...) cho hành động của BẢN THÂN hoặc người nhà mình khi nói chuyện với người ngoài. Với danh động từ ghép Hán-Nhật (利用・出席・確認), dùng tiền tố ご thay cho お.',
      examples: [
        { jp: 'どうぞこちらのパソコンをご利用ください。', vi: 'Xin mời quý khách sử dụng máy tính ở đây ạ.' },
        { jp: '明日の会議にご出席になりますか。', vi: 'Ngài có tham dự cuộc họp ngày mai không ạ?' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Chọn tiền tố đúng cho danh động từ Hán-Nhật 利用します (sử dụng):',
          options: ['ご利用になります', 'お利用になります', 'ご利用します', '利用されます'],
          correctAnswer: 'ご利用になります',
          explanation: 'Danh động từ Hán-Nhật (2 chữ Kanji + します) đi với tiền tố ご.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Tôn kính ngữ đặc biệt của 知っています (biết) là:',
          options: ['ご存じです', 'お知ります', '存じ上げます', '知っていらっしゃいます'],
          correctAnswer: 'ご存じです',
          explanation: 'Biết (tôn kính ngữ) = ご存じです; Biết (khiêm nhường ngữ) = 存じ上げております.',
        },
      ],
    },
  ],
  50: [
    {
      pattern: 'Phân biệt tổng hợp 3 hệ thống Kính ngữ: 尊敬語 – 謙譲語 – 丁寧語',
      meaningVi: 'Hệ thống hóa 8 cặp động từ đặc biệt để không nhầm vai giao tiếp N4',
      structure: 'Hành động ĐỐI PHƯƠNG (Nâng lên): 尊敬語  |  Hành động BẢN THÂN hướng tới đối phương (Hạ xuống): 謙譲語',
      explanation:
        'Quy tắc vàng giải đề JLPT: Luôn xác định CHỦ NGỮ của động từ trước! Nếu chủ ngữ là Thầy/Sếp/Khách -> Tôn kính ngữ (いらっしゃる・おっしゃる・召し上がる・ご覧になる). Nếu chủ ngữ là Tôi (わたし) -> Khiêm nhường ngữ (参る・申す・いただく・拝見する・伺う).',
      examples: [
        { jp: '明日、先生がわたしの会社へいらっしゃいます。わたしも先生の大学へ参ります。', vi: 'Ngày mai thầy sẽ tới công ty tôi (tôn kính). Tôi cũng sẽ tới trường thầy (khiêm nhường).' },
        { jp: '社長がおっしゃったとおりに、すぐ書類を拝見いたします。', vi: 'Đúng như lời giám đốc đã chỉ dạy, tôi xin phép xem tài liệu ngay.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Bạn nói với khách "Tôi tên là Minh": ミンと（　）。',
          options: ['申します', 'おっしゃいます', '言われます', 'いたします'],
          correctAnswer: '申します',
          explanation: 'Khiêm nhường ngữ của 言います (xưng tên bản thân) là 申します.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Bạn nói với giám đốc "Tôi đã xem bản báo cáo của ngài rồi": レポートを（　）。',
          options: ['拝見しました', 'ご覧になりました', '見られました', 'お見せしました'],
          correctAnswer: '拝見しました',
          explanation: 'Khiêm nhường ngữ của 見ます (hành động của bản thân xem đồ của sếp) là 拝見します.',
        },
      ],
    },
    {
      pattern: 'お / ご [Động từ] いたします & ～て いただけますでしょうか',
      meaningVi: 'Mức độ khiêm nhường cao nhất khi làm giúp hoặc xin phép trong công việc',
      structure: 'お [V bỏ ます] + いたします  |  ご [Danh động từ] + いたします',
      explanation:
        'Thay vì chỉ nói お～します, đổi đuôi します thành いたします tạo mức độ khiêm nhường trang trọng hơn hẳn trong email, lễ tân, khách sạn hoặc phỏng vấn xin việc.',
      examples: [
        { jp: '私が駅までご案内いたします。', vi: 'Tôi xin phép được hướng dẫn quý khách ra nhà ga.' },
        { jp: 'お荷物は私がお持ちいたします。', vi: 'Hành lý này xin để tôi mang giúp quý khách ạ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khi nói với khách hàng "Tôi sẽ liên lạc lại vào ngày mai": 明日こちらから（　）。',
          options: ['ご連絡いたします', 'ご連絡になります', 'お連絡いたします', 'ご連絡なさいます'],
          correctAnswer: 'ご連絡いたします',
          explanation: 'Danh động từ 連絡 đi với tiền tố ご + いたします.',
        },
        {
          type: ExerciseType.CHOICE,
          prompt: 'Khiêm nhường ngữ của "Đi / Đến thăm nhà thầy giáo": 先生のお宅へ（　）。',
          options: ['伺います', 'いらっしゃいます', 'お見えになります', 'なさいます'],
          correctAnswer: '伺います',
          explanation: 'Đến thăm nhà/công ty người trên hoặc hỏi người trên dùng 伺います.',
        },
      ],
    },
  ],
};

