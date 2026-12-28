import { buildTranslationItem, type CompactTransItemInput } from './translation-helpers';
import type { TranslationSetSeed } from './types';

const i3 = (
  vi: string,
  context: string,
  grammar: string,
  hints: [string, string, string][],
  samples: [string, string][],
  tokens: string[],
  breakdown: [string, string, string, string][],
  explanationVi: string,
): CompactTransItemInput => ({
  difficulty: 3,
  vi,
  context,
  grammar,
  hints,
  samples,
  tokens,
  breakdown,
  explanationVi,
});

const itemWithDiff = (
  orderIndex: number,
  difficulty: 1 | 2 | 3,
  vi: string,
  context: string,
  grammar: string,
  hints: [string, string, string][],
  samples: [string, string][],
  tokens: string[],
  breakdown: [string, string, string, string][],
  explanationVi: string,
) =>
  buildTranslationItem(orderIndex, {
    difficulty,
    vi,
    context,
    grammar,
    hints,
    samples,
    tokens,
    breakdown,
    explanationVi,
  });

export const EXTRA_ITEMS_N3_BY_SLUG: Record<string, CompactTransItemInput[]> = {
  'luyen-dich-n3-01-nguyen-nhan-ly-do': [
    i3(
      'Nhờ có ứng dụng luyện dịch trên điện thoại mà điểm tiếng Nhật kỳ thi vừa rồi của tôi tăng rõ rệt.',
      'Chia sẻ bí quyết đỗ JLPT',
      '〜のおかげで (Kết quả tích cực)',
      [
        ['ứng dụng', 'アプリ', 'あぷり'],
        ['tăng lên', '上がりました', 'あがりました'],
      ],
      [
        ['スマホの練習[れんしゅう]アプリのおかげで、この間[あいだ]の日本語[にほんご]テストの点数[てんすう]が大[おお]きく上[あ]がりました。', 'Cảm ơn công cụ mang lại thành tích tốt'],
        ['毎日[まいにち]使[つか]ったアプリのおかげで、試験[しけん]の成績[せいせき]がぐんと伸[の]びました。', 'Tự nhiên với 成績が伸びる'],
      ],
      ['アプリ', 'おかげで', '上がりました'],
      [
        ['アプリのおかげで', 'あぷりのおかげで', 'Nhờ có ứng dụng', 'Danh từ đứng trước おかげで dùng trợ từ の!'],
        ['大きく上がりました', 'おおきくあがりました', 'Tăng lên đáng kể', 'Tính từ 高い/大きい đổi く làm phó từ.'],
      ],
      'おかげで luôn đi với kết quả TÍCH CỰC; ngược lại kết quả TIÊU CỰC phải dùng せいで.',
    ),
    i3(
      'Chỉ tại tối qua xem nốt tập cuối phim truyền hình nên sáng nay tôi ngủ quên mất.',
      'Tự trách mình đến muộn',
      '〜せいで (Nguyên nhân tiêu cực)',
      [
        ['ngủ quên', '寝坊しました', 'ねぼうしました'],
        ['phim truyền hình', 'ドラマ', 'どらま'],
      ],
      [
        ['ゆうべ遅[おそ]くまでドラマを見[み]たせいで、今朝[けさ]寝坊[ねぼう]してしまいました。', 'Đổ lỗi cho bản thân hợp lý tự nhiên'],
        ['昨夜[さくや]ドラマの最終回[さいしゅうかい]を見続[みつづ]けたせいで、朝[あさ]起[お]きれませんでした。', 'Mềm mượt không bị gượng'],
      ],
      ['ドラマ', 'せいで', '寝坊'],
      [
        ['見たせいで', 'みたせいで', 'Chỉ tại trót xem...', 'Vた / Nの + せいで mang sắc thái đổ lỗi trách móc nhẹ.'],
        ['寝坊してしまいました', 'ねぼうしてしまいました', 'Lỡ ngủ nướng mất', 'Nhóm III 寝坊する (ngủ quá giờ hẹn).'],
      ],
      'Gặp ý than phiền/kết quả xui: ưu tiên せいで thay cho から hoặc ので.',
    ),
    i3(
      'Do đường dây cáp bị đứt sau bão nên tốc độ mạng Internet hôm nay chậm bất thường.',
      'Thông báo kỹ thuật trung lập',
      '〜ため (Nguyên nhân khách quan văn viết)',
      [
        ['bão', '台風', 'たいふう'],
        ['tốc độ mạng', '通信速度', 'つうしんそくど'],
      ],
      [
        ['台風[たいふう]でケーブルが切[き]れたため、今日[きょう]はインターネットの通信速度[つうしんそくど]がかなり遅[おそ]くなっています。', 'Văn phong báo lỗi khách quan bằng ため'],
        ['暴風[ぼうふう]によりネットワークが故障[こしょう]したため、ネットが重[おも]い状況[じょうきょう]です。', 'Trang trọng theo thông báo IT'],
      ],
      ['台風', 'ため', 'インターネット'],
      [
        ['切れたため', 'きれたため', 'Do bị đứt (nguyên nhân khách quan)', 'Thông báo công cộng tránh đổ lỗi bằng せいで, thay hoàn toàn bằng ため!'],
        ['ケーブル', 'けーぶる', 'Dây cáp', 'Gõ ke-buru → ケーブル.'],
      ],
      'Thông báo công ty/nhà ga/truyền thông KHÔNG BAO GIỜ dùng せいで mà chỉ dùng 〜ため hoặc 〜によって.',
    ),
    i3(
      'Tại anh không kiểm tra kỹ lịch trình từ tối hôm qua nên sáng nay cả nhóm mới lỡ tàu.',
      'Nhắc nhở lỗi sai trong chuyến đi',
      '〜ない せいで',
      [
        ['lịch trình', 'スケジュール', 'すけじゅーる'],
        ['lỡ tàu', '乗り遅れました', 'のりおくれました'],
      ],
      [
        ['ゆうべスケジュールをよく確認[かくにん]しなかったせいで、今朝[けさ]みんなで電車[でんしゃ]に乗[の]り遅[おく]れてしまったんです。', 'Dùng thể phủ định quá khứ + せいで'],
        ['しっかり時間[じかん]をチェックしなかったせいで、全員[ぜんいん]が乗[の]り遅[おく]れましたね。', 'Thẳng thắn rõ ràng'],
      ],
      ['スケジュール', '確認しなかったせいで', '乗り遅れ'],
      [
        ['乗り遅れる', 'のりおくれる', 'Lỡ mất chuyến xe/tàu', 'Động từ ghép: 乗る (lên) + 遅れる (trễ) = lỡ tàu (đi trợ từ に).'],
        ['確認しなかったせいで', 'かくにんしなかったせいで', 'Tại không kiểm tra', 'Thể ない quá khứ + せいで.'],
      ],
      'Ghi nhớ động từ ghép N3 cực hay: 乗り遅れる (lỡ tàu), 乗り換える (đổi tàu), 乗り過ごす (ngủ quên quá bến!).',
    ),
    i3(
      'Công việc bận đến mức không có thời gian ăn trưa làm tôi gầy sút đi mất mấy cân.',
      'Kể tình trạng quá tải công việc',
      '〜せいか (Có lẽ do vậy mà...)',
      [
        ['ăn trưa', '昼ごはん', 'ひるごはん'],
        ['gầy đi', 'やせました', 'やせました'],
      ],
      [
        ['昼[ひる]ごはんを食[た]べる時間[じかん]もないほど忙[いそが]しかったせいか、少[すこ]しやせてしまいました。', 'Đoán nguyên nhân không chắc 100%: せいか'],
        ['仕事[しごと]が忙[いそが]しすぎたせいか、このごろ体重[たいじゅう]がぐっと減[へ]りました。', 'Cụm thực tế đời sống'],
      ],
      ['忙しかった', 'せいか', 'やせて'],
      [
        ['〜せいか', '〜せいか', 'Không biết có phải tại vì... không mà...', 'Thêm か sau せい biểu đạt phán đoán dè dặt bớt nặng nề!'],
        ['食べる時間もないほど', 'たべるじかんもないほど', 'Đến mức không kịp ăn', 'ほど nhấn mức độ cực đoan.'],
      ],
      'Cặp diễn tả đoán nguyên nhân nhẹ nhàng: 〜おかげか (nhờ...) ↔ 〜せいか (chắc tại...).',
    ),
    i3(
      'Tàu điện tuyến này có lẽ do sự cố kỹ thuật nên sáng nay dừng chạy đột ngột hơn ba mươi phút.',
      'Nghe tin tắc nghẽn giao thông',
      '故障のため / せいか',
      [
        ['sự cố kỹ thuật', 'トラブル / 故障', 'とらぶる / こしょう'],
        ['đột ngột', '突然', 'とつぜん'],
      ],
      [
        ['システムの故障[こしょう]のためか、今朝[けさ]は電車[でんしゃ]が突然三十分[とつぜんさんじゅっぷん]以上[いじょう]も止[と]まってしまいました。', 'Dùng ためか khi dự đoán nguyên nhân khách quan'],
        ['設備[せつび]のトラブルのため、今朝[けさ]の電車[でんしゃ]が三十分[さんじゅっぷん]以上[いじょう]止[と]まったまま動[うご]きませんでした。', 'Thông báo tự nhiên'],
      ],
      ['故障', 'ため', '電車'],
      [
        ['トラブル', 'とらぶる', 'Sự cố rắc rối', 'Rất hay gặp trong thông báo lỗi kỹ thuật văn phòng.'],
        ['突然', 'とつぜん', 'Đột nhiên bất ngờ', 'Trạng từ văn viết của 急に.'],
      ],
      'Văn viết trang trọng thay 急に (đột ngột) bằng 突然 (とつぜん).',
    ),
    i3(
      'Nhờ nhận được sự hỗ trợ nhiệt tình của các anh chị khóa trên mà cuộc sống du học của tôi dễ dàng hơn nhiều.',
      'Tri ân senpai tại trường',
      '先輩の おかげで',
      [
        ['anh chị khóa trên', '先輩', 'せんぱい'],
        ['hỗ trợ', 'サポート / 助言', 'さぽーと / じょげん'],
      ],
      [
        ['先輩[せんぱい]たちの温[あたた]かいサポートのおかげで、日本[にほん]での留学生活[りゅうがくせいかつ]がとても楽[たの]しくなりました。', 'Dùng N + のおかげで trang trọng tri ân'],
        ['親切[しんせつ]な先輩方[せんぱいがた]がいろいろ助[たす]けてくださったおかげで、無事[ぶじ]に生活[せいかつ]に慣[な]れることができました。', 'Tôn trọng senpai dùng てくださった'],
      ],
      ['先輩', 'サポート', 'おかげで'],
      [
        ['先輩', 'せんぱい', 'Tiền bối / anh chị khóa trên', 'Ngược lại là 後輩 (こうはい - hậu bối).'],
        ['助けてくださった', 'たすけてくださった', 'Đã ra tay giúp (tôn kính)', 'Nâng cấp từ くれた lên くださった thể hiện lòng biết ơn.'],
      ],
      'Mối quan hệ 先輩 – 後輩 (tiền bối – hậu bối) là nét đặc trưng lớn ở trường học và công ty Nhật.',
    ),
    i3(
      'Bởi vì người tiêu dùng ngày càng quan tâm đến sức khỏe nên các đồ uống không đường bán rất chạy.',
      'Phân tích xu hướng tiêu dùng',
      '〜ため / 〜ことから',
      [
        ['người tiêu dùng', '消費者', 'しょうひしゃ'],
        ['quan tâm', '関心', 'かんしん'],
      ],
      [
        ['健康[けんこう]への関心[かんしん]が高[たか]まっているため、砂糖[さとう]を使[つか]わないドリンクがよく売[う]れています。', 'Khách quan văn báo cáo N3'],
        ['消費者[しょうひしゃ]の健康意識[けんこういしき]が高[たか]まったことで、ノンシュガーの飲[の]み物[もの]が人気[にんき]を集[あつ]めています。', 'Sắc thái thương mại hiện đại'],
      ],
      ['健康', 'ため', '売れています'],
      [
        ['関心が高まる', 'かんしんがたかまる', 'Sự quan tâm tăng cao', 'Cặp danh-động từ chuẩn thi N3 JLPT!'],
        ['ドリンク', 'どりんく', 'Đồ uống đóng chai', 'Từ khóa thực phẩm Katakana.'],
      ],
      'Cụm thi JLPT N3 cực hay: 関心が高まる (quan tâm tăng cao), 意識が変わる (ý thức thay đổi).',
    ),
  ],

  'luyen-dich-n3-02-thoi-diem-va-trinh-tu': [
    i3(
      'Trong lúc trời chưa đổ mưa to hơn nữa, chúng mình tranh thủ chạy về nhà ngay thôi.',
      'Nhắc nhau tranh thủ thời cơ',
      '〜ない うちに (Tranh thủ khi chưa...)',
      [
        ['tranh thủ', '今のうちに / うちに', 'いまのうちに / うちに'],
        ['đổ mưa to', 'ひどくなります', 'ひどくなります'],
      ],
      [
        ['雨[あめ]がもっとひどくならないうちに、急[いそ]いで家[いえ]へ帰[かえ]りましょう。', 'Mẫu kinh điển: Vない + うちに'],
        ['本格的[ほんかくてき]に降[ふ]り出[だ]さないうちに、駅[えき]まで走[はし]りましょうよ。', 'Tự nhiên khẩu ngữ'],
      ],
      ['ひどくならないうちに', '帰りましょう'],
      [
        ['〜ないうちに', '〜ないうちに', 'Tranh thủ lúc điều gì chưa xảy ra', 'Vế sau luôn mang ý tranh thủ hành động nhanh trước khi trạng thái đổi!'],
        ['ひどくなる', 'ひどくなる', 'Trở nên nặng/tệ hơn', 'Tính từ ひどい đổi く + なる.'],
      ],
      'Mẫu "Tranh thủ khi chưa..." chỉ có thể là Vないうちに (không dùng trước khi 前に ở sắc thái tranh thủ gấp!).',
    ),
    i3(
      'Trong lúc tôi đang tắm gội thì anh ấy gọi điện thoại tới mấy lần liền mà tôi không hay.',
      'Giải thích lý do lỡ cuộc gọi',
      '〜ている 最中に',
      [
        ['tắm gội', 'シャワーを浴びます', 'しゃわーをあびます'],
        ['đúng lúc đang', '最中に', 'さいちゅうに'],
      ],
      [
        ['ちょうどシャワーを浴[あ]びている最中[さいちゅう]に、彼[かれ]から何度[なんど]も電話[でんわ]がかかってきたようです。', 'Vế 1 đang làm dở thì việc ngoài dự tính chen ngang ở V2!'],
        ['お風[ふ]呂[ろ]に入[はい]っている最中[さいちゅう]だったため、電話[でんわ]に出[で]られませんでした。', 'Mối quan hệ đang tắm nên nhỡ cuộc gọi'],
      ],
      ['シャワー', '最中に', '電話'],
      [
        ['最中に', 'さいちゅうに', 'Đúng ngay giữa lúc đang...', 'Dùng khi có chuyện bất ngờ xen ngang giữa hành động đang diễn ra!'],
        ['シャワーを浴びる', 'しゃわーをあびる', 'Tắm vòi hoa sen', 'Gõ shawa- → シャワー.'],
      ],
      'Phân biệt sắc thái: あいだに (kéo dài cùng lúc hoặc một việc diễn ra trong lúc kia) vs 最中に (chen ngang đột ngột vào cao trào việc đang làm!).',
    ),
    i3(
      'Phải đọc thật kỹ điều khoản hợp đồng rồi mới được nhấn nút đồng ý trên ứng dụng nhé.',
      'Cảnh báo an toàn tài chính',
      '〜て からで ないと 〜ない',
      [
        ['hợp đồng', '契約内容', 'けいやくないよう'],
        ['nhấn nút', 'タップ / 押します', 'たっぷ / おします'],
      ],
      [
        ['契約[けいやく]の内容[ないよう]をよく読[よ]んでからでないと、アプリの同意[どうい]ボタンを押[お]してはいけません。', 'Nhấn mạnh trình tự điều kiện bắt buộc mới được làm V2'],
        ['ルールをすべて確認[かくにん]してからでないと、サインはできないことになっています。', 'Quy trình chuẩn pháp lý'],
      ],
      ['契約', '読んでからでないと', 'アプリ'],
      [
        ['〜てからでないと', '〜てからでないと', 'Nếu chưa làm A trước thì không thể làm B', 'Vế sau BẮT BUỘC ở dạng phủ định (từ chối/không được/không thể)!'],
        ['同意ボタン', 'どういぼたん', 'Nút đồng ý', 'Ghép Hán-Nhật + Katakana tự nhiên.'],
      ],
      'Chốt câu của mẫu 〜てからでないと LUÔN là câu phủ định.',
    ),
    i3(
      'Khi còn trẻ và còn khỏe mạnh, hãy đi trải nghiệm thật nhiều nền văn hóa khác nhau trên thế giới.',
      'Lời khuyên tuổi trẻ',
      '若いうちに',
      [
        ['còn trẻ', '若い', 'わかい'],
        ['trải nghiệm', '経験します', 'けいけんします'],
      ],
      [
        ['若[わか]くて元気[げんき]なうちに、世界[せかい]のいろいろな文化[ぶんか]を経験[けいけん]しておいたほうがいいですよ。', 'Khuyên làm ngay khi trạng thái tốt chưa mất'],
        ['体力[たいりょく]があるうちに、たくさんの国[くに]を訪[おとず]れてみることをおすすめします。', 'N3 tự nhiên văn phong chia sẻ'],
      ],
      ['うちに', '文化', '経験'],
      [
        ['元気なうちに', 'げんきなうちに', 'Tranh thủ lúc còn khỏe', 'なA giữ な + うちに; いA giữ い (若いうちに).'],
        ['〜ておいたほうがいい', '〜ておいたほうがいい', 'Nên làm trước tích lũy', 'Khuyên tận dụng cơ hội.'],
      ],
      'Khi trạng thái còn giữ chưa thay đổi (còn trẻ, còn ở Nhật, trời còn sáng): dùng うちに.',
    ),
    i3(
      'Đúng lúc buổi thuyết trình đang diễn ra sôi nổi thì mất điện làm máy chiếu tắt ngấm.',
      'Kể sự cố sự kiện',
      'プレゼンの 最中に',
      [
        ['thuyết trình', 'プレゼン', 'ぷれぜん'],
        ['mất điện', '停電します', 'ていでんします'],
      ],
      [
        ['大事[だいじ]なプレゼンの最中[さいちゅう]に停電[ていでん]してしまい、プロジェクターが急[きゅう]に消[き]えてしまいました。', 'Sự cố bất ngờ gián đoạn đúng lúc đang nói'],
        ['発表[はっぴょう]の真っ最中[まっさいちゅう]に電気[でんき]が消[き]えて、会場[かいじょう]が驚[おどろ]きました。', 'Tăng kịch tính với 真っ最中に'],
      ],
      ['プレゼン', '最中に', '停電'],
      [
        ['プレゼンの最中に', 'ぷれぜんのさいちゅうに', 'Giữa buổi thuyết trình', 'N + の + 最中に.'],
        ['停電', 'ていでん', 'Mất điện diện rộng', 'Gặp ở N3 rất nhiều.'],
      ],
      'Nhấn mạnh hơn cả 最中に dùng 真っ最中に (まっさいちゅうに - đúng ngay giữa cao điểm!).',
    ),
    i3(
      'Càng luyện nghe mỗi ngày, bạn càng nhận ra âm thanh tiếng Nhật tự nhiên trở nên rõ nét hơn hồi nào không hay.',
      'Quá trình biến đổi âm thầm',
      '〜うちに (Trong quá trình... dần dần xảy ra việc khác)',
      [
        ['luyện nghe', 'リスニング', 'りすにんぐ'],
        ['rõ nét', 'はっきり', 'はっきりと'],
      ],
      [
        ['毎日[まいにち]リスニングを練習[れんしゅう]しているうちに、いつの間[ま]にか自然[しぜん]に聞[き]き取[と]れるようになりました。', 'Cách dùng thứ hai của うちに: tự biến đổi không chủ ý trong quá trình làm gì'],
        ['日本語[にほんご]を聞[き]き続[つづ]けているうちに、だんだん言葉[ことば]がはっきり理解[りかい]できるようになります。', 'Đoạn văn khích lệ tuyệt vời'],
      ],
      ['リスニング', '練習しているうちに', '聞き取れる'],
      [
        ['〜ているうちに', '〜ているうちに', 'Trong quá trình làm đều đặn... (bỗng thay đổi)', 'Vế sau thường là một thay đổi tự nhiên ngoài dự kiến (quên mất, ngủ thiếp đi, quen dần, giỏi lên).'],
        ['いつの間にか', 'いつのまにか', 'Từ lúc nào không hay biết', 'Cặp bạn đồng hành cực chuẩn với Vているうちに!'],
      ],
      'Hai công năng vàng của うちに: 1. Tranh thủ lúc... (vế sau có ý chí); 2. Tự nhiên biến đổi trong lúc... (vế sau KHÔNG có ý chí).',
    ),
    i3(
      'Sau khi nói chuyện trực tiếp với trưởng nhóm xong rồi, tôi mới quyết định có tham gia dự án hay không.',
      'Thận trọng trước quyết định',
      '〜てからでないと 決められません',
      [
        ['trưởng nhóm', 'リーダー', 'りーだー'],
        ['dự án', 'プロジェクト', 'ぷろじぇくと'],
      ],
      [
        ['リーダーと直接話[ちょくせつはな]してからでないと、そのプロジェクトに参加[さんか]するかどうか決[き]められません。', 'Điều kiện tiên quyết + câu hỏi lồng かどうか'],
        ['チームリーダーに詳細[しょうさい]を聞[き]いてからでなければ、返事[へんじ]は出[だ]せません。', 'Dùng với からでなければ (văn viết/nghiêm túc)'],
      ],
      ['リーダー', '話してからでないと', 'プロジェクト'],
      [
        ['直接話してからでないと', 'ちょくせつはなしてからでないと', 'Phải nói trực tiếp rồi mới...', 'Đóng vai trò bước đệm bắt buộc trước khi quyết.'],
        ['参加するかどうか', 'さんかするかどうか', 'Có tham gia hay không', 'Mệnh đề lồng chuẩn N4-N3.'],
      ],
      'Nếu muốn văn trang trọng hơn trong email, có thể dùng 〜てからでなければ thay cho 〜てからでないと.',
    ),
    i3(
      'Trong lúc bố mẹ vắng nhà suốt cuối tuần, hai anh em tôi đã tự nấu ăn và dọn dẹp sạch sẽ.',
      'Hoạt động tự lập trong khoảng thời gian',
      '〜ている あいだに',
      [
        ['vắng nhà', '留守にしています', 'るすにしています'],
        ['dọn dẹp', '片付けます', 'かたづけます'],
      ],
      [
        ['週末[しゅうまつ]に両親[りょうしん]が旅行[りょこう]に行[い]っている間[あいだ]に、兄弟[きょうだい]で料理[りょうり]を作[つく]ったり部屋[へや]を片[かた]づけたりしました。', 'Hoàn thành việc trong khung thời gian あいだに'],
        ['父母[ちちはは]が出[で]かけている間[あいだ]、二人[ふたり]で家[いえ]の掃除[そうじ]を全部[ぜんぶ]終[お]わらせました。', 'Phân biệt hành động gọn trong khoảng thời gian'],
      ],
      ['両親', '間', '片づけ'],
      [
        ['〜ている間に', '〜ているあいだに', 'Tranh thủ trong khoảng thời gian ai đi vắng', 'Có trợ từ に khi V2 kết thúc gọn bên trong khoảng thời gian của V1.'],
        ['〜ている間', '〜ているあいだ', 'Suốt cả quãng thời gian ấy (không có に)', 'Nếu V2 cũng kéo dài song song suốt 100% khoảng thời gian của V1, bỏ chữ に!'],
      ],
      'Đề JLPT N3 cực thích ra bẫy giữa 間 (song song suốt cả quãng dài) vs 間に (chen vào làm xong gọn bên trong quãng đó)!',
    ),
  ],

  'luyen-dich-n3-03-phat-doan-va-truyen-tin': [
    i3(
      'Sáng nay trông sắc mặt cậu hơi tái nhợt đấy, hình như hôm qua bị mất ngủ hay sao vậy?',
      'Hỏi thăm đồng nghiệp qua trực giác',
      '顔色が 悪い + 〜ようですね',
      [
        ['sắc mặt', '顔色', 'かおいろ'],
        ['mất ngủ', '寝不足 / 眠れなかった', 'ねぶそく / ねむれなかった'],
      ],
      [
        ['今朝[けさ]はなんだか顔色[かおいろ]が悪[わる]いですね。よく眠[ねむ]れなかったようですか。', 'Phán đoán từ chứng cứ quan sát trực tiếp'],
        ['今日[きょう]は疲[つか]れているみたいですよ。昨日[きのう]あまり寝[ね]られなかったんじゃないですか。', 'Khẩu ngữ mềm mỏng với んじゃないですか'],
      ],
      ['顔色', '悪い', '眠れなかった'],
      [
        ['顔色が悪い', 'かおいろがわるい', 'Sắc mặt kém / nhợt nhạt', 'Dấu hiệu khách quan mắt nhìn thấy rất dễ ghép cùng ようです.'],
        ['ようです', 'ようです', 'Dường như là', 'Kết luận suy đoán từ căn cứ mắt thấy.'],
      ],
      'Chứng cứ mắt thấy → ようだ / みたい; Nghe nguồn tin → らしい; Chắc chắn suy luận logic → はずだ!',
    ),
    i3(
      'Anh ấy đã bỏ công tìm hiểu và đặt vé trước cả tháng rồi, không đời nào lại quên ngày bay được.',
      'Phủ nhận khả năng vô lý',
      '〜わけが ない',
      [
        ['đặt vé trước', 'チケットを予約する', 'ちけっとをよやくする'],
        ['không đời nào', 'わけがない', 'わけがない'],
      ],
      [
        ['一[いっ]か月[かげつ]も前[まえ]から丁寧[ていねい]にチケットを予約[よやく]したのだから、出発日[しゅっぱつび]を忘[わす]れるわけがありません。', 'Bác bỏ hoàn toàn giả thuyết'],
        ['あれほど準備[じゅんび]していた彼[かれ]が、飛行機[ひこうき]の日にちを間違[まちが]えるわけがないよ。', 'Thể thông thường khẩu ngữ nhấn mạnh'],
      ],
      ['チケット', '予約', '忘れるわけがありません'],
      [
        ['忘れるわけがない', 'わすれるわけがない', 'Tuyệt đối không đời nào quên', 'Thể từ điển + わけがない phủ định cực mạnh dựa trên logic sự thật!'],
        ['一か月も前から', 'いっかげつもまえから', 'Từ tận một tháng trước', 'Trợ từ も nhấn khoảng thời gian chuẩn bị quá sớm và kỹ lưỡng.'],
      ],
      'Cặp đối xứng lý lẽ N3: はずだ (chắc chắn phải thế vì logic) ↔ はずがない / わけがない (không đời nào có chuyện thế!).',
    ),
    i3(
      'Theo thông tin đọc trên báo sáng nay thì tuyến đường sắt mới sẽ chính thức thông xe tháng tới.',
      'Truyền đạt lại nguồn tin báo chí',
      '〜によると、〜らしい',
      [
        ['báo sáng', '朝刊 / 新聞', 'ちょうかん / しんぶん'],
        ['thông xe/mở tuyến', '開通します', 'かいつうします'],
      ],
      [
        ['今朝[けさ]の新聞[しんぶん]によると、来月[らいげつ]新[あたら]しい路線[ろせん]がいよいよ開通[かいつう]するらしいですよ。', 'Truyền tin có độ tin cậy báo chí'],
        ['ネットニュースで読[よ]んだのですが、来月[らいげつ]から新線[しんせん]が利用[りよう]できるようになるそうです。', 'Thay thế với そうです tường thuật'],
      ],
      ['新聞', '来月', 'らしい'],
      [
        ['開通するらしい', 'かいつうするらしい', 'Nghe đâu sẽ mở thông tuyến', 'Sau danh từ/tính từ な KHÔNG thêm だ trước らしい! (VD: 男らしい・雨らしい).'],
        ['いよいよ', 'いよいよ', 'Cuối cùng thời điểm mong chờ đã tới', 'Tạo cảm giác háo hức chờ đợi.'],
      ],
      'Không nhầm giữa らしい (nghe nói từ nguồn khác / đậm chất đặc trưng) và っぽい (trông có vẻ hơi giống / hay dễ bị...).',
    ),
    i3(
      'Tôi đã gửi email từ trưa rồi, giờ này chắc chắn anh Tanaka đã đọc xong và chuẩn bị phản hồi rồi đấy.',
      'Suy luận tự tin theo thói quen bình thường',
      '〜た はずだ',
      [
        ['phản hồi', '返信', 'へんしん'],
        ['chắc chắn đã', 'はずだ', 'はずだ'],
      ],
      [
        ['昼[ひる]にメールを送[おく]ったから、もう今[いま]ごろ田中[たなか]さんは読[よ]んで返信[へんしん]を準備[じゅんび]しているはずです。', 'Suy luận hợp lý dùng はず'],
        ['先[さき]ほどメールを送[おく]りましたので、今[いま]ごろは確認[かくにん]してくださっているはずですよ。', 'Lịch sự dự đoán'],
      ],
      ['メール', '田中さん', 'はずです'],
      [
        ['〜ているはずです', '〜ているはずです', 'Chắc hẳn đang...', 'Mệnh đề dự đoán logic của người nói khi tự tin 90%.'],
        ['返信を準備する', 'へんしんをじゅんびする', 'Chuẩn bị hồi âm', 'Từ vựng email doanh nghiệp chuẩn.'],
      ],
      'Nếu đoán điều lẽ ra phải xảy ra mà thực tế ngược lại: dùng 〜はずだったのに ("đáng lẽ phải... vậy mà...").',
    ),
    i3(
      'Nghe nói dạo này giá cả vật giá đều tăng cao nên cuộc sống sinh viên tự túc cũng vất vả hơn trước.',
      'Bình luận tin xã hội',
      '〜らしくて / 〜ようだ',
      [
        ['vật giá', '物価', 'ぶっか'],
        ['vất vả', '大変', 'たいへん'],
      ],
      [
        ['最近[さいきん]は何[なん]でも物価[ぶっか]が高[たか]くなっているらしくて、一人暮[ひとりぐ]らしの学生[がくせい]は前[まえ]より大変[たいへん]だそうです。', 'Kết hợp phản ánh thực tế xã hội'],
        ['物価[ぶっか]が上[あ]がり続[つづ]けているせいで、学生[がくせい]の生活[せいかつ]も厳[きび]しくなっているみたいですね。', 'Cảm thông tự nhiên'],
      ],
      ['物価', 'らしく', '大変'],
      [
        ['一人暮らし', 'ひとりぐらし', 'Sống tự lập một mình', 'Quen thuộc trong đề nghe đọc N3.'],
        ['〜て大変なようだ / 大変らしい', 'たいへんらしい', 'Nghe đâu vất vả lắm', 'なA + らしい (không cần だ).'],
      ],
      'Cẩn thận chỗ gắn tiếp: ようだ nhận な (静かなようだ) và の (学生のようだ); らしい đứng thẳng (静からしい, 学生らしい)!',
    ),
    i3(
      'Bàn phím không phản hồi gì cả, chẳng lẽ mình vừa bấm nhầm nút khóa mất rồi sao?',
      'Tự phán đoán lỗi đang gặp',
      '〜た のかも しれない / 〜ようだ',
      [
        ['bàn phím', 'キーボード', 'きーぼーど'],
        ['chẳng lẽ', 'もしかして', 'もしかして'],
      ],
      [
        ['キーボードがまったく反応[はんのう]しません。もしかしてロックボタンを間違[まちが]えて押[お]してしまったのかもしれません。', 'Suy đoán khả năng ẩn với もしかして'],
        ['キーが効[き]かないんですけど、うっかり何かロックをかけてしまったみたいですね。', 'Khẩu ngữ IT dễ hiểu'],
      ],
      ['キーボード', 'もしかして', 'かもしれません'],
      [
        ['キーボード', 'きーぼーど', 'Bàn phím máy tính', 'Gõ ki-bo-do → キーボード.'],
        ['もしかして〜かもしれない', 'もしかして〜かもしれない', 'Chẳng lẽ có khi nào...', 'Bộ đôi phán đoán ngờ vực rất ăn ý.'],
      ],
      'Sắc thái suy đoán khi tự kiểm tra máy móc: もしかして〜てしまったかもしれない.',
    ),
    i3(
      'Đứa bé kia mới hai tuổi mà nói chuyện lưu loát cứ như người lớn thu nhỏ vậy!',
      'Khen ngợi hài hước',
      'まるで N の ようだ',
      [
        ['lưu loát', 'ぺらぺら / すらすら', 'ぺらぺら / すらすら'],
        ['cứ như thể', 'まるで〜ようだ', 'まるで〜ようだ'],
      ],
      [
        ['あの子[こ]はまだ二歳[にさい]なのに、まるで大人[おとな]のように上手[じょうず]に話[はな]しますね。', 'Ví von so sánh hoàn hảo dùng まるで〜のようだ'],
        ['二歳[にさい]にしては話[はな]し方[かた]がすごくしっかりしていて、まるで小[ちい]さな大人[おとな]みたいです。', 'Tự nhiên với みたい trong văn nói'],
      ],
      ['まるで', '大人のよう', '話します'],
      [
        ['まるでNのようだ', 'まるでNのようだ', 'Cứ y như là N vậy', 'Ví von hình ảnh với まるで đi cùng のようだ / みたいだ!'],
        ['二歳なのに', 'にさいなのに', 'Mới 2 tuổi vậy mà', 'Tạo sự ngạc nhiên thán phục.'],
      ],
      'Khác với らしい (nghe nói), ようだ khi đứng chung với まるで mang ý nghĩa SO SÁNH VÍ VON.',
    ),
    i3(
      'Đáng lẽ chuyến bay phải đáp xuống sân bay từ chín giờ, vậy mà sao đến giờ vẫn chưa thấy thông báo gì nhỉ?',
      'Thắc mắc sai lệch dự kiến',
      '〜はずだった のに',
      [
        ['đáp xuống', '到着します', 'とうちゃくします'],
        ['vậy mà sao', 'はずだったのに', 'はずだったのに'],
      ],
      [
        ['飛行機[ひこうき]は九時[くじ]に空港[くうこう]へ到着[とうちゃく]するはずだったのに、どうしてまだ何[なに]の連絡[れんらく]もないのでしょうか。', 'Thất vọng/thắc mắc vì thực tế trái với điều chắc chắn dự kiến'],
        ['九時[くじ]には着[つ]くはずだったんですが、何[なにか]かトラブルでもあったんでしょうか。', 'Tự đặt nghi vấn nhẹ'],
      ],
      ['到着', 'はずだったのに', '連絡'],
      [
        ['〜はずだったのに', '〜はずだったのに', 'Lẽ ra phải thế rồi vậy mà...', 'Chốt はず ở quá khứ だった + のに (biểu thị ngạc nhiên thất vọng)!'],
        ['なんの連絡もない', 'なんのれんらくもない', 'Chẳng có lấy một tin tức nào', 'Từ hỏi 何 + の + N + も + phủ định (phủ định toàn diện).'],
      ],
      'Gặp ý "lẽ ra phải thế nhưng thực tế trật lất": đừng quên công thức vàng 〜はずだったのに.',
    ),
  ],

  'luyen-dich-n3-04-quyet-dinh-va-xu-huong': [
    i3(
      'Từ sau khi chuyển lên trụ sở chính ở Tokyo, lượng khách hàng quốc tế của chúng tôi ngày một tăng lên.',
      'Báo cáo xu hướng sau thay đổi',
      '〜ばかりだ (Chiều hướng biến đổi một chiều)',
      [
        ['trụ sở chính', '本社', 'ほんしゃ'],
        ['tăng lên mãi', '増えるばかりだ', 'ふえるばかりだ'],
      ],
      [
        ['東京[とうきょう]の本社[ほんしゃ]へ移[うつ]ってから、海外[かいがい]からのお客[きゃく]さんは増[ふ]えるばかりです。', 'Xu hướng ngày càng tăng theo một chiều'],
        ['東京本社[とうきょうほんしゃ]に引っ越[ひっこ]して以降[いこう]、外国人[がいこくじん]の顧客[こきゃく]は増加[ぞうか]する一方[いっぽう]です。', 'Dùng với 一方だ tương đương'],
      ],
      ['本社', '東京', '増えるばかり'],
      [
        ['Vるばかりだ', 'Vるばかりだ', 'Ngày càng biến đổi theo hướng ấy mãi', 'Thường ghép cùng động từ biến đổi như 増える, 減る, 悪くなる, 忘れる!'],
        ['移ってから', 'うつってから', 'Sau khi dời chuyển', 'Chú ý động từ tự chuyển chỗ 移る (うつる).'],
      ],
      'Khác với ばかり (toàn làm mỗi việc gì đó ở giữa câu), Vる + ばかりだ ở CUỐI câu tả XU HƯỚNG một chiều (hay mang nghĩa lo lắng nhưng cũng dùng cho xu hướng tăng đột biến)!',
    ),
    i3(
      'Nếu không thường xuyên sử dụng ngoại ngữ đã học thì kiến thức dần sẽ rơi rụng hết mất thôi.',
      'Lời khuyên giữ trình độ',
      '忘れる 一方です / ばかりです',
      [
        ['ngoại ngữ', '外国語', 'がいこくご'],
        ['rơi rụng / quên dần', '忘れるばかり', 'わすれるばかり'],
      ],
      [
        ['せっかく覚[おぼ]えた外国語[がいこくご]も、使[つか]わないでいるとどんどん忘[わす]れるばかりですよ。', 'Nhấn sự mai một kiến thức theo thời gian'],
        ['語学[ごがく]は毎日[まいにち]使[つか]わなければ、忘[わす]れていく一方[いっぽう]です。', 'Thể hiện sự tất yếu bằng 一方'],
      ],
      ['外国語', '使わない', '忘れるばかり'],
      [
        ['せっかく〜のに / も', 'せっかく〜も', 'Cất công học bao công sức mà...', 'Thể hiện sự tiếc nuối công sức đã bỏ ra.'],
        ['使わないでいると', 'つかわないでいると', 'Nếu cứ giữ trạng thái không dùng', 'Vないで + いる = duy trì trạng thái không làm việc gì.'],
      ],
      'Ghi nhớ: せっかく là chữ cực đắt giá để nói "đã cất công làm gì đó...".',
    ),
    i3(
      'Do dự toán công ty thắt chặt lại nên dự án du lịch thường niên năm nay buộc phải hoãn sang sang năm.',
      'Thông báo thay đổi kế hoạch tổ chức',
      '延期する ことになりました',
      [
        ['ngân sách', '予算', 'よさん'],
        ['hoãn lại', '延期します', 'えんきします'],
      ],
      [
        ['会社[かいしゃ]の予算[よさん]が厳[きび]しくなったため、今年[ことし]の社員旅行[しゃいんりょこう]は来年[らいねん]へ延期[えんき]することになりました。', 'Lý do công việc + quyết định tổ chức ことになる'],
        ['予算不足[よさんぶそく]の影響[えいきょう]で、恒例[こうれい]の旅行[りょこう]イベントは来年度[らいねんど]に持[も]ち越[こ]されることになりました。', 'Trang trọng công sở'],
      ],
      ['予算', '延期', 'ことになりました'],
      [
        ['延期する', 'えんきする', 'Hoãn dời lịch sang kỳ khác', 'Phân biệt với 中止 (hủy bỏ hoàn toàn)!'],
        ['社員旅行', 'しゃいんりょこう', 'Chuyến du lịch công ty thường niên', 'Văn hóa tập thể thường gặp ở doanh nghiệp Nhật.'],
      ],
      'Cặp quản lý dự án cần thuộc: 予定通り (đúng lịch), 延期 (dời lịch), 中止 (hủy hẳn).',
    ),
    i3(
      'Cậu định giữ nguyên kế hoạch nghỉ việc để khởi nghiệp bất chấp sự ngăn cản của gia đình sao?',
      'Hỏi xác nhận quyết tâm lớn',
      '反対を 押し切って 〜つもりですか',
      [
        ['khởi nghiệp', '起業します', 'きぎょうします'],
        ['ngăn cản', '反対', 'はんたい'],
      ],
      [
        ['家族[かぞく]の反対[はんたい]があっても、会社[かいしゃ]を辞[や]めて起業[きぎょう]する決心[けっしん]は変[か]えないつもりですか。', 'Xác nhận ý định kiên định つもり'],
        ['ご両親[りょうしん]に反対[はんたい]されながらも、計画[けいかく]どおり独立[どくりつ]するつもりなんですか。', 'Thể hiện sự lo lắng quan tâm'],
      ],
      ['反対', '起業', 'つもり'],
      [
        ['起業します', 'きぎょうします', 'Khởi nghiệp mở doanh nghiệp', 'Đọc đồng âm gần giống 企業 (công ty), nhưng dùng chữ 起 (khởi).'],
        ['〜つもりなんですか', '〜つもりなんですか', 'Bạn thực sự định vậy sao?', 'Thêm なんです tăng độ nhấn hỏi lý do/quyết tâm.'],
      ],
      'Cụm nhấn hỏi quyết tâm sâu sắc trong hội thoại: 〜つもりなんですか.',
    ),
    i3(
      'Vì có một nhân viên mới chuyển vào bộ phận, từ tuần này chúng tôi đặt quy định họp nhanh mỗi sáng mười lăm phút.',
      'Thiết lập quy trình nhóm mới',
      '毎日 〜ことに しました',
      [
        ['họp nhanh', 'ミーティング', 'みーてぃんぐ'],
        ['bộ phận', 'チーム / 部署', 'ちーむ / ぶしょ'],
      ],
      [
        ['チームに新[あたら]しいメンバーが入[はい]ったので、今週[こんしゅう]から毎朝十五分[まいあさじゅうごふん]ミーティングをすることにしました。', 'Nhóm tự đặt quy chế mới ことにしました'],
        ['新人[しんじん]が入[はい]ったのをきっかけに、朝[あさ]の短[みじか]い打[う]ち合[あ]わせを続[つづ]けることにしました。', 'Từ vựng chuẩn công ty Nhật'],
      ],
      ['チーム', 'ミーティング', 'ことにしました'],
      [
        ['ミーティング', 'みーてぃんぐ', 'Buổi họp ngắn đồng bộ', 'Họp nhanh đội nhóm hay gọi là ミーティング hoặc 打ち合わせ (trao đổi công việc).'],
        ['メンバーが入る', 'めんばーがはいる', 'Thành viên gia nhập', 'Gõ menba- → メンバー.'],
      ],
      'Họp chính thức hội đồng: 会議 (かいぎ); trao đổi ngắn thân mật giữa nhóm: 打ち合わせ / ミーティング.',
    ),
    i3(
      'Khu vực nông thôn này dân số trẻ rời đi lên thành phố khiến cửa hàng truyền thống ngày một ít dần đi.',
      'Quan sát biến chuyển xã hội',
      '減る 一方だ / ばかりだ',
      [
        ['nông thôn', '田舎 / 地方', 'いなか / ちほう'],
        ['cửa hàng truyền thống', '昔からの店', 'むかしからのみせ'],
      ],
      [
        ['この地方[ちほう]は若者[わかもの]が都会[とかい]へ出[で]ていくため、昔[むかし]からの個人商店[こじんしょうてん]は減[へ]るばかりです。', 'Cân bằng hoàn hảo nguyên nhân và xu hướng một chiều'],
        ['若[わか]い世代[せだい]が都市[とし]へ移[うつ]ってしまい、田舎[いなか]の店[みせ]は減少[げんしょう]する一方[いっぽう]です。', 'Văn phong N3 rõ ràng'],
      ],
      ['地方', '店', '減るばかり'],
      [
        ['減るばかりです', 'へるばかりです', 'Cứ ngày một ít đi mãi', 'Chú ý động từ trước ばかりだ phải ở thể từ điển hiện tại Vる (KHÔNG dùng ている hoặc Vた)!'],
        ['都会へ出ていく', 'とかいへでていく', 'Rời quê lên phố lớn', 'Từ 出る + ていく nhấn hướng đi khỏi vùng này.'],
      ],
      'Luôn nhớ luật cứng: Xu hướng 〜ばかりだ / 〜一方だ chỉ ghép sau ĐỘNG TỪ BIẾN ĐỔI ở thể Vる!',
    ),
    i3(
      'Sau khi cân nhắc kỹ lưỡng giữa hai lựa chọn, cuối cùng anh ấy vẫn quyết tâm chọn du học Nhật Bản.',
      'Kể lại quyết định bước ngoặt',
      '悩んだ 末に 〜ことに しました',
      [
        ['cân nhắc / phân vân', '迷います / 悩みます', 'まよいます / なやみます'],
        ['cuối cùng', 'ついに / 結局', 'ついに / けっきょく'],
      ],
      [
        ['二[ふた]つの道[みち]でよく悩[なや]んだすえに、結局[けっきょく]日本[にほん]へ留学[りゅうがく]することに決[き]めました。', 'Dùng kết cấu dẫn tới quyết định cuối cùng'],
        ['どちらにするかじっくり考[かんが]えた結果[けっか]、やっぱり日本留学[にほんりゅうがく]を選[えら]ぶことにしました。', 'Khẩu ngữ mạch lạc'],
      ],
      ['悩んだ', '留学', 'ことにしました'],
      [
        ['〜することに決める', '〜することにきめる', 'Quyết định lựa chọn (tự thân)', 'Tương đương với ことにする nhưng nhấn khoảnh khắc chốt hạ!'],
        ['結局', 'けっきょく', 'Cuối cùng rút cuộc thì', 'Dùng khi chốt kết quả sau quá trình đắn đo.'],
      ],
      'Bốn chữ "rốt cuộc / cuối cùng" rất hay gặp trong bài đọc hiểu N3: 結局 (cuối cùng rút cuộc), とうとう (cuối cùng cũng tới lúc), やっと (mãi mới thành), ついに (rốt cuộc thì).',
    ),
    i3(
      'Không còn cách nào khác ngoài việc phải luyện nói đi nói lại thật nhiều để vượt qua nỗi ngại sai.',
      'Động viên khắc phục điểm yếu',
      '〜しか ない / 〜しかない ことに 気づきました',
      [
        ['vượt qua', '乗り越えます', 'のりこえます'],
        ['chỉ còn cách', 'しかない', 'しかない'],
      ],
      [
        ['間違[まちが]いを怖[こわ]がらずに、何[なん]度[ど]も繰[く]り返[かえ]し話[はな]して苦手意識[にがていしき]を乗[の]り越[こ]えるしかありません。', 'N3 chốt hạ bằng しかない (chỉ còn cách duy nhất)'],
        ['恥[は]ずかしさを克服[こくふく]するには、声[こえ]に出[だ]して練習[れんしゅう]を積[つ]むしかないと決心[けっしん]しました。', 'Quyết tâm vượt ngưỡng'],
      ],
      ['何度も', '話すしかありません'],
      [
        ['Vるしかありません', 'Vるしかありません', 'Chỉ còn duy nhất một cách này thôi', 'Khác với N + しかない (chỉ có mỗi danh từ), Vる + しかない là phương án bắt buộc phải làm!'],
        ['繰り返し', 'くりかえし', 'Lặp đi lặp lại nhiều lần', 'Phó từ rất tốt cho ngữ cảnh rèn luyện.'],
      ],
      'Công thức chốt giải pháp không còn đường lùi: Vる + しかない (thể trang trọng hơn: Vるよりほかない).',
    ),
  ],

  'luyen-dich-n3-05-goc-nhin-va-doi-chieu': [
    i3(
      'Đối với tôi, tiếng Nhật không chỉ là công cụ đi làm mà còn là chiếc chìa khóa mở ra thế giới mới.',
      'Chia sẻ quan điểm cá nhân',
      'わたしにとって 〜は 〜です',
      [
        ['chìa khóa', '鍵', 'かぎ'],
        ['công cụ', '道具 / ツール', 'どうぐ / つーる'],
      ],
      [
        ['わたしにとって日本語[にほんご]は、仕事[しごと]のためのツールだけでなく、新[あたら]しい世界[せかい]を開[ひら]く鍵[かぎ]でもあります。', 'Chuẩn góc nhìn cá nhân にとって + だけでなく〜も'],
        ['わたしにとって日本語[にほんご]は単[たん]なる仕事道具[しごとどうぐ]ではなく、人生[じんせい]を広[ひろ]げてくれる大切[たいせつ]な存在[そんざい]です。', 'Cảm xúc sâu lắng hơn'],
      ],
      ['わたしにとって', '日本語', 'ツール'],
      [
        ['〜にとって', '〜にとって', 'Đứng từ góc độ/lập trường của ai', 'Theo sau にとって LUÔN là danh từ đánh giá, tính từ đánh giá (大切だ, 難しい, 必要だ)! Không dùng động từ hành động tác động trực tiếp!'],
        ['ツール', 'つーる', 'Công cụ phương tiện', 'Gõ tsu-ru / tsuuru → ツール.'],
      ],
      'Bẫy lớn nhất ở cụm trợ từ kép N3: Đánh giá tốt/xấu/quan trọng dùng にとって; hành động đối xử hướng tới ai dùng に対して!',
    ),
    i3(
      'Tháng sau hội thảo về bảo vệ môi trường sẽ được tổ chức tại hội trường đại học.',
      'Giới thiệu hội thảo chuyên đề',
      'N について / N に関して',
      [
        ['hội thảo', 'セミナー / シンポジウム', 'せみなー / しんぽじうむ'],
        ['bảo vệ môi trường', '環境保護', 'かんきょうほご'],
      ],
      [
        ['来月[らいげつ]、大学[だいがく]のホールで環境保護[かんきょうほご]に関[かん]するセミナーが開[ひら]かれます。', 'Bổ nghĩa danh từ văn phong N3: に関する'],
        ['来月[らいげつ]大学[だいがく]の講堂[こうどう]で、環境[かんきょう]を守[まも]ることについての講演会[こうえんかい]が行[おこな]われます。', 'Dùng について'],
      ],
      ['環境保護', 'セミナー'],
      [
        ['〜に関する + N', '〜にかんする + N', 'Liên quan tới vấn đề (lớn/trang trọng)', 'Khi đứng TRƯỚC danh từ bổ nghĩa: に関する N hoặc についての N! (Tuyệt đối không dùng について N mà thiếu の!).'],
        ['セミナー', 'せみなー', 'Hội thảo chuyên đề', 'Từ vựng học thuật thường dùng.'],
      ],
      'Quy tắc bổ nghĩa danh từ của trợ từ ghép: X についての N (có の), X に関する N (đổi て thành る).',
    ),
    i3(
      'Thái độ nói chuyện lịch sự với cả khách hàng lẫn người giao hàng thể hiện phẩm chất của mỗi người.',
      'Nhận xét cách ứng xử',
      'N に対する 態度',
      [
        ['thái độ', '態度', 'たいど'],
        ['người giao hàng', '配達員', 'はいたついん'],
      ],
      [
        ['お客[きゃく]さんだけでなく配達員[はいたついん]に対[たい]しても丁寧[ていねい]に話[はな]す態度[たいど]に、その人[ひと]の優[やさ]しさが表[あらわ]れます。', 'Cụm đối tượng tác động hướng về dùng に対して'],
        ['お客様[きゃくさま]に対[たい]しても、宅配[たくはい]スタッフに対[たい]しても礼儀正[れいぎただ]しい態度[たいど]が大切[たいせつ]です。', 'Dịch chuẩn văn hóa ứng xử'],
      ],
      ['に対して', '丁寧', '態度'],
      [
        ['〜に対しても', '〜にたいしても', 'Ngay cả đối với ai cũng...', 'Gắn chữ も vào に対して khi muốn bao hàm nhiều đối tượng.'],
        ['態度に表れる', 'たいどにあらわれる', 'Biểu lộ qua thái độ', 'Chú ý tự động từ 表れる (bộc lộ ra ngoài).'],
      ],
      'Nhân viên phục vụ phải hướng thái độ lịch sự ĐẾN đối tượng nào → に対して!',
    ),
    i3(
      'Trái ngược với khu trung tâm náo nhiệt suốt đêm, vùng ngoại ô bên bờ sông lại rất yên tĩnh.',
      'Đối chiếu hai khu vực',
      'N に対して (Trái ngược lại thì)',
      [
        ['trung tâm', '都心 / 中心部', 'としん / ちゅうしんぶ'],
        ['yên tĩnh', '静かだ', 'しずかだ'],
      ],
      [
        ['一晩中[ひとばんじゅう]にぎやかな都心[としん]に対[たい]して、川[かわ]沿[ぞ]いの郊外[こうがい]はとても静[しず]かです。', 'Đối chiếu tính chất tương phản giữa A và B'],
        ['中心部[ちゅうしんぶ]の騒[さわ]がしさとは反対[はんたい]に、川辺[かわべ]の町[まち]は穏[おだ]やかでのんびりしています。', 'Tự nhiên văn mô tả'],
      ],
      ['都心', 'に対して', '静か'],
      [
        ['Aに対してBは', 'AにたいしてBは', 'Trái ngược với A thì B lại...', 'Chú ý hai nghĩa của に対して: 1. Hướng về đối tượng; 2. So sánh đối lập A ↔ B!'],
        ['郊外', 'こうがい', 'Vùng ngoại ô ven đô', 'Thường đi với 都会 / 都心.'],
      ],
      'Khi thấy hai vế trái chiều nhau đứng ở hai đầu câu: đó là nghĩa ĐỐI CHIẾU của に対して.',
    ),
    i3(
      'Đối với các em nhỏ chưa biết tự đọc hướng dẫn, màu sắc và hình vẽ trên sách quan trọng hơn nhiều so với chữ viết.',
      'Bàn về sách thiếu nhi',
      '子供にとって 〜',
      [
        ['trẻ nhỏ', '幼い子ども', 'おさないこども'],
        ['hình vẽ minh họa', 'イラスト', 'いらすと'],
      ],
      [
        ['まだ説明書[せつめいしょ]が読[よ]めない小[ちい]さな子[こ]どもにとって、絵本[えほん]は文字[もじ]よりも色[いろ]やイラストのほうがずっと大切[たいせつ]です。', 'Nhận xét góc nhìn trẻ em bằng にとって'],
        ['字[じ]が読[よ]めない幼児[ようじ]にとっては、イラストの豊[ゆた]かさが一番[いちばん]の魅力[みりょく]になります。', 'Văn phong giáo dục'],
      ],
      ['子どもにとって', 'イラスト', '大切'],
      [
        ['イラスト', 'いらすと', 'Tranh vẽ minh họa', 'Từ khóa đồ họa Katakana quen thuộc.'],
        ['子どもにとって〜大切だ', 'こどもにとって〜たいせつだ', 'Quan trọng đối với ai', 'Chuẩn khung にとって + tính từ đánh giá!'],
      ],
      'Nhớ công thức kiểm tra nhanh: Thấy chữ 大切だ / 必要だ / 難しい / ありがたい ngay phía sau → gần như 99% chọn にとって!',
    ),
    i3(
      'Những thắc mắc liên quan đến chi phí bảo hiểm và tiền thuê ký túc xá, hãy hỏi trực tiếp văn phòng nhà trường.',
      'Hướng dẫn sinh viên mới',
      '〜に関する お問い合わせ',
      [
        ['tiền ký túc xá', '寮費', 'りょうひ'],
        ['văn phòng', '事務所 / オフィス', 'じむしょ / おふぃす'],
      ],
      [
        ['保険料[ほけんりょう]や寮費[りょうひ]に関[かん]する質問[しつもん]がありましたら、学校[がっこう]のオフィスへ直接聞[ちょくせつき]いてください。', 'Văn hướng dẫn nội quy trường học'],
        ['費用[ひよう]に関[かん]することは、何[なん]でも事務所[じむしょ]にお問[と]い合[あ]わせください。', 'Chuẩn cụm お問い合わせ (liên hệ giải đáp)'],
      ],
      ['関する', 'オフィス', '聞いて'],
      [
        ['関する質問', 'かんするしつもん', 'Câu hỏi liên quan đến...', 'に関する mang sắc thái rộng và trang trọng hơn について một bậc.'],
        ['お問い合わせ', 'おといあわせ', 'Thắc mắc / Liên hệ hỏi', 'Từ xuất hiện trên mọi website dịch vụ Nhật!'],
      ],
      'Học cụm cực chuyên nghiệp: N に関するお問い合わせ ("Các thắc mắc liên quan tới N").',
    ),
    i3(
      'So với chi tiêu tháng trước, tháng này tôi đã cắt giảm được ba mươi phần trăm tiền ăn vặt.',
      'Theo dõi quản lý tài chính cá nhân',
      '先月に 比べて',
      [
        ['cắt giảm', '減らしました', 'へらしました'],
        ['tiền ăn ngoài', '外食費 / おやつ代', 'がいしょくひ / おやつだい'],
      ],
      [
        ['先月[せんげつ]に比[くら]べて、今月[こんげつ]はお菓子[かし]代[だい]を三割[さんわり]も減[へ]らすことができました。', 'So sánh tiến bộ quản lý chi tiêu'],
        ['先月[せんげつ]と比[くら]べると、今月[こんげつ]は間食[かんしょく]のお金[かね]を３０％節約[せつやく]できました。', 'Tự nhiên với 節約'],
      ],
      ['先月', '比べて', '減らす'],
      [
        ['〜に比べて', '〜にくらべて', 'So với mốc khác', 'Đứng sau danh từ nhận cả に hoặc と trước 比べる.'],
        ['三割も減らす', 'さんわりもへらす', 'Giảm được tận 30%', 'Gắn も sau con số nhấn độ ấn tượng nhiều/đáng kể!'],
      ],
      'Khi muốn nói "giảm/tiết kiệm được" dùng tha động từ 減らす (khả năng 減らせる) chứ không dùng 減る!',
    ),
    i3(
      'Dưới góc độ người dùng app, giao diện gọn nhẹ và phản hồi nhanh là yếu tố hàng đầu.',
      'Đánh giá chất lượng phần mềm',
      'ユーザーに とって',
      [
        ['người dùng', 'ユーザー', 'ゆーざー'],
        ['giao diện', 'デザイン / 画面', 'でざいん / がめん'],
      ],
      [
        ['アプリのユーザーにとって、シンプルで見[み]やすいデザインと速[はや]い反応[はんのう]が一番[いちばん]大事[だいじ]です。', 'Kết hợp góc nhìn người dùng + từ vựng thiết kế'],
        ['利用者[りようしゃ]の視点[してん]から見[み]ると、使[つか]いやすさと表示[ひょうじ]の速[はや]さが何[なに]より重要[じゅうよう]です。', 'Góc nhìn UX sản phẩm chuyên nghiệp'],
      ],
      ['アプリ', 'ユーザー', 'にとって', 'シンプル'],
      [
        ['ユーザー', 'ゆーざー', 'Người dùng cuối', 'Gõ yu-za- → ユーザー.'],
        ['シンプル', 'しんぷる', 'Đơn giản tinh gọn', 'Tính từ な Katakana cực hay: シンプルな画面.'],
      ],
      'Đánh giá phần mềm tiếng Nhật hay dùng 3 từ khóa này: シンプル (đơn giản), 使いやすい (dễ dùng), 見やすい (dễ nhìn).',
    ),
  ],

  'luyen-dich-n3-06-nhuong-bo-va-so-sanh-nguoc': [
    i3(
      'Bận rộn công việc đến vậy mà tuần nào anh ấy cũng vẫn cố gắng đi chạy bộ ba buổi sáng.',
      'Ngưỡng mộ nghị lực của bạn',
      'Vのに / にもかかわらず (Dù bận vẫn làm được)',
      [
        ['bận rộn', '忙しい', 'いそがしい'],
        ['chạy bộ', 'ジョギング', 'じょぎんぐ'],
      ],
      [
        ['仕事[しごと]があれほど忙[いそが]しいにもかかわらず、彼[かれ]は毎週[まいしゅう]朝[あさ]三回[さんかい]ジョギングを欠[か]かしません。', 'KHÔNG DÙNG くせに cho lời khen! Dùng にもかかわらず / のに!'],
        ['毎日[まいにち]遅[おそ]くまで働[はたら]いているのに、週[しゅう]に三日[みっか]もジョギングを続[つづ]けていてすごいですね。', 'Bình luận cảm phục nhẹ nhàng'],
      ],
      ['忙しい', 'にもかかわらず', 'ジョギング'],
      [
        ['にもかかわらず', 'にもかかわらず', 'Mặc dù (trang trọng)', 'An toàn tuyệt đối cho cả khen lẫn chê! (Nhớ quy tắc Vàng: くせに CHỈ dùng khi chê trách khó chịu!).'],
        ['欠かしません', 'かかしません', 'Không bao giờ bỏ sót buổi nào', 'Từ N3 nâng tầm văn phong.'],
      ],
      'CẤM KỴ JLPT N3: Mẫu 〜くせに mang sắc thái CHÊ BAI/KHINH THƯỜNG; tuyệt đối không dùng để khen ai đó hay nói lịch sự với sếp!',
    ),
    i3(
      'Dù bản thân không hề biết nấu ăn nhưng anh ta lúc nào cũng chê bai đồ ăn người khác nấu.',
      'Phê bình thái độ kỳ cục',
      'できない くせに (Chỉ trích)',
      [
        ['không biết nấu', '作れない', 'つくれない'],
        ['chê bai', '文句を言います', 'もんくをいいます'],
      ],
      [
        ['自分[じぶん]は何[なに]も作[つく]れないくせに、人[ひと]の料理[りょうり]にばかり文句[もんく]を言[い]います。', 'ĐÚNG NGỮ CẢNH dùng くせに để chê trách sự mâu thuẫn khó chịu!'],
        ['料理[りょうり]がぜんぜんできないくせに、味[あじ]のことばかり偉[えら]そうに言[い]いますね。', 'Lột tả sắc thái bất bình'],
      ],
      ['作れないくせに', '文句'],
      [
        ['作れないくせに', 'つくれないくせに', 'Không làm nổi vậy mà (trách móc)', 'くせに chỉ dùng cho chủ ngữ LÀ BẢN THÂN NGƯỜI ĐÓ Ở CẢ 2 VẾ!'],
        ['文句を言う', 'もんくをいう', 'Phàn nàn cằn nhằn', 'Cụm từ cố định cực hay gặp.'],
      ],
      'Kiểm tra lại ngay: Cả vế trước và vế sau của 〜くせに PHẢI cùng một chủ thể (vd: anh ta vừa không làm nổi, vừa chê)!',
    ),
    i3(
      'Quán cà phê này nằm ở ngay trung tâm ga lớn, thế mà đồ uống lại rất phải chăng.',
      'Đánh giá bất ngờ tích cực (tính tương phản chuẩn mực)',
      '〜わりに (So với tiêu chuẩn chung thì...)',
      [
        ['phải chăng', 'リーズナブル / 安い', 'りーずなぶる / やすい'],
        ['nhà ga', '駅', 'えき'],
      ],
      [
        ['このカフェは駅[えき]の中心[ちゅうしん]にあるわりに、ドリンクが安[やす]くておトクです。', 'Dùng わりに đánh giá chênh lệch kỳ vọng khách quan'],
        ['駅前[えきまえ]の便利[べんり]な場所[ばしょ]にあるわりに、料金[りょうきん]がとてもリーズナブルですね。', 'Kết hợp tự nhiên リーズナブル (giá hợp lý)'],
      ],
      ['カフェ', 'わりに', '安い'],
      [
        ['〜わりに', '〜わりに', 'So với mức tiêu chuẩn đó thì lại...', 'Dùng わりに (N + のわりに, V + わりに) cho cả nghĩa khen lẫn chê bất ngờ khách quan!'],
        ['リーズナブル', 'りーずなぶる', 'Giá cả hợp lý phải chăng', 'Từ phổ biến khi khen quán ăn/khách sạn tại Nhật.'],
      ],
      'Nhớ rõ cấu trúc nối: Danh từ + の + わりに (nhiều người sai quên mất chữ の!).',
    ),
    i3(
      'Cho dù có bận mấy đi chăng nữa, chúng ta cũng nhất định phải gửi câu trả lời cho khách hàng trong ngày hôm nay.',
      'Cam kết kỷ luật công việc',
      '〜にしても',
      [
        ['nhất định', '必ず', 'かならず'],
        ['trong hôm nay', '今日中に', 'きょうじゅうに'],
      ],
      [
        ['どんなに忙[いそが]しいにしても、今日中[きょうじゅう]にかならずお客[きゃく]さんへ返信[へんしん]を送[おく]らなければなりません。', 'Nhấn mạnh giới hạn phải thực hiện dù giả sử điều gì'],
        ['忙[いそが]しいにせよ、本日中[ほんじつちゅう]にお返事[へんじ]だけは出[だ]しておくべきです。', 'Cụm tương đương chuyên nghiệp'],
      ],
      ['忙しいにしても', '今日中', '返信'],
      [
        ['〜にしても', '〜にしても', 'Cho dù giả sử... đi nữa thì vẫn phải...', 'Đặt giả định nhượng bộ kèm nghĩa vụ chốt câu (べきだ / なければならない)!'],
        ['今日中に', 'きょうじゅうに', 'Trong nội ngày hôm nay (trước hết ngày)', 'Đọc là きょうじゅうに (không đọc ちゅう)!'],
      ],
      'Gặp chữ 中 sau thời gian mang nghĩa "trong nội hạn..." phải đọc là じゅう (今日中に・今年中に・今週中に)!',
    ),
    i3(
      'Dù trận mưa kéo dài suốt cả ngày hôm qua nhưng lễ hội ẩm thực ngoài trời vẫn thu hút hàng nghìn người.',
      'Bản tin sự kiện',
      'にもかかわらず',
      [
        ['mưa lớn', '大雨', 'おおあめ'],
        ['lễ hội ẩm thực', 'グルメイベント', 'ぐるめいべんと'],
      ],
      [
        ['きのうは一日中[いちにちじゅう]大雨[おおあめ]だったにもかかわらず、グルメイベントには何千人[なんぜんにん]もの人[ひと]が集[あつ]まりました。', 'Dùng N + にもかかわらず trang trọng (bỏ だ!)'],
        ['ひどい悪天候[あくてんこう]であったにもかかわらず、たくさんのお客[きゃく]さんが訪[おとず]れました。', 'Văn phong phóng sự'],
      ],
      ['大雨', 'にもかかわらず', 'グルメ'],
      [
        ['N + にもかかわらず', 'N + にもかかわらず', 'Bất chấp cả điều kiện khắc nghiệt', 'TUYỆT ĐỐI KHÔNG gắn chữ だ giữa Danh từ và にもかかわらず!'],
        ['グルメ', 'ぐるめ', 'Ẩm thực sành ăn', 'Từ cực phổ biến trên TV/báo Nhật về món ngon.'],
      ],
      'Cẩn thận chỗ gắn tiếp にもかかわらず: N (không だ), なA (không だ), いA, V thể thông thường!',
    ),
    i3(
      'Anh ấy tuy mới vào công ty được sáu tháng nhưng làm việc rất chững chạc cứ như nhân viên kỳ cựu.',
      'Khen nhân viên mới',
      '新人の わりに',
      [
        ['người mới', '新人', 'しんじん'],
        ['kỳ cựu / lão luyện', 'ベテラン', 'べてらん'],
      ],
      [
        ['入社[にゅうしゃ]して半年[はんとし]の新人[しんじん]のわりに、ベテランのように落ち着[おちつ]いて仕事[しごと]をしていますね。', 'So với tuổi nghề mới vào thì quá xuất sắc: Nのわりに'],
        ['まだ経験[けいけん]が浅[あさ]いわりに、とてもしっかりしていて頼[たよ]りになります。', 'Đánh giá tích cực đồng nghiệp'],
      ],
      ['新人', 'のわりに', 'ベテラン'],
      [
        ['新人のわりに', 'しんじんのわりに', 'So với danh phận người mới thì lại...', 'BẮT BUỘC có chữ の giữa danh từ 新人 và わりに!'],
        ['ベテラン', 'べてらん', 'Người giàu kinh nghiệm lâu năm', 'Rất hay gặp trong bài đọc công sở Nhật!'],
      ],
      'Khi khen chênh lệch vượt kỳ vọng ("mới học được 3 tháng mà nói siêu quá!"): 〜のわりに.',
    ),
    i3(
      'Dù bạn có chọn mua điện thoại đắt tiền đến đâu đi nữa mà không giữ gìn cẩn thận thì cũng sẽ nhanh hỏng thôi.',
      'Lời khuyên dùng đồ công nghệ',
      'どんなに 〜にしても / ても',
      [
        ['điện thoại', 'スマホ', 'すまほ'],
        ['giữ gìn', '大切にします', 'たいせつにします'],
      ],
      [
        ['どんなに高[たか]いスマホを買[か]ったとしても、大切[たいせつ]に使[つか]わなければすぐ壊[こわ]れてしまいます。', 'Giả định cao hơn thực tế bằng たとしても'],
        ['せっかく高級[こうきゅう]な携帯[けいたい]を買[か]っても、大事[だいじ]に扱[あつか]わなければ長持[ながも]ちしません。', 'Cụm thực tế dài lâu 長持ちする'],
      ],
      ['スマホ', 'としても', '壊れて'],
      [
        ['〜たとしても', '〜たとしても', 'Ngay cả giả sử có làm X đi chăng nữa', 'Nhượng bộ giả định mạnh trong lập luận.'],
        ['長持ちしない', 'ながもちしない', 'Không bền được lâu', 'Từ ghép rất hữu ích trong giao tiếp.'],
      ],
      'Dùng N3 mượt hơn: 〜たとしても (giả định dù là thật đi nữa thì hệ quả cũng...).',
    ),
    i3(
      'Dù có chút lo lắng vì lần đầu sống ở nước ngoài nhưng tôi tin mọi chuyện rồi sẽ ổn cả thôi.',
      'Tâm lý lạc quan du học',
      '不安は あるものの / ながらも',
      [
        ['lo lắng', '不安', 'ふあん'],
        ['nước ngoài', '外国 / 海外', 'がいこく / かいがい'],
      ],
      [
        ['初[はじ]めての海外生活[かいがいせいかつ]なので少[すこ]し不安[ふあん]はあるものの、きっとうまくいくと信[しん]じています。', 'Nối tâm sự nhượng bộ văn viết: ものの'],
        ['最初[さいしょ]の留学[りゅうがく]で不安[ふあん]もありますが、何[なん]とかうまくいくはずだと前向[まえむ]きに考[かんが]えています。', 'Khẩu ngữ lạc quan 前向き'],
      ],
      ['海外', '不安', 'ものの'],
      [
        ['〜ものの', '〜ものの', 'Tuy là... nhưng thực ra vẫn...', 'Nhượng bộ cảm xúc nhẹ nhàng N3-N2.'],
        ['うまくいく', 'うまくいく', 'Diễn ra suôn sẻ thuận lợi', 'Cụm vàng cổ vũ tinh thần.'],
      ],
      'Học cụm khích lệ: きっとうまくいく (chắc chắn sẽ suôn sẻ thôi!).',
    ),
  ],

  'luyen-dich-n3-07-bao-cao-va-ung-xu-cong-so': [
    i3(
      'Nếu bạn làm theo đúng từng bước trong sách hướng dẫn này thì có thể tự lắp xong chiếc bàn một mình.',
      'Hướng dẫn tự lắp đồ dùng',
      'マニュアルの とおりに',
      [
        ['sách hướng dẫn', 'マニュアル / 説明書', 'まにゅある / せつめいしょ'],
        ['lắp ráp', '組み立てます', 'くみたてます'],
      ],
      [
        ['このマニュアルのとおりに作[つく]れば、一人[ひとり]でもテーブルを組[く]み立[た]てられます。', 'N + の + とおりに (đúng y như bản mẫu)'],
        ['説明書[せつめいしょ]に書[か]いてあるとおりに進[すす]めれば、問題[もんだい]なくできあがりますよ。', 'Thể động từ trước とおりに không thêm の!'],
      ],
      ['マニュアル', 'とおりに', '組み立て'],
      [
        ['マニュアルのとおりに', 'まにゅあるのとおりに', 'Y theo đúng quyển hướng dẫn', 'CHÚ Ý: Danh từ + のとおりに (hoặc ghép liền danh từ マニュアルどおりに có biến âm đục!).'],
        ['組み立てる', 'くみたてる', 'Lắp ráp hoàn chỉnh', 'Hay dùng khi mua nội thất ở Nhật (Nitori / IKEA).'],
      ],
      'Phân biệt nối âm: N + の とおりに (không đục) vs Vる/Vた + とおりに vs N + どおりに (dấu đục, không có の)!',
    ),
    i3(
      'Tối qua mệt quá tôi quên cả đánh răng, cứ mặc nguyên bộ vest như thế mà ngủ thiếp đi mất.',
      'Kể chuyện say ngủ quên thay đồ',
      'Vた まま 寝てしまいました',
      [
        ['bộ vest', 'スーツ', 'すーつ'],
        ['ngủ thiếp đi', '眠ってしまいました', 'ねむってしまいました'],
      ],
      [
        ['きのうはとても疲[つか]れていて、スーツを着[き]たままソファーで眠[ねむ]ってしまいました。', 'Giữ nguyên trạng thái mặc vest khi làm hành động khác: Vたまま'],
        ['疲[つか]れすぎて、服[ふく]を着替[きが]えずにスーツのままで朝[あさ]まで寝[ね]てしまいました。', 'Lỡ ngủ luôn tới sáng'],
      ],
      ['スーツ', '着たまま', 'ソファー'],
      [
        ['着たまま', 'きたまま', 'Cứ mặc nguyên như vậy', 'Động từ thể た (KHÔNG dùng ている!) + まま để chỉ trạng thái giữ nguyên bất thường!'],
        ['スーツ', 'すーつ', 'Bộ đồ vest công sở', 'Gõ su-tsu → スーツ.'],
      ],
      'Luôn nhắc mình: Trạng thái giữ nguyên dùng Vたまま (着たまま, 電気をつけたまま, 開けたまま) chứ KHÔNG chia Vているまま!',
    ),
    i3(
      'Tiện đường trưa nay ra ngân hàng nộp giấy, tôi mua giúp cậu một ly cà phê luôn nhé?',
      'Đề nghị giúp đồng nghiệp thân thiện',
      '〜ついでに (Nhân tiện làm việc chính...)',
      [
        ['ngân hàng', '銀行', 'ぎんこう'],
        ['nhân tiện', 'ついでに', 'ついでに'],
      ],
      [
        ['昼[ひる]に銀行[ぎんこう]へ行[い]くついでに、あなたのコーヒーも買[か]ってきてあげましょうか。', 'Việc chính (đi ngân hàng) + nhân tiện làm thêm việc nhỏ (mua cà phê)!'],
        ['銀行[ぎんこう]に寄[よ]ったついでに、コーヒーを買[か]って帰[かえ]ろうか。', 'Khẩu ngữ thân mật'],
      ],
      ['銀行', 'ついでに', 'コーヒー'],
      [
        ['行くついでに', 'いくついでに', 'Nhân tiện chuyến đi đó thì...', 'Cách nối: Vる/Vた + ついでに hoặc N + の + ついでに (vd: 散歩のついでに).'],
        ['買ってきてあげる', 'かってきてあげる', 'Mua mang về giúp cho', 'Cụm kép cực tự nhiên: 買う + 来る + あげる!'],
      ],
      'Chú ý logic thực tế: việc nhỏ ghép sau ついでに PHẢI nhẹ nhàng thuận tiện hơn việc chính ở trước!',
    ),
    i3(
      'Báo cáo tiến độ hôm nay xin hãy viết đúng như mẫu đã chia sẻ trên nhóm chat nội bộ.',
      'Hướng dẫn đồng nghiệp mới viết báo cáo',
      'サンプルどおりに 書く',
      [
        ['mẫu có sẵn', 'サンプル', 'さんぷる'],
        ['nhóm chat', 'チャットグループ', 'ちゃっとぐるーぷ'],
      ],
      [
        ['今日[きょう]の進捗[しんちょく]レポートは、グループに共有[きょうゆう]したサンプルのとおりに書[か]いてください。', 'Văn phong điều phối đội nhóm công sở'],
        ['チャットに上[あ]がっている見本[みほん]どおりに報告書[ほうこくしょ]を作成[さくせい]してくださいね。', 'Gọn với Nどおり'],
      ],
      ['レポート', 'サンプル', 'とおりに'],
      [
        ['サンプルどおりに', 'さんぷるどおりに', 'Đúng theo khuôn mẫu', 'Gõ Romaji sanpuru → サンプル.'],
        ['作成します', 'さくせいします', 'Soạn thảo / tạo văn bản', 'Từ công sở Nhật chuẩn hơn 書きます khi nói làm file báo cáo!'],
      ],
      'Khi viết file báo cáo/tài liệu trên máy tính ở công ty Nhật, hãy dùng 作成します (さくせいします) thay vì chỉ nói 書きます.',
    ),
    i3(
      'Cơm trưa vừa nấu xong để nguyên như vậy không bỏ tủ lạnh có lẽ sẽ bị ôi mất đấy.',
      'Nhắc bảo quản thức ăn',
      'そのままに して おくと 〜',
      [
        ['để nguyên', 'そのままにしておく', 'そのままにしておく'],
        ['ôi thiu / hỏng', '腐ります / 傷みます', 'くさります / いたみます'],
      ],
      [
        ['料理[りょうり]を冷蔵庫[れいぞうこ]に入[い]れずにそのままにしておくと、夏[なつ]はすぐ傷[いた]んでしまいますよ。', 'Kết hợp ずに + そのままにしておく + と'],
        ['作[つく]った料理[りょうり]を室温[しつおん]に出[だ]したままにしておいたら、悪[わる]くなるかもしれません。', 'Cẩn trọng mùa hè'],
      ],
      ['そのままにしておく', '冷蔵庫'],
      [
        ['傷んでしまう', 'いたんでしまう', 'Sẽ bị ôi thiu hỏng mất', 'Với thức ăn bị thiu dùng 傷む (いたむ) hoặc 悪くなる nhẹ nhàng hơn 腐る (thối rữa)!'],
        ['入れずに', 'いれずに', 'Mà không bỏ vào', 'Dạng rút gọn văn viết lịch sự của 入れないで.'],
      ],
      'Kinh nghiệm hay: nói thức ăn bị thiu nhẹ nhàng lịch sự nói 悪くなる / 傷む.',
    ),
    i3(
      'Vì tối nay sẽ ghé siêu thị gần nhà mua đồ ăn, nhân tiện tôi sẽ gửi luôn bưu kiện ở trạm bưu điện bên cạnh.',
      'Lập kế hoạch kết hợp việc vặt',
      '買い物の ついでに',
      [
        ['siêu thị', 'スーパー', 'すーぱー'],
        ['gửi bưu kiện', '荷物を出します / 送ります', 'にもつをだします / おくります'],
      ],
      [
        ['今晩[こんばん]スーパーへ買[か]い物[もの]に行[い]くついでに、隣[となり]の郵便局[ゆうびんきょく]で荷物[にもつ]を出[だ]してきます。', 'Hành động đi gửi đồ rồi quay về dùng てきます'],
        ['スーパーのついでに、郵便局[ゆうびんきょく]から小包[こづつみ]を送[おく]るつもりです。', 'Dùng N + のついでに'],
      ],
      ['スーパー', 'ついでに', '郵便局'],
      [
        ['出してきます', 'だしてきます', 'Đi gửi xong rồi quay về', 'Thể て + きます diễn tả: đi ra ngoài xử lý một việc rồi quay lại chỗ cũ!'],
        ['郵便局で荷物を出す', 'ゆうびんきょくでにもつをだす', 'Gửi bưu phẩm ở bưu điện', 'Gửi thư/bưu kiện dùng 出します (だします) hoặc 送ります.'],
      ],
      'Mẫu "đi làm việc gì đó một chút rồi quay lại": Vてきます (ちょっとコンビニへ行ってきます).',
    ),
    i3(
      'Mọi việc chuẩn bị cho lễ hội cuối năm nay không hoàn toàn diễn ra đúng như dự định ban đầu.',
      'Báo cáo tổng kết thực tế vs kế hoạch',
      '予定どおりには いきません',
      [
        ['lễ hội', 'お祭り / イベント', 'おまつり / いべんと'],
        ['dự định ban đầu', '最初の予定', 'さいしょのよてい'],
      ],
      [
        ['年末[ねんまつ]のイベントの準備[じゅんび]は、最初[さいしょ]の予定[よてい]どおりには進[すす]みませんでした。', 'Nhấn sự khác biệt bằng どおりには〜ない'],
        ['すべてが計画[けいかく]どおりに行[い]くわけではありませんが、無事[ぶじ]に終[お]わりました。', 'Văn phong báo cáo cân bằng'],
      ],
      ['イベント', '予定どおり', 'ませんでした'],
      [
        ['予定どおりには進まない', 'よていどおりにはすすまない', 'Không tiến triển đúng như dự kiến', 'Thêm chữ は sau とおりに để nhấn nhá sắc thái phủ định phía sau!'],
        ['イベント', 'いべんと', 'Sự kiện', 'Gõ ibento → イベント.'],
      ],
      'Khi mọi thứ không theo kế hoạch: 思いどおりにいかない / 予定どおりにいかない.',
    ),
    i3(
      'Trước khi báo cáo vấn đề lên quản lý, hãy ghi âm hoặc chụp màn hình lỗi lại đúng như hiện trạng.',
      'Hướng dẫn báo lỗi phần mềm',
      '〜た まま / 〜どおりに 記録します',
      [
        ['chụp màn hình', 'スクリーンショット', 'すくりーんしょっと'],
        ['quản lý', 'マネージャー', 'まねーじゃー'],
      ],
      [
        ['マネージャーに報告[ほうこく]する前[まえ]に、エラーが出[で]たままの画面[がめん]をスクリーンショットで残[のこ]してください。', 'Chụp nguyên trạng thái lỗi để đối chiếu'],
        ['問題[もんだい]を見[み]たまま記録[きろく]してから、上司[じょうし]へメールで報告[ほうこく]しましょう。', 'Gọn quy trình báo lỗi'],
      ],
      ['マネージャー', 'スクリーンショット', '報告'],
      [
        ['スクリーンショット', 'すくりーんしょっと', 'Ảnh chụp màn hình', 'Thường gọi tắt ngắn ở Nhật là スクショ!'],
        ['報告する', 'ほうこくする', 'Báo cáo lên cấp trên', 'Chuỗi chuẩn công việc Nhật: 報連相 (報告・連絡・相談).'],
      ],
      'Văn hóa làm việc số 1 ở công ty Nhật là 報連相 (ほうれんそう): 報告 (báo cáo) – 連絡 (liên lạc) – 相談 (bàn bạc/hỏi ý kiến).',
    ),
  ],

  'luyen-dich-n3-08-y-dinh-muc-dich-va-gioi-han': [
    i3(
      'Ngay lúc tôi đang định bước lên tàu điện thì cánh cửa tự động đột ngột đóng sập lại.',
      'Kể khoảnh khắc suýt lỡ tàu',
      'Vようと した とき',
      [
        ['bước lên tàu', '電車に乗ります', 'でんしゃにのります'],
        ['đóng lại', '閉まります', 'しまります'],
      ],
      [
        ['ちょうど電車[でんしゃ]に乗[の]ろうとした瞬間[しゅんかん]、自動[じどう]ドアが急[きゅう]に閉[し]まりました。', 'Hành động sắp sửa thực hiện bị chặn ngang ngay lập tức: Vようとしたとき'],
        ['ホームから乗[の]ろうとしたのに、目の前[めのまえ]でドアが閉[し]まってしまいました。', 'Tiếc nuối vì trễ một giây'],
      ],
      ['乗ろうとした', 'ドア', '閉まりました'],
      [
        ['乗ろうとした瞬間', 'のろうとしたしゅんかん', 'Đúng lúc vừa định bước lên', 'Thể ý chí (Vよう) + としたとき/とたん/瞬間 biểu thị ngay sát trước khi động tác xảy ra!'],
        ['閉まります', 'しまります', 'Tự động đóng lại', 'Tự động từ dùng với が (ドアが閉まる).'],
      ],
      'Thể ý chí Vよう + としたとき dùng cực đắt khi nói "ngay đúng lúc mình vừa định làm thì có chuyện xảy ra".',
    ),
    i3(
      'Dù không phải lúc nào tôi cũng rảnh rỗi vào cuối tuần, nhưng nếu báo trước thì tôi có thể sắp xếp.',
      'Từ chối giới hạn (Không hẳn là toàn bộ...)',
      '〜わけでは ない',
      [
        ['lúc nào cũng', 'いつも', 'いつも'],
        ['sắp xếp', '調整します', 'ちょうせいします'],
      ],
      [
        ['週末[しゅうまつ]がいつも暇[ひま]なわけではないですが、前[まえ]もって連絡[れんらく]してもらえれば調整[ちょうせい]できます。', 'Phủ định một phần khéo léo: わけではない'],
        ['土日[どにち]ならかならず空[あ]いているというわけではありませんが、相談[そうだん]に乗[の]れますよ。', 'Thể というわけではない mềm hơn'],
      ],
      ['暇なわけではない', '調整'],
      [
        ['〜わけではない', '〜わけではない', 'Không phải là hoàn toàn như thế đâu', 'Phủ định bán phần ("không hẳn là...") để tránh làm mất lòng hoặc hiểu lầm tuyệt đối!'],
        ['前もって', 'まえもって', 'Từ trước (báo trước)', 'Trạng từ công việc cực lịch sự.'],
      ],
      'Khi muốn phủ định khéo léo tránh cực đoan ("không phải lúc nào tôi cũng rảnh", "không hẳn là ghét"): dùng わけではない.',
    ),
    i3(
      'Từ ngày đặt đồng hồ báo thức ở xa giường ngủ, tôi đã cố gắng không ngủ nướng thêm năm phút nữa.',
      'Thay đổi thói quen buổi sáng',
      '〜ない ように して います',
      [
        ['đồng hồ báo thức', '目覚まし時計', 'めざましどけい'],
        ['xa giường', 'ベッドから遠い場所', 'べっどからとおいばしょ'],
      ],
      [
        ['目覚[めざ]まし時計[どけい]をベッドから遠[とお]い場所[ばしょ]に置[お]いて、もう二度寝[にどね]しないようにしています。', 'Nỗ lực duy trì kỷ luật bằng ようにしています'],
        ['朝[あさ]あと五分[ごふん]と寝続[ねつづ]けないように、時計[とけい]を離[はな]して置[お]くことにしています。', 'Ghi rõ lý do thực tế'],
      ],
      ['ベッド', '置', 'ないようにしています'],
      [
        ['二度寝', 'にどね', 'Ngủ nướng tiếp giấc thứ hai sau khi chuông reo', 'Từ vựng tiếng Nhật rất sát đời sống!'],
        ['〜ないようにしている', '〜ないようにしている', 'Đang tự rèn luyện để tránh làm điều gì', 'Phủ định + ようにしている chỉ ý thức giữ thói quen tốt.'],
      ],
      'So sánh nét nghĩa tinh tế: ことにしている (tự đặt luật cứng cho mình) ↔ ようにしている (nỗ lực cố gắng giữ thói quen dần dần).',
    ),
    i3(
      'Không hẳn là món ăn Nhật nào cũng đắt đỏ đâu, nếu tìm ở khu sinh viên thì nhiều tiệm rất bình dân.',
      'Giải thích hiểu lầm cho bạn mới sang',
      'かならずしも 〜わけでは ない',
      [
        ['không hẳn là', 'かならずしも〜わけではない', 'かならずしも〜わけではない'],
        ['khu sinh viên', '学生街', 'がくせいがい'],
      ],
      [
        ['日本[にほん]のレストランがかならずしも全部高[ぜんぶたか]いわけではありません。学生街[がくせいがい]を探[さが]せば安[やす]いお店[みせ]がたくさんあります。', 'Cặp phó từ kinh điển N3: かならずしも〜わけではない'],
        ['和食[わしょく]がみんな高[たか]いというわけではなくて、お手頃[てごろ]な店[みせ]も多[おお]いですよ。', 'Tự nhiên với お手頃 (giá vừa túi tiền)'],
      ],
      ['レストラン', 'わけではない', '安い'],
      [
        ['必ずしも〜わけではない', 'かならずしも〜わけではない', 'Không nhất thiết lúc nào cũng...', 'Cấu trúc lập luận cực điểm thi JLPT N3-N2!'],
        ['学生街', 'がくせいがい', 'Phố sinh viên gần trường ĐH', 'Chữ 街 (がい) gắn sau danh từ tạo khu phố.'],
      ],
      'Thấy phó từ 必ずしも / いつも / 全然 đứng ở đầu câu phản bác: câu kết hay nhất là わけではない!',
    ),
    i3(
      'Thầy cô luôn viết chữ to và nói chậm để học viên ngồi cuối lớp cũng nghe rõ.',
      'Sự tận tâm của giảng viên',
      '〜ように 話します (Mục đích đạt kết quả cho người khác)',
      [
        ['cuối lớp', '後ろの席', 'うしろのせき'],
        ['nghe rõ', 'はっきり聞こえる', 'はっきりとこえる'],
      ],
      [
        ['後[うし]ろの席[せき]にいる学生[がくせい]にもはっきり聞[き]こえるように、先生[せんせい]はゆっくり大[おお]きな声[こえ]で話[はな]してくれます。', 'Vế trước là V-không ý chí (聞こえる) → bắt buộc dùng ように!'],
        ['クラス全員[ぜんいん]によく見[み]えて聞[き]こえるよう、先生[せんせい]が工夫[くふう]してくださいます。', 'Cách diễn đạt tôn trọng thầy cô'],
      ],
      ['聞こえるように', '先生', 'ゆっくり'],
      [
        ['聞こえるように', 'きこえるように', 'Sao cho mọi người nghe thấy được', 'Chủ thể vế 1 (học sinh nghe) khác chủ thể vế 2 (thầy giáo nói) → BẮT BUỘC dùng ように chứ không dùng ために!'],
        ['後ろの席にも', 'うしろのせきにも', 'Ngay cả đến ghế cuối lớp cũng...', 'Mở rộng phạm vi nhẹ bằng も.'],
      ],
      'Quy tắc không thể sai khi chọn ように vs ために: Khi chủ ngữ 2 vế KHÁC NHAU ("tôi nói chậm để BẠN hiểu") → LUÔN dùng ように!',
    ),
    i3(
      'Tôi đã cố gắng thử giải thích nguyên nhân bằng tiếng Nhật đơn giản, thế mà họ vẫn chưa hiểu rõ ý.',
      'Trải nghiệm giao tiếp chưa suôn sẻ',
      '説明しようと しましたが、〜',
      [
        ['cố thử giải thích', '説明しようとします', 'せつめいしようとします'],
        ['nguyên nhân', '理由 / 原因', 'りゆう / げんいん'],
      ],
      [
        ['簡単[かんたん]な日本語[にほんご]で理由[りゆう]を説明[せつめい]しようとしましたが、うまく伝[つた]わりませんでした。', 'Cố làm một việc nhưng kết quả không thành: Vようとしましたが〜ませんでした'],
        ['わかりやすく話[はな]そうとしてみたものの、相手[あいて]にはよくわかってもらえなかったようです。', 'Cảm xúc hơi tiếc nuối'],
      ],
      ['説明しようと', '伝わりませんでした'],
      [
        ['説明しようとしましたが', 'せつめいしようとしましたが', 'Đã định/cố gắng giải thích nhưng...', 'する → しよう + とする (thử nỗ lực làm điều gì đó).'],
        ['うまく伝わらない', 'うまくつたわらない', 'Không truyền đạt trọn vẹn ý', 'Tự động từ 伝わる (được truyền đạt tới) cực tự nhiên!'],
      ],
      'Cặp diễn đạt kết quả nói chuyện rất thật ở Nhật: 伝わる (truyền ý tới nơi) vs 伝える (mình truyền đạt đi).',
    ),
    i3(
      'Không thể nói chỉ riêng tiền bạc mới mang lại hạnh phúc cho con người được.',
      'Trình bày suy nghĩ trưởng thành',
      'お金だけが 〜とは かぎりません',
      [
        ['hạnh phúc', '幸せ', 'しあわせ'],
        ['chưa chắc hẳn', 'とは限りません', 'とはかぎりません'],
      ],
      [
        ['お金[かね]だけが人[ひと]を幸[しあわ]せにするとは限[かぎ]りません。', 'Nhận định khách quan: chưa chắc luôn luôn như vậy'],
        ['収入[しゅうにゅう]が高[たか]ければ必[かなら]ず幸[しあわ]せだとは限[かぎ]らないと思[おも]います。', 'Luận điểm cân bằng'],
      ],
      ['お金', '幸せ', 'とは限りません'],
      [
        ['〜とは限らない', '〜とはかぎらない', 'Không hẳn cứ lúc nào cũng là...', 'Đứng sau thể thông thường (danh từ giữ だ trước と!).'],
        ['幸せにする', 'しあわせにする', 'Làm cho trở nên hạnh phúc', 'Tính từ な + に + する = làm cho ai trở nên như thế.'],
      ],
      'Phân biệt N3 cặp phủ định mềm: わけではない (giải thích hiểu lầm bản thân/sự việc) ↔ とは限らない (nêu ngoại lệ chân lý chung không đúng 100%).',
    ),
    i3(
      'Từ tuần này tôi không sử dụng thang máy ở tầng hai nữa mà đi bộ lên cầu thang cho khỏe.',
      'Thói quen vận động nhẹ',
      '使わないで / 使わずに 階段を 登るように している',
      [
        ['cầu thang bộ', '階段', 'かいだん'],
        ['thang máy', 'エレベーター', 'えれべーたー'],
      ],
      [
        ['今週[こんしゅう]からは二階[にかい]へ行[い]くのにエレベーターを使[つか]わず、健康[けんこう]のために階段[かいだん]を使[つか]うようにしています。', 'Tạo thói quen sống khỏe bằng ようにしている'],
        ['体[からだ]を動[うご]かすため、エレベーターに乗[の]らないで階段[かいだん]を上[のぼ]るようにしているんです。', 'Giải thích lý do nhẹ'],
      ],
      ['エレベーター', '階段', 'ようにしています'],
      [
        ['階段を上る', 'かいだんをのぼる', 'Đi bộ lên cầu thang', 'Đi qua cầu thang/đường phố dùng trợ từ を (階段を上る・下りる)!'],
        ['エレベーター', 'えれべーたー', 'Thang máy', 'Gõ erebe-ta- → エレベーター.'],
      ],
      'Cầu thang bộ 階段 (かいだん) dùng với 上がる / 上る (lên) và 下りる (xuống) qua trợ từ を.',
    ),
  ],

  'luyen-dich-n3-09-hoan-tat-va-ket-cuc': [
    i3(
      'Vì trót tin lời quảng cáo trên mạng nên tôi đã mua lầm chiếc máy ảnh cũ bị lỗi.',
      'Tâm sự mua hớ (làm trót dại)',
      '信じて しまって / 買って しまいました',
      [
        ['quảng cáo', '広告 / PR', 'こうこく / ぴーあーる'],
        ['mua nhầm', '買ってしまいました', 'かってしまいました'],
      ],
      [
        ['ネットの広告[こうこく]をそのまま信[しん]じてしまって、壊[こわ]れた中古[ちゅうこ]カメラを買[か]ってしまいました。', 'Đầy đủ sự nuối tiếc tự nhiên'],
        ['宣伝[せんでん]を信[しん]じきって買[か]ったせいで、ダメなカメラを掴[つか]んでしまいました。', 'Nhấn tin sái cổ với 信じきる!'],
      ],
      ['広告', 'カメラ', '買ってしまいました'],
      [
        ['信じてしまって', 'しんじてしまって', 'Trót tin theo mất rồi', 'Vてしまう biểu đạt hối tiếc chuyện ngoài ý muốn.'],
        ['中古カメラ', 'ちゅうこかめら', 'Máy ảnh đã qua sử dụng', 'Cụm mua bán đồ 2nd rất phổ biến ở Nhật: 中古品 (ちゅうこひん).'],
      ],
      'Từ dùng khi mua đồ cũ tại Nhật (Mercari/BookOff): 中古 (đồ cũ 2nd hand) ↔ 新品 (hàng mới tinh).',
    ),
    i3(
      'Tuy bài tập đọc hiểu dài tới mười trang, nhưng nhờ quyết tâm nên tôi đã đọc xong hết trong một buổi tối.',
      'Thành tựu hoàn tất triệt để',
      '読みきりました / 読んでしまいました',
      [
        ['mười trang', '十ページ', 'じゅっぺーじ'],
        ['đọc xong sạch', '読みきりました', 'よみきりました'],
      ],
      [
        ['十[じゅっ]ページもある長[なが]い読解[どっかい]でしたが、がんばって一晩[ひとばん]で読[よ]みきりました。', 'Động từ ghép 〜きる (làm dứt điểm hết từ đầu tới cuối)!'],
        ['長[なが]い文章[ぶんしょう]も、最後[さいご]までしっかり読[よ]み終[お]えることができました。', 'Tự hào vượt thử thách'],
      ],
      ['ページ', '読みきり', '一晩で'],
      [
        ['読みきる', 'よみきる', 'Đọc cạn sạch hoàn toàn', 'Vます bỏ ます + きる diễn tả làm cạn kiệt tới điểm cuối cùng (食べきる ăn sạch đĩa, 使いきる tiêu hết)!'],
        ['十ページ', 'じゅっぺーじ', '10 trang sách', 'Đọc số đếm biến âm 10 + ページ = じゅっぺーじ.'],
      ],
      'Hậu tố động từ đắt giá N3: 〜きる (làm dứt điểm 100% hoặc làm quá cực hạn như 疲れきる = mệt rã rời).',
    ),
    i3(
      'Sau khi tranh cãi gay gắt hơn hai tiếng đồng hồ, cuối cùng hai người bạn thân cũng đã làm hòa với nhau.',
      'Kể kết cục sau quá trình dài',
      '〜た あげく (Cuối cùng sau chuỗi vất vả thì kết thúc bằng...)',
      [
        ['tranh cãi', 'けんかします / 言い合います', 'けんかします / いいあいます'],
        ['làm hòa', '仲直りします', 'なかなおりします'],
      ],
      [
        ['二時間[にじかん]以上[いじょう]も激[はげ]しく言[い]い合[あ]ったあげく、ようやく仲直[なかなお]りしました。', 'Dùng あげく khi vế sau dẫn tới kết cục sau quá trình mệt mỏi'],
        ['長[なが]くけんかしたあげく、お互[たが]いの気持[きも]ちがわかって仲良[なかよ]く戻[もど]りました。', 'Mở rộng dễ nhớ'],
      ],
      ['二時間', 'あげく', '仲直り'],
      [
        ['〜たあげく', '〜たあげく', 'Sau khi làm X mãi kéo dài thì cuối cùng dẫn tới Y', 'Thường chia Vた hoặc N + のあげく (phần nhiều là kết quả chưng hửng hoặc mệt nhoài).'],
        ['仲直りする', 'なかなおりする', 'Làm lành hòa giải', 'Từ N3 cực kỳ hữu ích!'],
      ],
      'Nhớ công thức: Vた + あげく (hoặc N + のあげく).',
    ),
    i3(
      'Mặc dù suốt chặng đường chạy marathon chân rất đau, nhưng anh ấy đã kiên cường chạy tới đích cuối cùng.',
      'Ngưỡng mộ tinh thần bền bỉ',
      '走りぬきました (Làm xuyên suốt vượt chướng ngại đến đích)',
      [
        ['chạy marathon', 'マラソン', 'まらそん'],
        ['tới đích', 'ゴールまで', 'ごーるまで'],
      ],
      [
        ['走[はし]っている途中[とちゅう]で足[あし]が痛[いた]くなりましたが、彼[かれ]は最後[さいご]のゴールまで見事[みごと]に走[はし]りぬきました。', 'Dùng 〜ぬく tôn vinh sự bền bỉ vượt gian khó!'],
        ['どんなにつらくても諦[あきら]めず、フルマラソンを完走[かんそう]しぬいたんです。', 'Ngưỡng mộ sự kiên trì'],
      ],
      ['マラソン', 'ゴール', '走りぬきました'],
      [
        ['走りぬく', 'はしりぬく', 'Chạy xuyên vượt khổ ải đến cùng', 'Khác với きる (đều đặn cho tới hết), Vます + ぬく nhấn MẠNH NỖ LỰC VƯỢT KHÓ để đi tới đích cuối cùng!'],
        ['ゴール', 'ごーる', 'Vạch đích / Mục tiêu', 'Gõ go-ru → ゴール.'],
      ],
      'So sánh 2 hậu tố hoàn tất: きる (làm cạn/xong sạch: 食べきる) ↔ ぬく (kiên trì vượt gian khó đến cuối: やりぬく = làm tới cùng!).',
    ),
    i3(
      'Cả tuần liền tôi suy nghĩ đắn đo mãi về chuyện chuyển việc, kết cục lại quyết định giữ nguyên chỗ làm hiện tại.',
      'Tâm sự nghề nghiệp',
      '迷った あげく',
      [
        ['chuyển việc', '転職', 'てんしょく'],
        ['suy nghĩ đắn đo', '迷います', 'まよいます'],
      ],
      [
        ['一週間[いっしゅうかん]も転職[てんしょく]するかどうか迷[まよ]ったあげく、今[いま]の会社[かいしゃ]に残[のこ]ることにしました。', 'Dùng rất chuẩn bản chất mẫu あげく'],
        ['ずっと転職[てんしょく]について悩[なや]んだ末[すえ]に、やっぱり現状[げんじょう]を続[つづ]けることに決[き]めました。', 'Thay thế với 末に'],
      ],
      ['転職', '迷ったあげく', '残る'],
      [
        ['迷ったあげく', 'まよったあげく', 'Phân vân mãi rồi cuối cùng...', 'Kết quả sau cả quãng dài căng thẳng đắn đo.'],
        ['転職', 'てんしょく', 'Nhảy việc / đổi công ty mới', 'Từ vựng không thể thiếu ở thị trường việc làm Nhật.'],
      ],
      'Gặp ý "nghĩ mãi rồi rút cuộc ra quyết định/chốt hạ sau nhiều do dự": cặp 悩んだあげく / 迷ったすえに cực tự nhiên.',
    ),
    i3(
      'Học thuộc lòng hết năm mươi chữ Kanji mới chỉ trong một đêm gần như là điều không thể làm nổi.',
      'Đánh giá giới hạn sức người',
      '覚えきれません (Không làm xuể/không hết nổi)',
      [
        ['học thuộc hết', '覚えきる', 'おぼえきる'],
        ['không làm nổi', '覚えきれない', 'おぼえきれない'],
      ],
      [
        ['一晩[ひとばん]で五[ご]十[じゅう]個[こ]も新[あたら]しい漢字[かんじ]を覚[おぼ]えきることは、ほとんど無理[むり]です。', 'Dạng 覚えきる (nhớ hết toàn bộ)'],
        ['たった一日[いちにち]では五十字[ごじゅうじ]の漢字[かんじ]はとうてい覚[おぼ]えきれませんよ。', 'Thể phủ định khả năng nổi tiếng: 覚えきれない (nhiều quá nuốt không trôi!)'],
      ],
      ['五十', '漢字', '覚えきれません'],
      [
        ['覚えきれない', 'おぼえきれない', 'Nhiều quá không tài nào nhớ hết nổi', 'Vます + きれない = không thể làm hết toàn bộ (chỉ số lượng quá sức)!'],
        ['たった〜では', 'たった〜では', 'Với chỉ vỏn vẹn bấy nhiêu thì', 'Tạo tương phản khối lượng lớn vs thời gian ít.'],
      ],
      'Hậu tố khả năng phủ định đắt giá ở N3: 〜きれない (食べきれない = nhiều quá ăn không hết, 数えきれない = đếm không xuể!).',
    ),
    i3(
      'Vì mải nói chuyện phiếm ở quán cà phê nên tôi đã bỏ lỡ chuyến tàu cuối cùng về nhà.',
      'Sự cố đi chơi khuya',
      '〜て しまい、逃しました',
      [
        ['nói chuyện say sưa', '話し込む', 'はなしこむ'],
        ['tàu chuyến cuối', '終電', 'しゅうでん'],
      ],
      [
        ['カフェで友達[ともだち]と話[はな]し込[こ]んでしまって、終電[しゅうでん]に乗[の]り遅[おく]れてしまいました。', 'Động từ ghép 〜込む (say sưa/sa đà vào) + てしまう'],
        ['喫茶店[きっさてん]でおしゃべりに夢中[むちゅう]になったせいで、終電[しゅうでん]を逃[のが]してしまいました。', 'Thay thế với 終電を逃す (lỡ chuyến cuối)'],
      ],
      ['カフェ', '終電', 'しまって'],
      [
        ['話し込む', 'はなしこむ', 'Sa đà nói chuyện say sưa', 'Vます + 込む diễn tả đi sâu mải mê vào trạng thái gì.'],
        ['終電', 'しゅうでん', 'Chuyến tàu cuối cùng trong ngày', 'Sống ở thành phố lớn Nhật rất sợ lỡ 終電 (sau ~12h đêm tàu nghỉ chạy)!'],
      ],
      'Động từ ghép 〜込む rất phổ biến: 考え込む (suy tư trầm ngâm), 話し込む (tám say sưa), 寝込む (nằm liệt ốm).',
    ),
    i3(
      'Dù đã giải thích rất nhiều lần cho khách hàng, nhưng cuối cùng họ vẫn hủy đơn hàng khiến tôi rất mệt mỏi.',
      'Thất vọng khi dồn công sức mà hỏng',
      '〜た あげく、キャンセルされて しまった',
      [
        ['giải thích', '説明します', 'せつめいします'],
        ['hủy bỏ', 'キャンセルします', 'きゃんせるします'],
      ],
      [
        ['何度[なんど]も丁寧[ていねい]に説明[せつめい]したあげく、結局[けっきょく]キャンセルされてしまい、とてもがっかりしました。', 'Kết hợp đẹp あげく + bị động thiệt thòi されてしまう'],
        ['あれほど案内[あんない]したあげく、最後[さいご]に注文[ちゅうもん]をキャンセルされて本当[ほんとう]に疲[つか]れました。', 'Tâm lý chán nản cực sát mẫu'],
      ],
      ['説明したあげく', 'キャンセル'],
      [
        ['キャンセルされてしまい', 'きゃんせるされてしまい', 'Cuối cùng lại bị hủy mất', 'Bị động + てしまう lột tả sự công cốc!'],
        ['がっかりする', 'がっかりする', 'Thất vọng chán nản', 'Từ tượng thanh tâm lý thiết yếu ở N3.'],
      ],
      'Gặp ý công sức đổ sông đổ biển sau quá trình dài: dùng [Làm mãi] たあげく、 [Kết quả buồn]! ',
    ),
  ],

  'luyen-dich-n3-10-thuyet-phuc-va-chung-thuc': [
    i3(
      'Trước khi tham gia phỏng vấn xin việc, ứng viên nên tìm hiểu thật kỹ thông tin doanh nghiệp đó.',
      'Lời khuyên chuẩn bị tuyển dụng',
      '〜べきだ (Nên làm theo chuẩn mực trách nhiệm)',
      [
        ['ứng viên / người xin việc', '応募者 / 就活生', 'おうぼしゃ / しゅうかつせい'],
        ['thông tin công ty', '企業の情報', 'きぎょうのじょうほう'],
      ],
      [
        ['面接[めんせつ]を受[う]ける前[まえ]に、その企業[きぎょう]の情報[じょうほう]をしっかり調[しら]べておくべきです。', 'Nghĩa vụ chuẩn mực khách quan bằng べきだ'],
        ['就職面接[しゅうしょくめんせつ]の前[まえ]には、会社[かいしゃ]についてよく研究[けんきゅう]しておくべきだと思[おも]います。', 'Nêu ý kiến thuyết phục rõ ràng'],
      ],
      ['面接', '情報', 'べきです'],
      [
        ['調べておくべきです', 'しらべておくべきです', 'Lẽ tất nhiên nên tìm hiểu trước', 'Vる + べきだ (lưu ý bất quy tắc duy nhất: する → すべき / するべき!).'],
        ['企業の情報', 'きぎょうのじょうほう', 'Thông tin về doanh nghiệp', 'Cụm từ chuyên môn tuyển dụng Nhật.'],
      ],
      'Phân biệt N4 vs N3: ほうがいい (khuyên trực tiếp trong tình huống cá nhân trước mặt) ↔ べきだ (đạo lý, trách nhiệm chuẩn mực chung)! Không khuyên trực tiếp sếp bằng べきだ!',
    ),
    i3(
      'Bố mẹ không nên áp đặt suy nghĩ của riêng mình lên sự lựa chọn nghề nghiệp của con cái.',
      'Quan điểm giáo dục cởi mở',
      '〜べきでは ない (Không nên làm)',
      [
        ['áp đặt', '押し付けます', 'おしつけます'],
        ['nghề nghiệp', '将来の仕事 / 職業', 'しょうらいのしごと / しょくぎょう'],
      ],
      [
        ['親[おや]は自分[じぶん]の考[かんが]えを子[こ]どもの仕事[しごと]の選択[せんたく]に押[お]し付[つ]けるべきではありません。', 'Phủ định chuẩn mực: べきではない'],
        ['両親[りょうしん]であっても、子[こ]の進路[しんろ]に自分[じぶん]の意見[いけん]を無理[むり]に押[お]し付[つ]けるべきではないと思[おも]います。', 'Văn phong nghị luận N3'],
      ],
      ['押し付ける', 'べきではありません'],
      [
        ['押し付ける', 'おしつける', 'Ép buộc / áp đặt lên', 'Động từ ghép: 押す (đẩy) + 付ける (gắn vào).'],
        ['〜べきではない', '〜べきではない', 'Không nên / không được phép về đạo lý', 'Phủ định của べきだ đặt sau thể từ điển Vる.'],
      ],
      'Trong bài viết luận hoặc tranh luận N3, cấu trúc 〜べきではない tạo lập luận sắc bén.',
    ),
    i3(
      'Vì đó chỉ là một sai lầm nhỏ ban đầu thôi nên bạn không việc gì phải tự trách mình nhiều như thế đâu.',
      'An ủi khích lệ bạn thân',
      '〜ことは ない (Không cần thiết phải làm...)',
      [
        ['tự trách mình', '自分を責めます', 'じぶんをせめます'],
        ['sai lầm nhỏ', '小さなミス', 'ちいさなみす'],
      ],
      [
        ['最初[さいしょ]のちょっとしたミスなんだから、そんなに自分[じぶん]を責[せ]めることはありませんよ。', 'Khuyên bỏ đi nỗi lo không cần thiết: Vることはない!'],
        ['誰[だれ]にでもある小[ちい]さな失敗[しっぱい]ですよ。あまり気[き]にする必要[ひつよう]はありません。', 'Tương đương nhẹ nhàng với 気にする'],
      ],
      ['ミス', '責めることはありません'],
      [
        ['〜ことはない', '〜ことはない', 'Chẳng việc gì phải... / không cần bận tâm...', 'Thể từ điển Vる + ことはない (khác với Vたことがある = từng làm)!'],
        ['自分を責める', 'じぶんをせめる', 'Tự dằn vặt trách cứ bản thân', 'Động từ nhóm II 責める (せめる).'],
      ],
      'ĐỪNG NHẦM HAI CẤU TRÚC: Vた + ことはない (chưa từng làm bao giờ) ↔ Vる + ことはない (chẳng việc gì phải... đâu)!',
    ),
    i3(
      'Thời gian trôi nhanh quá, mới đó mà sắp kết thúc ba năm học đại học ở đây rồi.',
      'Cảm thán quy luật thời gian',
      '〜ものだ (Cảm thán sâu sắc quy luật cuộc sống)',
      [
        ['trôi nhanh', '経つのが早い', 'たつのがはやい'],
        ['ba năm', '三年', 'さんねん'],
      ],
      [
        ['時間[じかん]が経[た]つのは早[はや]いものですね。気[き]づいたらもう大学[だいがく]の三年[さんねん]が終[お]わろうとしています。', 'Dùng ものだ cảm thán quy luật tự nhiên đầy suy tư'],
        ['月日[つきひ]が過[す]ぎるのは本当[ほんとう]に早[はや]いものです。あっという間[ま]に卒業[そつぎょう]ですね。', 'Cụm hoài niệm rất đẹp'],
      ],
      ['早いもの', '大学', '三年'],
      [
        ['早いものですね', 'はやいものですね', 'Thật đáng ngạc nhiên làm sao (cảm thán)', 'Thể thông thường + ものだ thể hiện cảm xúc thấm thía về chân lý tự nhiên!'],
        ['時間が経つ', 'じかんがたつ', 'Thời gian trôi qua', 'Chú ý động từ thời gian 経つ (たつ).'],
      ],
      'Cảm thán chiêm nghiệm bằng 〜ものだ (không dùng để khen một món ăn đơn lẻ trước mắt như cái bánh này ngon quá!).',
    ),
    i3(
      'Ngày xưa hồi còn ở quê nhà, vào mùa hè tối nào tôi cũng cùng bạn bè ngồi hóng gió trước sân.',
      'Hoài niệm ký ức đẹp tuổi thơ',
      'Vた ものだ (Hồi xưa hay thường làm...)',
      [
        ['quê nhà', 'ふるさと / 田舎', 'ふるさと / いなか'],
        ['hóng gió', '涼みます', 'すずみます'],
      ],
      [
        ['昔[むかし]、ふるさとにいたころは、夏[なつ]の夜[よる]によく友達[ともだち]と庭[にわ]で涼[すず]んだものです。', 'Hồi tưởng thói quen xưa trong ký ức: Vたものだ!'],
        ['子[こ]どものころ、夏[なつ]の夕方[ゆうがた]になるとみんなと外[そと]でよく遊[あそ]んだものだ。', 'Hoài niệm sâu lắng'],
      ],
      ['昔', 'ふるさと', 'ものだ'],
      [
        ['〜たものだ', '〜たものだ', 'Ngày trước tôi đã từng hay làm thế (nhớ nhung)', 'CHỈ dùng Vた (quá khứ) + ものだ khi hoài niệm thói quen lặp lại thời xa xưa!'],
        ['よく〜', 'よく〜', 'Hồi ấy thường hay...', 'Thường đứng kèm よく / 昔 / 子どものころ.'],
      ],
      'Phân biệt sắc thái quá khứ: きのうカフェへ行った (sự kiện hôm qua) ↔ 子どものころよく公園へ行ったものだ (hoài niệm ký ức lặp lại xưa kia).',
    ),
    i3(
      'Trong công việc nhóm, lắng nghe nghiêm túc ý kiến của người khác là điều đương nhiên cần làm.',
      'Nêu chuẩn mực ứng xử tập thể',
      '〜ものだ (Điều lẽ dĩ nhiên phải làm)',
      [
        ['lắng nghe', '耳を傾けます / 聞きます', 'みみをかたむけます / ききます'],
        ['ý kiến', '意見', 'いけん'],
      ],
      [
        ['チームワークでは、他[ほか]の人[ひと]の意見[いけん]もしっかり聞[き]くものですよ。', 'Đạo lý khuyên bảo nhẹ nhàng tự nhiên: Vるものだ'],
        ['グループで動[うご]くとき、まず相手[あいて]の意見[いけん]に耳[みみ]を傾[かたむ]けるべきです。', 'Dùng với べき để nhấn tính trách nhiệm'],
      ],
      ['チーム', '意見', '聞くもの'],
      [
        ['Vるものだ', 'Vるものだ', 'Lẽ thường tình cần phải cư xử như thế', 'Nhấn nhắc nhở đạo đức chuẩn chung nhẹ nhàng hơn べきだ!'],
        ['耳を傾ける', 'みみをかたむける', 'Lắng nghe chăm chú', 'Thành ngữ N3 rất hay dùng.'],
      ],
      'Khi muốn dạy bảo thế hệ trẻ lễ nghĩa nhẹ nhàng ("người trẻ nên kính trọng người lớn"): dùng Vるものだ.',
    ),
    i3(
      'Làm công việc phục vụ khách hàng thì không được phép để lộ vẻ mặt bực bội dù mệt mỏi đến đâu.',
      'Nguyên tắc đạo đức nghề dịch vụ',
      '〜べきではない / ものではない',
      [
        ['phục vụ khách', '接客', 'せっきゃく'],
        ['vẻ mặt bực bội', '嫌な顔', 'いやなかお'],
      ],
      [
        ['接客[せっきゃく]の仕事[しごと]では、どれほど疲[つか]れていてもお客[きゃく]さんの前[まえ]で嫌[いや]な顔[かお]を見[み]せるものではありません。', 'Cấm kỵ chuẩn mực nghề nghiệp bằng ものではない'],
        ['サービス業[ぎょう]では、お客様[きゃくさま]に対[たい]して不機嫌[ふきげん]な態度[たいど]をとるべきではありません。', 'Tương đương với べきではない'],
      ],
      ['サービス', '嫌な顔', 'ものではない'],
      [
        ['〜ものではない', '〜ものではない', 'Không nên (về mặt phép tắc, đạo đức)', 'Dạng phủ định mềm mại mang tính khuyên răn sâu sắc của ものだ.'],
        ['嫌な顔をする', 'いやなかおをする', 'Làm mặt nhăn nhó khó chịu', 'Tính từ な 嫌 luôn đi kèm な trước danh từ.'],
      ],
      'Nhớ cặp từ chuyên ngành bán hàng & nhà hàng Nhật: 接客 (tiếp đón khách) và サービス業 (ngành dịch vụ).',
    ),
    i3(
      'Nếu bạn đã chọn theo đuổi con đường công nghệ này thì hãy cố gắng học cập nhật kiến thức mới không ngừng.',
      'Lời khuyên phát triển sự nghiệp IT',
      '〜なら、学び続ける べきだ',
      [
        ['công nghệ', 'IT / テクノロジー', 'IT / てくのろじー'],
        ['cập nhật/học mãi', '学び続けます', 'まなびつづけます'],
      ],
      [
        ['このITの分野[ぶんや]で仕事[しごと]をしていくなら、新[あたら]しい知識[ちしき]を常[つね]に学[まな]び続[つづ]けるべきです。', 'Cố vấn sự nghiệp mạch lạc'],
        ['テクノロジーの道[みち]を選[えら]んだ以上[いじょう]、毎日[まいにち]スキルを磨[みが]き続[つづ]けなければなりません。', 'Dùng 以上 (một khi đã...) nâng chất N3'],
      ],
      ['テクノロジー', '知識', 'べき'],
      [
        ['学び続ける', 'まなびつづける', 'Tiếp tục học tập không ngừng', 'Vます + 続ける (tiếp tục hành động bền bỉ).'],
        ['テクノロジー', 'てくのろじー', 'Công nghệ', 'Gõ tekunoroji- → テクノロジー.'],
      ],
      'Kết hợp hậu tố động từ 〜続ける vào mọi ngữ cảnh kiên trì: 読み続ける, 走り続ける, 努力し続ける.',
    ),
  ],
};

export const EXTRA_SETS_N3: TranslationSetSeed[] = [
  {
    slug: 'luyen-dich-n3-11-cong-so-hien-dai-va-lam-viec-nhom',
    level: 'N3',
    orderIndex: 11,
    difficulty: 1,
    title: 'Bài 11: Họp trực tuyến, Deadline & Giao tiếp Nhóm dự án (N3 Thực chiến)',
    topic: 'Văn phòng hiện đại & Teamwork',
    description:
      'Làm chủ vốn từ vựng văn phòng Katakana (ミーティング, スケジュール, 締め切り, プレッシャー) cùng mẫu câu N3 trình bày ý kiến và báo tiến độ.',
    targetGrammar: [
      {
        pattern: '〜て おく / 〜て みる / 〜て しまう',
        meaning: 'Chuẩn bị / Thử nghiệm / Hoàn tất trọn vẹn dự án',
        usageNote: 'Xâu chuỗi hành động điều phối nhóm.',
      },
      {
        pattern: '〜わけには いかない / 〜ことに なっている',
        meaning: 'Quy định nhóm và trách nhiệm không thể bỏ dở',
        usageNote: 'Giao tiếp trách nhiệm đáng tin cậy ở môi trường Nhật.',
      },
    ],
    coreVocab: [
      { word: '締め切り', reading: 'しめきり', meaning: 'Hạn chót deadline' },
      { word: 'オンライン会議', reading: 'おんらいんかいぎ', meaning: 'Họp trực tuyến' },
      { word: 'メンバー', reading: 'めんばー', meaning: 'Thành viên nhóm' },
      { word: 'フィードバック', reading: 'ふぃーどばっく', meaning: 'Nhận xét phản hồi' },
      { word: '資料', reading: 'しりょう', meaning: 'Tài liệu' },
      { word: 'スケジュール', reading: 'すけじゅーる', meaning: 'Lịch trình' },
      { word: 'タスク', reading: 'たすく', meaning: 'Đầu việc cần làm' },
      { word: '調整', reading: 'ちょうせい', meaning: 'Điều chỉnh phối hợp' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Cuộc họp trực tuyến lúc hai giờ chiều sẽ bắt đầu đúng giờ nên mọi người vào phòng sớm năm phút nhé.',
        'Nhắc lịch họp trên chat nhóm',
        '予定どおり 始まります',
        [
          ['họp trực tuyến', 'オンライン会議', 'おんらいんかいぎ'],
          ['đúng giờ', '時間どおり', 'じかんどおり'],
        ],
        [
          ['午後二時[ごごにじ]のオンライン会議[かいぎ]は時間[じかん]どおりに始[はじ]まりますから、五分前[ごふんまえ]に入室[にゅうしつ]してください。', 'Chuẩn mẫu nhắc họp online'],
          ['二時[にじ]からのウェブミーティングに遅[おく]れないよう、早[はや]めにアクセスしておきましょう。', 'Tự nhiên văn hóa IT Nhật'],
        ],
        ['オンライン', '時間どおり'],
        [
          ['時間どおりに', 'じかんどおりに', 'Đúng theo đúng lịch hẹn', 'Gắn どおり trực tiếp vào danh từ.'],
          ['アクセスする', 'あくせすする', 'Truy cập kết nối vào link họp', 'Từ vựng Katakana làm việc từ xa cực hay.'],
        ],
        'Ở Nhật họp trực tuyến hay gọi là オンライン会議 hoặc Web会議 (ウェブかいぎ).',
      ),
      itemWithDiff(
        2,
        1,
        'Tất cả tài liệu dùng cho buổi họp đã được tôi tải lên hệ thống chung từ sáng nay rồi ạ.',
        'Báo cáo chuẩn bị tài liệu',
        'すでに 〜て あります',
        [
          ['hệ thống', 'システム', 'しすてむ'],
          ['chia sẻ chung', '共有フォルダ', 'きょうゆうふぉるだ'],
        ],
        [
          ['会議用[かいぎよう]の資料[しりょう]は、今朝[けさ]のうちに共有[きょうゆう]システムへ全部[ぜんぶ]アップロードしてあります。', 'Cụm IT công sở thực tế'],
          ['ミーティングで使[つか]う資料[しりょう]はすでにみんなが見[み]られるよう置[お]いてありますよ。', 'Ngữ pháp N4-N3 chắc chắn'],
        ],
        ['資料', 'システム', 'アップロード'],
        [
          ['アップロードしてあります', 'あっぷろーどしてあります', 'Đã đăng tải sẵn lên hệ thống rồi', 'てあります chỉ trạng thái ai đó đã chuẩn bị xong sẵn sàng!'],
          ['今朝のうちに', 'けさのうちに', 'Ngay trong nội buổi sáng nay', 'Tranh thủ khung giờ sáng chưa trôi qua.'],
        ],
        'Gõ upload bằng Romaji (appuro-do → アップロード) là từ công sở cực hay gặp.',
      ),
      itemWithDiff(
        3,
        1,
        'Vì hạn chót nộp thiết kế là tối thứ Sáu tuần này, hôm nay cả nhóm phải chia nhỏ đầu việc ra làm.',
        'Phân công tiến độ nhóm',
        '締め切りに 間に合うように',
        [
          ['hạn chót', '締め切り', 'しめきり'],
          ['chia ra', '分けます', 'わけます'],
        ],
        [
          ['デザイン提出[ていしゅつ]の締[し]め切[き]りは今週[こんしゅう]の金曜[きんよう]の夜[よる]なので、今日中[きょうじゅう]にタスクを分[わ]けて進[すす]めましょう。', 'Chủ động lập kế hoạch đội nhóm'],
          ['金曜日[きんようび]の締[し]め切[き]りに間[ま]に合[あ]わせるため、チームで仕事[しごと]を分担[ぶんたん]しなければなりません。', 'Dùng 使役 間に合わせる (làm cho kịp giờ)!'],
        ],
        ['デザイン', '締め切り', 'タスク'],
        [
          ['締め切り', 'しめきり', 'Deadline / hạn chót nộp bài', 'Gặp ở công sở lẫn đi học: 提出の締め切り.'],
          ['間に合わせる', 'まにあわせる', 'Điều chỉnh làm sao cho kịp hạn', 'Dạng ngoại động từ của 間に合う!'],
        ],
        'Rất để ý cặp: 間に合う (tự mình kịp) ↔ 間に合わせる (xoay sở làm cho kịp).',
      ),
      itemWithDiff(
        4,
        1,
        'Cảm ơn phản hồi chi tiết của anh trưởng nhóm, tôi sẽ sửa lại bản báo cáo ngay trong chiều nay.',
        'Đón nhận góp ý công việc',
        '〜を もとにして / どおりに 直します',
        [
          ['phản hồi góp ý', 'フィードバック', 'ふぃーどばっく'],
          ['sửa lại', '修正します / 直します', 'しゅうせいします / なおします'],
        ],
        [
          ['リーダーからのくわしいフィードバックありがとうございます。今日[きょう]の午後[ごご]すぐに修正[しゅうせい]いたします。', 'Cách đáp cầu tiến cực ghi điểm ở công ty Nhật'],
          ['ご指摘[してき]ありがとうございます。その内容[ないよう]どおりにすぐ直[なお]して再提出[さいていしゅつ]します。', 'Trang trọng với ご指摘 (ý kiến chỉ ra điểm sửa)'],
        ],
        ['リーダー', 'フィードバック', '修正'],
        [
          ['フィードバック', 'ふぃーどばっく', 'Phản hồi đánh giá lại', 'Từ dùng hàng ngày trong mọi team Agile / IT ở Nhật!'],
          ['ご指摘', 'ごしてき', 'Điểm quý vị chỉ bảo/góp ý', 'Nghe chuyên nghiệp hẳn khi làm việc với sếp Nhật.'],
        ],
        'Mẹo ghi điểm nơi làm việc Nhật: Không thanh minh dài dòng ngay lúc nghe góp ý; luôn đáp trước câu 「ご指摘ありがとうございます。すぐ修正いたします。」!',
      ),
      itemWithDiff(
        5,
        2,
        'Mặc dù làm việc từ xa tại nhà khá thoải mái, nhưng đôi khi trao đổi công việc trực tiếp vẫn dễ hiểu hơn.',
        'So sánh làm từ xa và lên văn phòng',
        '〜反面 / 〜一方で',
        [
          ['làm việc từ xa', 'リモートワーク', 'りもーとわーく'],
          ['trực tiếp', '直接', 'ちょくせつ'],
        ],
        [
          ['リモートワークは通勤[つうきん]の必要[ひつよう]がない反面[はんめん]、顔[かお]を合[あ]わせて直接話[ちょくせつはな]すほうが伝[つた]わりやすいこともあります。', 'So sánh mặt tốt-mặt hạn chế bằng 反面'],
          ['在宅勤務[ざいたくきんむ]は楽[らく]なところもありますが、対面[たいめん]での相談[そうだん]のほうがわかりやすいです。', 'Dễ hiểu với 対面 (gặp mặt trực diện)'],
        ],
        ['リモートワーク', '反面', '直接'],
        [
          ['リモートワーク', 'りもーとわーく', 'Làm việc từ xa (Work from home)', 'Cũng gọi là テレワーク ở Nhật!'],
          ['〜反面', '〜はんめん', 'Mặt tốt là vậy nhưng mặt khác thì...', 'Nhận xét 2 mặt khách quan của cùng một hiện tượng.'],
        ],
        'Từ khóa văn hóa làm việc sau đại dịch: リモートワーク (làm online) ↔ 出社 (lên công ty) / 対面 (gặp mặt).',
      ),
      itemWithDiff(
        6,
        2,
        'Vì mọi người đều đã cố gắng làm việc hết mình trong tháng qua, dự án lớn lần này cuối cùng đã thành công tốt đẹp.',
        'Phát biểu chúc mừng dự án thành công',
        '〜おかげで、無事 成功しました',
        [
          ['dự án', 'プロジェクト', 'ぷろじぇくと'],
          ['suôn sẻ thành công', '無事に成功します', 'ぶじにせいこうします'],
        ],
        [
          ['先月[せんげつ]、チームみんなが一生懸命[いっしょうけんめい]取[と]り組[く]んだおかげで、大[おお]きなプロジェクトが無事[ぶじ]に成功[せいこう]しました。', 'Tổng kết tích cực biết ơn tập thể'],
          ['皆[みな]さんのご協力[きょうりょく]のおかげで、今度[こんど]のプロジェクトがうまく完了[かんりょう]できました。', 'Lịch sự trân trọng đóng góp cả team'],
        ],
        ['チーム', 'プロジェクト', 'おかげで'],
        [
          ['取り組む', 'とりくむ', 'Nỗ lực dốc sức giải quyết việc gì', 'Đi với trợ từ に: 課題に取り組む!'],
          ['無事に', 'ぶじに', 'Bình an suôn sẻ không trục trặc', 'Rất hay đứng trước 成功する / 終わる / 着く.'],
        ],
        'Động từ hay dùng khi nói bắt tay dốc sức xử lý dự án: 取り組む (と(りくむ).',
      ),
      itemWithDiff(
        7,
        2,
        'Không thể để khách hàng phải chờ quá hai ngày cho một câu hỏi đơn giản như thế này được.',
        'Trách nhiệm hỗ trợ khách hàng',
        '〜わけには いかない (Không thể làm vì lý do đạo đức/trách nhiệm)',
        [
          ['khách hàng', 'お客様', 'おきゃくさま'],
          ['để chờ', '待たせます', 'またせます'],
        ],
        [
          ['このような簡単[かんたん]な質問[しつもん]で、お客様[きゃくさま]を二日[ふつか]も待[ま]たせるわけにはいきません。', 'Nhấn trách nhiệm nghề nghiệp: わけにはいかない!'],
          ['どんなに忙[いそが]しくても、お客[きゃく]さんを二日[ふつか]以上[いじょう]待[ま]たせてはいけないと思[おも]います。', 'Thể hiện tinh thần trách nhiệm'],
        ],
        ['お客様', '待たせる', 'わけにはいきません'],
        [
          ['Vるわけにはいかない', 'Vるわけにはいかない', 'Không thể làm điều gì đó được (dù có lý do khách quan)', 'Nhấn lương tâm / quy chuẩn trách nhiệm! (Khác できない chỉ năng lực vật lý).'],
          ['二日も', 'ふつかも', 'Tận hai ngày liền', 'Trợ từ も nhấn cảm giác quá lâu đối với khách hàng.'],
        ],
        'Gặp câu nói về tinh thần trách nhiệm công việc / đạo đức xã hội ("không thể bỏ mặc", "không thể nghỉ"): chọn わけにはいかない!',
      ),
      itemWithDiff(
        8,
        2,
        'Để tránh hiểu lầm trong giao tiếp qua tin nhắn văn bản, đôi khi gọi điện trao đổi vài phút sẽ hiệu quả hơn.',
        'Kinh nghiệm giao tiếp từ xa',
        '誤解を 避ける ために',
        [
          ['hiểu lầm', '誤解', 'ごかい'],
          ['tin nhắn chữ', 'テキストメッセージ', 'てきすとめっせーじ'],
        ],
        [
          ['テキストメッセージでの誤解[ごかい]を避[さ]けるために、ときどき数分[すうふん]だけ電話[でんわ]で話[はな]すほうが効果的[こうかてき]です。', 'Gợi ý phối hợp chat & voice mượt mà'],
          ['文字[もじ]だけのやり取[と]りだと誤解[ごかい]が生[う]まれやすいので、直接通話[ちょくせつつうわ]するのもおすすめです。', 'Thực tế trong team làm từ xa'],
        ],
        ['メッセージ', '誤解', '電話'],
        [
          ['誤解を避ける', 'ごかいをさける', 'Tránh sự hiểu lầm', 'Cụm từ chuyên môn rất chuẩn: 誤解が生じる (nảy sinh hiểu nhầm) / 誤解を解く (giải tỏa hiểu lầm).'],
          ['効果的', 'こうかてき', 'Hiệu quả rõ rệt', 'Tính từ đuôi な.'],
        ],
        'Nhận biết nhanh: 誤解 (hiểu lầm) rất hay ghép cùng 生じる / 生まれる (nảy sinh) hoặc 招く (gây ra).',
      ),
      itemWithDiff(
        9,
        3,
        'Cứ hễ sắp đến hạn nộp báo cáo cuối tháng là cả phòng lại rơi vào không khí bận rộn căng thẳng.',
        'Mô tả guồng quay cuối tháng',
        '〜たびに / 〜につれて',
        [
          ['cuối tháng', '月末', 'げつまつ'],
          ['căng thẳng / bận rộn', '慌ただしい / 緊張感がある', 'あわただしい / きんちょうかんがある'],
        ],
        [
          ['月末[げつまつ]の締[し]め切[き]りが近[ちか]づくたびに、オフィス全体[ぜんたい]が慌[あわ]ただしくなっていきます。', 'Lặp lại quy luật chu kỳ bằng たびに!'],
          ['毎月報告[まいつきほうこく]の期限[きげん]が迫[せま]ると、部署内[ぶしょない]に緊張感[きんちょうかん]が漂[ただよ]います。', 'Diễn đạt sắc nét văn viết N3-N2'],
        ],
        ['月末', '締め切り', 'たびに'],
        [
          ['〜たびに', '〜たびに', 'Mỗi lần hễ cứ lặp lại sự việc này...', 'Vる / Nの + たびに diễn tả thói quen lặp lại luôn kéo theo kết quả như nhau!'],
          ['締め切りが近づく', 'しめきりがちかづく', 'Deadline cận kề', 'Động từ 近づく (tiến gần lại).'],
        ],
        'Mẫu diễn tả chu kỳ lặp lại hay nhất N3: [Sự kiện] たびに (hễ cứ mỗi dịp... là...).',
      ),
      itemWithDiff(
        10,
        3,
        'Mặc dù tôi đã cố gắng giải thích cẩn thận từng bước một, nhưng thành viên mới vẫn có vẻ hơi lúng túng.',
        'Kể chuyện hướng dẫn nhân viên mới',
        '〜ものの、〜ようだ',
        [
          ['từng bước một', '一つずつ', 'ひとつずつ'],
          ['lúng túng/lo lắng', '戸惑っている / 不安そう', 'とまどっている / ふあんそう'],
        ],
        [
          ['一[ひと]つずつ丁寧[ていねい]に説明[せつめい]したものの、新人[しんじん]はまだ少[すこ]し戸惑[とまど]っているようでした。', 'Dùng ものの nhượng bộ nhẹ kèm quan sát ようでした'],
          ['順序[じゅんじょ]立[だ]てて教[おし]えたのですが、慣[な]れないせいかまだちょっと緊張[きんちょう]しているみたいでした。', 'Khẩu ngữ dễ cảm thông'],
        ],
        ['丁寧', 'ものの', '新人'],
        [
          ['戸惑う', 'とまどう', 'Bối rối lúng túng chưa bắt nhịp', 'Từ miêu tả tâm lý chuẩn N3!'],
          ['一つずつ', 'ひとつずつ', 'Lần lượt từng cái một', 'Số lượng + ずつ biểu thị chia đều từng nấc.'],
        ],
        'Hậu tố 〜ずつ (từng chút một, mỗi người một phần): 毎日十分ずつ (mỗi ngày 10 phút), 一人二つずつ (mỗi người 2 cái).',
      ),
      itemWithDiff(
        11,
        3,
        'Nếu tiếp tục làm việc liên tục mà chẳng chịu nghỉ giải lao thì năng suất làm việc chắc chắn sẽ giảm xuống.',
        'Cảnh báo kiệt sức trong team',
        '〜ないで / 〜ずに 〜すると 〜ていく',
        [
          ['nghỉ giải lao', '休憩します', 'きゅうけいします'],
          ['năng suất', '効率 / パフォーマンス', 'こうりつ / ぱふぉーまんす'],
        ],
        [
          ['休憩[きゅうけい]もとらずに働[はたら]き続[つづ]けると、仕事[しごと]の効率[こうりつ]はどんどん下[さ]がっていきますよ。', 'Kết hợp gọn N3: ずに + 続ける + ていく'],
          ['しっかり休[やす]みを入[い]れないまま残業[ざんぎょう]をすれば、パフォーマンスが落[お]ちるばかりです。', 'Cảnh báo dùng Katakana và ばかりだ'],
        ],
        ['休憩', 'とらずに', '効率'],
        [
          ['休憩をとる', 'きゅうけいをとる', 'Nghỉ ngơi giải lao ngắn', 'Cụm từ văn phòng Nhật hay nói: 休憩をとる / 休みをとる.'],
          ['効率が下がる', 'こうりつがさがる', 'Hiệu suất giảm sút', 'Ngược lại: 効率が上がる / 効率よく (làm việc hiệu quả).'],
        ],
        'Khi muốn nói "làm việc đạt hiệu suất cao": 効率よく働きます (こうりつよくはたらきます).',
      ),
      itemWithDiff(
        12,
        3,
        'Dù kế hoạch ban đầu có thay đổi bất ngờ thế nào đi nữa, nhóm chúng tôi cũng sẽ linh hoạt phối hợp để hoàn thành đúng hẹn.',
        'Cam kết tinh thần chuyên nghiệp',
        'たとえ 〜ても、やりぬきます',
        [
          ['thay đổi bất ngờ', '急に変更になる', 'きゅうにへんこうになる'],
          ['hoàn thành đến cùng', 'やり抜きます', 'やりぬきます'],
        ],
        [
          ['たとえ最初[さいしょ]のスケジュールが急[きゅう]に変更[へんこう]になっても、チームで協力[きょうりょく]して最後[さいご]までやり抜[ぬ]きます。', 'Cặp giả định mạnh たとえ〜ても + やり抜く'],
          ['どんな予定変更[よていへんこう]があっても、柔軟[じゅうなん]に対応[たいおう]して期限通[きげんどお]りに仕上[しあ]げます。', 'Văn phong quản lý dự án sắc bén'],
        ],
        ['スケジュール', '変更', 'やり抜きます'],
        [
          ['たとえ〜ても', 'たとえ〜ても', 'Cho dù giả sử xảy ra kịch bản nào đi chăng nữa', 'Đứng đầu câu phối với Vても tăng sắc thái quyết tâm không lay chuyển!'],
          ['仕上げる', 'しあげる', 'Hoàn thiện trau chuốt khâu cuối', 'Động từ mục tiêu hoàn tất sản phẩm công việc.'],
        ],
        'Khi phát biểu trước team hoặc phỏng vấn để chứng tỏ trách nhiệm cao: kết thúc bằng やり抜きます!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n3-12-cuoc-song-thue-tro-thanh-thi-va-mua-online',
    level: 'N3',
    orderIndex: 12,
    difficulty: 2,
    title: 'Bài 12: Thuê nhà, Hàng xóm, Mua sắm Online & Dịch vụ Đời sống',
    topic: 'Sinh hoạt đô thị tại Nhật',
    description:
      'Luyện mẫu N3 mô tả trải nghiệm sống ở thành phố lớn Nhật: giao hàng tận cửa, kiểm tra hóa đơn điện nước, hòa thuận với hàng xóm và so sánh căn hộ.',
    targetGrammar: [
      {
        pattern: '〜た とおり / 〜た まま',
        meaning: 'Làm đúng quy trình hướng dẫn / Giữ nguyên tình trạng ban đầu',
        usageNote: 'Xử lý hóa đơn, lắp đặt đồ gia dụng, bàn giao phòng thuê.',
      },
      {
        pattern: '〜ほど / 〜くらい / 〜わりに',
        meaning: 'Đánh giá mức giá cả, diện tích, độ ồn ào căn hộ',
        usageNote: 'So sánh giữa chi phí và tiện ích sinh hoạt thực tế.',
      },
    ],
    coreVocab: [
      { word: 'マンション', reading: 'まんしょん', meaning: 'Chung cư cao tầng' },
      { word: '隣近所', reading: 'となりきんじょ', meaning: 'Hàng xóm xung quanh' },
      { word: '光熱費', reading: 'こうねつひ', meaning: 'Tiền điện nước gas' },
      { word: '宅配ボックス', reading: 'たくはいぼっくす', meaning: 'Tủ nhận hàng tự động' },
      { word: 'オンラインストア', reading: 'おんらいんすとあ', meaning: 'Cửa hàng trực tuyến' },
      { word: '防音', reading: 'ぼうおん', meaning: 'Cách âm' },
      { word: '日当たり', reading: 'ひあたり', meaning: 'Độ đón nắng' },
      { word: 'ゴミ出し', reading: 'ごみだし', meaning: 'Việc đi đổ rác' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Chung cư này có tủ nhận hàng tự động nên dù vắng nhà ban ngày tôi vẫn nhận bưu phẩm dễ dàng.',
        'Đánh giá tiện ích chung cư',
        '〜ので、〜やすいです',
        [
          ['tủ nhận hàng', '宅配ボックス', 'たくはいぼっくす'],
          ['bưu phẩm', '荷物', 'にもつ'],
        ],
        [
          ['このマンションには宅配[たくはい]ボックスがついているので、昼間留守[ひるまるす]でも荷物[にもつ]を受[う]け取[と]りやすいです。', 'Cụm mô tả căn hộ hiện đại chuẩn Nhật'],
          ['宅配ロッカーがあるおかげで、不在[ふざい]の時[とき]でもネットの荷物[にもつ]がちゃんと届[とど]きます。', 'Rất sát đời sống ở Nhật'],
        ],
        ['マンション', '宅配ボックス', '受け取りやすい'],
        [
          ['宅配ボックス', 'たくはいぼっくす', 'Hộp khóa tự động đặt dưới sảnh chung cư Nhật để shipper gửi đồ khi chủ nhà đi làm!', 'Tiện ích số 1 khi chọn thuê nhà Nhật.'],
          ['留守', 'るす', 'Vắng nhà', 'Dạng lịch sự: 留守にする / 不在にする.'],
        ],
        'Nếu về nhà thấy giấy báo vắng mặt bỏ trong hòm thư (不在連絡票), bạn có thể quét QR hẹn giao lại (再配達)!',
      ),
      itemWithDiff(
        2,
        1,
        'So với nhà ga cũ, căn hộ mới này hơi nhỏ hơn nhưng ánh nắng chiếu vào phòng rất tốt.',
        'So sánh phòng mới thuê',
        '〜わりに / 広さは〜だが 日当たりがいい',
        [
          ['đón nắng', '日当たり', 'ひあたり'],
          ['diện tích', '広さ', 'ひろさ'],
        ],
        [
          ['新[あたら]しいマンションは前[まえ]の部屋[へや]より少[すこ]し狭[せま]いわりに、南向[みなみむ]きで日当[ひあ]たりがとてもいいです。', 'Cân đối điểm yếu diện tích với lợi thế hướng nắng'],
          ['今度[こんど]のアパートは広[ひろ]さこそ狭[せま]いですが、明[あか]るくて気持[きも]ちいいですよ。', 'Khẩu ngữ dễ chịu'],
        ],
        ['マンション', '狭い', '日当たり'],
        [
          ['日当たりがいい', 'ひあたりがいい', 'Đón ánh nắng ban ngày tốt', 'Tiêu chí quan trọng nhất chọn phòng ở Nhật để phơi quần áo và đỡ ẩm mốc!'],
          ['南向き', 'みなみむき', 'Hướng Nam', 'Tại Nhật phòng 南向き luôn đắt giá hơn nhờ nắng ấm cả ngày.'],
        ],
        'Từ vựng đi tìm nhà ở Nhật (不動産屋さん): 家賃 (tiền thuê), 駅徒歩5分 (đi bộ 5 phút từ ga), 南向き (hướng Nam).',
      ),
      itemWithDiff(
        3,
        1,
        'Khi chuyển đến nơi ở mới, đừng quên chào hỏi nhẹ nhàng hàng xóm xung quanh nhé.',
        'Lời khuyên nhập gia tùy tục',
        '引っ越したら、挨拶したほうが いいです',
        [
          ['chuyển nhà', '引っ越します', 'ひっこします'],
          ['hàng xóm', '近所の人', 'きんじょのひと'],
        ],
        [
          ['新[あたら]しいマンションへ引[ひ]っ越[こ]したら、近所[きんじょ]の人[ひと]に簡単[かんたん]に挨拶[あいさつ]しておいたほうがいいですよ。', 'Nét văn hóa 引っ越しの挨拶 tại Nhật'],
          ['入居[にゅうきょ]するときは、両隣[りょうどなり]の人[ひと]に挨拶[あいさつ]をしておくと安心[あんしん]です。', 'Cụm từ chuyên môn về dọn nhà'],
        ],
        ['引っ越したら', '近所', '挨拶'],
        [
          ['引っ越す', 'ひっこす', 'Chuyển chỗ ở', 'Chú ý động từ chia biến âm đúng: 引っ越して・引っ越した!'],
          ['両隣', 'りょうどなり', 'Hai phòng sát vách trái-phải', 'Thường người Nhật mang thêm túi khăn hay bánh nhỏ sang gõ cửa chào.'],
        ],
        'Văn hóa chuyển nhà Nhật Bản: tặng món quà nhỏ (タオル・洗剤) kèm câu 「今度引っ越してきました〜と申します」.',
      ),
      itemWithDiff(
        4,
        1,
        'Mùa đông năm nay lạnh đến mức tiền điện và tiền gas tháng vừa rồi tăng lên gấp đôi.',
        'Tâm sự chi phí sinh hoạt mùa đông',
        '〜ほど 高くなりました',
        [
          ['tiền điện/gas', '光熱費', 'こうねつひ'],
          ['gấp đôi', '二倍', 'にばい'],
        ],
        [
          ['今年[ことし]の冬[ふゆ]はすごく寒[さむ]かったせいか、先月[せんげつ]の光熱費[こうねつひ]がいつもの二倍[にばい]ほどになりました。', 'Nhận xét tăng chi phí do lạnh dùng せいか'],
          ['エアコンをずっとつけていたせいで、電気代[でんきだい]とガス代[だい]が二倍[にばい]に増[ふ]えてしまいました。', 'Chi tiết nguyên nhân cụ thể'],
        ],
        ['光熱費', 'ガス', '二倍'],
        [
          ['光熱費', 'こうねつひ', 'Tổng chi phí điện - nước - gas sưởi', 'Chữ ghép cực hay xuất hiện trong bài đọc đời sống!'],
          ['ガス代', 'がすだい', 'Tiền ga đun nấu/nước nóng', 'Gõ gasu → ガス + 代.'],
        ],
        'Ghi nhớ ba hóa đơn hàng tháng: 電気代 (điện), ガス代 (gas), 水道代 (nước) — gom chung gọi là 光熱費.',
      ),
      itemWithDiff(
        5,
        2,
        'Vì tường phòng trọ cách âm không tốt lắm nên sau mười giờ đêm bạn nhớ vặn nhỏ loa tivi nhé.',
        'Lưu ý tránh gây ồn làm phiền',
        '〜ないように 気をつけましょう',
        [
          ['tường phòng', '壁', 'かべ'],
          ['vặn nhỏ âm lượng', '音量を下げます', 'おんりょうをさげます'],
        ],
        [
          ['アパートの壁[かべ]が薄[うす]くて音[おと]が響[ひび]きやすいので、夜十時[よるじゅうじ]を過[す]ぎたらテレビの音[おと]を小[ちい]さくするようにしてください。', 'Giải thích hợp lý + nhắc nhẹ lịch sự'],
          ['防音[ぼうおん]があまりよくないため、夜遅[よるおそ]くは迷惑[めいわく]をかけないよう音[おと]に気[き]をつけましょう。', 'Cụm từ quan trọng: 迷惑をかける (làm phiền người khác)!'],
        ],
        ['アパート', 'テレビ', '音'],
        [
          ['壁が薄い', 'かべがうすい', 'Tường mỏng dễ xuyên âm', 'Đặc điểm chung nhiều phòng アパート xây bằng gỗ tại Nhật.'],
          ['迷惑をかける', 'めいわくをかける', 'Làm phiền tới hàng xóm', 'Phép tắc sống hàng đầu tại Nhật là tránh 騒音トラブル (rắc rối tiếng ồn).'],
        ],
        'Tại Nhật cực kỳ tránh 迷惑をかける vào đêm khuya (giặt đồ máy giặt hay chạy máy hút bụi sau 21-22h có thể bị nhắc nhở đấy!).',
      ),
      itemWithDiff(
        6,
        2,
        'Đặt mua nước uống đóng thùng qua cửa hàng trực tuyến tuy nặng nhọc nhưng lại được giao thẳng lên tận cửa.',
        'Tiện ích mua sắm online',
        '〜なくても すみます / 届けて くれます',
        [
          ['mua online', 'ネット通販 / オンライン', 'ねっとつうはん / おんらいん'],
          ['giao tận cửa', '玄関まで届けてくれる', 'げんかんまでとどけてくれる'],
        ],
        [
          ['重[おも]いペットボトルの水[みず]も、オンラインストアで買[か]えば玄関[げんかん]まで運[はこ]んでくれるのでとても助[たす]かります。', 'Lợi ích khi mua hàng nặng trực tuyến'],
          ['ネットで買[か]うと自分[じぶん]で重[おも]い荷物[にもつ]を持[も]って帰[かえ]らなくてもすむから便利[べんり]です。', 'Dùng mẫu N3: Vなくてもすむ (không cần phải làm mà vẫn ổn)!'],
        ],
        ['オンライン', '玄関', '届けてくれる'],
        [
          ['〜なくてもすむ', '〜なくてもすむ', 'Đỡ khỏi phải làm việc vất vả đó mà vẫn xong', 'Cực hữu ích khi ca ngợi giải pháp tiết kiệm công sức!'],
          ['ペットボトル', 'ぺっとぼとる', 'Chai nhựa PET nước suối/trà', 'Rất quen thuộc trong đời sống hàng ngày Nhật.'],
        ],
        'Mẫu diễn đạt tiết kiệm công/tiền: 〜なくてもすみます ("không cần tốn công... mà vẫn xong xuôi").',
      ),
      itemWithDiff(
        7,
        2,
        'Rác tái chế chai nhựa nhất định phải bóc sạch nhãn, rửa qua rồi mới bỏ ra đúng ngày quy định.',
        'Quy trình phân loại rác chuẩn Nhật',
        '〜て からで ないと 出せません',
        [
          ['bóc nhãn', 'ラベルをはがします', 'らべるをはがします'],
          ['rác tái chế', '資源ゴミ', 'しげんごみ'],
        ],
        [
          ['ペットボトルはラベルをはがして中[なか]を軽[かる]く洗[あら]ってからでないと、資源[しげん]ゴミの日[ひ]に出[だ]せません。', 'Quy trình chuẩn 3 bước phân loại rác tại Nhật'],
          ['ボトルのふたを取[と]ってきれいに洗[あら]ったうえで、決[き]められた曜日[ようび]に出[だ]すルールになっています。', 'Dùng trên cơ sở 〜たうえで'],
        ],
        ['ペットボトル', 'ラベル', '出せません'],
        [
          ['ラベルをはがす', 'らべるをはがす', 'Bóc tem nhãn mác chai nhựa', 'Bắt buộc ở đa số quận huyện Nhật: tách nắp (キャップ), nhãn (ラベル) riêng khỏi thân chai!'],
          ['資源ゴミ', 'しげんごみ', 'Rác có thể tái chế (chai, lon, giấy)', 'Phân biệt với 燃えるゴミ (rác đốt được) & 燃えないゴミ.'],
        ],
        'Nhớ ba bước bỏ chai nhựa chuẩn Nhật: 1. Tháo nắp; 2. Bóc nhãn ラベル; 3. Rửa súc trong chai rồi mới vứt!',
      ),
      itemWithDiff(
        8,
        2,
        'Dù có đi dạo nhiều trung tâm thương mại lớn đến đâu, cuối cùng tôi vẫn quen mua đồ gia dụng tại cửa hàng đồng giá.',
        'Thói quen tiêu dùng thông minh',
        '100円ショップ / やはり 〜で 買うことに なります',
        [
          ['cửa hàng 100 yên', '百円ショップ', 'ひゃくえんしょっぷ'],
          ['đồ gia dụng nhỏ', '生活用品', 'せいかつようひん'],
        ],
        [
          ['いくら大型[おおがた]ショッピングモールを見[み]て回[まわ]っても、結局[けっきょく]生活用品[せいかつようひん]は百円[ひゃくえん]ショップで買[か]うことが多[おお]いです。', 'Thực tế mua sắm tiết kiệm của du học sinh tại Nhật'],
          ['いろんな店[みせ]を比[くら]べたあげく、日用品[にちようひん]はやっぱり100均[ひゃっきん]で買[か]ってしまいますね。', 'Từ khóa thân mật của dân sống Nhật: 100均 (ひゃっきん)'],
        ],
        ['ショッピング', 'ショップ', '買う'],
        [
          ['百円ショップ / 100均', 'ひゃくえんしょっぷ / ひゃっきん', 'Cửa hàng đồng giá 100 yên (Daiso, Seria...)', 'Cứu cánh siêu tiết kiệm cho sinh viên tại Nhật!'],
          ['見て回る', 'みてまわる', 'Đi lượn ngắm nghía khắp nơi', 'Động từ phụ 〜回る (đi dạo vòng quanh).'],
        ],
        'Từ lóng văn hóa tiêu dùng phổ biến khắp nước Nhật: 100均 (ひゃっきん = cửa hàng 100 yên).',
      ),
      itemWithDiff(
        9,
        3,
        'Nếu ký hợp đồng thuê căn hộ trong vòng hai năm thì cứ sau hai năm người thuê phải đóng thêm phí gia hạn một lần.',
        'Tìm hiểu điều khoản thuê nhà',
        '〜ごとに 〜が かかります',
        [
          ['gia hạn', '更新料', 'こうしんりょう'],
          ['mỗi hai năm', '二年ごとに', 'にねんごとに'],
        ],
        [
          ['二年契約[にねんけいやく]のマンションを借[か]りると、二年[にねん]ごとに更新料[こうしんりょう]というお金[かね]がかかります。', 'Kiến thức tài chính thuê trọ Nhật: 更新料'],
          ['日本[にほん]のアパートの多[おお]くは、二年[にねん]おきに契約更新[けいやくこうしん]の費用[ひよう]を払[はら]う仕組[しく]みになっています。', 'Cụm thực tế pháp lý 仕組み'],
        ],
        ['マンション', '更新料', 'ごとに'],
        [
          ['二年ごとに', 'にねんごとに', 'Cứ mỗi chu kỳ 2 năm một lần', 'Danh từ / Vる + ごとに (đều đặn theo chu kỳ).'],
          ['更新料', 'こうしんりょう', 'Phí gia hạn hợp đồng nhà (thường bằng ~1 tháng tiền thuê)', 'Lưu ý ngoài tiền cọc đầu 敷金・礼金 khi tìm phòng Kanto/Tokyo!'],
        ],
        'Khi thuê nhà ở Tokyo có 3 thuật ngữ cần biết: 敷金 (tiền cọc có thể hoàn), 礼金 (tiền lễ cảm ơn chủ nhà không hoàn), 更新料 (phí gia hạn 2 năm/lần).',
      ),
      itemWithDiff(
        10,
        3,
        'Gần đây số lượng quán tự phục vụ thanh toán bằng máy tự động ngày càng tăng giúp tiết kiệm thời gian chờ đợi.',
        'Xu hướng tự động hóa bán lẻ',
        'セルフレジ が 増えて きた ことで',
        [
          ['quầy tự thanh toán', 'セルフレジ', 'せるふれじ'],
          ['giảm bớt', '減ります', 'へります'],
        ],
        [
          ['最近[さいきん]スーパーでセルフレジが増[ふ]えてきたことで、レジに並[なら]ぶ待[ま]ち時間[じかん]が短[みじか]くなりました。', 'Xu hướng bán lẻ công nghệ Nhật Bản'],
          ['自動支払機[じどうしはらいき]が導入[どうにゅう]されて、買い物[かいもの]の会計[かいけい]がとてもスムーズになりましたよ。', 'Thể hiện sự mượt mà bằng スムーズ'],
        ],
        ['セルフレジ', '待ち時間', '増えて'],
        [
          ['セルフレジ', 'せるふれじ', 'Quầy thu ngân tự động khách tự quét mã', 'Từ khóa thực tế tại hầu hết siêu thị/Uniqlo Nhật!'],
          ['スムーズ', 'すむーず', 'Trôi chảy mượt mà không tắc nghẽn', 'Gõ sumu-zu → スムーズ.'],
        ],
        'Đến siêu thị Nhật bây giờ thấy chữ セルフレジ là tự quét mã vạch (バーコード) rồi thanh toán rất nhanh.',
      ),
      itemWithDiff(
        11,
        3,
        'Trước khi trả phòng để chuyển đi nơi khác, bạn phải dọn sạch đồ đạc để căn phòng trở lại nguyên trạng ban đầu.',
        'Quy định khi chấm dứt hợp đồng thuê phòng',
        'もとの 状態に 戻さなければ なりません',
        [
          ['trạng thái ban đầu', '元の状態', 'もとのじょうたい'],
          ['trả phòng', '退去します', 'たいきょします'],
        ],
        [
          ['部屋[へや]を退去[たいきょ]する前[まえ]に、すべての荷物[にもつ]を出[だ]して部屋[へや]を元[もと]の状態[じょうたい]に戻[もど]さなければなりません。', 'Nguyên tắc hoàn trả mặt bằng 原状回復 ở Nhật'],
          ['引っ越[ひっこ]して鍵[かぎ]を返[かえ]す前[まえ]に、最初[さいしょ]借[か]りたときと同[おな]じきれいな状態[じょうたい]に片[かた]づけておくべきです。', 'Dễ nhớ hơn theo nghĩa tiếng Việt'],
        ],
        ['元の状態', '戻さなければ'],
        [
          ['元の状態に戻す', 'もとのじょうたいにもどす', 'Trả về tình trạng nguyên gốc', 'Nếu làm hỏng sàn hay bẩn tường quá mức, chủ nhà sẽ trừ tiền 敷金!'],
          ['退去する', 'たいきょする', 'Dọn ra trả nhà chấm dứt thuê', 'Trái ngược 入居する (dọn vào ở).'],
        ],
        'Cặp thuật ngữ hợp đồng nhà: 入居 (nhập cư dọn vào) ↔ 退去 (rời đi trả phòng).',
      ),
      itemWithDiff(
        12,
        3,
        'Mặc dù sống xa gia đình có nhiều lúc cảm thấy cô đơn, nhưng nhờ bạn bè tốt mà tôi đã có thêm nhiều kỷ niệm đẹp.',
        'Tâm sự cuộc sống tự lập xa quê',
        '〜ものの、〜のおかげで',
        [
          ['cô đơn', 'さびしい', 'さびしい'],
          ['kỷ niệm', '思い出', 'おもいで'],
        ],
        [
          ['家族[かぞく]と離[はな]れて一人[ひとり]で暮[く]らすのはさびしいときもあるものの、親切[しんせつ]な仲間[なかま]のおかげで素晴[すば]らしい思[おも]い出[で]がたくさんできました。', 'Tổng hòa ものの + おかげで giàu cảm xúc'],
          ['ホームシックになるときもありますが、友達[ともだち]がそばにいてくれたおかげで楽[たの]しい毎日[まいにち]を過[す]ごせています。', 'Dùng với ホームシック (nỗi nhớ nhà)'],
        ],
        ['家族', 'さびしい', '思い出'],
        [
          ['ホームシック', 'ほーむしっく', 'Nỗi nhớ quê hương nhớ nhà', 'Gõ ho-mushikku → ホームシック.'],
          ['思い出ができる', 'おもいでができる', 'Tạo được thêm nhiều kỷ niệm', 'Kỷ niệm mới hình thành đi cùng động từ できる.'],
        ],
        'Mở rộng tâm sự du học với từ ホームシックになる (bị nhớ nhà).',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n3-13-hoc-tap-ngoai-ngu-va-bi-quyet-on-thi-jlpt',
    level: 'N3',
    orderIndex: 13,
    difficulty: 2,
    title: 'Bài 13: Chiến lược Ôn thi JLPT, Sổ tay Flashcard & Phản xạ Nghe-Nói',
    topic: 'Phương pháp học tập hiệu quả',
    description:
      'Luyện mẫu N3 trao đổi bí quyết ôn thi, duy trì động lực (モチベーション), ghi nhớ FSRS (フラッシュカード) và khắc phục điểm yếu nghe nói.',
    targetGrammar: [
      {
        pattern: '〜ように する / 〜ように なる',
        meaning: 'Xây dựng phương pháp học đều đặn và đạt kết quả tiến bộ',
        usageNote: 'Kết hợp bộ từ vựng học thuật JLPT N3.',
      },
      {
        pattern: '〜ば 〜ほど / 〜て はじめて',
        meaning: 'Càng luyện tập nhiều càng tiến bộ / Phải tự nói mới ngộ ra',
        usageNote: 'Lập luận logic về phương pháp học ngoại ngữ.',
      },
    ],
    coreVocab: [
      { word: 'フラッシュカード', reading: 'ふらっしゅかーど', meaning: 'Thẻ ghi nhớ' },
      { word: 'モチベーション', reading: 'もちべーしょん', meaning: 'Động lực học tập' },
      { word: 'レベル', reading: 'れべる', meaning: 'Trình độ cấp bậc' },
      { word: 'スピード', reading: 'すぴーど', meaning: 'Tốc độ' },
      { word: 'アクセント', reading: 'あくせんと', meaning: 'Trọng âm ngữ điệu' },
      { word: 'リスニング', reading: 'りすにんぐ', meaning: 'Kỹ năng nghe hiểu' },
      { word: '合格', reading: 'ごうかく', meaning: 'Thi đỗ' },
      { word: '弱点', reading: 'じゃくてん', meaning: 'Điểm yếu' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Nhờ ôn tập mỗi ngày bằng bộ thẻ ghi nhớ flashcard, tôi đã nhớ được năm trăm từ vựng mới rồi.',
        'Chia sẻ cách học từ vựng',
        '〜を 使って 覚えました',
        [
          ['thẻ ghi nhớ', 'フラッシュカード', 'ふらっしゅかーど'],
          ['năm trăm từ', '五百語', 'ごひゃくご'],
        ],
        [
          ['フラッシュカードを使[つか]って毎日復習[まいにちふくしゅう]したおかげで、新[あたら]しい言葉[ことば]を五百個[ごひゃっこ]も覚[おぼ]えることができました。', 'Chính xác và thực tế app học từ'],
          ['単語[たんご]カードでコツコツ勉強[べんきょう]したので、五百[ごひゃく]もの語彙[ごい]が頭[あたま]に入[はい]りました。', 'Cụm tự nhiên 頭に入る (vào đầu/nhớ được)'],
        ],
        ['フラッシュカード', '復習', '覚える'],
        [
          ['フラッシュカード', 'ふらっしゅかーど', 'Thẻ lật ghi nhớ từ vựng (Flashcard)', 'Gõ furasshuka-do → フラッシュカード.'],
          ['〜も', '〜も', 'Tới tận (số lượng ấn tượng)', 'Nhấn mạnh con số 500 từ thật đáng nể.'],
        ],
        'Nếu nói sổ thẻ giấy truyền thống ở Nhật còn hay gọi là 単語帳 (たんごちょう) / 単語カード.',
      ),
      itemWithDiff(
        2,
        1,
        'Càng nghe tin tức và hội thoại bằng giọng bản xứ nhiều thì tốc độ phản xạ của bạn càng nhanh lên.',
        'Quy luật tăng phản xạ',
        '〜ば 〜ほど (Càng... càng...)',
        [
          ['giọng bản xứ', 'ネイティブの発音', 'ねいてぃぶのはつおん'],
          ['tốc độ', 'スピード', 'すぴーど'],
        ],
        [
          ['ネイティブの会話[かいわ]を聞[き]けば聞[き]くほど、理解[りかい]するスピードが速[はや]くなっていきますよ。', 'Cấu trúc kinh điển: Vば Vる + ほど!'],
          ['たくさんリスニングの練習[れんしゅう]をすればするほど、日本語[にほんご]がスッと頭[あたま]に入[はい]るようになります。', 'Diễn đạt dễ hiểu cho người học'],
        ],
        ['ネイティブ', '聞くほど', 'スピード'],
        [
          ['VばVるほど', 'VばVるほど', 'Càng làm V nhiều thì càng...', 'Nhớ lặp lại ĐÚNG một động từ ở hai vế: chia ば trước, giữ nguyên Vる trước ほど!'],
          ['ネイティブ', 'ねいてぃぶ', 'Người bản xứ', 'Gõ neitibu → ネイティブ.'],
        ],
        'Áp dụng tương tự với tính từ: 難しければ難しいほど (càng khó càng...), 安ければ安いほど (càng rẻ càng tốt!).',
      ),
      itemWithDiff(
        3,
        1,
        'Để giữ vững động lực học tập suốt thời gian dài, đặt mục tiêu nhỏ từng tuần là rất quan trọng.',
        'Cách duy trì động lực',
        'モチベーションを 保つ ために',
        [
          ['động lực', 'モチベーション', 'もちべーしょん'],
          ['mục tiêu', '目標', 'もくひょう'],
        ],
        [
          ['長[なが]く勉強[べんきょう]のモチベーションを保[たも]つために、毎週[まいしゅう]小[ちい]さな目標[もくひょう]を立[た]てることが大切[たいせつ]です。', 'Cụm từ giáo dục cực chuẩn: 目標を立てる'],
          ['やる気[き]を維持[いじ]するには、無理[むり]のないゴールを決[き]めておくと続[つづ]きやすいですよ。', 'Đơn giản hóa bằng やる気 (hứng thú học)'],
        ],
        ['モチベーション', '目標', '大切'],
        [
          ['モチベーションを保つ', 'もちべーしょんをたもつ', 'Duy trì giữ ngọn lửa động lực', 'Dùng động từ 保つ (たもつ) hoặc 維持する (いじする)!'],
          ['目標を立てる', 'もくひょうをたてる', 'Đặt ra mục tiêu', 'Từ cố định của lập kế hoạch/mục tiêu là 立てる (たてる).'],
        ],
        'Từ đồng nghĩa bản xứ siêu thông dụng cho モチベーション là やる気 (やるき): やる気が出る (có hứng học).',
      ),
      itemWithDiff(
        4,
        1,
        'Nếu chỉ xem sách ngữ pháp mà không tự mình tập đặt câu thì khó mà dùng thạo được.',
        'Nhắc nhở học đi đôi với hành',
        'Vる だけでは 〜ない',
        [
          ['đặt câu', '文を作る', 'ぶんをつくる'],
          ['chỉ... thôi thì', 'だけでは', 'だけでは'],
        ],
        [
          ['文法書[ぶんぽうしょ]を見[み]ているだけでは、実際[じっさい]に自分[じぶん]で文[ぶん]を作[つく]って話[はな]せるようにはなりません。', 'Phản biện bằng だけでは〜ない'],
          ['テキストを読[よ]むだけでなく、アウトプットして文[ぶん]を作[つく]ってみなければ身[み]につきません。', 'Cụm từ giáo dục アウトプット (thực hành đầu ra)'],
        ],
        ['文法', 'だけでは', '話せる'],
        [
          ['身につく', 'みにつく', 'Thấm nhuần thành kỹ năng thật của mình', 'Tự động từ dùng với が/は; luyện cho mình thành thạo dùng 身につける!'],
          ['アウトプット', 'あうとぷっと', 'Thực hành đầu ra (nói/viết/dịch)', 'Đối lập với インプット (nạp kiến thức đọc/nghe).'],
        ],
        'Đừng quên cặp từ vựng phương pháp học: インプット (nạp vào) ↔ アウトプット (luyện bật ra qua nói và dịch!).',
      ),
      itemWithDiff(
        5,
        2,
        'Tôi đã thử tập phát âm cùng AI để sửa từng lỗi ngữ điệu mà trước giờ mình không tự nhận ra.',
        'Trải nghiệm học nói thông minh',
        '〜を 使うことで 気づきました',
        [
          ['ngữ điệu trọng âm', 'アクセント', 'あくせんと'],
          ['nhận ra', '気づきます', 'きづきます'],
        ],
        [
          ['AIの発音[はつおん]チェックを使[つか]ってみることで、自分[じぶん]では気[き]づかなかったアクセントの癖[くせ]に気[き]づくことができました。', 'Trải nghiệm ứng dụng thực tế'],
          ['AI先生[せんせい]と会話[かいわ]練習[れんしゅう]をしてはじめて、間違[まちが]いやすいイントネーションがわかったんです。', 'Kết hợp N3-N2 てはじめて (mãi tới khi... mới ngộ ra)!'],
        ],
        ['AI', 'アクセント', '気づ'],
        [
          ['アクセント', 'あくせんと', 'Trọng âm cao-thấp tiếng Nhật', 'Tiếng Nhật khác tiếng Anh ở pitch accent lên-xuống từng phách (mora), gõ akusento → アクセント!'],
          ['気づく', 'きづく', 'Chợt nhận ra điều gì', 'Điểm được nhận ra đánh dấu bằng trợ từ に (間違いに気づく)!'],
        ],
        'Lưu ý ngữ pháp N3: 気づく (nhận ra) đứng với trợ từ に (lỗi sai + に気づく) chứ không phải を!',
      ),
      itemWithDiff(
        6,
        2,
        'Trước kỳ thi năng lực Nhật ngữ hai tháng, tôi bắt đầu chuyển sang làm các đề thi thử bám sát trình độ thực tế.',
        'Kế hoạch nước rút trước kỳ thi',
        '本番に近い レベルの テスト',
        [
          ['đề thi thử', '模擬試験 / テスト', 'もぎしけん / てすと'],
          ['trình độ', 'レベル', 'れべる'],
        ],
        [
          ['JLPTの本番[ほんばん]の二[に]か月[かげつ]前[まえ]から、実際[じっさい]のレベルに合[あ]った模擬[もぎ]テストを解[と]き始[はじ]めました。', 'Lộ trình luyện thi bài bản'],
          ['試験[しけん]二[に]か月[かげつ]前[まえ]になって、ようやく本番形式[ほんばんけいしき]の練習[れんしゅう]に力[ちから]を入[い]れ出[だ]しました。', 'Dùng với 力を入れる (dồn tâm sức vào)'],
        ],
        ['テスト', 'レベル', '始めました'],
        [
          ['テストを解く', 'てすとをとく', 'Giải đề làm bài kiểm tra', 'Động từ giải đề/giải câu hỏi là 解く (とく)!'],
          ['レベル', 'れべる', 'Cấp độ / trình độ', 'Gõ reberu → レベル.'],
        ],
        'Đừng dùng する hay 答える chung chung quá; nói giải đề bài tập dùng 解く (問題を解く) chuẩn Nhật!',
      ),
      itemWithDiff(
        7,
        2,
        'Thay vì cố học nhồi nhét hàng trăm từ một lúc, chia nhỏ ra ôn lại nhiều lần giúp nhớ lâu hơn hẳn.',
        'Phân tích khoa học não bộ',
        '〜代わりに (Thay vì...)',
        [
          ['thay vì', '代わりに', 'かわりに'],
          ['nhớ lâu', '長く覚えている', 'ながくおぼえている'],
        ],
        [
          ['一度[いちど]に何百[なんびゃく]もの言葉[ことば]を無理[むり]に覚[おぼ]えるかわりに、少[すこ]しずつ分[わ]けて何度[なんど]も復習[ふくしゅう]するほうがずっと記憶[きおく]に残[のこ]ります。', 'So sánh phương pháp hay hơn bằng かわりに'],
          ['まとめて詰[つ]め込[こ]むより、時間[じかん]をおいて繰[く]り返[かえ]し見直[みなお]すほうが効果[こうか]があります。', 'Sát nguyên lý lặp lại ngắt quãng SRS!'],
        ],
        ['かわりに', '復習', '記憶'],
        [
          ['記憶に残る', 'きおくにのこる', 'Đọng lại sâu trong trí nhớ', 'Cụm cực hay dùng miêu tả ghi nhớ dài hạn!'],
          ['代わりに', 'かわりに', 'Thay vì làm việc A (thì chọn B bù lại)', 'Động từ thể thông thường Vる / Vた + かわりに.'],
        ],
        'Khi muốn nói "được in sâu vào trí nhớ/ấn tượng khó quên": 記憶に残る / 印象に残る.',
      ),
      itemWithDiff(
        8,
        2,
        'Chỉ cần khắc phục xong những điểm yếu về trợ từ và kính ngữ là bạn chắc chắn sẽ đỗ kỳ thi N3 thôi.',
        'Khích lệ bạn trước kỳ thi',
        '〜さえ 〜ば、きっと 合格しますよ',
        [
          ['điểm yếu', '弱点', 'じゃくてん'],
          ['thi đỗ', '合格します', 'ごうかくします'],
        ],
        [
          ['助詞[じょし]と敬語[けいご]の弱点[じゃくてん]さえ直[なお]せば、きっとN3に合格[ごうかく]できますよ。', 'Cấu trúc điều kiện tối thiểu duy nhất N3: さえ〜ば!'],
          ['苦手[にがて]な助詞[じょし]と敬語[けいご]を克服[こくふく]できさえすれば、合格[ごうかく]は間違[まちが]いないです。', 'Dạng động từ: 克服できさえすれば'],
        ],
        ['弱点', 'さえ', '合格'],
        [
          ['Nさえ〜ば', 'Nさえ〜ば', 'Chỉ cần duy nhất điểm N này giải quyết được thì...', 'Nhấn điều kiện cốt lõi nhất!'],
          ['N3に合格する', 'N3にごうかくする', 'Đỗ kỳ thi N3', 'CHÚ Ý: Kỳ thi được đỗ luôn đi với trợ từ に (試験に合格する, 大学に合格する)!'],
        ],
        'Bẫy trợ từ thi đại học/JLPT: 試験を受ける (dùng を), nhưng 試験に合格する / 落ちる (đỗ hay trượt đều dùng に)!',
      ),
      itemWithDiff(
        9,
        3,
        'Mỗi khi gặp một từ vựng hay mẫu câu mới trong video hội thoại, tôi đều ghi chép lại vào sổ để ôn.',
        'Cách học chủ động qua giải trí',
        '〜たびに / 〜ことに しています',
        [
          ['mỗi lần gặp', '出会うたびに', 'であうたびに'],
          ['sổ tay', 'ノート', 'のーと'],
        ],
        [
          ['会話[かいわ]ビデオで新[あたら]しい言葉[ことば]や表現[ひょうげん]に出会[であ]うたびに、復習[ふくしゅう]のためにノートに書[か]き留[と]めることにしています。', 'Phối hợp たびに + ことにしています mượt mà'],
          ['動画[どうが]を見[み]ていて知[し]らないフレーズが出[で]てくるたびに、すぐノートにメモを取[と]っています。', 'Thực tế phương pháp shadowing + note'],
        ],
        ['ビデオ', 'たびに', 'ノート'],
        [
          ['表現に出会う', 'ひょうげんにであう', 'Bắt gặp mẫu diễn đạt hay', 'Động từ gặp gỡ người hoặc kiến thức mới dùng に (〜に出会う)!'],
          ['フレーズ', 'ふれーず', 'Cụm từ / mẫu câu nói', 'Gõ fure-zu → フレーズ.'],
        ],
        'Động từ 書き留める (かきとめる - ghi chép lưu lại kẻo trôi mất) là từ N3–N1 rất đắt giá!',
      ),
      itemWithDiff(
        10,
        3,
        'Nhờ hệ thống tự động lặp lại những câu hay sai và loại bỏ câu đã nhớ nhanh, việc ôn bài tiết kiệm được rất nhiều thời gian.',
        'Đánh giá thuật toán học tập thông minh',
        '〜ことで、〜ようになりました',
        [
          ['tự động', '自動的', 'じどうてき'],
          ['tiết kiệm thời gian', '時間の節約', 'じかんのせつやく'],
        ],
        [
          ['間違[まちが]えやすい問題[もんだい]を自動的[じどうてき]に繰[く]り返[かえ]し、覚[おぼ]えたものだけ省[はぶ]くシステムのおかげで、時間[じかん]が大幅[おおはば]に節約[せつやく]できるようになりました。', 'Mô tả chuẩn xác cơ chế học thích ứng'],
          ['弱点[じゃくてん]問題[もんだい]を自動[じどう]で出[だ]し直[なお]してくれるので、無駄[むだ]なく効率的[こうりつてき]に復習[ふくしゅう]できます。', 'Gọn sáng rõ ưu điểm hệ thống'],
        ],
        ['自動的', '節約', 'できるようになりました'],
        [
          ['〜のおかげで', '〜のおかげで', 'Nhờ cơ chế hữu ích này', 'Đánh dấu thành quả tích cực.'],
          ['大幅に節約する', 'おおはばにせつやくする', 'Tiết kiệm đáng kể vượt bậc', 'Cụm diễn đạt kết quả định lượng ấn tượng.'],
        ],
        'Phó từ ghép làm tăng sức nặng số liệu trong báo cáo: 大幅に (đáng kể quy mô lớn) + 増える/減る/節約する.',
      ),
      itemWithDiff(
        11,
        3,
        'Không có đường tắt kỳ diệu nào trong việc học ngoại ngữ cả, chỉ có sự tích lũy từng chút mỗi ngày mới tạo nên kết quả.',
        'Triết lý học tập sâu sắc',
        '〜わけでは なく、〜こそが 〜のだ',
        [
          ['đường tắt', '近道', 'ちかみち'],
          ['tích lũy', '積み重ね', 'つみかさね'],
        ],
        [
          ['語学[ごがく]の学習[がくしゅう]に魔法[まほう]の近道[ちかみち]があるわけではなく、毎日[まいにち]の小[ちい]さな積[つ]み重[かさ]ねこそが確[たし]かな力[ちから]になるのです。', 'Lập luận N3 sắc sảo thuyết phục'],
          ['楽[らく]な早道[はやみち]は存在[そんざい]せず、コツコツ続[つづ]けた努力[どりょく]だけが実[み]を結[むす]ぶと思[おも]います。', 'Thành ngữ 実を結ぶ (đơm hoa kết trái)'],
        ],
        ['近道', '積み重ね', '力'],
        [
          ['積み重ね', 'つみかさね', 'Sự tích lũy bền bỉ chồng lớp lên nhau', 'Từ cốt lõi trong giáo dục Nhật Bản!'],
          ['〜こそが', '〜こそが', 'Chính điều này mới là...', 'Nhấn mạnh chủ thể duy nhất tạo kết quả.'],
        ],
        'Hai từ truyền cảm hứng tuyệt vời ở N3–N2: 積み重ね (tích lũy từng bước) và 実を結ぶ (gặt hái quả ngọt).',
      ),
      itemWithDiff(
        12,
        3,
        'Chỉ cần không bỏ cuộc khi gặp ngữ pháp khó, ngày nhận được tấm bằng đỗ JLPT nhất định sẽ tới thôi.',
        'Lời chúc động lực hoàn thành N3',
        'あきらめずに 続けさえすれば',
        [
          ['bỏ cuộc', 'あきらめます', 'あきらめます'],
          ['tấm bằng/chứng chỉ', '合格証書 / 資格', 'ごうかくしょうしょ / しかく'],
        ],
        [
          ['難[むずか]しい文法[ぶんぽう]に出会[であ]ってもあきらめずに続[つづ]ければ、かならず合格証書[ごうかくしょうしょ]を手[て]にできる日[ひ]が来[き]ますよ。', 'Kết đẹp cho hành trình luyện dịch N3'],
          ['難関[なんかん]にぶつかっても諦[あきら]めなければ、目標[もくひょう]のJLPT合格[ごうかく]はきっと実現[じつげん]します。', 'Khích lệ mạnh mẽ'],
        ],
        ['文法', 'あきらめず', '合格'],
        [
          ['手にする', 'てにする', 'Đạt được trong tay', 'Văn phong cao hơn もらう một bậc.'],
          ['あきらめずに', 'あきらめずに', 'Không đầu hàng từ bỏ', 'Chốt thái độ kiên trì vượt ngưỡng N3 lên N2.'],
        ],
        'Chính N3 là cầu nối khó nhất nhưng đẹp nhất để bước vào thế giới báo chí và doanh nghiệp ở N2!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n3-14-trai-nghiem-du-lich-bui-va-am-thuc-dia-phuong',
    level: 'N3',
    orderIndex: 14,
    difficulty: 2,
    title: 'Bài 14: Trải nghiệm Du lịch tự túc, Thời tiết & Đặc sản địa phương',
    topic: 'Du lịch trải nghiệm N3',
    description:
      'Luyện mẫu N3 miêu tả cảm xúc bất ngờ khi đi du lịch khắp các tỉnh Nhật, review món ăn vùng miền (グルメ) và ứng phó thay đổi lịch trình.',
    targetGrammar: [
      {
        pattern: '〜て よかった / 〜かいが あった',
        meaning: 'Thật đáng công / Thật may vì đã quyết định đi',
        usageNote: 'Miêu tả cảm xúc mãn nguyện khi đặt chân tới cảnh đẹp.',
      },
      {
        pattern: '〜ばかりで なく / 〜はもちろん',
        meaning: 'Không những A nổi tiếng mà B cũng đặc sắc',
        usageNote: 'Giới thiệu nét hấp dẫn đa chiều của địa phương.',
      },
    ],
    coreVocab: [
      { word: 'ツアー', reading: 'つあー', meaning: 'Tour du lịch' },
      { word: 'ガイドブック', reading: 'がいどぶっく', meaning: 'Sách cẩm nang du lịch' },
      { word: 'グルメ', reading: 'ぐるめ', meaning: 'Ẩm thực ngon' },
      { word: '景色', reading: 'けしき', meaning: 'Phong cảnh' },
      { word: '旅館', reading: 'りょかん', meaning: 'Lữ quán truyền thống' },
      { word: '思い出', reading: 'おもいで', meaning: 'Kỷ niệm' },
      { word: '名産品', reading: 'めいさんひん', meaning: 'Đặc sản nổi tiếng vùng' },
      { word: 'スケジュール', reading: 'すけじゅーる', meaning: 'Lịch trình' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Không ngờ thành phố nhỏ ven biển này không chỉ có phong cảnh đẹp mà hải sản cũng rất tươi ngon.',
        'Khám phá vùng đất mới',
        '〜だけでなく 〜も',
        [
          ['ven biển', '海沿い', 'うみぞい'],
          ['hải sản', '魚 / シーフード', 'さかな / しーふーど'],
        ],
        [
          ['海沿[うみぞ]いのこの町[まち]は、景色[けしき]がきれいなだけでなく、新鮮[しんせん]な魚[さかな]料理[りょうり]も最高[さいこう]でした。', 'Dùng cấu trúc nhấn thêm nhiều ưu điểm'],
          ['海辺[うみべ]の小[ちい]さな街[まち]は、風景[ふうけい]ばかりかシーフードも絶品[ぜっぴん]で驚[おどろ]きました。', 'Tăng sắc thái bất ngờ'],
        ],
        ['景色', 'だけでなく', 'シーフード'],
        [
          ['海沿い', 'うみぞい', 'Chạy dọc bờ biển', 'Hậu tố 〜沿い (ぞい): 川沿い (dọc sông), 線路沿い (dọc đường ray)!'],
          ['シーフード', 'しーふーど', 'Hải sản', 'Gõ shi-fu-do → シーフード.'],
        ],
        'Gặp hậu tố địa lý 〜沿い (ぞい) luôn chỉ dải kéo dài men theo bờ biển, bờ sông, hay tuyến đường.',
      ),
      itemWithDiff(
        2,
        1,
        'Thay vì đặt tour trọn gói đi theo đoàn, tôi thích tự xem sách hướng dẫn rồi đi khám phá hơn.',
        'Phong cách du lịch cá nhân',
        'ツアーより 自分で 〜ほうが 楽しい',
        [
          ['tour', 'ツアー', 'つあー'],
          ['sách cẩm nang', 'ガイドブック', 'がいどぶっく'],
        ],
        [
          ['団体[だんたい]のツアーに申[もう]し込[こ]むより、ガイドブックを片手[かたて]に自分[じぶん]で自由[じゆう]に歩[ある]くほうがずっと好[す]きです。', 'Gọn sáng từ vựng du lịch tự túc'],
          ['ツアー旅行[りょこう]ではなく、自分[じぶん]のペースで街[まち]をめぐる一人旅[ひとりたび]のほうが面白[おもしろ]いです。', 'Tự nhiên văn phong N3'],
        ],
        ['ツアー', 'ガイドブック', 'ほうが'],
        [
          ['ツアー', 'つあー', 'Tour du lịch đặt sẵn', 'Gõ tsua- → ツアー.'],
          ['ガイドブック', 'がいどぶっく', 'Sổ tay hướng dẫn du lịch', 'Quen thuộc ở các ga tàu/hiệu sách Nhật.'],
        ],
        'Hai phong cách đi Nhật: パックツアー (tour trọn gói) ↔ 個人旅行 / 一人旅 (du lịch tự do một mình).',
      ),
      itemWithDiff(
        3,
        1,
        'Dù đi bộ leo dốc hơn một tiếng mệt bở hơi tai, nhưng ngắm mặt trời mọc từ đỉnh núi thấy thật đáng công!',
        'Cảm xúc chinh phục đỉnh núi',
        '〜た かいが ありました',
        [
          ['đáng công', 'かいがありました', 'かいがありました'],
          ['mặt trời mọc', '日の出', 'ひので'],
        ],
        [
          ['一時間[いちじかん]以上[いじょう]もきつい坂[さか]を上[のぼ]るのは大変[たいへん]でしたが、山頂[さんちょう]で日[ひ]の出[で]を見[み]られて、苦労[くろう]したかいがありました。', 'Dùng chuẩn mẫu cảm kích N3: Vたかいがある (thật bõ công sức)!'],
          ['一時間[いちじかん]汗[あせ]をかいて登[のぼ]ったかいがあって、絶景[ぜっけい]の日[ひ]の出[で]が拝[おが]めました。', 'Đầy cảm xúc'],
        ],
        ['日の出', 'かいがありました'],
        [
          ['〜たかいがあった', '〜たかいがあった', 'Đáng công sức đã bỏ ra', 'Động từ thể た / N + の + かいがある diễn tả kết quả xứng đáng với công lao bỏ ra!'],
          ['日の出', 'ひので', 'Bình minh mặt trời mọc', 'Ngược lại: 日の入り (hoàng hôn mặt trời lặn).'],
        ],
        'Mẫu bộc lộ cảm xúc mãn nguyện đắt giá N3: 〜たかいがあった (đáng công!) ↔ 〜たかいもなく (uổng công vô ích...).',
      ),
      itemWithDiff(
        4,
        1,
        'Chuyến nghỉ tại lữ quán truyền thống Kyoto làm tôi cảm nhận rõ lòng hiếu khách tinh tế của người Nhật.',
        'Đánh giá dịch vụ lưu trú truyền thống',
        '〜て、日本の おもてなしを 感じました',
        [
          ['lữ quán', '旅館', 'りょかん'],
          ['lòng hiếu khách', 'おもてなし', 'おもてなし'],
        ],
        [
          ['京都[きょうと]の旅館[りょかん]に泊[と]まって、日本[にほん]ならではのおもてなしの心[こころ]を感[かん]じることができました。', 'Dùng ならではの (nét đặc sắc chỉ riêng ở đây mới có)!'],
          ['和風[わふう]の旅館[りょかん]での丁寧[ていねい]なサービスを受[う]け、伝統的[でんとうてき]なおもてなしに触[ふ]れた気[き]がします。', 'Nâng cấp tinh tế'],
        ],
        ['旅館', 'おもてなし', '感じ'],
        [
          ['旅館', 'りょかん', 'Nhà trọ truyền thống có phòng tatami, futon, kaiseki', 'Khác với ホテル (khách sạn kiểu Tây).'],
          ['〜ならではの', '〜ならではの', 'Độc đáo chỉ có ở riêng nơi này', 'N + ならではの + N: nét đặc sắc bản sắc riêng!'],
        ],
        'Ở 旅館 thường được phục vụ bữa tối sang trọng kiểu truyền thống gọi là 懐石料理 (かいせきりょうり).',
      ),
      itemWithDiff(
        5,
        2,
        'Vì quên mất không kiểm tra thời gian đóng cửa trên trang web nên tới bảo tàng thì cổng vừa đóng mất rồi.',
        'Sự cố du lịch vì thiếu kiểm tra',
        '〜ばかりで / 閉まった ところ でした',
        [
          ['bảo tàng', '博物館', 'はくぶつかん'],
          ['vừa mới đóng xong', '閉まったばかり', 'しまったばかり'],
        ],
        [
          ['公式[こうしき]サイトで閉館時間[へいかんじかん]を調[しら]べ忘[わす]れて、博物館[はくぶつかん]に着[つ]いたらちょうど閉[し]まったばかりでした。', 'Dùng Vたばかり để diễn tả vừa mới đóng ngay xong'],
          ['ネットでの事前確認[じぜんかくにん]を忘[わす]れたせいで、門[もん]が閉[し]まった直後[ちょくご]に着[つ]いてしまいました。', 'Tiếc nuối vì trễ chút xíu'],
        ],
        ['サイト', '博物館', '閉まったばかり'],
        [
          ['公式サイト', 'こうしきさいと', 'Trang web chính thức', 'Nhớ từ ghép chuẩn: 公式 (chính thức) + サイト.'],
          ['閉館時間', 'へいかんじかん', 'Giờ đóng cửa cơ quan/viện bảo tàng', 'Cửa hàng nói 閉店時間; bảo tàng/thư viện nói 閉館時間!'],
        ],
        'Phân biệt giờ đóng cửa: Cửa hàng 閉店 (へいてん); Bảo tàng/Thư viện 閉館 (へいかん).',
      ),
      itemWithDiff(
        6,
        2,
        'Món mì địa phương này ngon ngoài sức tưởng tượng, bảo sao hàng dài khách du lịch vẫn đứng đợi suốt một tiếng.',
        'Bình luận ẩm thực nổi tiếng',
        '〜て 当然だ / 〜わけだ (Thảo nào mà...)',
        [
          ['ngon ngoài tưởng tượng', '想像以上においしい', 'そうぞういじょうにおいしい'],
          ['thảo nào mà', '〜わけだ', '〜わけだ'],
        ],
        [
          ['このご当地[とうち]ラーメンは想像以上[そうぞういじょう]においしいですね。一時間[いちじかん]も行列[ぎょうれつ]ができるわけだ。', 'Cảm thán "hóa ra thảo nào..." chuẩn N3 dùng わけだ!'],
          ['一口食[ひとくちた]べて納得[なっとく]しました。これほど美味[おい]しいならお客[きゃく]さんが並[なら]ぶのも当然[とうぜん]ですね。', 'Diễn đạt tự nhiên đầy sức nặng'],
        ],
        ['ラーメン', '想像以上', 'わけだ'],
        [
          ['〜わけだ', '〜わけだ', 'Thảo nào / Hèn chi mà sự việc lại như vậy!', 'Chốt cuối câu khi bỗng hiểu ra nguyên nhân đằng sau hiện tượng thấy trước mắt!'],
          ['ご当地グルメ', 'ごとうちぐるめ', 'Đặc sản ẩm thực địa phương vùng miền', 'Khái niệm du lịch ăn uống cực phổ biến tại Nhật!'],
        ],
        'Phân biệt 3 mẫu dễ nhầm của わけ: わけがない (không đời nào) | わけではない (không hẳn là) | わけだ (hóa ra là vậy, thảo nào!).',
      ),
      itemWithDiff(
        7,
        2,
        'Dù kế hoạch leo núi phải hủy bỏ vì thời tiết xấu, nhưng cả nhóm đã chuyển sang khám phá khu phố cổ thay thế.',
        'Xử lý linh hoạt lịch du lịch',
        '〜代わりに (Thay vì / bù lại)',
        [
          ['phố cổ', '古い街並み', 'ふるいまちなみ'],
          ['chuyển sang', '切り替えます / 代わりに〜ます', 'きりかえます / かわりに〜ます'],
        ],
        [
          ['悪天候[あくてんこう]で山登[やまのぼ]りが中止[ちゅうし]になった代[か]わりに、歴史[れきし]ある古[ふる]い街並[まちな]みを散策[さんさく]することにしました。', 'Thay phương án linh hoạt dùng 代わりに'],
          ['雨[あめ]のためハイキングができなくなったので、予定[よてい]を変[か]えて古[ふる]い町[まち]をぶらぶら歩[ある]きました。', 'Khẩu ngữ dễ hiểu với ハイキング'],
        ],
        ['中止', '代わりに', '古い'],
        [
          ['古い街並み', 'ふるいまちなみ', 'Khu phố cổ kính mang nét xưa', 'Rất hay gặp ở các bài viết về Kyoto, Kawagoe, Kanazawa.'],
          ['散策する', 'さんさくする', 'Đi dạo thưởng ngoạn ngắm cảnh', 'Cao cấp hơn 散歩する cho văn cảnh tham quan.'],
        ],
        'Gặp ý phương án thay thế khi kế hoạch ban đầu hỏng: [Việc bị hủy] た代わりに、[Việc thay vào].',
      ),
      itemWithDiff(
        8,
        2,
        'Tôi luôn giữ thói quen mua một món đặc sản nhỏ hoặc bưu thiếp ở mỗi vùng đất mình từng đặt chân tới.',
        'Sở thích lưu giữ kỷ niệm',
        '〜ごとに 〜を買って います',
        [
          ['đặt chân tới', '訪れます', 'おとずれます'],
          ['bưu thiếp ảnh', 'ポストカード / 絵葉書', 'ぽすとかーど / えはがき'],
        ],
        [
          ['旅先[たびさき]を訪[おとず]れるたびに、その土地[とち]の名産品[めいさんひん]かポストカードを一枚[いちまい]記念[きねん]に買[か]うようにしています。', 'Kết hợp たびに + ようにしています'],
          ['どの地域[ちいき]へ行[い]っても、かならずご当地[とうち]の絵葉書[えはがき]を集[あつ]めることにしているんです。', 'Sở thích du lịch tinh tế'],
        ],
        ['ポストカード', '記念', 'ようにしています'],
        [
          ['ポストカード', 'ぽすとかーど', 'Thiệp bưu ảnh kỷ niệm', 'Gõ posutoka-do → ポストカード.'],
          ['旅先', 'たびさき', 'Nơi mình ghé tới trong chuyến đi', 'Từ vựng đậm chất du lịch Nhật.'],
        ],
        'Chú ý phân biệt: たびに (mỗi dịp làm việc gì thì lặp lại V2) ↔ ごとに (đều đặn theo từng đơn vị chia như 3 ngàyごとに / 駅ごとに).',
      ),
      itemWithDiff(
        9,
        3,
        'Khi đi tàu đêm đường dài hoặc đi phà sang đảo, mang theo bịt mắt và tai nghe chống ồn sẽ giúp bạn ngủ ngon hơn.',
        'Mẹo đi phương tiện đường dài',
        '〜さえ あれば ぐっすり 眠れます',
        [
          ['bịt mắt', 'アイマスク', 'あいますく'],
          ['ngủ say giấc', 'ぐっすり眠る', 'ぐっすりねむる'],
        ],
        [
          ['夜行[やこう]バスやフェリーに乗[の]るときは、アイマスクとイヤホンさえあればぐっすり眠[ねむ]れますよ。', 'Khuyên công cụ tối thiểu thiết yếu với さえ〜ば'],
          ['長距離[ちょうきょり]の移動[いどう]でも、アイマスクや耳栓[みみせん]を用意[ようい]しておけば快適[かいてき]に休[やす]めます。', 'Từ khóa chuẩn du lịch'],
        ],
        ['バス', 'アイマスク', 'イヤホン'],
        [
          ['ぐっすり眠る', 'ぐっすりねむる', 'Ngủ một giấc sâu say sưa', 'Từ láy tượng trạng chuẩn JLPT N3!'],
          ['アイマスク', 'あいますく', 'Miếng bịt mắt ngủ', 'Gõ aimasuku → アイマスク.'],
        ],
        'Bốn từ láy cực đắt cần nhớ: ぐっすり (ngủ say), すっかり (hoàn toàn đổi), しっかり (chắc chắn kỹ lưỡng), ぴったり (vừa khít đúng y).',
      ),
      itemWithDiff(
        10,
        3,
        'Trước lúc mua vé tàu khu vực rộng ở Nhật, hãy tính thử xem mua thẻ giảm giá theo ngày hay trả từng chặng sẽ tiết kiệm hơn.',
        'Kinh nghiệm di chuyển tiết kiệm',
        '〜と 〜と どちらが 得か',
        [
          ['vé trọn ngày', 'フリーパス / 一日乗車券', 'ふりーぱす / いちにちじょうしゃけん'],
          ['lời/tiết kiệm hơn', 'お得', 'おとく'],
        ],
        [
          ['広[ひろ]いエリアを回[まわ]るときは、フリーパスを買[か]うのと一回[いっかい]ずつ払[はら]うのと、どちらがお得[とく]か計算[けいさん]してみたほうがいいです。', 'Câu hỏi lồng so sánh kèm lời khuyên'],
          ['旅行[りょこう]の移動費[いどうひ]は、フリーきっぷを使[つか]う場合[ばあい]と普通[ふつう]に払[はら]う場合[ばあい]を比較[ひかく]してから買[か]うべきです。', 'Cẩn trọng trước khi mua vé'],
        ],
        ['フリーパス', 'どちらが', 'お得'],
        [
          ['フリーパス', 'ふりーぱす', 'Thẻ đi không giới hạn trong vùng/ngày', 'Rất lợi khi đi tham quan nhiều điểm trong một ngày ở Kyoto, Hakone, Tokyo!'],
          ['一回ずつ', 'いっかいずつ', 'Lẻ từng lượt một', 'Đối lập với thẻ combo trọn gói.'],
        ],
        'Ở Nhật đi lại nhiều trong 1 ngày hãy tìm từ khóa フリーパス hoặc 一日乗車券 (いちにちじょうしゃけん)!',
      ),
      itemWithDiff(
        11,
        3,
        'Chuyến đi lần này không chỉ giúp tôi hiểu thêm về lịch sử mà còn giúp tôi rèn được khả năng tự xoay xở bằng tiếng Nhật.',
        'Thu hoạch sau chuyến tự túc',
        '〜だけでなく 〜も できるようになった',
        [
          ['lịch sử', '歴史', 'れきし'],
          ['tự xoay xở', '自分で対応する', 'じぶんでたいおうする'],
        ],
        [
          ['今度[こんど]の旅行[りょこう]では、日本[にほん]の歴史[れきし]への理解[りかい]が深[ふか]まっただけでなく、日本語[にほんご]で自分[じぶん]で対応[たいおう]する力[ちから]もつきました。', 'Kết hợp tự động từ 深まる và 力がつく'],
          ['旅[たび]を通[とお]して、歴史[れきし]を学[まな]んだばかりでなく、トラブル時[じ]に日本語[にほんご]で対処[たいしょ]する自信[じしん]も育[そだ]ちました。', 'Phong cách văn N3 chín chắn'],
        ],
        ['歴史', 'だけでなく', '日本語'],
        [
          ['理解が深まる', 'りかいがふかまる', 'Sự thấu hiểu được đào sâu thêm', 'Tự động từ dùng với が (ngược lại: 理解を深める = mình chủ động đào sâu!).'],
          ['力がつく', 'ちからがつく', 'Có thêm nội lực / kỹ năng', 'Rất hay gặp trong bài văn tổng kết.'],
        ],
        'Học cặp: 理解が深まる (được hiểu sâu hơn) ↔ 理解を深める (đào sâu sự hiểu biết).',
      ),
      itemWithDiff(
        12,
        3,
        'Cứ nghĩ đến việc tuần sau lại phải quay về với núi công việc bận rộn là tôi chẳng muốn chuyến du lịch kết thúc chút nào.',
        'Tâm trạng cuối kỳ nghỉ dài',
        '〜と 思うと 〜たくない',
        [
          ['núi công việc', '山の仕事 / 溜まった仕事', 'やまのしごと / たまったしごと'],
          ['muốn kết thúc', '終わりたい', 'おわりたい'],
        ],
        [
          ['来週[らいしゅう]からまた溜[た]まった仕事[しごと]に戻[もど]るのかと思[おも]うと、まだこの旅行[りょこう]を終[お]わらせたくありません。', 'Dùng sai khiến phủ định 終わらせたくない (không muốn để chuyến đi chấm dứt!)'],
          ['明後日[あさって]から忙[いそが]しい毎日[まいにち]が始[はじ]まると思[おも]うと、少[すこ]しも帰[かえ]りたくなくなりますね。', 'Chân thực tâm trạng sau kỳ nghỉ'],
        ],
        ['仕事', 'と思うと', '帰りたく'],
        [
          ['〜と思うと', '〜とおもうと', 'Hễ cứ nghĩ đến viễn cảnh đó là tự dưng lại...', 'Gợi cảm giác dâng trào tự nhiên (vui, lo, luyến tiếc).'],
          ['溜まった仕事', 'たまったしごと', 'Đống việc tồn đọng tích tụ lại', 'Động từ 溜まる dùng cho cả việc, stress lẫn điểm thưởng!'],
        ],
        'Cảm xúc cuối kỳ nghỉ: 終わらせたくない! Đừng nhầm 終わる (chuyến đi tự kết thúc) với 終わらせる (mình để nó kết thúc).',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n3-15-cong-nghe-ai-va-doi-song-tuong-lai-n3',
    level: 'N3',
    orderIndex: 15,
    difficulty: 2,
    title: 'Bài 15: Công nghệ AI, An toàn mạng & Xu hướng Tương lai (Tổng hợp N3)',
    topic: 'Xã hội công nghệ & Tư duy phản biện',
    description:
      'Tổng hợp các cấu trúc lập luận JLPT N3 qua chủ đề thời sự: trí tuệ nhân tạo (AI), thanh toán số, bảo vệ dữ liệu cá nhân và kỹ năng con người.',
    targetGrammar: [
      {
        pattern: '〜によって / 〜にとって / 〜に対して',
        meaning: 'Phân tích tác động của công nghệ đối với từng nhóm người',
        usageNote: 'Rèn phân biệt bộ ba trợ từ ghép N3 kinh điển.',
      },
      {
        pattern: '〜わけでは ない / 〜べきだ / 〜ように なる',
        meaning: 'Đưa lập luận hai chiều, khuyến nghị đúng đắn',
        usageNote: 'Chuẩn bị nền tảng tư duy chuyển tiếp lên N2.',
      },
    ],
    coreVocab: [
      { word: 'AI', reading: 'えーあい', meaning: 'Trí tuệ nhân tạo AI' },
      { word: 'デジタル', reading: 'でじたる', meaning: 'Kỹ thuật số' },
      { word: 'テクノロジー', reading: 'てくのろじー', meaning: 'Công nghệ' },
      { word: '情報', reading: 'じょうほう', meaning: 'Thông tin' },
      { word: 'メリット', reading: 'めりっと', meaning: 'Ưu điểm lợi ích' },
      { word: 'デメリット', reading: 'でめりっと', meaning: 'Nhược điểm rủi ro' },
      { word: 'セキュリティ', reading: 'せきゅりてぃ', meaning: 'Bảo mật an ninh mạng' },
      { word: '人間', reading: 'にんげん', meaning: 'Con người' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Nhờ sự phát triển của công nghệ số, nhiều thủ tục hành chính phức tạp giờ đây có thể làm trên điện thoại.',
        'Đánh giá chuyển đổi số',
        '〜の発達によって 〜ように なりました',
        [
          ['công nghệ số', 'デジタル技術', 'でじたるぎじゅつ'],
          ['thủ tục', '手続き', 'てつづき'],
        ],
        [
          ['デジタル技術[ぎじゅつ]の発達[はったつ]によって、面倒[めんどう]だった手続[てつづ]きもスマホで簡単[かんたん]にできるようになりました。', 'Nhấn nguyên nhân tích cực tạo thay đổi lớn'],
          ['ITの進歩[しんぽ]のおかげで、わざわざ役所[やくしょ]へ行[い]かなくてもオンラインで申請[しんせい]できます。', 'Rất sát đời sống thực tế tại Nhật'],
        ],
        ['デジタル', 'スマホ', 'できるようになりました'],
        [
          ['デジタル技術', 'でじたるぎじゅつ', 'Công nghệ số', 'Gõ dejitaru → デジタル.'],
          ['〜によって', '〜によって', 'Nhờ vào / Do nguyên nhân hay công cụ này', 'Rất hay đứng sau 発達・進歩・努力 để chỉ nguyên nhân mang lại bước ngoặt.'],
        ],
        'Ghi nhớ cặp: 技術の発達 (công nghệ phát triển tiến bộ), 進歩 (bước tiến).',
      ),
      itemWithDiff(
        2,
        1,
        'Mặc dù AI có nhiều lợi ích vượt trội, nhưng mặt trái rủi ro về bảo mật dữ liệu cũng không nhỏ.',
        'Nhìn nhận hai mặt của AI',
        'メリットが ある 反面、デメリットも 〜',
        [
          ['lợi ích', 'メリット', 'めりっと'],
          ['rủi ro / mặt trái', 'デメリット', 'でめりっと'],
        ],
        [
          ['AIには大[おお]きなメリットがある反面[はんめん]、データセキュリティなどのデメリットも少[すく]なくありません。', 'Đối xứng chuẩn văn nghị luận N3: メリット ↔ デメリット'],
          ['人工知能[じんこうちのう]は便利[べんり]な一方[いっぽう]で、個人情報[こじんじょうほう]の保護[ほご]という課題[かだい]も抱[かか]えています。', 'Từ khóa chuyên sâu 課題を抱える'],
        ],
        ['メリット', '反面', 'セキュリティ', 'デメリット'],
        [
          ['メリット・デメリット', 'めりっと・でめりっと', 'Ưu điểm - Nhược điểm', 'Gõ merittto / demeritto → メリット / デメリット.'],
          ['少なくない', 'すくなくない', 'Không hề ít (rất nhiều)', 'Phủ định kép nhấn nhẹ ý nhiều.'],
        ],
        'Bộ từ khóa song hành không thể thiếu cho câu văn nghị luận hiện đại: メリット ↔ デメリット.',
      ),
      itemWithDiff(
        3,
        1,
        'Để bảo vệ thông tin cá nhân an toàn, bạn tuyệt đối không được dùng cùng một mật khẩu cho mọi tài khoản.',
        'Lời khuyên an toàn thông tin',
        '〜べきではない / 〜てはいけない',
        [
          ['thông tin cá nhân', '個人情報', 'こじんじょうほう'],
          ['tài khoản', 'アカウント', 'あかうんと'],
        ],
        [
          ['個人情報[こじんじょうほう]を守[まも]るため、すべてのアカウントに同[おな]じパスワードを使[つか]い回[まわ]すべきではありません。', 'Cụm từ chuyên ngành an toàn mạng chuẩn Nhật: 使い回す'],
          ['セキュリティのためには、サイトごとに違[ちが]うパスワードを設定[せってい]するべきです。', 'Dễ hiểu áp dụng ngay'],
        ],
        ['アカウント', 'パスワード', 'べき'],
        [
          ['アカウント', 'あかうんと', 'Tài khoản người dùng', 'Gõ akaunto → アカウント.'],
          ['使い回す', 'つかいまわす', 'Dùng lại xoay vòng chung một thứ', 'Dùng chung mật khẩu cho mọi nơi gọi là パスワードの使い回し!'],
        ],
        'Khái niệm an toàn dữ liệu hàng ngày tại Nhật: 個人情報 (thông tin cá nhân), パスワード管理 (quản lý mật khẩu).',
      ),
      itemWithDiff(
        4,
        1,
        'Dù là người lớn tuổi không rành máy tính, chỉ cần thiết kế màn hình rõ ràng thì họ vẫn dùng dễ dàng.',
        'Khẳng định tính nhân văn của thiết kế',
        '〜に とっても 使いやすい',
        [
          ['người lớn tuổi', 'お年寄り / 高齢者', 'おとしより / こうれいしゃ'],
          ['dễ sử dụng', '使いやすい', 'つかいやすい'],
        ],
        [
          ['パソコンが苦手[にがて]なお年寄[としよ]りにとっても、画面[がめん]がシンプルであれば簡単[かんたん]に使[つか]いこなせます。', 'Dùng にとっても + 使いこなす (sử dụng thành thạo)!'],
          ['高齢者[こうれいしゃ]に対[たい]しても見[み]やすくデザインすれば、誰[だれ]でも安心[あんしん]して利用[りよう]できます。', 'Thiết kế thân thiện cho mọi lứa tuổi'],
        ],
        ['パソコン', 'にとっても', 'シンプル'],
        [
          ['使いこなす', 'つかいこなす', 'Sử dụng nhuần nhuyễn làm chủ công cụ', 'Vます + こなす diễn đạt trình độ làm chủ thành thạo!'],
          ['お年寄り', 'おとしより', 'Người cao tuổi (ấm áp thân thiện hơn 高齢者)', 'Chữ N4-N3 hay gặp.'],
        ],
        'Hậu tố 〜こなす: 使いこなす (dùng thạo công cụ), 読みこなす (đọc hiểu trơn tru).',
      ),
      itemWithDiff(
        5,
        2,
        'Không phải toàn bộ thông tin lan truyền trên mạng xã hội đều là sự thật, ta phải biết kiểm chứng kỹ.',
        'Tư duy phản biện tin giả',
        'かならずしも 事実だとは 限らない',
        [
          ['mạng xã hội', 'SNS', 'えすえぬえす'],
          ['sự thật', '事実 / 本当', 'じじつ / ほんとう'],
        ],
        [
          ['SNSで広[ひろ]まっている情報[じょうほう]がかならずしもすべて事実[じじつ]だとは限[かぎ]りません。自分[じぶん]で確[たし]かめる力[ちから]が必要[ひつよう]です。', 'Lập luận rất chặt chẽ về fake news'],
          ['ネットのニュースすべてが正[ただ]しいわけではないので、いくつか情報源[じょうほうげん]を比[くら]べてみるべきです。', 'Nêu lời khuyên kiểm tra chéo nguồn tin'],
        ],
        ['SNS', '情報', 'とは限りません'],
        [
          ['SNS', 'えすえぬえす', 'Mạng xã hội nói chung (Facebook, X, TikTok...)', 'Ở Nhật gọi mọi mạng xã hội chung là SNS!'],
          ['広まる', 'ひろまる', 'Lan truyền rộng rãi', 'Tự động từ dùng với が (ngược lại: 広める = mình đi lan truyền cái gì).'],
        ],
        'Ở Nhật, không hay nói "social media" dài dòng mà chỉ gọi gọn là SNS!',
      ),
      itemWithDiff(
        6,
        2,
        'Không chỉ ngành công nghệ phần mềm mà ngay cả lĩnh vực y tế và nông nghiệp cũng đang ứng dụng robot.',
        'Mở rộng ví dụ ứng dụng công nghệ',
        '〜ばかりでなく 〜でも 〜られている',
        [
          ['nông nghiệp', '農業', 'のうぎょう'],
          ['ứng dụng / dùng', '活用されています / 使われています', 'かつようされています / つかわれています'],
        ],
        [
          ['ITの分野[ぶんや]ばかりでなく、医療[いりょう]や農業[のうぎょう]の現場[げんば]でもロボットが活用[かつよう]されています。', 'Phối hợp đẹp ばかりでなく + bị động hiện tại'],
          ['ソフト業界[ぎょうかい]だけでなく、病院[びょういん]や畑[はたけ]までテクノロジーが広[ひろ]がっています。', 'Thực tế dễ hình dung'],
        ],
        ['ばかりでなく', 'ロボット', '活用されて'],
        [
          ['〜ばかりでなく', '〜ばかりでなく', 'Không chỉ mỗi ở A mà còn mở rộng ra cả B', 'Chuẩn văn phong trình bày đa chiều.'],
          ['活用する', 'かつようする', 'Ứng dụng phát huy hiệu quả', 'Từ N3-N2 cực hay thay cho 使う.'],
        ],
        'Phân biệt cặp: 使う (dùng bình thường) ↔ 利用する (tận dụng dịch vụ/cơ sở) ↔ 活用する (vận dụng phát huy tối đa giá trị)!',
      ),
      itemWithDiff(
        7,
        2,
        'Con người không nên phụ thuộc hoàn toàn vào công cụ dịch tự động mà đánh mất cơ hội tự học ngôn ngữ.',
        'Nhận định cân bằng giữa AI và tự học',
        '〜に 頼りきって 〜べきではない',
        [
          ['phụ thuộc', '頼ります', 'たよります'],
          ['cơ hội', '機会 / チャンス', 'きかい / ちゃんす'],
        ],
        [
          ['翻訳[ほんやく]アプリにばかり頼[たよ]って、自分[じぶん]で言葉[ことば]を学[まな]ぶチャンスを失[うしな]うべきではありません。', 'Kết hợp ばかり + べきではない chặt chẽ'],
          ['自動翻訳[じどうほんやく]は便利[べんり]ですが、それに頼[たよ]りすぎると本当[ほんとう]の会話力[かいわりょく]が育[そだ]たなくなります。', 'Nhìn nhận sâu sắc giá trị thực chất'],
        ],
        ['アプリ', 'チャンス', 'べきではありません'],
        [
          ['〜に頼る', '〜にたよる', 'Phụ thuộc dựa dẫm vào...', 'Đối tượng dựa vào đánh dấu bằng に!'],
          ['チャンス', 'ちゃんす', 'Cơ hội', 'Gõ chansu → チャンス.'],
        ],
        'Nhớ trợ từ đi kèm động từ này: [Công cụ/Ai] に 頼る (tựa vào ai/công cụ gì).',
      ),
      itemWithDiff(
        8,
        2,
        'Sau khi tự trải nghiệm học cùng trợ lý giọng nói AI, tôi mới hiểu tại sao việc sửa lỗi ngay lập tức lại hiệu quả như thế.',
        'Nhận thức qua trải nghiệm thật',
        '〜て はじめて わかりました',
        [
          ['trợ lý AI', 'AIパートナー / AI先生', 'AIぱーとなー / AIせんせい'],
          ['tức thì', 'その場で / すぐに', 'そのばで / すぐに'],
        ],
        [
          ['実際[じっさい]にAI先生[せんせい]と声[こえ]で練習[れんしゅう]してみてはじめて、すぐ直[なお]してもらえる効果[こうか]がよくわかりました。', 'Dùng rất chuẩn 〜てはじめて (phải trực tiếp làm thì mới ngộ ra)!'],
          ['音声[おんせい]AIを試[ため]してから、リアルタイムでアドバイスをもらう大切[たいせつ]さに気[き]づきました。', 'Tự nhiên với リアルタイム'],
        ],
        ['AI', 'はじめて', 'わかりました'],
        [
          ['〜てはじめて', '〜てはじめて', 'Sau khi làm X rồi thì LẦN ĐẦU TIÊN mới nhận ra/làm được', 'Rất hay gặp trong bài đọc chiêm nghiệm N3-N2!'],
          ['その場で', 'そのばで', 'Ngay tại chỗ / ngay lúc đó', 'Cụm từ tự nhiên nhấn tính tức thời.'],
        ],
        'Mẫu diễn tả chân lý chỉ ngộ ra sau khi tự trải nghiệm: Vてはじめてわかった ("phải làm rồi mới thấy...").',
      ),
      itemWithDiff(
        9,
        3,
        'Bởi vì nhịp sống càng lúc càng nhanh, việc dành một khoảng lặng cuối ngày để đọc sách giấy đang trở thành niềm vui hiếm hoi.',
        'Suy ngẫm cân bằng trong thời đại số',
        '〜が 増える 一方で 〜',
        [
          ['nhịp sống', '生活のペース', 'せいかつのぺーす'],
          ['sách giấy', '紙の本', 'かみのほん'],
        ],
        [
          ['デジタル化[か]で忙[いそが]しい毎日[まいにち]が加速[かそく]する一方[いっぽう]で、寝[ね]る前[まえ]に紙[かみ]の本[ほん]を読[よ]む時間[じかん]が貴重[きちょう]な楽[たの]しみになっています。', 'Đối chiếu hai xu hướng song song: 一方で'],
          ['生活[せいかつ]のペースが速[はや]くなるにつれて、ゆっくり本[ほん]を開[ひら]くひとときが大切[たいせつ]になってきました。', 'Nhấn biến chuyển song hành につれて'],
        ],
        ['デジタル', '一方で', '紙の本'],
        [
          ['〜につれて', '〜につれて', 'Càng kéo theo A thì B cũng biến đổi theo', 'Hành động trước biến đổi đồng hành với vế sau!'],
          ['貴重な楽しみ', 'きちょうなたのしみ', 'Niềm vui quý giá', 'Tính từ な 貴重 (quý giá).'],
        ],
        'Chuẩn bị sẵn sàng kiến thức nối lên N2: AにつれてB (theo đà A biến đổi thì B cũng chuyển theo).',
      ),
      itemWithDiff(
        10,
        3,
        'Tùy thuộc vào cách sử dụng của chính con người mà công nghệ mới có thể trở thành bạn đồng hành hoặc gánh nặng.',
        'Quan điểm trung lập sắc bén',
        '〜に よって 〜違う / 決まる',
        [
          ['tùy vào', 'によって', 'によって'],
          ['gánh nặng', '負担', 'ふたん'],
        ],
        [
          ['新[あたら]しいテクノロジーは使[つか]い方[かた]によって、良[よ]いパートナーにも大[おお]きな負担[ふたん]にもなります。', 'Diễn đạt hai khả năng tùy biến theo điều kiện: によって'],
          ['便利[べんり]な道具[どうぐ]も人[ひと]の使[つか]い方次第[かたしだい]で、助[たす]けになることもストレスになることもあります。', 'Nâng tầm nhẹ với 次第 (tùy thuộc vào...)'],
        ],
        ['テクノロジー', 'によって', 'パートナー'],
        [
          ['使い方によって〜になる', 'つかいかたによって〜になる', 'Tùy cách dùng mà thành... hoặc thành...', 'Dùng AにもBにもなる nhấn hai khả năng trái ngược!'],
          ['負担', 'ふたん', 'Gánh nặng áp lực', 'Từ vựng N3 cực đắt giá.'],
        ],
        'Mẫu diễn tả 2 mặt tùy thuộc cách ứng xử: 〜によって、〜にもなるし〜にもなる.',
      ),
      itemWithDiff(
        11,
        3,
        'Không đời nào máy móc có thể thay thế hoàn toàn sự đồng cảm ấm áp giữa con người với con người được.',
        'Khẳng định giá trị nhân văn',
        '〜わけが ない',
        [
          ['thay thế', '代わりにします / 置き換わります', 'かわりにします / おきかわります'],
          ['sự đồng cảm', '共感 / 思いやり', 'きょうかん / おもいやり'],
        ],
        [
          ['機械[きかい]が人間[にんげん]同士[どうし]の温[あたた]かい思[おも]いやりの代[か]わりになるわけがありません。', 'Bác bỏ cực mạnh dùng わけがありません'],
          ['人[ひと]と人[ひと]との心[こころ]のつながりだけは、AIに置き換[おきか]えられるはずがないと思[おも]います。', 'Thuyết phục bằng 置き換えられる (bị động khả năng)'],
        ],
        ['人間', '思いやり', 'わけがありません'],
        [
          ['思いやり', 'おもいやり', 'Lòng trắc ẩn, sự thấu cảm tinh tế cho người khác', 'Giá trị văn hóa Nhật được nhắc liên tục ở JLPT N3–N1!'],
          ['人間同士', 'にんげんどうし', 'Giữa con người với nhau', 'Hậu tố 〜同士 (どうし = giữa cùng nhóm với nhau).'],
        ],
        'Ghi nhớ: 友達同士 (giữa bạn bè với nhau), 人間同士 (giữa con người với nhau).',
      ),
      itemWithDiff(
        12,
        3,
        'Dù tương lai có thay đổi nhanh tới mức nào, học tập suốt đời vẫn luôn là chìa khóa giúp ta vững vàng.',
        'Thông điệp khép lại trình độ N3',
        'どれほど 〜ても、〜ものだ / ことが 大切だ',
        [
          ['học suốt đời', '学び続けること', 'まなびつづけること'],
          ['tương lai', '将来 / 未来', 'しょうらい / みらい'],
        ],
        [
          ['将来[しょうらい]がどれほど速[はや]く変化[へんか]しても、生涯[しょうがい]にわたって学[まな]び続[つづ]けることこそが自分[じぶん]を支[ささ]える力[ちから]になるのです。', 'Tổng kết trọn vẹn ngữ pháp N3 mạnh mẽ'],
          ['時代[じだい]がどんなに変[か]わっても、好奇心[こうきしん]を持[も]って勉強[べんきょう]を続[つづ]ける人[ひと]はどんな環境[かんきょう]でも強[つよ]いと思[おも]います。', 'Tự nhiên giàu năng lượng tích cực'],
        ],
        ['変化しても', '学び続ける', '力'],
        [
          ['どれほど〜ても', 'どれほど〜ても', 'Cho dù biến đổi tới độ nào đi nữa', 'Nâng cấp tinh tế từ どんなに lên どれほど!'],
          ['支える力', 'ささえるちから', 'Sức mạnh nâng đỡ vững vàng', 'Động từ 支える (nâng đỡ) đi liền từ N3 lên N2.'],
        ],
        'Tuyệt vời! Nắm vững N3 nghĩa là bạn đã diễn đạt trọn vẹn suy nghĩ, nguyên nhân, điều kiện và quan điểm cá nhân mạch lạc bằng tiếng Nhật!',
      ),
    ],
  },
];
