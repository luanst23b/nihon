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

export const EXTRA_ITEMS_N1_BY_SLUG: Record<string, CompactTransItemInput[]> = {
  'luyen-dich-n1-01-nhuong-bo-toi-thuong': [
    i3(
      'Dù là chuyên gia đầu ngành có kinh nghiệm mấy chục năm đi nữa thì trước công nghệ thay đổi chóng mặt vẫn không thể ngừng học hỏi.',
      'Chân lý học thuật suốt đời N1',
      'N といえども (Ngay cả bậc... cũng vẫn)',
      [
        ['chuyên gia', '専門家 / ベテラン', 'せんもんか / べてらん'],
        ['ngừng học hỏi', '学びを止める', 'まなびをとめる'],
      ],
      [
        ['数十年[すうじゅうねん]の経験[けいけん]を持[も]つトップレベルの専門家[せんもんか]といえども、急速[きゅうそく]に変化[へんか]するテクノロジーの前[まえ]では学[まな]びを止[と]めることはできません。', 'Dùng N1 kinh điển といえども + テクノロジー'],
        ['どれほどベテランの研究者[けんきゅうしゃ]であれ、時代[じだい]の波[なみ]に遅[おく]れないよう研鑽[けんさん]を積[つ]み続[つづ]けなければならないのです。', 'Trang trọng với であれ và 研鑽 (trau dồi học thuật)'],
      ],
      ['専門家', 'といえども', 'テクノロジー'],
      [
        ['〜といえども', '〜といえども', 'Ngay cả với bậc ngoại lệ cao quý/xuất sắc như N đi chăng nữa cũng không tránh khỏi...', 'Văn viết lập luận cực sắc sảo của JLPT N1!'],
        ['トップレベル', 'とっぷれべる', 'Trình độ đỉnh cao nhất', 'Gõ toppureberu → トップレベル.'],
      ],
      'Nhớ cặp N1 kinh điển: 〜といえども (thường đi kèm chủ thể siêu hạng như 天才といえども = dù là thiên tài) ↔ 〜であれ (bất kỳ ai/cái gì dù lớn nhỏ).',
    ),
    i3(
      'Dù lý do có chính đáng thế nào đi chăng nữa, việc xâm phạm quyền riêng tư người dùng trên không gian mạng là không thể dung thứ.',
      'Quan điểm pháp lý N1',
      'いかなる 理由が あろうと / であれ',
      [
        ['quyền riêng tư', 'プライバシー', 'ぷらいばしー'],
        ['không thể dung thứ', '許されない / 許しがたい', 'ゆるされない / ゆるしがたい'],
      ],
      [
        ['いかなる理由[りゆう]であれ、インターネット上[じょう]でユーザー個人[こじん]のプライバシーを侵害[しんがい]する行為[こうい]は決[けっ]して許[ゆる]されません。', 'Cấu trúc toàn diện văn luật N1: いかなる〜であれ'],
        ['どのような事情[じじょう]があろうとも、個人情報[こじんじょうほう]の不正利用[ふせいりよう]は容認[ようにん]しがたいものです。', 'Dùng N1 ようとも và しがたい'],
      ],
      ['プライバシー', 'であれ', '許されません'],
      [
        ['いかなるNであれ', 'いかなるNであれ', 'Bất luận là N kiểu gì đi chăng nữa', 'いかなる = どんな (trang trọng bậc nhất); luôn phối với であれ / だろうと / としても!'],
        ['プライバシー', 'ぷらいばしー', 'Quyền riêng tư cá nhân', 'Gõ puraibashi- → プライバシー.'],
      ],
      'Hậu tố tính từ hóa N1: Vます + がたい (rất khó để chấp nhận/tin/tha thứ: 許しがたい, 理解しがたい, 信じがたい)!',
    ),
    i3(
      'Tuy mùa mưa đã kết thúc trên bản tin nhưng độ ẩm trong không khí vẫn còn cao khiến thực phẩm dễ hỏng như thường.',
      'Bản tin đời sống trang trọng',
      '〜とは いえ、依然として',
      [
        ['kết thúc mùa mưa', '梅雨明け', 'つゆあけ'],
        ['độ ẩm', '湿度', 'しつど'],
      ],
      [
        ['梅雨[つゆ]が明[あ]けたとはいえ、依然[いぜん]として湿度[しつど]が高[たか]く、食品[しょくひん]の傷[いた]みやすい状態[じょうたい]が続[つづ]いています。', 'Gọn sáng văn phong tin thời sự'],
        ['一応[いちおう]梅雨明[つゆあ]けの発表[はっぴょう]があったとはいうものの、じめじめした気候[きこう]はなかなか収[おさ]まりません。', 'Kết hợp tự nhiên じめじめ (ẩm ướt)'],
      ],
      ['とはいえ', '依然として', '湿度'],
      [
        ['梅雨明け', 'つゆあけ', 'Kết thúc mùa mưa ngâu Nhật Bản (tháng 6-7)', 'Chữ 梅雨 có âm đọc bất quy tắc ghép: つゆ!'],
        ['依然として', 'いぜんとして', 'Vẫn y nguyên không đổi tí nào', 'Rất hợp phối hợp với mẫu nhượng bộ とはいえ.'],
      ],
      'Chú ý chữ Hán ngoại lệ nổi tiếng: 梅雨 (つゆ = mùa mưa ẩm kéo dài trước mùa hè Nhật Bản).',
    ),
    i3(
      'Dù là dự án lớn hàng trăm người hay nhóm khởi nghiệp chỉ vài kỹ sư, tính minh bạch trong giao tiếp vẫn quyết định sự thành bại.',
      'Nguyên tắc quản trị dự án',
      '〜であれ 〜であれ',
      [
        ['khởi nghiệp', 'スタートアップ', 'すたーとあっぷ'],
        ['minh bạch', '透明性', 'とうめいせい'],
      ],
      [
        ['数百人規模[すうひゃくにんきぼ]の組織[そしき]であれ少人数[しょうにんずう]のスタートアップであれ、情報共有[じょうほうきょうゆう]の透明性[とうめいせい]がプロジェクトの成否[せいひ]を分[わ]けます。', 'Liệt kê 2 thái cực đối xứng bằng AであれBであれ!'],
        ['大企業[だいきぎょう]であれベンチャーであれ、オープンなコミュニケーションの重要性[じゅうようせい]に変[か]わりはありません。', 'Dùng với ベンチャー (công ty mạo hiểm khởi nghiệp)'],
      ],
      ['スタートアップ', 'であれ', '透明性'],
      [
        ['AであれBであれ', 'AであれBであれ', 'Dù có là thái cực A hay B đi nữa thì quy luật chung vẫn giữ nguyên', 'N1 nâng cấp sắc nét của AでもBでも!'],
        ['スタートアップ', 'すたーとあっぷ', 'Công ty khởi nghiệp công nghệ', 'Gõ suta-toappu → スタートアップ.'],
      ],
      'Ở Nhật, bên cạnh từ スタートアップ còn rất hay dùng từ ベンチャー企業 để chỉ công ty công nghệ khởi nghiệp!',
    ),
    i3(
      'Ngay cả bậc cha mẹ thương yêu con cái hết mực cũng không thể sống thay cuộc đời của con được.',
      'Triết lý giáo dục trưởng thành',
      '〜といえども、〜ことまでは できない',
      [
        ['hết mực', '深い愛情を持つ / どれほど', 'ふかいあいじょうをもつ / どれほど'],
        ['sống thay', '代わりに生きる', 'かわりにいきる'],
      ],
      [
        ['わが子[こ]を深[ふか]く愛[あい]する親[おや]といえども、子[こ]どもの人生[じんせい]を代[か]わりに生[い]きてやることはできないのです。', 'Sức nặng cảm xúc và đạo lý bằng といえども'],
        ['どれほど深[ふか]い愛情[あいじょう]を注[そそ]ぐ両親[りょうしん]であっても、子供[こども]自身[じしん]の選択[せんたく]を奪[うば]うべきではありません。', 'Tôn trọng sự tự lập của con cái'],
      ],
      ['親', 'といえども', '人生'],
      [
        ['わが子', 'わがこ', 'Con ruột thịt của chính mình', 'Từ văn học cực thấm đượm tình cảm (như わが国 = đất nước ta)!'],
        ['生きてやる', 'いきてやる', 'Sống giùm cho (cảm xúc làm giúp bề dưới)', 'Làm tròn sắc thái tình phụ tử mẫu tử.'],
      ],
      'Đại từ sở hữu trang trọng N1: わが社 (công ty tôi), わが国 (đất nước chúng ta), わが道を行く (đi con đường riêng của mình).',
    ),
    i3(
      'Tuy doanh số ban đầu chưa đạt kỳ vọng do thị trường còn mới mẻ, nhưng tốc độ tăng trưởng người dùng đang chứng minh hướng đi đúng đắn.',
      'Báo cáo nhà đầu tư',
      '〜とはいえ / 〜つつある',
      [
        ['doanh số', '売上', 'うりあげ'],
        ['tốc độ tăng trưởng', '成長率 / 伸び', 'せいちょうりつ / のび'],
      ],
      [
        ['初期[しょき]の売上[うりあげ]は計画[けいかく]を下回[したまわ]ったとはいえ、ユーザー数[すう]の伸[の]びは私[わたし]たちの方向性[ほうこうせい]の正[ただ]しさを証明[しょうめい]しています。', 'Báo cáo lạc quan có căn cứ'],
        ['立ち上げ当初[たちあげとうしょ]で利益[りえき]は十分[じゅうぶん]でないとはいえ、ユーザー登録[とうろく]のペースは確実[かくじつ]に加速[かそく]しつつあります。', 'Cân bằng hoàn hảo báo cáo tiến triển'],
      ],
      ['ユーザー', 'とはいえ', '証明'],
      [
        ['下回る', 'したまわる', 'Thấp hơn / rớt xuống dưới mức mốc chuẩn', 'Cặp vàng thống kê kinh tế N1: 上回る (vượt trên mốc) ↔ 下回る (dưới mốc)!'],
        ['立ち上げ当初', 'たちあげとうしょ', 'Giai đoạn ban đầu mới khởi sự dự án', 'Thuật ngữ kinh doanh chuẩn N1!'],
      ],
      'Gặp báo cáo kinh tế/kỹ thuật, hãy thay 小さい・多い bằng 上回る (vượt ngưỡng) và 下回る (dưới ngưỡng)!',
    ),
    i3(
      'Cho dù mức độ cạnh tranh trên thị trường ứng dụng di động có khốc liệt tới đâu, sản phẩm thực sự giải quyết đúng nỗi đau người dùng vẫn sẽ trụ vững.',
      'Chiến lược sản phẩm bền vững',
      '〜であれ / 〜ようと',
      [
        ['khốc liệt', '激しい / 熾烈だ', 'はげしい / しれつだ'],
        ['trụ vững', '生き残る', 'いきのこる'],
      ],
      [
        ['アプリ市場[しじょう]の競争[きょうそう]がどれほど激[はげ]しかろうとも、ユーザーの本質的[ほんしつてき]な課題[かだい]を解決[かいけつ]するサービスは必[かなら]ず生[い]き残[のこ]ります。', 'N1 thể giả định nhượng bộ cao cấp: 激しかろうと!'],
        ['どんなに競争[きょうそう]が厳[きび]しい業界[ぎょうかい]であれ、真[しん]に価値[かち]あるプロダクトは支持[しじ]され続[つづ]けるのです。', 'Dùng với プロダクト (Product) và 真に (thực sự)'],
      ],
      ['アプリ', 'プロダクト', '生き残ります'],
      [
        ['激しかろうと', 'はげしかろうと', 'Cho dù có khốc liệt mấy đi nữa', 'N1 chuyển tính từ い (激しい → 激しかろう) gắn + と / とも để nhượng bộ trang trọng!'],
        ['プロダクト', 'ぷろだくと', 'Sản phẩm công nghệ hoàn chỉnh', 'Gõ purodakuto → プロダクト.'],
      ],
      'Mẫu giả định N1: どんなに〜(う)と(も) / 激しかろうと (cho dù tới mức nào đi nữa thì vẫn...) — đậm chất văn phong triết lý sâu sắc!',
    ),
    i3(
      'Dẫu là một chi tiết nhỏ đến mấy trong giao diện người dùng cũng cần được trau chuốt cẩn thận như một tác phẩm nghệ thuật.',
      'Triết lý thiết kế Nhật Bản',
      'どれほど ささやかな 〜であれ',
      [
        ['chi tiết nhỏ', '細部', 'さいぶ'],
        ['trau chuốt', '磨き上げる', 'みがきあげる'],
      ],
      [
        ['UIのどれほど細[こま]かなパーツであれ、一[ひと]つの芸術作品[げいじゅつさくひん]のように丁寧[ていねい]に磨[みが]き上[あ]げるべきだと思[おも]います。', 'Thẩm mỹ công nghệ tỉ mỉ kiểu Nhật: 磨き上げる + パーツ!'],
        ['たとえ目[め]に留[と]まりにくい細部[さいぶ]といえども、手[て]を抜[ぬ]かずに仕上[しあ]げる姿勢[しせい]こそがプロフェッショナルの条件[じょうけん]です。', 'Dùng thêm thành ngữ 手を抜かない (không làm ẩu cẩu thả)'],
      ],
      ['UI', 'パーツ', '磨き上げる'],
      [
        ['磨き上げる', 'みがきあげる', 'Mài giũa trau chuốt tới độ hoàn mỹ', 'Hậu tố 〜上げる nhấn sự hoàn thiện đưa lên tầm cao mới!'],
        ['手を抜く', 'てをぬく', 'Làm qua loa cắt xén công đoạn', 'Ngược lại là 丹念に作る (tỉ mẩn từng ly từng tý).'],
      ],
      'Tinh thần thủ công Nhật Bản (ものづくり - Monozukuri) áp dụng vào phần mềm: không 手を抜く dù ở những chi tiết 細部 ít ai để ý nhất!',
    ),
  ],

  'luyen-dich-n1-02-bat-kha-khang-tam-ly': [
    i3(
      'Do tuyến đường sắt chính bị sạt lở sau cơn bão lịch sử, hàng trăm hành khách đành phải qua đêm ngay tại nhà ga.',
      'Bản tin thiên tai N1',
      '〜を 余儀なくされた',
      [
        ['sạt lở', '土砂崩れ', 'どしゃくずれ'],
        ['qua đêm', '夜を明かす / 宿泊する', 'よるをあかす / しゅくはくする'],
      ],
      [
        ['記録的[きろくてき]な台風[たいふう]による土砂崩[どしゃくず]れで幹線[かんせん]が止[と]まり、数百人[すうひゃくにん]もの乗客[じょうきゃく]が駅構内[えきこうない]で夜[よる]を明[あ]かすことを余儀[よぎ]なくされました。', 'Cấu trúc bị động hoàn cảnh bắt buộc chuẩn báo N1: を余儀なくされる!'],
        ['災害[さいがい]の影響[えいきょう]を受[う]け、多[おお]くの利用者[りようしゃ]が駅[えき]での待機[たいき]を余儀[よぎ]なくされたのです。', 'Sắc thái trang trọng khách quan báo chí'],
      ],
      ['台風', '駅', '余儀なくされました'],
      [
        ['Nを余儀なくされる', 'をよぎなくされる', 'Bị hoàn cảnh ép buộc không còn đường lùi phải làm N', 'Gần như luôn ghép sau danh từ hành động (変更・中止・撤退・延期 + を余儀なくされる)!'],
        ['土砂崩れ', 'どしゃくずれ', 'Sạt lở đất đá núi', 'Từ vựng phòng chống thiên tai thường gặp ở Nhật.'],
      ],
      'N2 dùng せざるを得ない; lên N1 trang trọng trên báo chí dùng [Danh từ] を余儀なくされる (hoặc tự động/bị động quá khứ)!',
    ),
    i3(
      'Khi đọc lại những bức thư tay cũ từ hồi mới sang du học, bất kỳ ai cũng khó kìm nổi xúc động rưng rưng nước mắt.',
      'Cảm xúc hồi ức N1',
      '涙を 禁じ得ない (Không thể kìm nén được cảm xúc)',
      [
        ['thư tay', '手書きの手紙', 'てがきのてがみ'],
        ['khó kìm nổi', '禁じ得ない', 'きんじえない'],
      ],
      [
        ['留学[りゅうがく]したばかりのころの古[ふる]い手紙[てがみ]を読[よ]み返[かえ]すと、誰[だれ]しも胸[むね]が熱[あつ]くなるのを禁[きん]じ得[え]ません。', 'Dùng N1 禁じ得ない cực chuẩn văn chương xúc cảm'],
        ['当時[とうじ]の手書[てが]きのメッセージを目[め]にし、思[おも]わず涙[なみだ]を禁[きん]じ得[え]ませんでした。', 'Diễn tả xúc động mãnh liệt sâu lắng'],
      ],
      ['手紙', '涙', '禁じ得ません'],
      [
        ['N / Vることを禁じ得ない', 'きんじえない', 'Không sao ngăn kìm nén được nỗi niềm/cảm xúc đó', 'Chỉ dùng cho các cảm xúc tự nhiên sâu sắc: 驚き (kinh ngạc), 涙 (nước mắt), 怒り (phẫn nộ), 同情 (đồng cảm)!'],
        ['誰しも', 'だれしも', 'Bất kỳ ai cũng đều vậy', 'Từ trang trọng văn viết thay cho 誰でも.'],
      ],
      'Cặp cảm xúc không nhịn nổi: N3-N2 dùng ずにはいられない ↔ N1 văn chương dùng 〜を禁じ得ない!',
    ),
    i3(
      'Trước sự phát triển nhanh đến chóng mặt của các công cụ tạo ảnh bằng AI, giới thiết kế không khỏi cảm thấy vừa phấn khích vừa lo âu.',
      'Nhận định xu hướng sáng tạo',
      '〜を 禁じ得ない / 〜ざるを得ない',
      [
        ['phấn khích / kỳ vọng', '期待', 'きたい'],
        ['lo âu', '不安 / 懸念', 'ふあん / けねん'],
      ],
      [
        ['画像生成[がぞうせいせい]AIの急速[きゅうそく]な進化[しんか]を目の当[めのあ]たりにし、デザイナーたちは大[おお]きな期待[きたい]と同時[どうじ]に不安[ふあん]を禁[きん]じ得[え]ないでいます。', 'Kết hợp 目の当たりにする (chứng kiến tận mắt) + 禁じ得ない!'],
        ['AIツールが次々[つぎつぎ]と登場[とうじょう]するなか、クリエイターたちは将来[しょうらい]への懸念[けねん]を抱[いだ]かずにはいられません。', 'Nâng cấp từ vựng: 懸念を抱く (ôm nỗi quan ngại)!'],
      ],
      ['AI', 'デザイナー', '禁じ得ない'],
      [
        ['目の当たりにする', 'まのあたりにする', 'Chứng kiến trực diện ngay trước mắt mình', 'Đọc chuẩn là まのあたりにする (cũng chấp nhận めのあたり)!'],
        ['懸念', 'けねん', 'Mối quan ngại bận tâm về rủi ro tương lai', 'Từ vựng báo chí N1 cực hay!'],
      ],
      'Cách đọc chuẩn N1 của 目の当たり: まのあたり (chứng kiến rành rành ngay trước mắt)!',
    ),
    i3(
      'Công ty khởi nghiệp này buộc phải thu hẹp quy mô nhân sự sau khi vòng gọi vốn mới không đạt được thỏa thuận như dự tính.',
      'Tin tức đầu tư startup',
      '縮小を 余儀なくされた',
      [
        ['gọi vốn', '資金調達', 'しきんちょうたつ'],
        ['thu hẹp', '縮小', 'しゅくしょう'],
      ],
      [
        ['新規[しんき]の資金調達[しきんちょうたつ]が予定[よてい]どおりに進[すす]まなかったことから、そのスタートアップは人員規模[じんいんきぼ]の縮小[しゅくしょう]を余儀[よぎ]なくされました。', 'Kinh tế doanh nghiệp chuẩn N1: 資金調達 + 縮小を余儀なくされる'],
        ['投資家[とうしか]との交渉[こうしょう]が不調[ふちょう]に終[お]わり、チーム体制[たいせい]の見直[みなお]しを余儀[よぎ]なくされたのです。', 'Diễn đạt mềm nhẹ tái cấu trúc'],
      ],
      ['スタートアップ', '縮小', '余儀なくされ'],
      [
        ['資金調達', 'しきんちょうたつ', 'Huy động gọi vốn đầu tư', 'Thuật ngữ tài chính doanh nghiệp cốt lõi.'],
        ['〜ことから', '〜ことから', 'Xuất phát từ căn nguyên sự thực rằng...', 'Giải thích lý do khách quan cực chuẩn văn báo!'],
      ],
      'Khi kể nguyên nhân sâu xa có dấu hiệu sự thật khách quan trên báo: 〜ことから (từ căn nguyên việc đó mà...).',
    ),
    i3(
      'Nhìn cách cậu học trò nghèo ngày xưa nay đứng tự tin thuyết trình bằng tiếng Nhật lưu loát trên sân khấu quốc tế, người thầy không giấu nổi niềm tự hào.',
      'Khoảnh khắc xúc động nghề giáo',
      '誇らしさを 禁じ得なかった / 感無量だ',
      [
        ['học trò', '教え子', 'おしえご'],
        ['niềm tự hào', '誇らしさ / 喜び', 'ほこらしさ / よろこび'],
      ],
      [
        ['かつて苦労[くろう]していた教[おし]え子[ご]が国際会議[こくさいかいぎ]のステージで流暢[りゅうちょう]にプレゼンする姿[すがた]を見[み]て、先生[せんせい]は誇[ほこ]らしさと感動[かんどう]を禁[きん]じ得[え]ませんでした。', 'Diễn tả niềm tự hào ngập tràn bằng 禁じ得ない'],
        ['立派[りっぱ]に成長[せいちょう]した学生[がくせい]の晴れ姿[はれすがた]に、教師[きょうし]として胸[むね]がいっぱいになるのを禁[きん]じ得[え]なかったといいます。', 'Chấm nét sâu lắng văn học Nhật'],
      ],
      ['ステージ', 'プレゼン', '禁じ得ません'],
      [
        ['教え子', 'おしえご', 'Học trò cũ của mình dạy dỗ', 'Từ giàu tình cảm thầy trò.'],
        ['流暢に', 'りゅうちょうに', 'Lưu loát trôi chảy (ngoại ngữ)', 'Trang trọng hơn ぺらぺら nhiều bậc!'],
      ],
      'Dùng thay thế cấp cao khi viết: ぺらぺら → 流暢に (りゅうちょうに - lưu loát)!',
    ),
    i3(
      'Trước quy định mới thắt chặt về quyền riêng tư của cửa hàng ứng dụng, nhiều nền tảng quảng cáo buộc phải thay đổi hoàn toàn thuật toán theo dõi.',
      'Tin công nghệ nền tảng mobile',
      '〜を 受けて、変更を 余儀なくされている',
      [
        ['quy định mới', '新規制 / ルール改定', 'しんきせい / るーるかいてい'],
        ['thuật toán', 'アルゴリズム', 'あるごりずむ'],
      ],
      [
        ['アプリストアによるプライバシー規制強化[きせいきょうか]を受[う]け、多[おお]くの広告[こうこく]プラットフォームが追跡[ついせき]アルゴリズムの抜本的[ばっぽんてき]な見直[みなお]しを余儀[よぎ]なくされています。', 'Chính xác quy chuẩn công nghệ thực chiến App Store/Privacy'],
        ['厳格[げんかく]なルール変更[へんこう]により、マーケティング企業[きぎょう]は従来[じゅうらい]の仕組[しく]みを改[あらた]めざるを得[え]なくなっています。', 'Thay thế với 改める (sửa đổi cho hợp chuẩn)'],
      ],
      ['アプリストア', 'アルゴリズム', '余儀なくされて'],
      [
        ['抜本的な', 'ばっぽんてきな', 'Triệt để từ gốc rễ toàn diện', 'Từ vựng C1-N1 cực đắt giá khi nói về cải cách công nghệ/chính sách!'],
        ['アルゴリズム', 'あるごりずむ', 'Thuật toán xử lý', 'Gõ arugorizumu → アルゴリズム.'],
      ],
      'Hai tính từ N1 đi với cải cách hệ thống lớn: 抜本的 (tận gốc rễ toàn diện) và 画期的 (mang tính bước ngoặt lịch sử)!',
    ),
    i3(
      'Khi chứng kiến cảnh thiên nhiên hoang sơ bị rác thải du lịch làm mất vẻ đẹp vốn có, tôi không khỏi cảm thấy xót xa và tức giận.',
      'Cảm xúc trước môi trường bị xâm hại',
      '憤りを 禁じ得ない',
      [
        ['hoang sơ vốn có', '手つかずの自然', 'てつかずのしぜん'],
        ['phẫn nộ xót xa', '憤りを感じる', 'いきどおりをかんじる'],
      ],
      [
        ['手[て]つかずの美[うつく]しい自然[しぜん]が観光客[かんこうきゃく]のゴミで汚[よご]されている光景[こうけい]に、悲[かな]しみと憤[いきどお]りを禁[きん]じ得[え]ません。', 'Sử dụng từ N1 đỉnh cao 憤り (phẫn nộ) + 禁じ得ない!'],
        ['大切[たいせつ]な環境[かんきょう]が壊[こわ]されていく現状[げんじょう]には、同情[どうじょう]ではなく強[つよ]い遺憾[いかん]の意[い]を禁[きん]じ得[え]ないのです。', 'Sắc thái chính luận mạnh'],
      ],
      ['ゴミ', '憤り', '禁じ得ません'],
      [
        ['手つかず', 'てつかず', 'Nguyên sơ chưa từng có bàn tay con người phá hủy', 'Từ thuần Nhật rất đẹp (tuyệt nhiên còn giữ nguyên vẹn)!'],
        ['憤りを禁じ得ない', 'いきどおりをきんじえない', 'Không sao kìm được nỗi phẫn nộ', 'Cặp danh-động từ chuẩn đề thi đọc hiểu N1!'],
      ],
      'Từ dùng khi phê phán điều bất công hay phá hoại môi trường ở N1: 憤り (いきどおり - nỗi bất bình phẫn nộ).',
    ),
    i3(
      'Do gián đoạn chuỗi cung ứng linh kiện điện tử toàn cầu, nhiều hãng sản xuất đã buộc phải lùi lịch ra mắt mẫu máy mới sang quý sau.',
      'Bản tin chuỗi cung ứng',
      '延期せざるを 得ない / 延期を 余儀なくされた',
      [
        ['chuỗi cung ứng', 'サプライチェーン', 'さぷらいちぇーん'],
        ['linh kiện', '部品', 'ぶひん'],
      ],
      [
        ['世界規模[せかいきぼ]での電子部品[でんしぶひん]のサプライチェーン混乱[こんらん]を受[う]け、各[かく]メーカーは新製品[しんせいひん]の発売延期[はつばいえんき]を余儀[よぎ]なくされました。', 'Chuẩn văn bản kinh tế toàn cầu N1'],
        ['パーツの供給停滞[きょうきゅうていたい]に伴[ともな]い、次世代[じせだい]モデルの投入[とうにゅう]を先送[さきおく]りせざるを得[え]なくなっています。', 'Cụm từ chuyên ngành 先送りする (hoãn dời sang sau)'],
      ],
      ['サプライチェーン', 'メーカー', '余儀なくされ'],
      [
        ['サプライチェーン', 'さぷらいちぇーん', 'Chuỗi cung ứng (Supply chain)', 'Từ khóa quản trị doanh nghiệp đa quốc gia.'],
        ['先送りする', 'さきおくりする', 'Đẩy lùi hoãn sang tương lai', 'Động từ rất hay thay thế cho 延期する!'],
      ],
      'Nếu muốn diễn đạt lịch sản xuất bị lùi hẹn nhiều quý: 先送りする / 繰り延べる.',
    ),
  ],

  'luyen-dich-n1-03-dieu-kien-khac-nghiet': [
    i3(
      'Một khi đã dám đặt chân vào kỳ thi khắt khe này thì trừ phi nỗ lực gấp đôi người bình thường, bằng không khó lòng đỗ được.',
      'Nhắc nhở bản lĩnh chinh phục mục tiêu cao',
      '〜なくしては 〜ない',
      [
        ['khắt khe', '厳しい / 過酷だ', 'きびしい / かこくだ'],
        ['nỗ lực', '努力', 'どりょく'],
      ],
      [
        ['これほど厳[きび]しい試験[しけん]に挑[いど]む以上[いじょう]、人一倍[ひといちばい]の努力[どりょく]なくしては合格[ごうかく]など望[のぞ]めないでしょう。', 'Điều kiện sống còn văn viết N1: Nなくしては〜ない!'],
        ['並大抵[なみたいてい]の努力[どりょく]なくしては、この難関[なんかん]を突破[とっぱ]することは不可能[ふかのう]です。', 'Cụm từ thách thức đỉnh cao 難関を突破する!'],
      ],
      ['試験', '努力なくしては', 'できない'],
      [
        ['Nなくしては〜ない', 'Nなくしては〜ない', 'Nếu thiếu vắng hẳn yếu tố cốt lõi N này thì tuyệt đối không thể đạt kết quả kia!', 'Văn phong chính luận N1 cực chắc (trang trọng hơn Nなしには)!'],
        ['人一倍', 'ひといちばい', 'Gấp bội người thường', 'Trạng từ cực hay: 人一倍努力する / 人一倍責任感が強い.'],
      ],
      'Nhớ cặp sắc thái nhấn điều kiện thiết yếu N1: Nなくしては〜ない ("Nếu thiếu N thì chẳng thể nào có...").',
    ),
    i3(
      'Nếu bạn định dấn thân khởi nghiệp mà thiếu đi tinh thần lắng nghe khách hàng thì khó lòng trụ nổi sau năm đầu tiên.',
      'Lời khuyên thương trường cho founder',
      '〜ものなら (Giả sử liều thử làm điều khó... sẽ gặp hệ quả)',
      [
        ['lắng nghe khách hàng', '顧客の声に耳を傾ける', 'こきゃくのこえにみみをかたむける'],
        ['trụ vững', '生き残る / 維持する', 'いきのこる / いじする'],
      ],
      [
        ['ユーザーの本音[ほんね]を無視[むし]して事業[じぎょう]を始[はじ]めようものなら、一年[いちねん]もたたずに失敗[しっぱい]してしまうでしょう。', 'Dùng giả định cảnh báo cực căng của N1: Vようものなら!'],
        ['もし顧客視点[こきゃくしてん]なくして起業[きぎょう]などしようものなら、たちまち市場[しじょう]から淘汰[とうた]されかねません。', 'Từ vựng kinh tế N1: 淘汰される (bị đào thải)!'],
      ],
      ['ユーザー', 'しようものなら', '失敗'],
      [
        ['Vようものなら', 'Vようものなら', 'Giả sử mà liều lĩnh đụng vào làm việc ấy thật thì... (ắt sẽ dính hậu quả nghiêm trọng ngay!)', 'Ghép thể ý chí Vよう + ものなら (chủ yếu dùng cho cảnh báo kịch bản nguy hiểm)!'],
        ['たちまち', 'たちまち', 'Trong nháy mắt tức thì', 'Phó từ văn viết thay cho すぐに.'],
      ],
      'Phân biệt 2 sắc thái của ものなら ở N1: 1. V-khả năng + ものなら (Giá như có thể làm nổi thì tốt biết mấy: やり直せるものならやり直したい!); 2. V-ý chí (よう) + ものなら (Nếu mà cả gan làm liều thì chết chắc!)!',
    ),
    i3(
      'Giá như có thể quay ngược thời gian trở lại ngày đầu tiên bước vào đại học, tôi nhất định sẽ dành nhiều thời gian học ngoại ngữ hơn.',
      'Hối tiếc mang ước muốn không thực',
      '戻れる ものなら (Giá như có thể làm điều bất khả thi đó)',
      [
        ['quay ngược thời gian', '時間を戻す / あの頃に戻る', 'じかんをもどす / あのころにもどる'],
        ['nhất định sẽ', 'きっと', 'きっと'],
      ],
      [
        ['もし大学[だいがく]に入学[にゅうがく]したあの日[ひ]に戻[もど]れるものなら、今度[こんど]こそもっと語学[ごがく]に時間[じかん]を注[そそ]ぎたいです。', 'Cấu trúc ước muốn xa vời V-khả năng + ものなら!'],
        ['時間[じかん]を巻[ま]き戻[もど]せるものなら、もっとたくさん言葉[ことば]を学[まな]んでおきたいと思[おも]います。', 'Hình tượng hóa bằng 時間を巻き戻す'],
      ],
      ['戻れるものなら', '大学'],
      [
        ['V-khả năng + ものなら', 'V-かのう + ものなら', 'Giá mà có thể thực hiện nổi điều không tưởng đó thì tôi muốn...', 'Đứng trước vế mong ước (~たい) về quá khứ/tương lai xa!'],
        ['時間を巻き戻す', 'じかんをまきもどす', 'Tua ngược thời gian trở lại', 'Cụm từ văn học điện ảnh rất tự nhiên.'],
      ],
      'Kiểm tra lại sự khác biệt tuyệt đối giữa Vれるものなら (ước mơ giá như...) và Vようものなら (cảnh báo nếu liều làm thì tiêu)!',
    ),
    i3(
      'Những dữ liệu thống kê thu thập được trong bản báo cáo này hoàn toàn đáng tin cậy để chúng ta làm căn cứ đầu tư dài hạn.',
      'Thẩm định độ tin cậy tài liệu',
      '信頼に 足る (Xứng đáng để làm điều gì đó)',
      [
        ['đáng tin cậy', '信頼に足る', 'しんらいにたる'],
        ['đầu tư dài hạn', '長期投資', 'ちょうきとうし'],
      ],
      [
        ['このレポートの統計[とうけい]データは、長期投資[ちょうきとうし]の根拠[こんきょ]とするに足[た]るほど正確[せいかく]で信頼[しんらい]できます。', 'Chuẩn mẫu N1 đánh giá giá trị: に足る (đủ tầm xứng đáng)!'],
        ['提示[ていじ]された分析結果[ぶんせきけっか]は十分[じゅうぶん]に信頼[しんらい]に足[た]るものであり、判断材料[はんだんざいりょう]として採用[さいよう]すべきです。', 'Văn phong tài chính thẩm định N1'],
      ],
      ['データ', '信頼', 'に足る'],
      [
        ['Vる / N + に足る', 'にたる', 'Đủ tầm cỡ, xứng đáng để (tin cậy, tôn kính, lo ngại, bàn luận)', 'Thường đứng kèm các chữ: 信頼に足る (đáng tin cậy), 尊敬に足る (đáng kính), 恐るるに足らない (chẳng đáng ngại)!'],
        ['根拠', 'こんきょ', 'Căn cứ cơ sở logic vững chắc', 'Từ lập luận cốt lõi N1.'],
      ],
      'Dạng phủ định N1 cực hay gặp: 取るに足らない (とるにたらない = vụn vặt tầm thường không đáng kể/chẳng đáng nhắc tới)!',
    ),
    i3(
      'Sự thành công của dự án chuyển đổi số lần này khó mà đạt được nếu thiếu đi sự đồng lòng phối hợp giữa phòng kỹ thuật và khối vận hành.',
      'Tổng kết công lao phối hợp liên phòng ban',
      '連携なくしては 成し遂げられなかった',
      [
        ['đồng lòng phối hợp', '連携 / 協力', 'れんけい / きょうりょく'],
        ['thành công / đạt được', '成し遂げる', 'なしとげる'],
      ],
      [
        ['今回[こんかい]のDXプロジェクトは、エンジニアと現場[げんば]チームの緊密[きんみつ]な連携[れんけい]なくしては成[な]し遂[と]げられませんでした。', 'Phối hợp đôi N1: なくしては + 成し遂げる!'],
        ['開発部[かいはつぶ]と運用[うんよう]チームの協力[きょうりょく]なくして、この成功[せいこう]はあり得[え]なかったのです。', 'Khẳng định không thể có nếu thiếu sự hợp lực'],
      ],
      ['プロジェクト', '連携', 'なくしては'],
      [
        ['連携', 'れんけい', 'Sự phối hợp đồng bộ nhịp nhàng giữa các bên/bộ phận', 'Từ khóa doanh nghiệp quan trọng hơn 協力 một bậc về tính tổ chức!'],
        ['成し遂げる', 'なしとげる', 'Hoàn thành kỳ tích mục tiêu lớn lao', 'Động từ mục tiêu cực chuẩn văn N1!'],
      ],
      'Đừng quên cặp chữ đồng hành ở các dự án công nghệ Nhật: 開発チーム (đội phát triển) ↔ 運用チーム (đội vận hành hệ thống)!',
    ),
    i3(
      'Nếu bạn cả gan phát tán dữ liệu mật nội bộ ra ngoài dù chỉ một file thôi thì lập tức sẽ phải chịu trách nhiệm pháp lý nghiêm khắc.',
      'Quy chế kỷ luật bảo mật tối cao',
      '漏えいしよう ものなら',
      [
        ['dữ liệu mật', '機密データ', 'きみつでーた'],
        ['trách nhiệm pháp lý', '法的責任', 'ほうてきせきにん'],
      ],
      [
        ['社内[しゃない]の機密[きみつ]データをたとえ一[ひと]つでも外部[がいぶ]へ漏[も]らそうものなら、直[ただ]ちに厳[きび]しい法的責任[ほうてきせきにん]を問[と]われます。', 'Dùng giả định cảnh báo nặng ký nhất bằng Vようものなら!'],
        ['秘密情報[ひみつじょうほう]を安易[あんい]に持ち出[もちだ]そうものなら、懲戒処分[ちょうかいしょぶん]は免[まぬが]れません。', 'Văn phong điều lệ công ty Nhật (免れない = không thoát khỏi!)'],
      ],
      ['データ', 'ものなら', '法的責任'],
      [
        ['責任を問われる', 'せきにんをとわれる', 'Bị truy cứu quy trách nhiệm', 'Bị động của 問う (truy vấn trách nhiệm)!'],
        ['懲戒処分', 'ちょうかいしょぶん', 'Xử lý kỷ luật nghiêm minh', 'Cảnh báo chế tài mạnh nhất ở hợp đồng NDA!'],
      ],
      'Mẫu răn đe vi phạm: 違反しようものなら、厳しく処罰される (nếu dám cả gan vi phạm thì sẽ bị xử nặng ngay)!',
    ),
    i3(
      'Mặc dù số lượng đơn ứng tuyển rất nhiều nhưng hồ sơ đủ tiêu chuẩn để mời vào vòng phỏng vấn cuối cùng chỉ đếm trên đầu ngón tay.',
      'Đánh giá chất lượng ứng viên N1',
      '採用に 足る / に 値する',
      [
        ['vòng phỏng vấn cuối', '最終面接', 'さいしゅうめんせつ'],
        ['đủ tiêu chuẩn', '基準を満たす / に足る', 'きじゅんをみたす / にたる'],
      ],
      [
        ['応募数[おうぼすう]は非常[ひじょう]に多[おお]いものの、最終面接[さいしゅうめんせつ]に進[すす]むに足[た]る実力[じつりょく]を備[そな]えた人材[じんざい]はごくわずかです。', 'Đánh giá tiêu chuẩn gắt gao bằng 〜に足る!'],
        ['エントリーは殺到[さっとう]しているが、合格[ごうかく]ラインに値[あたい]する応募者[おうぼしゃ]は一握[ひとにぎ]りしかいません。', 'Thành ngữ N1 殺到する (đổ xô tới) + 一握り (nhúm ít ỏi)!'],
      ],
      ['最終面接', 'に足る', '人材'],
      [
        ['ごくわずか / 一握り', 'ごくわずか / ひとにぎり', 'Cực kỳ ít ỏi / chỉ bằng một nhúm tay', 'Từ vựng diễn tả tỷ lệ chọi khốc liệt N1!'],
        ['に足る / に値する', 'にたる / にあたいする', 'Xứng tầm / đủ chuẩn để...', 'Dùng に値する (あたいする) nhấn giá trị xứng đáng cao quý hơn nữa!'],
      ],
      'Hai mẫu "xứng đáng" bậc N1: に足る (đủ mức tiêu chuẩn tối thiểu) ↔ に値する (đáng trân trọng / xứng với tầm vóc đó: 称賛に値する = đáng ca ngợi!).',
    ),
    i3(
      'Nếu không có sự thấu hiểu sâu sắc bối cảnh văn hóa địa phương thì dịch thuật tự động khó mà truyền tải trọn vẹn sắc thái tinh tế của tác phẩm văn học.',
      'Bình luận giới hạn máy dịch văn chương',
      '理解なくしては 〜あり得ない',
      [
        ['bối cảnh văn hóa', '文化的背景', 'ぶんかてきはいけい'],
        ['sắc thái tinh tế', '繊細なニュアンス', 'せんさいなにゅあんす'],
      ],
      [
        ['地域[ちいき]の文化的背景[ぶんかてきはいけい]への深[ふか]い理解[りかい]なくしては、文学作品[ぶんがくさくひん]の繊細[せんさい]なニュアンスを訳[やく]しきることはできないでしょう。', 'Lập luận sắc nét kết hợp なくしては + ニュアンス + Vきる!'],
        ['歴史[れきし]や文化[ぶんか]への洞察[どうさつ]なくして、詩[し]や小説[しょうせつ]の美[うつく]しさを完全[かんぜん]に伝[つた]えることは不可能[ふかのう]です。', 'Dùng với 洞察 (cái nhìn thấu suốt)'],
      ],
      ['文化的背景', 'なくしては', 'ニュアンス'],
      [
        ['ニュアンス', 'にゅあんす', 'Sắc thái nghĩa ẩn tinh tế giữa các từ gần nghĩa', 'Từ không thể thiếu của người học ngôn ngữ giỏi!'],
        ['繊細な', 'せんさいな', 'Tinh tế mong manh nhạy bén', 'Chú ý cách đọc せんさい!'],
      ],
      'Gõ Romaji nyuansu → ニュアンス rất chuẩn khi phân tích sự khác nhau giữa hai từ đồng nghĩa!',
    ),
  ],

  'luyen-dich-n1-04-khong-the-nguoc-lai': [
    i3(
      'Thái độ coi thường khách hàng mới và chỉ ưu ái khách quen của nhân viên cửa hàng đó thật là thô lỗ hết sức chịu đựng!',
      'Phê bình thái độ phục vụ tệ hại',
      '失礼 極まりない (Vô cùng tột bậc tiêu cực)',
      [
        ['thô lỗ', '失礼 / 無礼', 'しつれい / ぶれい'],
        ['hết sức', '極まりない', 'きわまりない'],
      ],
      [
        ['常連客[じょうれんきゃく]だけを特別扱[とくべつあつか]いして新規客[しんききゃく]を見下[みくだ]すような店員[てんいん]の態度[たいど]は、失礼極[しつれいきわ]まりないです。', 'Cảm thán bất bình đỉnh điểm N1 bằng 極まりない!'],
        ['お客様[きゃくさま]によって対応[たいおう]を変[か]えるなんて、プロとして無礼極[ぶれいきわ]まりない行為[こうい]だと言[い]わざるを得[え]ません。', 'Nhấn mạnh mức độ quá quắt không chấp nhận nổi'],
      ],
      ['失礼', '極まりない', '態度'],
      [
        ['なA + 極まりない', 'きわまりない', 'Vô cùng hết sức, đạt đến mức tột cùng (thường dùng cho tính từ tiêu cực như 失礼・危険・不愉快・退屈)!', 'Cực chú ý: 極まりない tuy có chữ ない ở đuôi nhưng KHÔNG mang nghĩa phủ định mà là TỘT ĐỘ!'],
        ['見下す', 'みくだす', 'Coi thường nhìn xuống người khác', 'Động từ tâm lý xã hội hay thi N1!'],
      ],
      'BẪY ĐỀ THI N1: Thấy chữ ない cuối trong 極まりない (kiểu như 危険極まりない = vô cùng nguy hiểm) đừng dịch nhầm thành "không nguy hiểm" nhé — nó mang nghĩa TỘT ĐỘ NHẤT!',
    ),
    i3(
      'Được biểu diễn trước hàng vạn khán giả cổ vũ nồng nhiệt trong đêm nhạc lịch sử thực sự là vinh dự tột bậc của cuộc đời nghệ sĩ.',
      'Diễn văn nhận giải thưởng lớn',
      '光栄の 極み (Đỉnh cao cực điểm của cảm xúc trang trọng)',
      [
        ['vinh dự', '光栄', 'こうえい'],
        ['tột bậc', '極み', 'きわみ'],
      ],
      [
        ['これほど多[おお]くのファンに迎[むか]えられてステージに立[た]てることは、アーティストとして光栄[こうえい]の極[きわ]みです。', 'Tôn vinh khoảnh khắc đỉnh cao bằng N + の極み!'],
        ['生涯忘[しょうがいわす]れられない最高[さいこう]の舞台[ぶたい]に招[まね]かれ、感謝[かんしゃ]の極[きわ]みに堪[た]えません。', 'Văn phong diễn từ cao quý'],
      ],
      ['ファン', '光栄の極み'],
      [
        ['N + の極み', 'のきわみ', 'Đỉnh cao tột bậc của cảm xúc hay danh dự nào đó', 'Thường gặp ở: 光栄の極み (vinh hạnh tột đỉnh), 感激の極み (cảm kích vô bờ), nhưng cũng có thể dùng với 愚の極み (ngu xuẩn hết chỗ nói)!'],
        ['ファン', 'ふぁん', 'Người hâm mộ', 'Gõ fan → ファン (lưu ý f + a = ファ!).'],
      ],
      'Phân biệt nối âm 2 mẫu cực hạn N1: [Tính từ な] + 極まりない (VD: 退屈極まりない) ↔ [Danh từ] + の極み (VD: 光栄の極み)!',
    ),
    i3(
      'Chuyến du hành vượt đèo ngắm biển mùa thu năm ấy đẹp đến mức không sao diễn tả nổi bằng lời.',
      'Văn miêu tả cảm xúc thăng hoa N1',
      '美しさ といったら ない',
      [
        ['đẹp đến mức', '美しさといったらない', 'うつくしさといったらない'],
        ['mùa thu', '秋', 'あき'],
      ],
      [
        ['秋[あき]の峠[とうげ]から見[み]おろした海[うみ]の美[うつく]しさといったらありませんでした。言葉[ことば]では表[あらわ]せないほどでした。', 'Bộc lộ cảm thán đỉnh cao bằng N + といったらない!'],
        ['山頂[さんちょう]から望[のぞ]む紅葉[こうよう]と海[うみ]の絶景[ぜっけい]の素晴[すば]らしさといったら、一生忘[いっしょうわす]れられません。', 'Tự nhiên giàu nhạc điệu văn chương'],
      ],
      ['海', '美しさといったら'],
      [
        ['N / A + といったらない', 'といったらない', 'Không lời nào tả xiết độ tuyệt vời hoặc tồi tệ đến cỡ ấy!', 'Có thể dùng cả tích cực (素晴らしい・美しい) lẫn tiêu cực (ひどさ・汚さ・情けなさ)!'],
        ['見おろす', 'みおろす', 'Nhìn xuống phía dưới từ trên cao', 'Cặp phương hướng: 見上げる (ngước nhìn lên) ↔ 見下ろす (nhìn xuống).'],
      ],
      'Gặp ý "vui/đẹp/tệ/buồn không bút mực nào tả xiết": đổi tính từ thành danh từ thêm さ + といったらない (美しさといったらない, 嬉しさといったらない)!',
    ),
    i3(
      'Việc thiếu ngủ liên tục rồi vẫn lái xe đường dài ban đêm thực sự là hành động nguy hiểm tột cùng không chỉ cho bản thân mà cho cả xã hội.',
      'Cảnh báo an toàn nghiêm khắc',
      '危険 極まりない',
      [
        ['nguy hiểm tột cùng', '危険極まりない', 'きけんきわまりない'],
        ['đường dài ban đêm', '深夜の長距離運転', 'しんやのちょうきょりうんてん'],
      ],
      [
        ['睡眠不足[すいみんぶそく]のまま深夜[しんや]の長距離[ちょうきょり]ドライブを強行[きょうこう]するのは、社会[しゃかい]全体[ぜんたい]にとって危険極[きけんきわ]まりない行為[こうい]です。', 'Dùng chính xác tính từ な 危険 trước 極まりない'],
        ['居眠[いねむ]りのリスクを抱[かか]えながらハンドルを握[にぎ]るなど、無謀極[むぼうきわ]まりありません。', 'Văn phong xã luận mạnh với 無謀極まりない (liều lĩnh tột độ)'],
      ],
      ['リスク', '危険極まりない'],
      [
        ['強行する', 'きょうこうする', 'Cố đấm ăn xôi ép làm cho bằng được bất chấp rủi ro', 'Từ vựng báo chí N1 xuất sắc!'],
        ['ハンドルを握る', 'はんどるをにぎる', 'Cầm vô lăng lái xe', 'Thành ngữ nói thay cho 運転する rất tự nhiên!'],
      ],
      'Thành ngữ giao thông hay gặp ở N1: ハンドルを握る (cầm lái), アクセルを踏む (đạp ga), ブレーキをかける (hãm phanh).',
    ),
    i3(
      'Bức tranh này toát lên vẻ thanh bình đến mức chỉ ngắm nhìn thôi cũng đủ thấy tâm hồn nhẹ nhõm lạ thường.',
      'Cảm nhận nghệ thuật N1',
      '〜ばかりだ / 〜といったらない',
      [
        ['thanh bình', '穏やかさ / 安らぎ', 'おだやかさ / やすらぎ'],
        ['nhẹ nhõm', '心が洗われる / 癒される', 'こころがあらわれる / いやされる'],
      ],
      [
        ['この絵[え]が醸[かも]し出[だ]す穏[おだ]やかさといったらなく、眺[なが]めているだけで心[こころ]がスーッと癒[いや]されます。', 'Dùng 癒される (được chữa lành nhẹ nhõm) kết hợp といったらない!'],
        ['絵[え]の中[なか]の静[しず]けさといったら、見[み]る人[ひと]の心[こころ]を優[やさ]しくほぐしてくれるようです。', 'Cảm thụ sâu sắc văn học'],
      ],
      ['絵', 'といったら'],
      [
        ['醸し出す', 'かもしだす', 'Toát lên lan tỏa bầu không khí, nét đẹp nghệ thuật', 'Từ N1 kinh điển (bắt nguồn từ ủ lên men rượu)!'],
        ['癒される', 'いやされる', 'Tâm hồn được xoa dịu chữa lành mệt mỏi', 'Từ tâm lý phổ biến khắp nước Nhật (癒し系 = phong cách dịu êm chữa lành)!'],
      ],
      'Từ khóa lifestyle số 1 của văn hóa Nhật hiện đại: 癒される (được thư giãn chữa lành) và 癒し (liệu pháp tinh thần nhẹ nhàng).',
    ),
    i3(
      'Khung cảnh thiên nhiên hùng vĩ kết hợp với tiếng suối róc rách trong thung lũng mang lại cảm giác choáng ngợp đến mức chẳng thốt nổi thành lời.',
      'Ký sự du lịch cao cấp N1',
      '〜極まりない / 言葉に できない ほどだ',
      [
        ['hùng vĩ', '雄大だ / 壮大だ', 'ゆうだいだ / そうだいだ'],
        ['choáng ngợp', '圧倒される', 'あっとうされる'],
      ],
      [
        ['谷[たに]に響[ひび]く清流[せいりゅう]の音[おと]と雄大[ゆうだい]な自然[しぜん]の美[うつく]しさといったら、言葉[ことば]を失[うしな]うほど圧倒[あっとう]されるものでした。', 'Sắc nét từ vựng thiên nhiên và cảm thán đỉnh cao'],
        ['壮大[そうだい]な渓谷[けいこく]が織[お]りなす絶景[ぜっけい]の素晴[すば]らしさといったらなく、ただ見[み]とれるばかりでした。', 'Động từ 織りなす (dệt nên bức tranh) + 見とれる (ngẩn ngơ ngắm nhìn)!'],
      ],
      ['自然', 'といったら', '圧倒'],
      [
        ['圧倒される', 'あっとうされる', 'Bị choáng ngợp trước tầm vóc sức mạnh/vẻ đẹp', 'Thể bị động N1 cực hay!'],
        ['見とれる', 'みとれる', 'Mê mẩn nhìn không chớp mắt', 'Cặp đồng cấu trúc: 見とれる (nhìn ngẩn ngơ) và 聞きほれる (lắng tai nghe say mê)!'],
      ],
      'Hai động từ say mê đắm đuối N1: 見とれる (ngẩn ngơ nhìn cảnh đẹp) ↔ 聞きほれる (say sưa nghe tiếng nhạc hay).',
    ),
    i3(
      'Hành vi lợi dụng lòng tốt và sự thiếu hiểu biết của người lớn tuổi để bán hàng giả thực sự đáng khinh bỉ tột cùng.',
      'Bình luận phê phán xã hội N1',
      '〜極まりない / 言語道断だ',
      [
        ['lợi dụng', 'つけ込む / 利用する', 'つけこむ / りようする'],
        ['hàng giả', '偽物 / 粗悪品', 'にせもの / そあくひん'],
      ],
      [
        ['お年寄[としよ]りの優[やさ]しさや情報不足[じょうほうぶそく]につけ込[こ]んで偽物[にせもの]を売[う]りつける行為[こうい]は、卑劣極[ひれつきわ]まりありません。', 'Kết hợp sắc sảo: つけ込む (lợi dụng kẽ hở) + 売りつける (ép bán đổ cho) + 極まりない!'],
        ['高齢者[こうれいしゃ]の善意[ぜんい]を悪用[あくよう]するなど、許[ゆる]しがたい愚[ぐ]の極[きわ]みだと言[い]えます。', 'Dùng thành ngữ 愚の極み / 悪用'],
      ],
      ['お年寄り', '偽物', '極まりありません'],
      [
        ['つけ込む', 'つけこむ', 'Lợi dụng kẽ hở điểm yếu của ai đó', 'Đi trợ từ に: 弱みにつけ込む (lợi dụng điểm yếu để chèn ép/lừa đảo)!'],
        ['売りつける', 'うりつける', 'Cố tình bán tống bán tháo hàng rởm cho ai', 'Hậu tố 〜つける (ép buộc tác động thẳng).'],
      ],
      'Cụm N1 đắt giá khi phân tích tâm lý tội phạm/lừa đảo: 人の弱みにつけ込む (lợi dụng điểm yếu/nỗi cô đơn của người khác).',
    ),
    i3(
      'Được sống và làm việc đúng với đam mê mình theo đuổi suốt mười năm qua quả thực là niềm hạnh phúc trọn vẹn nhất đời người.',
      'Lời tâm sự thành tựu N1',
      '〜に 勝る 喜びは ない / 幸せの 極みだ',
      [
        ['đam mê', '情熱 / 夢', 'じょうねつ / ゆめ'],
          ['Lịch sử đã bước sang trang mới', '歴史的な転換点', 'れきしてきなてんかんてん'],
        ],
        [
          ['数十年来[すうじゅうねんらい]の論争[ろんそう]を経[へ]てついに合意[ごうい]に達[たっ]したこの条約[じょうやく]は、歴史[れきし]の転換点[てんかんてん]として長[なが]く記録[きろく]されるだろう。', 'Văn phong tin tức quốc tế N1 chuẩn mực'],
          ['長[なが]い対立[たいりつ]に終止符[しゅうしふ]を打[う]った今回[こんかい]の決定[けってい]は、まさに時代[じだい]の節目[ふしめ]と言[い]える。', 'Dùng thành ngữ 終止符を打つ (chấm dứt dứt điểm)'],
        ],
        ['歴史', '転換点', '合意'],
        [
          ['終止符を打つ', 'しゅうしふをうつ', 'Đặt dấu chấm hết cho chuỗi dài xung đột / lịch sử', 'Thành ngữ báo chí N1 xuất sắc.'],
          ['転換点', 'てんかんてん', 'Bước ngoặt chuyển đổi lịch sử', 'Danh từ Hán tự cấp cao N1.'],
        ],
        'Khép lại câu chuẩn mực tin tức quốc tế N1.',
      ),
    ],
  'luyen-dich-n1-05-van-de-nhan-manh': [
    i3(
      'Xung quanh dự luật mới về quyền riêng tư dữ liệu cá nhân, ý kiến giữa các chuyên gia công nghệ và giới lập pháp vẫn còn đối lập sâu sắc.',
      'Tin tức thời sự lập pháp',
      '〜を めぐって',
      [
        ['quyền riêng tư', 'プライバシー保護', 'ぷらいばしーほご'],
        ['đối lập sâu sắc', '真っ向から対立する', 'まっこうからたいりつする'],
      ],
      [
        ['プライバシー保護[ほご]の新法案[しんほうあん]をめぐって、テクノロジー専門家[せんもんか]と立法府[りっぽうふ]の間[あいだ]で意見[いけん]が真[ま]っ向[こう]から対立[たいりつ]している。', 'Chuẩn N1: をめぐって + 真っ向から対立する'],
        ['個人情報[こじんじょうほう]の規制[きせい]強化[きょうか]をめぐり、産業界[さんぎょうかい]と行政[ぎょうせい]の議論[ぎろん]は平行線[へいこうせん]をたどっている。', 'Dùng thành ngữ 平行線をたどる (hai luồng ý kiến song song khó gặp nhau)'],
      ],
      ['プライバシー', 'テクノロジー', 'をめぐって'],
      [
        ['真っ向から対立', 'まっこうからたいりつ', 'Đối đầu trực diện gay gắt', 'Cụm từ chuyên dụng trong tin tức chính trị N1.'],
        ['平行線をたどる', 'へいこうせんをたどる', 'Đàm phán bế tắc không nhượng bộ', 'Thành ngữ đàm phán rất hay xuất hiện trong Đọc hiểu N1!'],
      ],
      'Nhớ cặp をめぐって (xung quanh trung tâm tranh cãi) đi với 議論 (tranh luận) / 対立 (đối lập).',
    ),
    i3(
      'Hầu hết các phòng ban đều đã hoàn thành báo cáo đúng hạn, riêng bộ phận truyền thông thì thậm chí còn chưa bắt tay vào thu thập số liệu.',
      'Báo cáo tiến độ nội bộ',
      '〜に 至っては',
      [
        ['bộ phận truyền thông', '広報部門', 'こうほうぶもん'],
        ['bắt tay vào', '着手する', 'ちゃくしゅする'],
      ],
      [
        ['他[ほか]の部署[ぶしょ]がほぼ期限通[きげんどお]りに報告書[ほうこくしょ]を出[だ]し終[お]えたのに、広報部門[こうほうぶもん]に至[いた]ってはまだデータ収集[しゅうしゅう]にすら着手[ちゃくしゅ]していない。', 'Nhấn mạnh trường hợp cực đoan bằng に至っては + にすら!'],
        ['各[かく]チームが進捗[しんちょく]を報告[ほうこく]する中[なか]、メディア戦略班[せんりゃくはん]に至[いた]っては前提調査[ぜんていちょうさ]さえ手[て]つかずの状態[じょうたい]だ。', 'Dùng 手つかず (còn nguyên chưa đụng tay vào)'],
      ],
      ['データ', 'メディア', 'に至っては'],
      [
        ['〜に至っては', '〜にいたっては', 'Còn riêng đến trường hợp X thì (càng tệ/càng bất ngờ hơn nữa)', 'Nêu bật trường hợp ngoại lệ cực đoan nhất!'],
        ['着手する', 'ちゃくしゅする', 'Bắt tay khởi động vào việc', 'Từ Hán Việt đồng âm: Trứ thủ!'],
      ],
      'Lưu ý sắc thái hay dùng để phê bình/ngạc nhiên mạnh của Nに至っては!',
    ),
    i3(
      'Với tư cách là người đại diện cho toàn thể nhân viên, tôi xin phép gửi thông báo chính thức về lộ trình cải cách chế độ làm việc linh hoạt.',
      'Phát biểu trang trọng của lãnh đạo',
      '代表を もって / 立場を もって',
      [
        ['làm việc linh hoạt', 'フレックスタイム制', 'ふれっくすたいむせい'],
        ['thông báo chính thức', '正式に発表する', 'せいしきにはっぴょうする'],
      ],
      [
        ['全社員[ぜんしゃいん]を代表[だいひょう]いたしまして、本日[ほんじつ]をもってフレックスタイム制[せい]を軸[じく]とした新[あたら]しい勤務体系[きんむたいけい]の改革[かいかく]を正式[せいしき]に発表[はっぴょう]いたします。', 'Dùng 本日をもって (tính từ mốc hôm nay) + trang trọng tuyệt đối!'],
        ['経営陣[けいえいじん]の総意[そうい]をもって、柔軟[じゅうなん]なリモートワーク導入[どうにゅう]プログラムの実施[じっし]をここにお知[し]らせいたします。', 'Trang nghiêm văn phong công bố N1'],
      ],
      ['フレックスタイム', 'をもって', '改革'],
      [
        ['本日をもって', 'ほんじつをもって', 'Kể từ ngày hôm nay chính thức có hiệu lực', 'Cụm từ vàng trong thông cáo báo chí & quyết định nhân sự Nhật!'],
        ['リモートワーク', 'りもーとわーく', 'Làm việc từ xa (Remote work)', 'Katakana phổ biến trong mọi doanh nghiệp Nhật hiện đại.'],
      ],
      'Mẫu N をもって diễn tả phương thức trang trọng hoặc mốc thời gian hiệu lực dứt khoát!',
    ),
    i3(
      'Xét trên tổng thể đóng góp suốt hai thập kỷ qua, vị cố vấn ấy xứng đáng nhận được sự tri ân cao nhất từ hội đồng quản trị.',
      'Lễ vinh danh nhân sự cấp cao',
      '功績に 鑑みて / 功績を もって',
      [
        ['hai thập kỷ', '二十年', 'にじゅうねん'],
        ['hội đồng quản trị', '取締役会', 'とりしまりやくかい'],
      ],
      [
        ['過去二十年間[かこにじゅうねんかん]にわたる多大[ただい]な功績[こうせき]に鑑[かんが]み、同顧問[どうこもん]には取締役会[とりしまりやくかい]から最高位[さいこうい]の敬意[けいい]と感謝[かんしゃ]が贈[おく]られるべきである。', 'Mở bài vinh danh bằng Nに鑑み (xét trên căn cứ thực tiễn)!'],
        ['長年[ながねん]の尽力[じんりょく]を思[おも]えば、経営会議[けいえいかいぎ]がその名誉[めいよ]を称[たた]えて表彰[ひょうしょう]するのは当然[とうぜん]の計[はか]らいだ。', 'Chuẩn văn phong khen thưởng'],
      ],
      ['取締役会', 'に鑑み', '功績'],
      [
        ['〜に鑑み（て）', '〜にかんがみ（て）', 'Xét trên / soi chiếu vào tình hình thực tế hoặc tiền lệ', 'Từ Hán N1 đọc khá đặc biệt: 鑑みる (かんがみる)!'],
        ['多大（な）', 'ただい（な）', 'To lớn dồi dào (công lao, ảnh hưởng)', 'Collocation gắn chặt với 功績 / 貢献 / ご協力!'],
      ],
      'Đọc kỹ Kanji 鑑みる (かんがみる) — chữ 鑑 (giám) rất hay bị hỏi trong đề thi từ vựng JLPT N1!',
    ),
    i3(
      'Vấn đề nằm ở chỗ không phải thiếu nguồn vốn đầu tư, mà là thiếu tầm nhìn dài hạn để biến công nghệ nghiên cứu thành sản phẩm thương mại.',
      'Phân tích chiến lược R&D',
      '〜に あるのでは なく 〜に ある',
      [
        ['nghiên cứu phát triển', '研究開発', 'けんきゅうかいはつ'],
        ['thương mại hóa', '事業化 / 製品化', 'じぎょうか / せいひんか'],
      ],
      [
        ['本質的[ほんしつてき]な課題[かだい]は資金[しきん]の不足[ふそく]にあるのではなく、研究開発[けんきゅうかいはつ]を実用[じつよう]ビジネスへ結[むす]びつける長期的[ちょうきてき]ビジョンが欠如[けつじょ]している点[てん]にある。', 'Lập luận sắc bén phản biện: ～にあるのではなく、～にある!'],
        ['問題[もんだい]の所在[しょざい]は予算規模[よさんきぼ]ではなく、基礎技術[きそぎじゅつ]を商業[しょうぎょう]ベースに乗[の]せる戦略眼[せんりゃくがん]の乏[とぼ]しさにこそ存[そん]する。', 'Nâng cấp từ vựng: 商業ベースに乗せる (thương mại hóa)'],
      ],
      ['ビジネス', 'ビジョン', '欠如'],
      [
        ['商業ベース', 'しょうぎょうべーす', 'Quy mô vận hành mang lại lợi nhuận thương mại thực tế', 'Thuật ngữ kinh doanh báo Nikkei hay dùng!'],
        ['欠如', 'けつじょ', 'Sự thiếu hụt vắng bóng', 'Từ trang trọng hơn 不足 khi nói về phẩm chất/tầm nhìn.'],
      ],
      'Câu cấu trúc đối lập 〜にあるのではなく〜にある giúp bài viết lập luận N1 cực kỳ có trọng lượng.',
    ),
    i3(
      'Dù bản thân dự án khởi nghiệp mới có tiềm năng đến mấy đi nữa, nếu thiếu kỷ luật tài chính ngay từ đầu thì rất dễ sụp đổ.',
      'Cảnh báo tài chính Startup',
      'いかに 〜と いえども / 〜を 欠いては',
      [
        ['dự án khởi nghiệp', 'スタートアップ事業', 'すたーとあっぷじぎょう'],
        ['kỷ luật tài chính', '財務規律', 'ざいむきりつ'],
      ],
      [
        ['新規[しんき]のスタートアップ事業[じぎょう]がいかに有望[ゆうぼう]であるとはいえ、初期段階[しょきだんかい]から財務規律[ざいむきりつ]を欠[か]いては容易[ようい]に破綻[はたん]を招[まね]きかねない。', 'Ghép cặp いかに〜とはいえ + を欠いては + かねない!'],
        ['どれほど成長性[せいちょうせい]の高[たか]いプロジェクトといえども、資金管理[しきんかんり]の甘[あま]さが続[つづ]けばたちまち行き詰[いきづ]まるものだ。', 'Cảnh báo rủi ro sắc sảo'],
      ],
      ['スタートアップ', 'プロジェクト', '破綻'],
      [
        ['破綻する', 'はたんする', 'Phá sản, sụp đổ hoàn toàn về tài chính/quan hệ', 'Từ N1 đọc はたん (chú ý dễ nhầm thanh điệu)!'],
        ['財務規律', 'ざいむきりつ', 'Kỷ luật kiểm soát dòng tiền & ngân sách', 'Thuật ngữ quản trị tài chính chuẩn mực.'],
      ],
      'Mẹo học N1: 兼ねない (かねない = có nguy cơ xảy ra điều xấu) cực hợp sau giả định sai lầm!',
    ),
    i3(
      'Bức thư thông báo hợp nhất doanh nghiệp này chỉ có hiệu lực pháp lý khi có chữ ký xác nhận của đại diện cả hai phía.',
      'Điều khoản hợp đồng M&A',
      '〜を もって はじめて / 〜に 限る',
      [
        ['hợp nhất doanh nghiệp', '経営統合', 'けいえいとうごう'],
        ['chữ ký xác nhận', '署名捺印 / サイン', 'しょめいなついん / さいん'],
      ],
      [
        ['本件[ほんけん]の経営統合[けいえいとうごう]に関[かん]する覚書[おぼえがき]は、双方[そうほう]の代表者[だいひょうしゃ]による正式[せいしき]なサインをもってはじめて法的[ほうてき]な効力[こうりょく]を有[ゆう]する。', 'Dùng 〜をもってはじめて (chỉ khi có X mới thực sự...) chuẩn luật pháp!'],
        ['この合併[がっぺい]契約[けいやく]は、両社[りょうしゃ]の代表印[だいひょういん]が揃[そろ]うことによってのみ有効[ゆうこう]とみなされる。', 'Rành mạch chuẩn văn bản hợp đồng'],
      ],
      ['サイン', 'をもって', '効力'],
      [
        ['覚書', 'おぼえがき', 'Biên bản ghi nhớ MOU giữa các doanh nghiệp', 'Đọc là おぼえがき chứ không phải âm On!'],
        ['〜をもってはじめて', '〜をもってはじめて', 'Phải đạt đến điều kiện X này mới thực sự phát sinh hiệu lực Y', 'Mẫu câu điều kiện kiên quyết bậc cao!'],
      ],
      'Lưu ý đọc đúng Kanji 覚書 (おぼえがき = biên bản ghi nhớ) khi làm hợp đồng Nhật Bản!',
    ),
    i3(
      'Không riêng gì ngành công nghiệp ô tô, làn sóng chuyển đổi xanh đang lan tỏa mạnh mẽ sang toàn bộ lĩnh vực vận tải biển quốc tế.',
      'Phân tích xu hướng kinh tế toàn cầu',
      '〜に とどまらず / 〜を 巡る 動向',
      [
        ['chuyển đổi xanh', 'グリーンシフト / 脱炭素化', 'ぐりーんしふと / だつたんそか'],
        ['vận tải biển', '海運業界', 'かいうんぎょうかい'],
      ],
      [
        ['自動車産業[じどうしゃさんぎょう]にとどまらず、脱炭素化[だつたんそか]をめぐるグリーントランスフォーメーションの波[なみ]は国際海運[こくさいかいうん]の全領域[ぜんりょういき]へと波及[はきゅう]している。', 'Từ khóa thực tế tại Nhật: 脱炭素化 (giảm phát thải carbon) & 波及 (lan tỏa)!'],
        ['製造業[せいぞうぎょう]のみならず、グローバル物流[ぶつりゅう]の現場[げんば]全体[ぜんたい]で環境負荷[かんきょうふか]を減[へ]らす動[うご]きが加速[かそく]している。', 'Cân đối thanh thoát hơn nhưng vẫn giữ tầm N1'],
      ],
      ['グローバル', 'にとどまらず', '波及'],
      [
        ['脱炭素化', 'だつたんそか', 'Xu hướng phi carbon hóa (Decarbonization)', 'Từ vựng thời sự báo chí Nhật cực nóng vài năm gần đây!'],
        ['波及する', 'はきゅうする', 'Lan truyền ảnh hưởng dây chuyền (như sóng gợn nước)', 'Động từ Hán tự N1 cực giàu hình ảnh.'],
      ],
      'Mở rộng vốn từ kinh tế: 波及効果 (hiệu ứng lan tỏa)!',
    ),
  ],
  'luyen-dich-n1-06-cam-doan-quyet-doan': [
    i3(
      'Người nắm giữ dữ liệu nhạy cảm của bệnh nhân tuyệt đối không được phép tiết lộ bất kỳ chi tiết nào ra bên ngoài vì mục đích cá nhân.',
      'Quy tắc bảo mật y tế nghiêm ngặt',
      '〜べからず / 〜て は ならない',
      [
        ['dữ liệu nhạy cảm', '機密データ / 診療情報', 'きみつでーた / しんりょうじょうほう'],
        ['tiết lộ', '漏洩する / 漏らす', 'ろうえいする / もらす'],
      ],
      [
        ['患者[かんじゃ]の機密[きみつ]データを預[あず]かる者[もの]は、いかなる私的[してき]目的[もくてき]であっても決[けっ]して外部[がいぶ]に漏洩[ろうえい]すべからず。', 'Sắc lệnh cấm đoán tuyệt đối 〜すべからず (với する chú ý chia すべからず / するべからず)!'],
        ['医療従事者[いりょうじゅうじしゃ]として、預[あず]かったカルテ情報[じょうほう]を私情[しじょう]で第三者[だいさんしゃ]へ開示[かいじ]してはならない。', 'Dùng カルテ (hồ sơ bệnh án - gốc tiếng Đức chuẩn Nhật)!'],
      ],
      ['データ', 'カルテ', '漏洩'],
      [
        ['〜べからず', '〜べからず', 'Tuyệt đối nghiêm cấm không được làm (quy tắc / biển cấm)', 'Với する thường viết するべからず hoặc cổ điển すべからず!'],
        ['カルテ', 'かるて', 'Hồ sơ bệnh án y khoa (tiếng Nhật dùng phổ biến từ Đức Karte)', 'Từ Katakana kinh điển trong bệnh viện Nhật Bản.'],
      ],
      'Nhớ chia đặc biệt: する ＋ べからず = するべからず hoặc すべからず!',
    ),
    i3(
      'Hành vi cố tình bóp méo kết quả kiểm thử để kịp ngày ra mắt sản phẩm là điều không thể tha thứ đối với một kỹ sư chuyên nghiệp.',
      'Đạo đức nghề nghiệp kỹ sư',
      '〜まじき 行為だ',
      [
        ['kết quả kiểm thử', 'テスト結果', 'てすとけっか'],
        ['bóp méo / ngụy tạo', '改ざんする / ねつ造する', 'かいざんする / ねつぞうする'],
      ],
      [
        ['公開日[こうかいび]に間[ま]に合[あ]わせるためテスト結果[けっか]を意図的[いとてき]に改[かい]ざんするなど、プロの技術者[ぎじゅつしゃ]としてあるまじき行為[こうい]だ。', 'Dùng mẫu chuẩn N1 kinh điển: プロとしてあるまじき行為!'],
        ['品質[ひんしつ]データを偽[いつわ]って出荷[しゅっか]に踏[ふ]み切[き]ることは、専門家[せんもんか]の誇[ほこ]りに背[そむ]く許[ゆる]されざる過[あやま]ちである。', 'Lên án mạnh mẽ bằng 許されざる過ち'],
      ],
      ['テスト', 'プロ', 'あるまじき'],
      [
        ['〜まじき（＋Danh từ）', '〜まじき', 'Không thể chấp nhận được đối với tư cách / cương vị (chỉ dùng bổ nghĩa danh từ)', 'Cặp cố định huyền thoại: 教師としてあるまじき行為, 医師にあるまじき発言!'],
        ['改ざん', 'かいざん', 'Sửa đổi giả mạo số liệu trái phép', 'Từ pháp lý thường xuất hiện ở tin tức doanh nghiệp.'],
      ],
      'Lưu ý ngữ pháp: 〜まじき chỉ đứng ngay trước danh từ (あるまじき発言 / あるまじき行為)!',
    ),
    i3(
      'Việc anh ta tức giận trước lời nhận xét thiếu tôn trọng ấy suy cho cùng cũng chẳng có gì đáng ngạc nhiên cả.',
      'Bình luận tâm lý tự nhiên',
      '〜に あたらない / 驚くに あたらない',
      [
        ['thiếu tôn trọng', '無礼な / 失礼な', 'ぶれいな / しつれいな'],
        ['đáng ngạc nhiên', '驚くにあたる', 'おどろくにあたる'],
      ],
      [
        ['敬意[けいい]を欠[か]いた批判[ひはん]を受[う]けて彼[かれ]が激怒[げきど]したのも、事情[じじょう]を考[かんが]えれば別段[べつだん]驚[おどろ]くにはあたらない。', 'Thành ngữ N1: 驚くにはあたらない (chẳng việc gì phải ngạc nhiên cả)!'],
        ['あれほど礼儀[れいぎ]に反[はん]する一言[ひとこと]を浴[あ]びせられれば、誰[だれ]だって腹[はら]を立[た]てるに決[き]まっている。', 'Diễn đạt bình dân tương đương'],
      ],
      ['批判', '驚くにあたらない', '敬意'],
      [
        ['〜にあたらない', '〜にあたらない', 'Chẳng đáng để (ngạc nhiên, ca ngợi, phê phán)', 'Chỉ kết hợp với nhóm từ ngắn hạn định: 驚く, 賞賛する, 非難する, 怪しむ!'],
        ['無礼', 'ぶれい', 'Thô lỗ vô lễ', 'Đọc âm Go-on là ぶれい (không phải むれい)!'],
      ],
      'Mẹo thi JLPT N1: V từ điển + にあたらない (Không đáng để...) luôn đi kèm động từ đánh giá cảm xúc!',
    ),
    i3(
      'Dù luật quy định không bắt buộc hoàn toàn, nhưng vì an toàn của cộng đồng mạng chúng ta không thể làm ngơ trước nội dung độc hại.',
      'Chính sách cộng đồng ứng dụng',
      '〜を 黙認する わけには いかない',
      [
        ['cộng đồng mạng', 'オンラインコミュニティ', 'おんらいんこみゅにてぃ'],
        ['nội dung độc hại', '有害コンテンツ', 'ゆうがいこんてんつ'],
      ],
      [
        ['法的[ほうてき]義務[ぎむ]がないとはいえ、オンラインコミュニティの安全[あんぜん]を守[まも]るため有害[ゆうがい]コンテンツを黙認[もくにん]するわけにはいかず、通報[つうほう]機能[きのう]を実装[じっそう]した。', 'Áp dụng ngữ pháp N1 thẳng vào quy chuẩn App Store (UGC moderation)!'],
        ['不適切[ふてきせつ]な投稿[とうこう]を見過[みす]ごすことは許[ゆる]されず、プラットフォーム側[がわ]にも迅速[じんそく]な監視[かんし]体制[たいせい]が求[もと]められる。', 'Văn phong quản trị nền tảng số'],
      ],
      ['コミュニティ', 'コンテンツ', '黙認'],
      [
        ['黙認する', 'もくにんする', 'Làm ngơ coi như đồng ý ngầm', 'Rất đắt khi viết về chính sách kiểm duyệt.'],
        ['プラットフォーム', 'ぷらっとふぉーむ', 'Nền tảng vận hành dịch vụ (Platform)', 'Katakana thiết yếu cho đề tài công nghệ N1.'],
      ],
      'Nhớ cặp đối lập: 黙認 (làm ngơ) ↔ 是正 (chấn chỉnh sửa sai)!',
    ),
    i3(
      'Tài liệu nội bộ tuyệt mật này chỉ dành riêng cho ban điều hành dự án; tuyệt đối không được sao chép hay chụp ảnh màn hình.',
      'Cảnh báo rò rỉ thông tin',
      '撮影[さつえい]・複製[ふくせい] 禁止[きんし] / 〜べからず',
      [
        ['tuyệt mật', '社外秘 / 極秘', 'しゃがいひ / ごくひ'],
        ['chụp ảnh màn hình', 'スクリーンショット', 'すくりーんしょっと'],
      ],
      [
        ['この極秘[ごくひ]資料[しりょう]はプロジェクト役員[やくいん]のみ閲覧[えつらん]可[か]であり、スクリーンショットによる記録[きろく]や複製[ふくせい]は一切[いっさい]行[おこな]うべからず。', 'Sắc lệnh bảo mật dùng べからず cực uy quyền!'],
        ['重要[じゅうよう]な社内文書[しゃないぶんしょ]につき、無断[むだん]でのコピーおよび外部[がいぶ]への持ち出[もちだ]しを固[かた]く禁[きん]じる。', 'Biển cảnh báo văn phòng Nhật'],
      ],
      ['スクリーンショット', 'コピー', 'べからず'],
      [
        ['社外秘 / 極秘', 'しゃがいひ / ごくひ', 'Tài liệu nội bộ không đưa ra ngoài / Tuyệt mật', 'Thường đóng dấu đỏ trên đầu văn bản công ty Nhật!'],
        ['無断で', 'むだんで', 'Tự ý không xin phép trước', 'Rất hay đi với コピー / 転載 (sao chép trái phép).'],
      ],
      'Nhìn thấy chữ 社外秘 màu đỏ trên slide công ty Nhật: tuyệt đối không chụp hình gửi ra ngoài!',
    ),
    i3(
      'Trước khi chỉ trích gay gắt sai lầm của người mới, người quản lý nên tự nhìn lại xem mình đã hướng dẫn quy trình đầy đủ hay chưa.',
      'Triết lý quản lý con người',
      '〜にあたって / 責めるに あたらない',
      [
        ['sai lầm của người mới', '新人のミス', 'しんじんのみす'],
        ['hướng dẫn quy trình', 'マニュアルを指導する', 'まにゅあるをしどうする'],
      ],
      [
        ['新人[しんじん]のミスを厳[きび]しく責[せ]める前[まえ]に、指導者[しどうしゃ]側[がわ]がマニュアルや教育[きょういく]体制[たいせい]を整[ととの]えていたかを省[かえり]みるべきであり、本人[ほんにん]だけを一方的[いっぽうてき]に咎[とが]めるにはあたらない。', 'Độ sâu từ vựng N1: 省みる (tự soi xét lại mình) + 咎めるにはあたらない!'],
        ['部下[ぶか]の失敗[しっぱい]を責[せ]めたてるだけでは解決[かいけつ]にならず、まず教育[きょういく]プロセスに不備[ふび]がなかったか見直[みなお]す必要[ひつよう]がある。', 'Góc nhìn quản trị đội nhóm'],
      ],
      ['ミス', 'マニュアル', 'にはあたらない'],
      [
        ['省みる', 'かえりみる', 'Tự kiểm điểm nhìn nhận lại bản thân quá khứ', 'Phân biệt với 顧みる (ngoái nhìn lại / chăm lo cho).'],
        ['不備', 'ふび', 'Sự thiếu sót chưa hoàn chỉnh trong quy trình/hồ sơ', 'Từ dùng hàng ngày ở công sở Nhật: 書類の不備!'],
      ],
      'Hai chữ đọc giống nhau かえりみる: 省みる (tự kiểm điểm bản thân) vs 顧みる (nhìn lại quá khứ/đoái hoài)!',
    ),
    i3(
      'Việc tung tin giả hòng thao túng tâm lý thị trường chứng khoán không chỉ vô đạo đức mà còn là tội danh không thể dung thứ trước pháp luật.',
      'Bài báo phân tích tài chính',
      '〜に 他ならない / 〜まじき',
      [
        ['tin giả', 'フェイクニュース / 虚偽情報', 'ふぇいくにゅーす / きょぎじょうほう'],
        ['thị trường chứng khoán', '株式市場', 'かぶしきしじょう'],
      ],
      [
        ['株式市場[かぶしきしじょう]を混乱[こんらん]させる目的[もくてき]でフェイクニュースを流[なが]す行為[こうい]は、経済社会[けいざいしゃかい]の信頼[しんらい]を根底[こんてい]から揺[ゆ]るがす許[ゆる]すまじき犯罪[はんざい]にほかならない。', 'Ghép cặp N1 uy lực: 許すまじき (không thể dung thứ) + にほかならない!'],
        ['虚偽[きょぎ]の情報[じょうほう]で投資家[とうしか]を欺[あざむ]くようなやり方[かた]は、法[ほう]の下[もと]で厳罰[げんばつ]に処[しょ]されるべき悪質[あくしつ]な行為[こうい]だ。', 'Dùng 厳罰に処する (trừng phạt nghiêm khắc)'],
      ],
      ['フェイクニュース', '株式市場', 'まじき'],
      [
        ['根底から揺るがす', 'こんていからゆるがす', 'Làm lung lay tận gốc rễ nền tảng', 'Cụm báo chí kinh điển N1!'],
        ['〜にほかならない', '〜にほかならない', 'Chính là... chứ không gì khác (khẳng định bản chất cốt lõi)', 'Hay kết cuối câu khẳng định luận điểm chính.'],
      ],
      'Cụm động từ N1 ấn tượng: 信用を根底から揺るがす (làm lung lay niềm tin tận gốc rễ)!',
    ),
    i3(
      'Với khối lượng nghiên cứu đồ sộ như vậy, thành công của giáo sư trong giải thưởng khoa học năm nay là kết quả hoàn toàn xứng đáng, không có gì phải bàn cãi.',
      'Tin văn hóa khoa học',
      '当然の 帰結[きけつ] / 疑う 余地も ない',
      [
        ['thành công / giải thưởng', 'ノーベル賞受賞 / 快挙', 'のーべるしょうじゅしょう / かいきょ'],
        ['không cần bàn cãi', '疑う余地がない', 'うたがうよちがない'],
      ],
      [
        ['これまでの膨大[ぼうだい]な研究成果[けんきゅうせいか]を思[おも]えば、教授[きょうじゅ]が今年[ことし]の国際科学賞[こくさいかがくしょう]を受賞[じゅしょう]したのは当然[とうぜん]の帰結[きけつ]であり、誰[だれ]も異論[いろん]を挟[はさ]む余地[よち]などない。', 'Từ vựng học thuật tuyệt đẹp: 膨大な (đồ sộ) + 当然の帰結 + 異論を挟む余地がない!'],
        ['長年[ながねん]にわたり研究[けんきゅう]を牽引[けんいん]してきた実績[じっせき]に照[て]らせば、栄誉[えいよ]ある受賞[じゅしょう]はまさしく必然[ひつぜん]の結果[けっか]と言[い]えよう。', 'Văn phong vinh danh tri thức'],
      ],
      ['教授', '帰結', '余地'],
      [
        ['異論を挟む余地がない', 'いろんをはさむよちがない', 'Không có kẽ hở nào để phản bác tranh cãi thêm', 'Thành ngữ tán dương tính thuyết phục tuyệt đối!'],
        ['膨大な', 'ぼうだいな', 'Khổng lồ đồ sộ (dữ liệu, chi phí, tài liệu)', 'Chú ý viết Hiragana của chữ Hán 膨 lớn (ぼうだい)!'],
      ],
      'Nhớ cặp quán dụng ngữ N1: 余地がある (vẫn còn dư địa) ↔ 余地がない (không còn đường nào chối cãi)!',
    ),
  ],
  'luyen-dich-n1-07-thoi-gian-bien-chuyen': [
    i3(
      'Từ sau khi chuyển sang sống ở thành phố biển yên bình này, nhịp sinh hoạt lẫn tâm trạng của tôi đã thay đổi tích cực hẳn lên.',
      'Bài viết tùy bút đời sống',
      '〜て から と いう もの',
      [
        ['nhịp sinh hoạt', '生活リズム / ライフスタイル', 'せいかつりずむ / らいふすたいる'],
        ['biến đổi tích cực', '好転する', 'こうてんする'],
      ],
      [
        ['静[しず]かな海辺[うみべ]の街[まち]へ移住[いじゅう]してきてからというもの、毎日[まいにち]のライフスタイルも心[こころ]の余裕[よゆう]も見違[みちが]えるほど好転[こうてん]した。', 'Dùng 〜てからというもの nhấn mạnh bước ngoặt kéo dài liên tục!'],
        ['地方[ちほう]に生活拠点[せいかつきょてん]を移[うつ]して以来[いらい]、それまで抱[かか]えていた慢性[まんせい]的[てき]なストレスが嘘[うそ]のように消[き]え去[さ]った。', 'Văn phong tự sự tinh tế'],
      ],
      ['ライフスタイル', 'ストレス', 'てからというもの'],
      [
        ['〜てからというもの', '〜てからというもの', 'Kể từ bước ngoặt ấy trở đi thì một trạng thái mới hoàn toàn duy trì liên tục', 'Không dùng cho sự việc mới xảy ra vài tiếng trước mà dùng cho quãng thời gian thay đổi hẳn!'],
        ['見違えるほど', 'みちがえるほど', 'Khác hẳn đến mức không nhận ra luôn (thay đổi ngoạn mục)', 'Thành ngữ mô tả sự lột xác!'],
      ],
      'Điểm phân biệt: 〜てから (trước sau) vs 〜てからというもの (cả quãng đời sau mốc đó rẽ sang trang mới hoàn toàn)!',
    ),
    i3(
      'Vừa bước chân xuống sân bay quê nhà sau năm năm du học, anh ấy đã bật khóc nức nở vì xúc động không kìm nổi.',
      'Khoảnh khắc hồi hương xúc động',
      '降り立つ なり',
      [
        ['sân bay quê nhà', '故郷の空港', 'こきょうのくうこう'],
        ['bật khóc', '涙が溢れ出す / 泣き崩れる', 'なみだがあふれだす / なきくずれる'],
      ],
      [
        ['五年[ごねん]ぶりの留学[りゅうがく]を終[お]えて故郷[こきょう]の空港[くうこう]へ降り立[おりた]つなり、彼[かれ]はこみ上[あ]げる感情[かんじょう]を抑[おさ]えきれずその場[ば]で涙[なみだ]を流[なが]した。', 'Dùng V từ điển + なり cho phản xạ tức thời ngay giây phút bước chân xuống!'],
        ['懐[なつ]かしい母国[ぼこく]の地[ち]を踏[ふ]んだ途端[とたん]、安心感[あんしんかん]からか彼[かれ]の瞳[ひとみ]から一筋[ひとすじ]の涙[なみだ]がこぼれ落[お]ちた。', 'Miêu tả giàu cảm xúc văn học'],
      ],
      ['空港', '留学', 'なり'],
      [
        ['V辞書形 + なり', '〜なり', 'Ngay vừa mới X xong lập tức làm Y tiếp theo (thường gây bất ngờ)', 'Chủ ngữ hai vế phải là CÙNG 1 người (khác với とたん có thể khác chủ ngữ)!'],
        ['抑えきれない', 'おさえきれない', 'Không tài nào kìm nén nổi đến cùng', 'Kết hợp 切れない với cảm xúc: 感動 / 怒り / 涙!'],
      ],
      'Quy tắc sắt của Vる+なり: chỉ dùng trong câu kể chuyện ngôi thứ 3 (chủ ngữ 2 vế giống nhau) và mang tính tức thì!',
    ),
    i3(
      'Quả thực công việc biên dịch tài liệu kỹ thuật vất vả đến mức cứ vừa mới chuẩn hóa xong thuật ngữ cũ là phiên bản phần mềm mới lại đẻ ra hàng loạt khái niệm mới.',
      'Thực tế ngành IT & Biên dịch',
      '〜そばから',
      [
        ['thuật ngữ kỹ thuật', '専門用語 / テクニカルターム', 'せんもんようご / てくにかるたーむ'],
        ['phiên bản mới', '最新バージョン', 'さいしんばーじょん'],
      ],
      [
        ['専門用語[せんもんようご]をようやく統一[とういつ]したそばから、ソフトの最新[さいしん]バージョンでまた新[あたら]しい概念[がいねん]が次々[つぎつぎ]に生[う]まれるのでいたちごっこだ。', 'Dùng chuẩn N1 〜そばから (vừa làm xong đã lại lộn xộn/mọc thêm cái mới)!'],
        ['せっかく翻訳[ほんやく]ガイドラインを整備[せいび]しても、片端[かたはし]から技術[ぎじゅつ]アップデートで書[か]き換[か]わってしまう。', 'Diễn đạt tự nhiên công việc Dev/Translator'],
      ],
      ['バージョン', 'ガイドライン', 'そばから'],
      [
        ['〜そばから', '〜そばから', 'Vừa mới làm xong X xong cái là Y (tiêu cực/trống rỗng) lại ập tới liên hồi', 'Kinh điển: 覚えるそばから忘れる (vừa học thuộc xong quên luôn), 掃除するそばから散らかす!'],
        ['いたちごっこ', 'いたちごっこ', 'Chạy đuổi vòng luẩn quẩn không hồi kết (mèo vờn chuột)', 'Thành ngữ cực hay miêu tả vòng lặp bất tận!'],
      ],
      'Thấy cảm giác "làm mãi chẳng xuể vì vừa xong đã lại hỏng/mới" → nhớ ngay 〜そばから!',
    ),
    i3(
      'Mỗi khi mùa hoa anh đào nở rộ khắp công viên, tôi lại bất giác nhớ về quãng thời gian sinh viên đầy ắp hoài bão thuở nào.',
      'Hồi ức thanh xuân Nhật Bản',
      '〜に つけて（は）',
      [
        ['hoa anh đào nở rộ', '桜が満開になる', 'さくらがまんかいになる'],
        ['hoài bão', '夢や希望 / 志', 'ゆめやきぼう / こころざし'],
      ],
      [
        ['公園[こうえん]の桜[さくら]が満開[まんかい]になるにつけて、大[おお]きな志[こころざし]を抱[いだ]いて夢中[むちゅう]で駆[か]け抜[ぬ]けた学生時代[がくせいじだい]の記憶[きおく]がふと蘇[よみがえ]る。', 'Nhẹ nhàng sâu lắng với 〜につけて + 蘇る (ký ức ùa về)!'],
        ['春風[はるかぜ]に舞[ま]う桜吹雪[さくらふぶき]を目[め]にするたび、若[わか]き日[ひ]の情熱[じょうねつ]を思[おも]い出[だ]さずにはいられない。', 'Thi vị với 桜吹雪 (cơn mưa cánh hoa anh đào)!'],
      ],
      ['桜', '学生時代', 'につけて'],
      [
        ['〜につけて', '〜につけて', 'Mỗi độ / mỗi dịp nhìn thấy hay nghe thấy X thì tự nhiên trỗi dậy cảm xúc Y', 'Kinh điển: 写真を見るにつけて, 季節が巡るにつけて!'],
        ['蘇る', 'よみがえる', 'Hồi sinh, ký ức bỗng ùa về sống động', 'Chữ Hán N1 cực đẹp cho văn viết: 蘇る!'],
      ],
      'Nhớ cặp động từ tinh tế cho hồi ức: 記憶が蘇る (ký ức ùa về) & 思いが込み上げる (cảm xúc dâng trào)!',
    ),
    i3(
      'Ngay tại khoảnh khắc tiếng còi kết thúc trận chung kết vang lên, toàn bộ khán đài sân vận động như vỡ òa trong niềm vui chiến thắng.',
      'Tường thuật thể thao gay cấn',
      '鳴る が 早いか / 鳴る や 否や',
      [
        ['tiếng còi kết thúc', '終了のホイッスル', 'しゅうりょうのほいっする'],
        ['vỡ òa niềm vui', '歓声に包まれる', 'かんせいにつつまれる'],
      ],
      [
        ['決勝戦[けっしょうせん]終了[しゅうりょう]のホイッスルが鳴[な]るが早[はや]いか、スタジアムの客席[きゃくせき]全体[ぜんたい]が割[わ]れんばかりの大歓声[だいかんせい]に包[つつ]まれた。', 'Tường thuật trực tiếp đỉnh cao: 〜が早いか + 割れんばかりの歓声!'],
        ['試合[しあい]のタイムアップが告[つ]げられるや否[いな]や、勝利[しょうり]を祝[いわ]うファンたちの歓喜[かんき]の渦[うず]が巻[ま]き起[お]こった。', 'Dùng 〜や否や nhấn mạnh đồng thời trong tích tắc!'],
      ],
      ['ホイッスル', 'スタジアム', 'が早いか'],
      [
        ['V辞書形 + が早いか', '〜が早いか', 'Vừa dứt động tác A xong trong chớp mắt xảy ra ngay biến cố B', 'Dùng được với 2 chủ ngữ khác nhau (khác với なり)!'],
        ['割れんばかりの', 'われんばかりの', 'Vang dội tưởng chừng như làm nứt vỡ không gian', 'Quán dụng ngữ cố định gắn với 拍手 (vỗ tay) / 歓声 (tiếng hò reo)!'],
      ],
      'Phân biệt 3 anh em "vừa xong là lập tức" N1: なり (cùng 1 người) vs が早いか / や否や (khác người ok, kịch tính cao)!',
    ),
    i3(
      'Từ sau sự cố rò rỉ mật khẩu người dùng hồi mùa hè, bộ phận an ninh mạng của công ty đã thắt chặt quy trình xác thực lên gấp nhiều lần.',
      'Bản tin cải tổ bảo mật sau sự cố',
      '〜を 契機 に / 〜て から と いう もの',
      [
        ['rò rỉ mật khẩu', 'パスワード流出', 'ぱすわーどりゅうしゅつ'],
        ['xác thực', '認証プロセス', 'にんしょうぷろせす'],
      ],
      [
        ['昨年[さくねん]のパスワード流出[りゅうしゅつ]インシデントを契機[けいき]に、社内[しゃない]のセキュリティ部門[ぶもん]は二段階[にだんかい]認証[にんしょう]を含[ふく]めシステム防衛[ぼうえい]を一層[いっそう]強化[きょうか]した。', 'Dùng 〜を契機に (lấy sự kiện đó làm bước ngoặt thức tỉnh) chuẩn doanh nghiệp IT Nhật!'],
        ['あのデータ漏洩[ろうえい]騒動[そうどう]があってからというもの、開発陣[かいはつじん]の暗号化[あんごうか]に対[たい]する意識[いしき]は劇的[げきてき]に高[たか]まった。', 'Diễn đạt mượt theo chiều dài biến chuyển'],
      ],
      ['パスワード', 'セキュリティ', 'を契機に'],
      [
        ['インシデント', 'いんしでんと', 'Sự cố nghiêm trọng trong vận hành bảo mật / hàng không', 'Từ chuyên ngành SRE/DevOps Nhật Bản!'],
        ['二段階認証', 'にだんかいにんしょう', 'Xác thực 2 lớp (2FA)', 'Biết thêm từ thực chiến công nghệ!'],
      ],
      'Ghi nhớ mẫu N を契機に（して）= nhân bước ngoặt chuyển biến mạnh mẽ sang trang mới!',
    ),
    i3(
      'Vừa mới bước chân ra khỏi ga tàu điện ngầm trời bỗng đổ mưa rào bất chợt, làm mọi kế hoạch chụp ảnh ngoài trời bị đảo lộn hết cả.',
      'Tình huống thực tế đi chơi Tokyo',
      '出る や 否や / 出た 途端',
      [
        ['ga tàu điện ngầm', '地下鉄の駅', 'ちかてつのえき'],
        ['mưa rào bất chợt', '土砂降りの雨', 'どしゃぶりのあめ'],
      ],
      [
        ['地下鉄[ちかてつ]の改札[かいさつ]を出[で]るや否[いな]や、バケツをひっくり返[かえ]したような土砂降[どしゃぶ]りに見舞[みま]われ、屋外[おくがい]撮影[さつえい]のスケジュールは台無[だいな]しになった。', 'Ví von tiếng Nhật cực sống động: バケツをひっくり返したような雨 (mưa như trút nước)!'],
        ['地下街[ちかがい]から地上[ちじょう]へ顔[かお]を出[だ]すが早[はや]いか、急[きゅう]なスコールが降[ふ]り出[だ]して予定[よてい]がすべて狂[くる]ってしまった。', 'Thay thế với スコール (cơn mưa rào nhiệt đới)'],
      ],
      ['スケジュール', 'スコール', 'や否や'],
      [
        ['土砂降り', 'どしゃぶり', 'Mưa rào xối xả như trút đất cát', 'Từ miêu tả mưa kinh điển!'],
        ['バケツをひっくり返したよう', 'ばけつをひっくりかえしたよう', 'Giống hệt như có ai đó úp ngược xô nước xuống (mưa như trút)', 'Thành ngữ nhật sống động khiến người bản xứ gật gù tán thưởng!'],
      ],
      'Thay vì nói chỉ là 雨が降った, dùng 土砂降りに見舞われた nghe tự nhiên chuẩn báo chí N1 hơn hẳn!',
    ),
    i3(
      'Sau nhiều năm lăn lộn ở thương trường nước ngoài, cuối cùng vị doanh nhân ấy cũng quyết định trở về đầu tư đào tạo thế hệ kỹ sư trẻ quê nhà.',
      'Câu chuyện truyền cảm hứng hồi hương',
      '〜を 経て / 末に',
      [
        ['thương trường nước ngoài', '海外のビジネス界', 'かいがいのびじねすかい'],
        ['đào tạo thế hệ trẻ', '若手エンジニアの育成', 'わかてえんじにあのいくせい'],
      ],
      [
        ['海外[かいがい]のビジネスの第一線[だいいっせん]で長年[ながねん]にわたり揉[も]まれた末[すえ]、その起業家[きぎょうか]は母国[ぼこく]の若手[わかて]エンジニア育成[いくせい]へ投資[とうし]する道[みち]を選[えら]んだ。', 'Chạm tới độ sâu văn hóa với 第一線で揉まれる (được rèn giũa nơi tuyến đầu)!'],
        ['グローバル市場[しじょう]での数々[かずかず]の修羅場[しゅらば]を経[へ]て、彼[かれ]は次世代[じせだい]人材[じんざい]を育[そだ]てることこそ使命[しめい]だと悟[さと]ったのだ。', 'Sắc thái hào hùng với 修羅場 (thương trường khốc liệt)!'],
      ],
      ['ビジネス', 'エンジニア', '末に'],
      [
        ['第一線で揉まれる', 'だいいっせんでもまれる', 'Va chạm lăn lộn nơi tuyến đầu cạnh tranh', 'Động từ 揉まれる diễn tả sự tôi luyện trưởng thành rất đắt!'],
        ['育成', 'いくせい', 'Nuôi dưỡng đào tạo nhân tài lâu dài', 'Khác với 教育 (giáo dục đại trà), 育成 nhấn mạnh bồi dưỡng năng lực thực chiến!'],
      ],
      'Nhớ cặp câu mở bài hay: 長年の経験を経て (trải qua nhiều năm kinh nghiệm) / 迷いに迷った末に (sau bao trăn trở cuối cùng đã quyết định)!',
    ),
  ],
  'luyen-dich-n1-08-tuong-xung-ty-le': [
    i3(
      'Nền ẩm thực phong phú hòa quyện cùng lòng hiếu khách tinh tế đã giúp thành phố nhỏ ấy thu hút hàng triệu du khách quốc tế mỗi năm.',
      'Bài viết quảng bá du lịch Nhật Bản',
      '〜と 相まって',
      [
        ['lòng hiếu khách', 'おもてなしの心', 'おもてなしのしん'],
        ['du khách quốc tế', 'インバウンド観光客', 'いんばうんどかんこうきゃく'],
      ],
      [
        ['豊[ゆた]かな食文化[しょくぶんか]が繊細[せんさい]なおもてなしの心[こころ]と相[あい]まって、その地方都市[ちほうとし]には毎年数百万[まいとしすうひゃくまん]のインバウンド観光客[かんこうきゃく]が訪[おとず]れる。', 'Cộng hưởng hai yếu tố đẹp tạo lực đẩy gấp bội bằng と相まって!'],
        ['独自[どくじ]のグルメ体験[たいけん]と住民[じゅうみん]の温[あたた]かなホスピタリティが互[たが]いに響[ひび]き合[あ]い、地域全体[ちいきぜんたい]の魅力[みりょく]を飛躍的[ひやくてき]に高[たか]めている。', 'Dùng ホスピタリティ (Hospitality) cực mượt!'],
      ],
      ['インバウンド', 'グルメ', 'と相まって'],
      [
        ['〜と相まって', '〜とあいまって', 'Hòa quyện cộng hưởng cùng với yếu tố kia để tạo kết quả vượt trội', 'Từ văn viết tán dương sự kết hợp ăn ý!'],
        ['インバウンド', 'いんばうんど', 'Du khách nước ngoài nhập cảnh vào du lịch trong nước', 'Từ vựng thời sự du lịch Nhật Bản cực phổ biến!'],
      ],
      'Mẹo học N1: 相 (tương hỗ) + 待つ -> 相まって (tương trợ lẫn nhau làm giá trị thăng hoa)!',
    ),
    i3(
      'Bất chấp bão tuyết khắc nghiệt vùng Hokkaido, đoàn tàu cao tốc Shinkansen vẫn duy trì lộ trình chạy đúng giờ đến từng phút.',
      'Bản tin hạ tầng đường sắt Nhật Bản',
      '〜を ものともせず（に）',
      [
        ['bão tuyết khắc nghiệt', '猛吹雪', 'もうふぶき'],
        ['đúng giờ từng phút', '一分の狂いもなく定時運行する', 'いっぷんのくるいもなくていじうんこうする'],
      ],
      [
        ['北海道[ほっかいどう]の厳[きび]しい猛吹雪[もうふぶき]をものともせず、新幹線[しんかんせん]は今日[きょう]も一分[いっぷん]の狂[くる]いもなく定時運行[ていじうんこう]を貫[つらぬ]いている。', 'Biểu tượng kiên cường với 〜をものともせず + 一分の狂いもなく!'],
        ['極寒[ごっかん]の悪天候[あくてんこう]など物[もの]ともせずに走り抜[はしりぬ]ける鉄道[てつどう]システムの信頼性[しんらいせい]には驚[おどろ]かされるばかりだ。', 'Tự nhiên và đầy ngưỡng mộ'],
      ],
      ['新幹線', '猛吹雪', 'ものともせず'],
      [
        ['〜をものともせず', '〜をものともせず', 'Chẳng coi khó khăn nghịch cảnh hay đe dọa là cái gì cả, bất chấp tiến lên', 'Dùng ca ngợi nghị lực phi thường!'],
        ['一分の狂いもなく', 'いっぷんのくるいもなく', 'Chính xác tuyệt đối không sai lệch dù chỉ một phút/ly', 'Thành ngữ ca ngợi kỷ luật giờ giấc Nhật Bản!'],
      ],
      'Chú ý cách viết số: trong hệ thống Ruby nên viết 一分[いっぷん] bằng Hán tự để giữ nét trang nhã!',
    ),
    i3(
      'Bỏ ngoài tai những lời đồn đoán vô căn cứ trên mạng xã hội, nữ vận động viên vẫn tập trung tuyệt đối vào giải vô địch thế giới.',
      'Bài viết thể thao & bản lĩnh',
      '〜を よそに',
      [
        ['lời đồn vô căn cứ', '根拠のない噂', 'こんきょのないうわさ'],
        ['vận động viên', 'アスリート', 'あすりーと'],
      ],
      [
        ['SNS上[じょう]の根拠[こんきょ]なき憶測[おくそく]をよそに、その女性[じょせい]アスリートは世界選手権[せかいせんしゅけん]での勝利[しょうり]だけを見据[みす]えて練習[れんしゅう]に打[う]ち込[こ]んでいる。', 'Thể hiện bản lĩnh thép bằng をよそに (gạt hết ra ngoài sự chú ý)!'],
        ['世間[せけん]の雑音[ざつおん]など気[き]にも留[と]めず、彼女[かのじょ]は淡々[たんたん]と自己[じこ]ベスト更新[こうしん]へ向[む]け準備[じゅんび]を進[すす]めている。', 'Gọn sắc với 雑音 (tiếng ồn dư luận)'],
      ],
      ['アスリート', 'をよそに', '憶測'],
      [
        ['〜をよそに', '〜をよそに', 'Bất chấp dư luận / sự ồn ào xung quanh đang lo âu hay bàn tán thế nào vẫn cứ thản nhiên làm việc mình', 'Dịch hay là "Bỏ ngoài tai / Thờ ơ mặc kệ X"!'],
        ['見据える', 'みすえる', 'Nhìn chằm chằm vào mục tiêu chiến lược tương lai', 'Động từ rất hay trong thể thao & kinh doanh.'],
      ],
      'Phân biệt cặp: をものともせず (dũng cảm bất chấp nguy hiểm) vs をよそに (thờ ơ bỏ ngoài tai lo âu/lời bàn tán của thiên hạ)!',
    ),
    i3(
      'Càng dấn sâu vào tìm hiểu văn hóa trà đạo, người học lại càng cảm nhận rõ chiều sâu triết lý ẩn sau từng cử chỉ giản đơn.',
      'Tản văn văn hóa truyền thống Nhật',
      '知れば 知る ほど / 深く 踏み込む につれ',
      [
        ['văn hóa trà đạo', '茶道の奥深さ', 'さどうのおくぶかさ'],
        ['cử chỉ giản đơn', 'シンプルな所作', 'しんぷるなしょさ'],
      ],
      [
        ['茶道[さどう]の精神[せいしん]を学[まな]び深[ふか]めるにつれて、一見[いっけん]シンプルな一[ひと]つひとつの所作[しょさ]に宿[やど]る深遠[しんえん]な哲学[てつがく]がいっそう鮮明[せんめい]に見[み]えてくる。', 'Từ khóa văn hóa tinh tế: 所作 (cung cách cử chỉ) + 宿る (ẩn chứa ngự trị)!'],
        ['日本伝統[にほんでんとう]のお茶[ちゃ]の世界[せかい]は、踏[ふ]み込[こ]めば踏[ふ]み込[こ]むほど心[こころ]を惹[ひ]きつける美学[びがく]に満[み]ちている。', 'Nhấn mạnh theo cấp số tiến ば〜ほど'],
      ],
      ['シンプル', '所作', 'につれて'],
      [
        ['所作', 'しょさ', 'Dáng vẻ cử chỉ, phép tắc thao tác tinh tế (trà đạo, kịch Noh)', 'Từ văn hóa cao cấp N1 rất hay dùng!'],
        ['深遠な', 'しんえんな', 'Thâm thúy sâu xa (triết lý)', 'Tăng độ uyên bác cho bài tiểu luận văn hóa!'],
      ],
      'Khi khen hành động nhã nhặn trong trà đạo hay kiếm đạo Nhật, nhớ ngay từ 所作 (しょさ)!',
    ),
    i3(
      'Nhờ phần mềm được tối ưu hóa triệt để kết hợp cùng phần cứng thế hệ mới, thời lượng pin của máy đã kéo dài hơn gấp rưỡi so với bản tiền nhiệm.',
      'Bài đánh giá công nghệ (Review)',
      '〜と 相まって / 〜を 実現する',
      [
        ['tối ưu hóa', '最適化', 'さいてきか'],
        ['tiền nhiệm', '従来モデル', 'じゅうらいもでる'],
      ],
      [
        ['ソフトウェアの徹底的[てっていてき]な最適化[さいてきか]が新世代[しんせだい]チップの性能[せいのう]と相[あい]まって、従来[じゅうらい]モデル比[ひ]で一・五倍[いちてんごばい]のバッテリー持続[じぞく]時間[じかん]を実現[じつげん]した。', 'Sắc bén bài review kỹ thuật bằng と相まって!'],
        ['OSレベルでの省電力[しょうでんりょく]チューニングと最新[さいしん]ハードウェアとの相乗効果[そうじょうこうか]により、電池持[でんちも]ちが劇的[げきてき]に向上[こうじょう]した。', 'Dùng 相乗効果 (hiệu ứng cộng hưởng Synergy)'],
      ],
      ['ソフトウェア', 'バッテリー', '相まって'],
      [
        ['相乗効果', 'そうじょうこうか', 'Hiệu ứng cộng hưởng (1 + 1 > 2)', 'Từ khóa kinh doanh & công nghệ cao cấp tương đồng ngữ nghĩa với と相まって!'],
        ['従来モデル', 'じゅうらいもでる', 'Phiên bản thế hệ trước đây', 'Quen thuộc trong mọi bài giới thiệu sản phẩm Nhật.'],
      ],
      'Mẹo: 最適化 (tối ưu hóa) & 相乗効果 (hiệu ứng cộng hưởng) cực hữu dụng trong viết báo cáo công việc bằng tiếng Nhật!',
    ),
    i3(
      'Mặc kệ cảnh báo tắc đường trên bản tin giao thông buổi sáng, hàng nghìn người vẫn đổ xô tới lễ hội mùa thu ngay từ sớm tinh mơ.',
      'Bản tin mùa lễ hội',
      '〜を よそに / 早朝 から 詰めかける',
      [
        ['tắc đường', '交通渋滞', 'こうつうじゅうたい'],
        ['đổ xô tới', '押しかける / 詰めかける', 'おしかける / つめかける'],
      ],
      [
        ['朝[あさ]のニュースが伝[つた]える大規模[だいきぼ]な渋滞情報[じゅうたいじょうほう]をよそに、秋祭[あきまつ]りの会場[かいじょう]には早朝[そうちょう]から何千人[なんぜんにん]もの見物客[けんぶつきゃく]が押[お]し寄[よ]せた。', 'Mở cảnh cực sinh động với をよそに + 押し寄せる!'],
        ['道路[どうろ]の混雑[こんざつ]予測[よそく]など気[き]にする様子[ようす]もなく、フェスティバルの熱気[ねっき]は夜明[よあ]け前[まえ]から最高潮[さいこうちょう]に達[たっ]していた。', 'Nhấn không khí lễ hội náo nhiệt'],
      ],
      ['ニュース', 'フェスティバル', 'をよそに'],
      [
        ['押し寄せる', 'おしよせる', 'Ào ạt kéo tới đông đúc (người, sóng biển)', 'Động từ ghép diễn tả làn sóng đám đông cực mạnh!'],
        ['渋滞情報', 'じゅうたいじょうほう', 'Bản tin cảnh báo kẹt xe ùn tắc', 'Nghe mỗi sáng trên đài NHK hoặc Google Maps Nhật.'],
      ],
      'Cặp đọc hiểu tin tức giao thông: 渋滞 (kẹt xe ô tô) vs 混雑 (đông đúc ở tàu/ga/địa điểm)!',
    ),
    i3(
      'Trái ngược với kỳ vọng ban đầu rằng ứng dụng sẽ sớm bão hòa, lượng người học chủ động mỗi ngày vẫn tiếp tục tăng trưởng vượt bậc theo cấp số nhân.',
      'Phân tích tăng trưởng sản phẩm',
      '〜を 裏切る か の ごとく / 期待 に 反して',
      [
        ['bão hòa', '頭打ちになる / 飽和する', 'あたまうちになる / ほうわする'],
        ['vượt bậc', '飛躍的に', 'ひやくてきに'],
      ],
      [
        ['ユーザー数[すう]は間[ま]もなく頭打[あたまう]ちになるという当初[とうしょ]の予測[よそく]をよい意味[いみ]で覆[くつがえ]し、デイリーアクティブ利用者[りようしゃ]は飛躍的[ひやくてき]な成長[せいちょう]を遂[と]げている。', 'Dùng thành ngữ 頭打ち (chạm trần bão hòa) + 覆す (lật ngược dự đoán)!'],
        ['市場[しじょう]の飽和[ほうわ]を懸念[けねん]する声[こえ]をものともせず、アプリの利用率[りようりつ]は右肩上[みぎかたあ]がりの上昇[じょうしょう]カーブを描[えが]き続[つづ]けている。', 'Vẽ đồ thị tăng trưởng bằng 右肩上がり (dốc lên đều sang bên phải)!'],
      ],
      ['アプリ', 'ユーザー', '頭打ち'],
      [
        ['頭打ち', 'あたまうち', 'Chạm đỉnh chững lại không tăng thêm nổi nữa', 'Thành ngữ biểu đồ tăng trưởng kinh điển!'],
        ['右肩上がり', 'みぎかたあがり', 'Đồ thị đi lên đều đặn vững vàng', 'Trái ngược với 右肩下がり (dốc đi xuống)!'],
      ],
      'Hai thành ngữ đọc biểu đồ tiếng Nhật bắt buộc phải biết ở N1: 頭打ち (chững đỉnh) & 右肩上がり (tăng trưởng đi lên)!',
    ),
    i3(
      'Kinh nghiệm thực tiễn tích lũy từ thất bại kết hợp với sự kiên trì không bỏ cuộc sẽ tôi luyện nên bản lĩnh vững vàng cho mỗi người.',
      'Triết lý trưởng thành vượt khó',
      '〜を 糧 に / 〜と 相まって',
      [
        ['kinh nghiệm thực tiễn', '実践経験', 'じっせんけいけん'],
        ['kiên trì', '不屈の粘り強さ', 'ふくつのねばりづよさ'],
      ],
      [
        ['数々[かずかず]の失敗[しっぱい]から得[え]た教訓[きょうくん]が諦[あきら]めない粘[ねば]り強[づよ]さと相[あい]まって、人[ひと]の揺[ゆ]るぎない人間力[にんげんりょく]を鍛[きた]え上[あ]げていくものだ。', 'Dùng 粘り強さ (bền bỉ dẻo dai) + 鍛え上げる (tôi luyện nên)!'],
        ['挫折[ざせつ]の記憶[きおく]を単[たん]なる傷[きず]ではなく未来[みらい]への糧[かて]と変[か]える力[ちから]こそ、プロとしてのメンタリティを支[ささ]える柱[はしら]である。', 'Triết lý với 糧 (lương thực nuôi dưỡng tâm hồn)!'],
      ],
      ['メンタリティ', '失敗', 'と相まって'],
      [
        ['〜を糧に（して）', '〜をかてに（して）', 'Lấy nghịch cảnh / thất bại làm dinh dưỡng để bật nhảy trưởng thành', 'Chữ 糧 (lương -> かて) là biểu tượng văn chương khích lệ tại Nhật!'],
        ['揺るぎない', 'ゆるぎない', 'Kiên định bất di bất dịch không thể lay chuyển', 'Khuyên dùng để khen niềm tin hoặc bản lĩnh!'],
      ],
      'Khắc sâu câu truyền động lực bằng tiếng Nhật: 失敗を成長の糧にする (Biến thất bại thành dưỡng chất trưởng thành)!',
    ),
  ],
  'luyen-dich-n1-09-gia-su-phep-thu-tu': [
    i3(
      'Bây giờ có hối hận trách móc nhau về sai sót của tuần trước đi chăng nữa thì dữ liệu lịch sử cũng chẳng thể tự quay ngược lại được.',
      'Giải quyết khủng hoảng thực tế',
      '悔やんだ ところで 〜ない',
      [
        ['hối hận trách móc', '悔やんで責め合う', 'くやんでせめあう'],
        ['dữ liệu lịch sử', '履歴データ', 'りれきでーた'],
      ],
      [
        ['今更先週[いまさらせんしゅう]のミスを互[たが]いに悔[く]やんで責[せ]め合[あ]ったところで、一度失[いちどうしな]われた履歴[りれき]データが勝手[かって]に元通[もとどお]りになるはずがない。', 'Đặt câu phản biện thực tế sắc lạnh: 今更〜たところで〜ない!'],
        ['過[す]ぎ去[さ]った判断[はんだん]ミスをいつまでも嘆[なげ]いたところで、問題[もんだい]の解決[かいけつ]には一ミリも近[ちか]づかないのだ。', 'Hướng đội ngũ tập trung vào giải pháp thay vì đổ lỗi'],
      ],
      ['ミス', 'データ', 'たところで'],
      [
        ['Vた + ところで（〜ない）', '〜たところで', 'Dẫu cho có cố làm X đi nữa thì kết quả cũng chẳng khá lên đâu (vô ích)', 'Thường đi cùng các phó từ nhấn sự bất lực: 今更 (đến nước này rồi), いくら (bao nhiêu đi nữa)!'],
        ['元通り', 'もとどおり', 'Trở lại nguyên trạng ban đầu', 'Cặp biến âm nhớ kỹ: どおり (từ 通り)!'],
      ],
      'Phản xạ nhanh khi thấy chữ 今更 (いまさら = muộn màng rồi): vế sau 90% kết thúc bằng 〜たところで〜ない!',
    ),
    i3(
      'Tùy thuộc vào cách chúng ta thiết kế quy trình tiếp đón người mới, cùng một hệ thống kiến thức có thể trở nên dễ tiếp thu hoặc đáng sợ vô cùng.',
      'Tư duy thiết kế trải nghiệm (UX)',
      '〜よう によっては',
      [
        ['quy trình tiếp đón', 'オンボーディング設計', 'おんぼーでぃんぐせっけい'],
        ['dễ tiếp thu', '習得しやすい', 'しゅうとくしやすい'],
      ],
      [
        ['初心者[しょしんしゃ]へのオンボーディングの設計[せっけい]のしようによっては、同[おな]じ学習[がくしゅう]カリキュラムでも圧倒的[あっとうてき]に身[み]につきやすくなったり、逆[ぎゃく]に挫折[ざせつ]の原因[げんいん]になったりする。', 'Áp dụng chuẩn Vます + ようによっては (Tùy vào cách thức thực hiện...)!'],
        ['教[おし]え方[かた]と導線[どうせん]の組[く]み方[かた]次第[しだい]では、難解[なんかい]な文法[ぶんぽう]でさえゲームのように楽[たの]しく覚[おぼ]えられるものだ。', 'Dùng 導線 (luồng dẫn người dùng) và ゲーム (trò chơi)!'],
      ],
      ['オンボーディング', 'カリキュラム', 'ようによっては'],
      [
        ['Vます + ようによっては', '〜ようによっては', 'Tùy thuộc vào cách làm / góc nhìn mà kết quả xoay chuyển sang hướng khác hẳn', 'Dịch mượt: "Khéo làm thì được A, vụng thì hóa B"!'],
        ['導線設計', 'どうせんせっけい', 'Thiết kế luồng dẫn dắt bước đi của người dùng (User flow)', 'Từ khóa chuẩn UI/UX và bán lẻ tại Nhật!'],
      ],
      'Cẩn thận nghĩa biến đổi với する: する + よう = しよう (cách làm)! Do đó 設計のしよう (hoặc 設計しよう)!',
    ),
    i3(
      'Có thời gian nghỉ dài thì thoải mái thật đấy, nhưng nghỉ mãi chẳng biết làm gì đôi khi lại đâm ra thấy trống trải chán chường.',
      'Tâm lý đời thường sâu sắc',
      '〜たら 〜た で',
      [
        ['nghỉ dài', '長い休み', 'ながいやすみ'],
        ['trống trải', '手持ち無沙汰 / 退屈', 'てもちぶさた / たいくつ'],
      ],
      [
        ['長期[ちょうき]休暇[きゅうか]が取[と]れたら取[と]れたでリラックスできる反面[はんめん]、毎日[まいにち]予定[よてい]が何[なに]もなければかえって手持[ても]ち無沙汰[ぶさた]になってしまう。', 'Thành ngữ diễn đạt tinh tế: VたらVたで (được điều mong muốn đó thì tốt thật đấy nhưng lại kéo theo mặt trái)!'],
        ['自由[じゆう]な時間[じかん]が多[おお]ければ多[おお]いで、かえって無気力[むきりょく]に過[す]ごしてしまうというジレンマがある。', 'Mở rộng với ば〜で và ジレンマ (tiến thoái lưỡng nan)!'],
      ],
      ['リラックス', 'ジレンマ', 'たらで'],
      [
        ['〜たら〜たで', '〜たら〜たで', 'Nếu thật sự đạt được X rồi thì đúng là tốt/nhẹ nhõm đấy, NHƯNG lại nảy sinh một vấn đề nhỏ mới Y', 'Lặp lại cùng 1 động từ/tính từ 2 vế!'],
        ['手持ち無沙汰', 'てもちぶさた', 'Bồn chồn tay chân không có việc gì làm (nhàn cư vi... buồn chán)', 'Thành ngữ N1 cực hay!'],
      ],
      'Công thức lặp 2 lần kinh điển của N1: あったらあったで (có thì tốt đấy mà cũng rắc rối đấy), なければないで (không có thì đành chịu vậy)!',
    ),
    i3(
      'Dù thiết bị có đắt tiền tới đâu, nếu người sử dụng không nắm được những nguyên lý vận hành căn bản thì cũng chỉ phí phạm tài nguyên.',
      'Bài học sử dụng công cụ hiệu quả',
      '〜た ところで / 宝の 持ち腐れ',
      [
        ['đắt tiền', '高価なスペック', 'こうかなすぺっく'],
        ['phí phạm tài nguyên', '宝の持ち腐れになる', 'たからのもちぐされになる'],
      ],
      [
        ['どれほど高価[こうか]な最新[さいしん]ハイスペックマシンを買[か]い揃[そろ]えたところで、基本[きほん]原理[げんり]を使[つか]いこなせなければ宝[たから]の持[も]ち腐[ぐさ]れに終[お]わる。', 'Kết hợp たところで với tục ngữ Nhật đắt giá: 宝の持ち腐れ (ôm vàng mà không biết xài)!'],
        ['最新鋭[さいしんえい]のツールを導入[どうにゅう]したとしても、運用[うんよう]リテラシーが追[お]いつかなければコストだけが無駄[むだ]にかさむ。', 'Cảnh báo thực dụng cho mọi doanh nghiệp'],
      ],
      ['ハイスペック', 'マシン', '持ち腐れ'],
      [
        ['宝の持ち腐れ', 'たからのもちぐされ', 'Có bảo vật xịn trong tay mà không biết cách khai thác để mốc meo', 'Tục ngữ siêu nổi tiếng ở Nhật, rất hợp tình huống công nghệ!'],
        ['使いこなす', 'つかいこなす', 'Làm chủ vận dụng thành thạo công cụ', 'Hậu tố 〜こなす nghĩa là "làm chủ thuần thục"!'],
      ],
      'Học ngay chữ リテラシー (Literacy — trình độ hiểu biết vận dụng công cụ) dùng cực nhiều trong xã hội Nhật hiện đại!',
    ),
    i3(
      'Thà rằng cứ thẳng thắn nhận lỗi ngay lúc mới phát sinh sự cố để cùng nhau sửa còn hơn để lâu tới lúc khách hàng phát hiện ra.',
      'Nghệ thuật xử lý sai sót (Ho-Ren-So)',
      '〜くらい なら 〜ほうが ましだ',
      [
        ['thẳng thắn nhận lỗi', '正直に報告する', 'しょうじきにほうこくする'],
        ['khách hàng phát hiện', '顧客に指摘される', 'こきゃくにしてきされる'],
      ],
      [
        ['隠[かく]し通[とお]そうとして後[あと]から顧客[こきゃく]に発覚[はっかく]するくらいなら、発見[はっけん]した時点[じてん]ですぐに頭[あたま]を下[さ]げて修正[しゅうせい]に動[うご]くほうが百倍[ひゃくばい]ましだ。', 'Dùng cấu trúc mạnh mẽ: AくらいならBほうがましだ (thà làm B còn hơn để A)!'],
        ['問題[もんだい]を先送[さきおく]りにして信頼[しんらい]を失[うしな]うぐらいであれば、恥[はじ]を忍[しの]んで即座[そくざ]に報連相[ほうれんそう]を徹底[てってい]すべきである。', 'Văn hóa Nhật cốt lõi: 報連相 (Báo cáo - Liên lạc - Thảo luận)!'],
      ],
      ['報連相', 'くらいなら', 'ましだ'],
      [
        ['V辞書形 + くらいなら 〜ほうがましだ', '〜くらいなら〜ほうがましだ', 'Thà chấp nhận lựa chọn B còn hơn để rơi vào tình cảnh tệ hại A', 'Nhấn mạnh lựa chọn dứt khoát trước tình huống xấu!'],
        ['発覚する', 'はっかくする', 'Vỡ lở bị phanh phui ra ánh sáng (scandal, lỗi giấu)', 'Đọc là はっかく — chỉ việc xấu bị phát hiện!'],
      ],
      'Quy tắc vàng công ty Nhật Bản: 報連相 (ほうれんそう = 報告・連絡・相談) càng nhanh càng tránh được đại họa!',
    ),
    i3(
      'Một sản phẩm trí tuệ dẫu có được trau chuốt tỉ mỉ cách mấy, một khi đã đưa ra thị trường thì việc đón nhận lời khen chê trái chiều là lẽ đương nhiên.',
      'Tâm thế người làm sản phẩm sáng tạo',
      '世 に 出た なら 出た で / 賛否 両論',
      [
        ['trau chuốt tỉ mỉ', '丹精込めて磨き上げる', 'たんせいこめてみがきあげる'],
        ['khen chê trái chiều', '賛否両論', 'さんぴりょうろん'],
      ],
      [
        ['どれほど丹精[たんせい]込[こ]めて磨[みが]き上[あ]げた作品[さくひん]であっても、一度世[いちどよ]に出[で]たなら出[で]たで、賛否両論[さんぴりょうろん]のレビューが寄[よ]せられるのは避[さ]けられない宿命[しゅくめい]だ。', 'Dùng 出たなら出たで kết hợp 賛否両論 (ý kiến trái chiều khen chê)!'],
        ['完成度[かんせいど]を高[たか]めたコンテンツほど人[ひと]の心[こころ]を動[うご]かすため、称賛[しょうさん]と批判[ひはん]の双方[そうほう]を受[う]け止[と]める覚悟[かくご]が必要[ひつよう]になる。', 'Chắc chắn giàu triết lý sáng tạo'],
      ],
      ['レビュー', 'コンテンツ', '賛否両論'],
      [
        ['賛否両論', 'さんぴりょうろん', 'Hai luồng ý kiến tán thành và phản đối song hành', 'Thành ngữ 4 chữ Hán (Yojijukugo) cực hữu ích cho bài nghị luận N1!'],
        ['丹精込める', 'たんせいこめる', 'Dồn hết tâm huyết tỉ mỉ chăm chút từng chi tiết', 'Gần như gắn liền với nghề thủ công và sáng tạo Nhật Bản!'],
      ],
      'Biết thêm 1 Yojijukugo (tứ tự thành ngữ) đắt giá cho đề thi viết N1: 賛否両論 (さんぴりょうろん)!',
    ),
    i3(
      'Cách giải thích ngữ pháp tiếng Nhật tùy vào cách liên hệ với đời sống hàng ngày của giáo viên mà học viên có thể nhớ ngay tại lớp hay quên sạch sau năm phút.',
      'Phương pháp sư phạm hiệu quả',
      '説明の しよう によっては',
      [
        ['liên hệ đời sống', '日常生活に結びつける', 'にちじょうせいかつにむすびつける'],
        ['quên sạch', 'きれいに忘れる / 頭から抜ける', 'きれいにわすれる / あたまからぬける'],
      ],
      [
        ['日本語[にほんご]文法[ぶんぽう]も教[おし]える先生[せんせい]の例[たと]え方[かた]のしようによっては、生徒[せいと]の記憶[きおく]に一発[いっぱつ]で刻[きざ]まれることもあれば、五分後[ごふんご]にきれいさっぱり忘[わす]れ去[さ]られることもある。', 'Minh họa しようによっては đầy sinh động bằng thực tế lớp học!'],
        ['身近[みぢか]な会話[かいわ]シーンをどう描[えが]くかによって、難[むずか]しい敬語[けいご]の定着率[ていちゃくりつ]は雲泥[うんでい]の差[さ]が出[で]る。', 'Dùng thành ngữ 雲泥の差 (khác nhau một trời một vực)!'],
      ],
      ['シーン', 'ようによっては', '雲泥の差'],
      [
        ['雲泥の差', 'うんでいのさ', 'Chênh lệch khác biệt một trời một vực (mây trên trời & bùn dưới đất)', 'Thành ngữ so sánh đắt giá bậc nhất tiếng Nhật!'],
        ['きれいさっぱり', 'きれいさっぱり', 'Sạch bách hoàn toàn không còn dấu vết (quên sạch / rũ bỏ sạch)', 'Phó từ rất giàu sắc thái khẩu ngữ lẫn văn viết!'],
      ],
      'Bí quyết nhớ lâu: gắn từ mới vào bối cảnh thực tế sống động thay vì học vẹt bảng biểu khô khan!',
    ),
    i3(
      'Ngồi chờ vận may gõ cửa mà chẳng chịu rèn luyện thực lực thì cho dù thời cơ có đi qua trước mắt ta cũng chẳng thể nào nắm bắt được.',
      'Thông điệp chủ động rèn luyện',
      '待った ところで / 〜よう が ない',
      [
        ['vận may', '幸運 / チャンス', 'こううん / ちゃんす'],
        ['rèn luyện thực lực', '実力を養う', 'じつりょくをやしなう'],
      ],
      [
        ['実力[じつりょく]を養[やしな]う努力[どりょく]もせずに幸運[こううん]ばかり待[ま]ったところで、いざ目の前[めのまえ]に絶好[ぜっこう]のチャンスが訪[おとず]れても掴[つか]み取[と]る手立[てだ]てがない。', 'Đặt câu kết mạnh bằng たところで + 手立てがない!'],
        ['棚[たな]からぼたもちを願[ねが]うだけでは、巡[めぐ]ってきた好機[こうき]を活[い]かす力[ちから]など備[そな]わっているはずもない。', 'Tích hợp thành ngữ dân gian Nhật: 棚からぼたもち (ngồi há miệng chờ sung)!'],
      ],
      ['チャンス', 'たところで', '実力'],
      [
        ['手立てがない', 'てだてがない', 'Không còn phương kế hay thực lực cách thức nào để xoay sở', 'Khẳng định sự bế tắc nếu thiếu chuẩn bị!'],
        ['棚からぼたもち', 'たなからぼたもち', 'Bánh dày trên giá rớt trúng miệng (vận may bất ngờ từ trên trời rơi xuống)', 'Thành ngữ tương đương "Há miệng chờ sung" của Việt Nam!'],
      ],
      'Tục ngữ dân gian Nhật siêu thú vị để chêm vào giao tiếp N1: 棚からぼたもち (gọi tắt vui là 棚ぼた)!',
    ),
  ],
  'luyen-dich-n1-10-luan-thuyet-tong-hop': [
    i3(
      'Là những nhà giáo dục tâm huyết, chúng tôi hằng mong mỏi thế hệ sinh viên hôm nay giữ vững lòng trắc ẩn ngay cả trong thời đại số hóa.',
      'Thông điệp hội nghị giáo dục quốc gia',
      '〜て やまない',
      [
        ['lòng trắc ẩn / đồng cảm', '共感する心 / 思いやり', 'きょうかんするこころ / おもいやり'],
        ['số hóa', 'デジタル時代', 'でじたるじだい'],
      ],
      [
        ['教育[きょういく]に携[たずさ]わる者[もの]として、どれほどデジタル化[か]が加速[かそく]する時代[じだい]にあっても、若者[わかもの]たちが他者[たしゃ]への優[やさ]しい思[おも]いやりを失[うしな]わないよう切[せつ]に願[ねが]ってやまない。', 'Trang trọng sâu sắc với 〜てやまない!'],
        ['テクノロジーが万能[ばんのう]に見[み]える今[いま]だからこそ、人間[にんげん]らしい温[あたた]かな共感力[きょうかんりょく]が育[はぐく]まれることを心[こころ]より祈[いの]ってやみません。', 'Dùng động từ văn chương 育む (はぐくむ = ươm mầm nuôi dưỡng)!'],
      ],
      ['デジタル化', 'テクノロジー', 'てやまない'],
      [
        ['〜てやまない', '〜てやまない', 'Mong ước / cầu chúc / tin tưởng khôn nguôi từ tận đáy lòng', 'Không bao giờ dùng với hành động thông thường như 食べてやまない!'],
        ['育む', 'はぐくむ', 'Nuôi dưỡng ươm mầm (tình cảm, nhân cách, ước mơ)', 'Một trong những động từ văn viết đẹp nhất tiếng Nhật!'],
      ],
      'Chữ Kanji 育む (はぐくむ) & 携わる (たずさわる = tham gia cống hiến trong ngành) là hai từ điểm nhấn vàng trong đề N1!',
    ),
    i3(
      'Mọi chính sách điều chỉnh mức lương tối thiểu phải được xây dựng căn cứ sát sao theo thực trạng chi phí sinh hoạt tại từng khu vực.',
      'Nghị luận kinh tế chính sách',
      '〜に 即して',
      [
        ['mức lương tối thiểu', '最低賃金', 'さいていちんぎん'],
        ['chi phí sinh hoạt', '生計費 / 生活実態', 'せいけいひ / せいかつじったい'],
      ],
      [
        ['最低賃金[さいていちんぎん]の見直[みなお]しに関[かん]する政策[せいさく]は、各地域[かくちいき]における生計費[せいけいひ]の現実[げんじつ]に即[そく]してきめ細[こま]かく設計[せっけい]されなければならない。', 'Chuẩn mực lập pháp: 実態に即して (bám sát theo thực trạng thực tế)!'],
        ['机上[きじょう]の数字[すうじ]だけではなく、地方[ちほう]ごとの物価[ぶっか]水準[すいじゅん]に即[そく]した柔軟[じゅうなん]な賃金制度[ちんぎんせいど]が不可欠[ふかけつ]である。', 'Đối lập 机上の空論 (lý thuyết trên giấy) với thực tiễn!'],
      ],
      ['賃金', 'に即して', '不可欠'],
      [
        ['〜に即して', '〜にそくして', 'Bám sát phù hợp đúng theo thực tiễn, chuẩn mực hay quy định hiện hành', 'Thường gặp: 実情に即して, 時代に即して, 法律に即して!'],
        ['きめ細かい', 'きめこまかい', 'Tỉ mỉ chu đáo đến từng chi tiết đặc thù', 'Chú ý viết 細かい (こまかい) cho đúng chuẩn!'],
      ],
      'Rèn phản xạ 2 cặp cố định: 事実に即して (theo sát sự thật) và 時代の変化に即して (theo sát bước chuyển thời đại)!',
    ),
    i3(
      'Trước làn sóng suy giảm dân số nghiêm trọng, việc ứng dụng công nghệ tự động hóa đã trở thành một sự lựa chọn không thể đặng đừng đối với nhiều nhà máy.',
      'Báo cáo công nghiệp Nhật Bản',
      '〜ざるを 得ない',
      [
        ['suy giảm dân số', '少子高齢化 / 人口減少', 'しょうしこうれいか / じんこうげんしょう'],
        ['tự động hóa', 'オートメーション / 自動化', 'おーとめーしょん / じどうか'],
      ],
      [
        ['深刻[しんこく]な労働人口[ろうどうじんこう]の減少[げんしょう]を前[まえ]に、多[おお]くの工場[こうじょう]はAIとロボティクスによる自動化[じどうか]へと舵[かじ]を切[き]らざるを得[え]なくなっている。', 'Hình ảnh giàu sức nặng: 舵を切る (bẻ lái chiến lược) + ざるを得ない!'],
        ['人手不足[ひとでぶそく]が構造的[こうぞうてき]に進[すす]む中[なか]、現場[げんば]のオートメーション化[か]は避[さ]けて通[とお]れない必須[ひっす]の選択[せんたく]とならざるを得[え]ない。', 'Ghép ならざるを得ない đúng tiêu chuẩn đề N1'],
      ],
      ['ロボティクス', 'オートメーション', 'ざるを得ない'],
      [
        ['舵を切る', 'かじをきる', 'Bẻ lái định hướng chiến lược tổ chức sang hướng mới', 'Hình ảnh thuyền trưởng bẻ bánh lái cực phổ biến trên báo kinh tế Nhật!'],
        ['〜ざるを得ない', '〜ざるをえない', 'Không thể làm khác đi được, đành bắt buộc phải làm vậy', 'Nhớ biến thể đặc biệt với する: せざるを得ない!'],
      ],
      'Lưu ý nhớ lòng bảng chia N1: する → せざるを得ない (đừng nhầm thành しざる)!',
    ),
    i3(
      'Sự bền bỉ không bỏ cuộc trước nghịch cảnh không đơn thuần là phẩm chất bẩm sinh, mà chính là thành quả từ quá trình tự kỷ luật lâu dài.',
      'Triết lý rèn luyện ý chí',
      '〜に 他ならない / 〜ならざる 努力',
      [
        ['phẩm chất bẩm sinh', '生まれつきの才能', 'うまれつきのさいのう'],
        ['tự kỷ luật', '自己規律', 'じこきりつ'],
      ],
      [
        ['逆境[ぎゃっきょう]に屈[くっ]しない精神的[せいしんてき]なタフさは生[う]まれつきの資質[ししつ]ではなく、日々[ひび]の並々[なみなみ]ならぬ自己規律[じこきりつ]の積[つ]み重[かさ]ねの賜物[たまもの]にほかならない。', 'Đặt đắt giá cụm 並々ならぬ (phi thường hiếm có) + の賜物にほかならない!'],
        ['不屈[ふくつ]のレジリエンスは天性[てんせい]のものに留[とど]まらず、たゆまぬ鍛錬[たんれん]から生[う]み出[だ]された結晶[けっしょう]そのものである。', 'Kết hợp レジリエンス (khả năng phục hồi kiên cường)!'],
      ],
      ['タフさ', 'レジリエンス', 'にほかならない'],
      [
        ['並々ならぬ', 'なみなみならぬ', 'Không tầm thường chút nào (phi thường, rất lớn)', 'Từ ならぬ (phủ định của なる) biến hóa cực đẹp cho bài văn N1!'],
        ['〜の賜物', '〜のたまもの', 'Là thành quả quý giá được ban tặng nhờ công sức...', 'Thường thấy ở lời cảm ơn: ご支援の賜物!'],
      ],
      'Khắc nhớ cặp kết cấu định nghĩa bản chất: 〜は〜ではなく、〜の賜物にほかならない!',
    ),
    i3(
      'Một người lãnh đạo thực thụ không chỉ nhìn vào con số lợi nhuận ngắn hạn mà còn phải chịu trách nhiệm trước tương lai của cả cộng đồng nhân sự.',
      'Nghị luận lãnh đạo bền vững',
      '〜のみならず / 〜を 担う',
      [
        ['lợi nhuận ngắn hạn', '短期的な利益', 'たんきてきなりえき'],
        ['chịu trách nhiệm gánh vác', '未来を担う', 'みらいをになう'],
      ],
      [
        ['真[しん]のリーダーとは、単[たん]なる短期的[たんきてき]利益[りえき]の追求[ついきゅう]のみならず、組織[そしき]で働[はたら]く一人[ひとり]ひとりの未来[みらい]をも双肩[そうけん]に担[にな]う存在[そんざい]にほかならない。', 'Trang trọng uy nghi: 双肩に担う (gánh vác trên đôi vai mình)!'],
        ['目先[めさき]の業績[ぎょうせき]ばかりを追[お]うのではなく、社員[しゃいん]の幸福[こうふく]と成長[せいちょう]に対して最終責任[さいしゅうせきにん]を負[お]うのが本物[ほんもの]の経営者[けいえいしゃ]だ。', 'Rành mạch, mạnh mẽ với 目先の (trước mắt ngắn hạn)'],
      ],
      ['リーダー', 'を担う', 'のみならず'],
      [
        ['双肩に担う', 'そうけんになう', 'Gánh vác trọng trách lớn lao trên hai vai', 'Văn viết cực sang trọng về lãnh đạo!'],
        ['目先の', 'めさきの', 'Ngay trước mũi mắt (lợi ích thiển cận ngắn hạn)', 'Rất hay đi với 目先の利益 (lợi nhuận ngắn hạn trước mắt)!'],
      ],
      'Tương phản cặp từ kinh doanh: 目先の利益 (lợi ích trước mắt) ↔ 長期的な信頼 (niềm tin dài hạn)!',
    ),
    i3(
      'Càng đi nhiều qua các vùng đất và nền văn hóa khác nhau, ta lại càng thấm thía rằng sự đa dạng chính là nguồn cội của sức sáng tạo.',
      'Tản văn văn hóa & toàn cầu hóa',
      '〜ば 〜ほど / 多様性こそが',
      [
        ['sự đa dạng', '多様性 / ダイバーシティ', 'たようせい / だいばーしてぃ'],
        ['nguồn cội sáng tạo', '創造性の源泉', 'そうぞうせいのげんせん'],
      ],
      [
        ['異[こと]なる文化圏[ぶんかけん]を旅[たび]して多[おお]くの価値観[かちかん]に触[ふ]れれば触[ふ]れるほど、多様性[たようせい]すなわちダイバーシティこそがイノベーションの豊[ゆた]かな源泉[げんせん]であることを痛感[つうかん]する。', 'Hòa quyện 多様性 (N1) với ダイバーシティ + イノベーション + 源泉 (suối nguồn)!'],
        ['異文化[いぶんか]との出会[であ]いを重[かさ]ねるたびに、違[ちが]いを認[みと]め合[あ]う姿勢[しせい]こそが新[あたら]しいアイデアを生[う]み出[だ]す原動力[げんどうりょく]だと実感[じっかん]する。', 'Cân bằng tự nhiên truyền cảm hứng'],
      ],
      ['ダイバーシティ', 'イノベーション', '源泉'],
      [
        ['痛感する', 'つうかんする', 'Cảm nhận sâu sắc thấm thía tận tâm can', 'Mạnh hơn 感じる rất nhiều trong văn nghị luận!'],
        ['源泉', 'げんせん', 'Suối nguồn phát sinh (nguồn cội sức mạnh / sáng tạo)', 'Từ Hán Việt đồng âm Nguyên Tuyền!'],
      ],
      'Ghi chú cặp từ song hành quốc tế: 多様性 = ダイバーシティ (Diversity); 革新 = イノベーション (Innovation)!',
    ),
    i3(
      'Việc lắng nghe những góp ý chân thành dù có phần khó nghe vẫn là phương cách nhanh nhất giúp cá nhân lẫn tổ chức hoàn thiện mình.',
      'Triết lý cầu tiến Nhật Bản',
      '〜て こそ / 謙虚 に 受け止める',
      [
        ['khó nghe / chói tai', '耳に痛い', 'みみにいたい'],
        ['hoàn thiện mình', '自己を研鑽する / 成長を遂げる', 'じこをけんさんする / せいちょうをとげる'],
      ],
      [
        ['たとえ耳[みみ]に痛[いた]い指摘[してき]であっても誠実[せいじつ]に受[う]け止[と]めてこそ、個人[こじん]も組織[そしき]も真[しん]の成長[せいちょう]を遂[と]げることができるのだ。', 'Dùng thành ngữ đắt giá 耳に痛い (lời thật mất lòng nhưng quý) + てこそ!'],
        ['苦言[くげん]を呈[てい]してくれる仲間[なかま]の存在[そんざい]を大切[たいせつ]にしてはじめて、組織[そしき]の自浄作用[じじょうさよう]は健全[けんぜん]に機能[きのう]する。', 'Dùng từ cao cấp 苦言を呈する (góp ý thẳng lời đắng nhưng chân thành)!'],
      ],
      ['耳に痛い', 'てこそ', '成長'],
      [
        ['耳に痛い', 'みみにいたい', 'Lời nói đúng nhưng đụng chạm khiến tai nghe đau nhói', 'Cách nói thuần Nhật tuyệt đẹp của "thuốc đắng giã tật"!'],
        ['苦言を呈する', 'くげんをていする', 'Thẳng thắn đưa ra lời khuyên răn nghiêm khắc vì muốn tốt cho đối phương', 'Mẫu câu N1 rất có khí chất!'],
      ],
      'Cặp nâng cao của bài: 耳に痛い指摘 (nhận xét đụng chạm nhưng đúng đắn) & 〜てこそ (chỉ khi làm thế mới thực sự...)!',
    ),
    i3(
      'Ngôn ngữ không chỉ đơn giản là công cụ truyền đạt ý niệm, mà còn là chiếc cầu nối đưa trái tim giữa các dân tộc lại gần bên nhau hơn.',
      'Triết lý học ngoại ngữ nhân văn',
      '〜に とどまらず / 〜に ほかならない',
      [
        ['công cụ truyền đạt', '伝達ツール', 'でんたつつーる'],
        ['chiếc cầu nối', '架け橋', 'かけはし'],
      ],
      [
        ['言語[げんご]とは単[たん]なる情報伝達[じょうほうでんたつ]のツールにとどまらず、国境[こっきょう]を越[こ]えて人[ひと]と人[ひと]の心[こころ]を結[むす]ぶ尊[とうと]い架[か]け橋[はし]にほかならない。', 'Thông điệp nhân văn kết thúc chuỗi 10 bộ N1 kinh điển!'],
        ['言葉[ことば]を学[まな]ぶという営[いとな]みは、互[たが]いの文化[ぶんか]への深[ふか]いリスペクトを育[はぐく]む平和[へいわ]への架[か]け橋[はし]そのものである。', 'Tích hợp 営み (hoạt động nhân văn) + リスペクト (Respect)'],
      ],
      ['ツール', 'リスペクト', '架け橋'],
      [
        ['架け橋', 'かけはし', 'Chiếc cầu nối (giữa hai quốc gia / hai nền văn hóa / hai thế hệ)', 'Biểu tượng đẹp nhất khi viết về ngoại ngữ và ngoại giao!'],
        ['営み', 'いとなみ', 'Sinh hoạt, hoạt động bền bỉ mang tính văn hóa của con người', 'Chữ Hán 営 (どành nghiệp -> いとなみ) đầy chất thơ văn học!'],
      ],
      'Xin chúc mừng bạn đã làm chủ trọn vẹn 10 chủ đề ngữ pháp kinh điển nhất của JLPT N1 — bây giờ hãy tiếp tục sang các bộ chuyên đề thời sự & học thuật nâng cao phía sau nhé!',
    ),
  ],
};

export const EXTRA_SETS_N1: TranslationSetSeed[] = [
  {
    slug: 'luyen-dich-n1-11-cong-nghe-ai-dao-duc-so-va-phap-ly-n1',
    level: 'N1',
    orderIndex: 11,
    difficulty: 1,
    title: 'Bài 11: Trí tuệ nhân tạo, Đạo đức Công nghệ & Bản quyền Số (JLPT N1)',
    topic: 'Công nghệ & Pháp lý Kỷ nguyên AI',
    description:
      'Thảo luận các vấn đề nóng cấp độ JLPT N1: bản quyền tác phẩm tạo sinh, thiên kiến thuật toán (バイアス), bảo vệ dữ liệu và vai trò phán đoán của con người.',
    targetGrammar: [
      {
        pattern: '〜を めぐって / 〜に 際し / 〜を 踏まえたうえで',
        meaning: 'Tranh luận đa chiều quanh khung pháp lý mới cho công nghệ AI',
        usageNote: 'Rèn độ chính xác từ vựng học thuật và báo chí công nghệ N1.',
      },
      {
        pattern: '〜といえども / 〜なくしては / 〜べからず',
        meaning: 'Định lập lằn ranh đạo đức không thể vi phạm trong phát triển thuật toán',
        usageNote: 'Cấu trúc lập luận chặt chẽ dùng ở bài nghị luận JLPT N1.',
      },
    ],
    coreVocab: [
      { word: '著作権', reading: 'ちょさくけん', meaning: 'Quyền tác giả / bản quyền' },
      { word: '倫理観', reading: 'りんりかん', meaning: 'Quan điểm đạo đức nghề nghiệp' },
      { word: 'アルゴリズム', reading: 'あるごりずむ', meaning: 'Thuật toán xử lý' },
      { word: 'バイアス', reading: 'ばいあす', meaning: 'Thiên kiến lệch chuẩn dữ liệu' },
      { word: '個人情報保護', reading: 'こじんじょうほうほご', meaning: 'Bảo vệ dữ liệu cá nhân' },
      { word: '規制', reading: 'きせい', meaning: 'Quy định ràng buộc pháp lý' },
      { word: 'クリエイター', reading: 'くりえいたー', meaning: 'Người sáng tạo nội dung' },
      { word: '検証', reading: 'けんしょう', meaning: 'Kiểm định thẩm tra' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Xoay quanh vấn đề bản quyền đối với các tác phẩm hình ảnh do AI tạo sinh ra, hiện các chuyên gia luật vẫn đang tranh luận gay gắt.',
        'Bản tin công nghệ pháp lý',
        '著作権を めぐって',
        [
          ['bản quyền', '著作権', 'ちょさくけん'],
          ['tác phẩm tạo sinh', '生成作品 / 生成物', 'せいせいさくひん / せいせいぶつ'],
        ],
        [
          ['生成[せいせい]AIが生[う]み出[だ]した画像[がぞう]の著作権[ちょさくけん]をめぐって、法律[ほうりつ]の専門家[せんもんか]たちの間[あいだ]で激[はげ]しい議論[ぎろん]が交[か]わされています。', 'Tranh luận chuẩn xác bằng をめぐって + 交わされる!'],
          ['AIによる創作物[そうさくぶつ]の権利帰属[けんりきぞく]をめぐり、法整備[ほうせいび]を急[いそ]ぐべきだという声[こえ]が高[たか]まっています。', 'Sắc thái nghị trường luật pháp'],
        ],
        ['著作権', 'をめぐって', '議論'],
        [
          ['著作権', 'ちょさくけん', 'Quyền sở hữu tác giả (Copyright)', 'Chữ không thể thiếu ở tin tức công nghệ sáng tạo và xuất bản!'],
          ['議論を交わす', 'ぎろんをかわす', 'Trao đổi thảo luận qua lại sôi nổi', 'Cặp động từ chuẩn mực đi kèm 意見・議論 (cũng dùng bị động 交わされる).'],
        ],
        'Gặp từ bản quyền sở hữu trí tuệ ở Nhật: 著作権 (bản quyền tác giả), 特許 (bằng sáng chế), 知的財産 (tài sản trí tuệ).',
      ),
      itemWithDiff(
        2,
        1,
        'Nếu dữ liệu đầu vào dùng để huấn luyện mô hình mang sẵn thiên kiến lịch sử, kết quả phán đoán của thuật toán cũng khó lòng công bằng được.',
        'Phân tích kỹ thuật dữ liệu AI',
        'バイアスを 含んで いる ようでは',
        [
          ['thiên kiến', 'バイアス / 偏り', 'ばいあす / かたより'],
          ['công bằng', '公平', 'こうへい'],
        ],
        [
          ['学習用[がくしゅうよう]データそのものに歴史的[れきしてき]なバイアスが含[ふく]まれているようでは、アルゴリズムの判断[はんだん]も公平[こうへい]であるはずがありません。', 'Lập luận sắc bén bằng 〜ようでは + はずがない!'],
          ['偏[かたよ]ったデータをもとに訓練[くんれん]されたモデルは、知[し]らず知[し]らずのうちに不公平[ふこうへい]な結論[けつろん]を導[みちび]きかねません。', 'Dùng thành ngữ 知らず知らずのうちに (một cách vô thức không hay biết)'],
        ],
        ['データ', 'バイアス', 'アルゴリズム'],
        [
          ['バイアス', 'ばいあす', 'Định kiến / thiên lệch thống kê (Bias)', 'Gõ baiasu → バイアス.'],
          ['知らず知らずのうちに', 'しらずしらずのうちに', 'Một cách âm thầm tự nhiên không ai hay biết', 'Cụm từ văn phong học thuật N1 cực hay!'],
        ],
        'Tính công bằng minh bạch trong AI được gọi tại Nhật là AIの公平性 (こうへいせい) và 説明可能性 (khả năng giải thích được)!',
      ),
      itemWithDiff(
        3,
        1,
        'Dù công cụ dịch thuật hay tóm tắt thông minh tiện lợi đến mấy đi nữa, trách nhiệm kiểm chứng tính xác thực cuối cùng vẫn thuộc về con người.',
        'Quy tắc sử dụng AI tại tòa soạn / doanh nghiệp',
        'どれほど 〜といえども、責任は 〜にある',
        [
          ['kiểm chứng', '裏付け検証', 'うらづけけんしょう'],
          ['xác thực', '正確性 / 事実確認', 'せいかくせい / じじつかくにん'],
        ],
        [
          ['AIツールがどれほど高度[こうど]だといえども、最終的[さいしゅうてき]に事実[じじつ]を検証[けんしょう]する責任[せきにん]は人間側[にんげんがわ]にあります。', 'Ranh giới trách nhiệm rõ ràng bằng といえども'],
          ['自動化[じどうか]がいかに進[すす]んだとはいえ、誤情報[ごじょうほう]を見抜[みぬ]く倫理[りんり]的責任[てきせきにん]を機械[きかい]に丸投[まるな]げするわけにはいきません。', 'Động từ đắt giá: 丸投げする (đẩy hết trách nhiệm qua người khác)!'],
        ],
        ['ツール', 'といえども', '検証'],
        [
          ['丸投げする', 'まるなげする', 'Đẩy khoán trắng hết trách nhiệm sang bên khác mà không kiểm soát', 'Rất hay gặp trong phê phán quản trị dự án Nhật!'],
          ['見抜く', 'みぬく', 'Nhìn thấu xuyên qua lớp vỏ ngoài để phát hiện sự thật/lỗi sai', 'Hậu tố 〜抜く ghép với 見る!'],
        ],
        'Động từ phán đoán sâu: 嘘を見抜く (nhìn thấu lời dối), 本質を見極める (nhìn rõ bản chất cốt lõi).',
      ),
      itemWithDiff(
        4,
        1,
        'Các nhà phát triển phần mềm không thể vì chạy theo tốc độ thu thập người dùng mà xem nhẹ sự đồng thuận minh bạch về dữ liệu cá nhân.',
        'Đạo đức phát triển ứng dụng theo luật bảo vệ dữ liệu',
        '〜を 名目に 〜べからず / べきではない',
        [
          ['sự đồng thuận', '同意 / オプトイン', 'どうい / おぷといん'],
          ['xem nhẹ', '軽視する / おろそかにする', 'けいしする / おろそかにする'],
        ],
        [
          ['開発者[かいはつしゃ]は成長[せいちょう]スピードを優先[ゆうせん]するあまり、ユーザーからの明確[めいかく]な個人情報[こじんじょうほう]の同意[どうい]を軽視[けいし]してはなりません。', 'Dùng N1 〜するあまり (vì quá mải mê tới mức...) + してはなりません!'],
          ['ビジネス拡大[かくだい]の名目[めいもく]のもとに、プライバシー保護[ほご]の基本原則[きほんげんそく]をおろそかにすべからずです。', 'Cấm điều lệ trang trọng N1: すべからず!'],
        ],
        ['スピード', 'ユーザー', 'プライバシー'],
        [
          ['〜するあまり', '〜するあまり', 'Vì quá mức V mà vô tình dẫn đến hệ lụy tiêu cực', 'Dùng với tâm lý/nỗ lực thái quá: 焦るあまり (vì vội quá), 喜ぶあまり (vì mừng quá)!'],
          ['軽視する / おろそかにする', 'けいしする / おろそかにする', 'Xem nhẹ / bỏ bê lơ là bổn phận', 'Cặp đồng nghĩa chuẩn văn phong luật N1!'],
        ],
        'Động từ nghiêm chỉnh chỉ việc sao nhãng nền tảng: おろそかにする (基礎をおろそかにしてはならない = không được coi nhẹ gốc rễ!).',
      ),
      itemWithDiff(
        5,
        2,
        'Chính nhờ có một khung pháp lý linh hoạt vừa bảo vệ quyền lợi người sáng tạo vừa tạo không gian thử nghiệm cho các nhóm trẻ mới hình thành.',
        'Cân bằng giữa kiểm soát và đổi mới',
        '〜と 〜の 両立なくしては',
        [
          ['người sáng tạo', 'クリエイター', 'くりえいたー'],
          ['đổi mới sáng tạo', 'イノベーション', 'いのべーしょん'],
        ],
        [
          ['クリエイターの権利保護[けんりほご]とイノベーションの促進[そくしん]との両立[りょうりつ]なくしては、健全[けんぜん]なデジタル文化[ぶんか]の発展[はってん]は望[のぞ]めません。', 'Nhấn cân bằng hai vế bằng 両立 + なくしては!'],
          ['厳格[げんかく]なルールと挑戦[ちょうせん]できる自由度[じゆうど]が相[あい]まってこそ、新しい価値[あたらしいかち]が生[う]まれていくのです。', 'Dùng N1 相まって (cộng hưởng hòa quyện cùng nhau)!'],
        ],
        ['クリエイター', 'イノベーション', '両立'],
        [
          ['両立', 'りょうりつ', 'Đạt cân bằng song song cả hai mục tiêu tưởng chừng trái nhau', 'Ví dụ đời sống: 仕事と育児の両立 (cân bằng việc công ty & nuôi con)!'],
          ['相まって', 'あいまって', 'Hai yếu tố cộng hưởng đan xen lẫn nhau tạo nên kết quả lớn', 'Chữ 相 đọc là あい (あいまって)!'],
        ],
        'N1 cực hay dùng cấu trúc: AとBとが相まって ("Nhờ A và B cộng hưởng đan xen với nhau mà...").',
      ),
      itemWithDiff(
        6,
        2,
        'Khi xảy ra sự cố lộ lọt dữ liệu nhạy cảm, doanh nghiệp không có quyền che giấu mà phải nhanh chóng công bố minh bạch cho người dùng bị ảnh hưởng.',
        'Quy trình xử lý khủng hoảng dữ liệu',
        '隠蔽する べからず / まじき 行為だ',
        [
          ['che giấu', '隠す / 隠蔽する', 'かくす / いんぺいする'],
          ['công bố', '公表する / 開示する', 'こうひょうする / かいじする'],
        ],
        [
          ['データ漏[も]れが発覚[はっかく]した際[さい]、企業[きぎょう]が事実[じじつ]を隠蔽[いんぺい]するなどあってはならないことであり、速[すみ]やかに被害者[ひがいしゃ]へ開示[かいじ]すべきです。', 'Cảnh báo chuẩn quản trị khủng hoảng (インシデント対応)'],
          ['セキュリティ事故[じこ]を隠[かく]し通[とお]すなど、顧客[こきゃく]の信頼[しんらい]を裏切[うらぎ]るあるまじき行為[こうい]にほかなりません。', 'Dùng thành thạo N1 まじき (hành vi không thể tha thứ với tư cách đó)!'],
        ],
        ['データ', '事実', 'まじき'],
        [
          ['〜まじき + N', '〜まじき', 'Hành động không xứng đáng / tuyệt đối không thể chấp nhận đối với cương vị N!', 'Chỉ gắn danh từ nghề nghiệp/tư cách trước: 医者にあるまじき, プロにあるまじき態度!'],
          ['速やかに', 'すみやかに', 'Nhanh chóng khẩn trương ngay', 'Phó từ hành chính rất trang trọng thay cho 早く.'],
        ],
        'Nhớ cụm pháp lý chuẩn Luật Bảo vệ Dữ liệu cá nhân: 速やかに報告・公表する (khẩn trương báo cáo và công bố minh bạch).',
      ),
      itemWithDiff(
        7,
        2,
        'Không chỉ riêng ngành phần mềm mà ngay cả trong y học chẩn đoán hình ảnh, độ chính xác của mô hình phân tích thông minh cũng đã vượt xa kỳ vọng ban đầu.',
        'Ứng dụng tích cực AI y khoa',
        '〜に 至っては / 〜を もとに',
        [
          ['chẩn đoán hình ảnh', '画像診断', 'がぞうしんだん'],
          ['vượt xa kỳ vọng', '期待を大きく上回る', 'きたいをおおきくうわまわる'],
        ],
        [
          ['ソフトウェア業界[ぎょうかい]のみならず医療[いりょう]の画像診断[がぞうしんだん]の分野[ぶんや]に至[いた]っては、AIの精度[せいど]は当初[とうしょ]の予想[よそう]をはるかに上回[うわまわ]っています。', 'Nhấn trường hợp tiêu biểu nổi bật hơn nữa bằng に至っては!'],
          ['医療[いりょう]現場[げんば]での解析[かいせき]アルゴリズムにいたっては、熟練医[じゅくれんい]を見事[みごと]に補佐[ほさ]するレベルに達[たっ]しました。', 'Dùng với 補佐 (hỗ trợ đắc lực) và アルゴリズム'],
        ],
        ['ソフトウェア', 'に至っては', '精度'],
        [
          ['Nに至っては', 'Nにいたっては', 'Đến mức riêng trường hợp N nổi cộm thì lại càng...', 'Thường nêu một ví dụ cực đoan/nổi bật làm bật luận điểm!'],
          ['はるかに上回る', 'はるかにうわまわる', 'Vượt xa bỏ cách một khoảng dài', 'Phó từ はるかに luôn đi với chênh lệch lớn!'],
        ],
        'Cặp phó từ chênh lệch lớn: はるかに (vượt xa hẳn), 圧倒的に (áp đảo hoàn toàn).',
      ),
      itemWithDiff(
        8,
        2,
        'Trước khi triển khai tính năng tự động hóa ra toàn hệ thống, đội ngũ kỹ sư phải tiến hành kiểm thử tải và vá mọi lỗ hổng rò rỉ dữ liệu tiềm ẩn.',
        'Quy chuẩn kiểm thử hệ thống production',
        '〜に 先立ち、徹底すべし',
        [
          ['kiểm thử tải', '負荷テスト', 'ふかてすと'],
          ['vá lỗ hổng', '脆弱性を修正する', 'ぜいじゃくせいをしゅうせいする'],
        ],
        [
          ['自動化機能[じどうかきのう]の本番導入[ほんばんどうにゅう]に先立[さきだ]ち、エンジニアチームは徹底的[てっていてき]な負荷[ふか]テストを実施[じっし]して潜在的[せんざいてき]なリスクを排除[はいじょ]しなければなりません。', 'Tư duy Security & Load Testing chuẩn Production bằng 潜在的 + 負荷テスト!'],
          ['新[しん]システム稼働[かどう]にあたり、ボトルネックの検証[けんしょう]と脆弱性対策[ぜいじゃくせいたいさく]を万全[ばんぜん]にしておくべきです。', 'Cụm từ chuyên môn DevOps Nhật Bản ボトルネック (điểm nghẽn)!'],
        ],
        ['エンジニア', 'テスト', 'リスク'],
        [
          ['負荷テスト / ボトルネック', 'ふかてすと / ぼとるねっく', 'Kiểm thử chịu tải (Load test) / Điểm thắt cổ chai (Bottleneck)', 'Thuật ngữ cốt lõi xây dựng server chịu tải lớn bằng k6 / Redis!'],
          ['潜在的', 'せんざいてき', 'Tiềm ẩn chưa bộc lộ ra ngoài', 'Ngược lại là 顕在的 (hiện hữu rõ ràng).'],
        ],
        'Từ chuyên môn bảo mật DAST/SAST tại Nhật: 脆弱性 (ぜいじゃくせい = lỗ hổng bảo mật), 検証 (kiểm chứng), 遮断 (chặn đứng).',
      ),
      itemWithDiff(
        9,
        3,
        'Mặc dù tốc độ xử lý thông tin của máy móc vượt xa trí óc con người, nhưng khả năng đặt ra những câu hỏi mang tính nhân bản vẫn là điều máy móc khó mà chạm tới.',
        'Bàn về ranh giới trí tuệ N1',
        '〜て やまない / 及びも つかない',
        [
          ['trí óc con người', '人間の知性', 'にんげんのちせい'],
          ['khó mà chạm tới', '及びもつかない', 'およびもつかない'],
        ],
        [
          ['情報処理[じょうほうしょり]の速[はや]さでこそ機械[きかい]に及[およ]びもつきませんが、本質的[ほんしつてき]な問[と]いを立[た]てる力[ちから]は人間[にんげん]ならではのものだと言[い]えるでしょう。', 'So sánh súc tích bằng 及びもつかない (không thể sánh bằng) và ならでは!'],
          ['計算力[けいさんりょく]ではAIに譲[ゆず]るものの、人間味[にんげんみ]のある共感力[きょうかんりょく]だけは機械[きかい]には真似[まね]し得[え]ない領域[りょういき]です。', 'Nhấn giới hạn bất khả xâm phạm với 〜し得ない (không tài nào làm nổi)!'],
        ],
        ['AI', 'ならでは', '領域'],
        [
          ['Vます + 得ない (えない)', 'えない', 'Tuyệt đối không thể nào xảy ra / làm nổi (trạng thái bất khả thi)', 'Phủ định mạnh nhất văn N1: あり得ない (không thể có), 真似し得ない (không thể bắt chước nổi)!'],
          ['人間味', 'にんげんみ', 'Chất người ấm áp tình cảm', 'Danh từ ghép thêm hậu tố み sắc thái trừu tượng rất hay!'],
        ],
        'Cặp ngữ pháp năng lực văn viết N1: Vます + 得る (うる/える = hoàn toàn có thể xảy ra) ↔ Vます + 得ない (えない = không đời nào có thể)!',
      ),
      itemWithDiff(
        10,
        3,
        'Chỉ vì nôn nóng tối đa hóa lợi nhuận ngắn hạn mà đánh đổi niềm tin dài lâu với cộng đồng người dùng thực sự là sai lầm chiến lược không đáng xảy ra.',
        'Phê bình tầm nhìn sản phẩm ngắn hạn',
        '〜ては ならない / ほか ならない',
        [
          ['tối đa hóa', '最大化する', 'さいだいかする'],
          ['đánh đổi', '損なう / 犠牲にする', 'そこなう / ぎせいにする'],
        ],
        [
          ['目先[めさき]の利益[りえき]を最大化[さいだいか]しようとするあまり、長年築[ながねんきず]いてきたコミュニティとの信頼[しんらい]を犠牲[ぎせい]にすることなどあってはなりません。', 'Phối hợp đôi N1: ようとするあまり + あってはならない!'],
          ['短期的[たんきてき]な数字[すうじ]を追[お]うために信頼[しんらい]を損[そこ]なうのは、経営上[けいえいじょう]の致命的[ちめいてき]な過[あやま]ちにほかならないのです。', 'Khẳng định lỗi nghiêm trọng bằng 致命的な過ち'],
        ],
        ['コミュニティ', '信頼', 'にほかならない'],
        [
          ['信頼を損なう', 'しんらいをそこなう', 'Làm tổn hại xói mòn niềm tin', 'Động từ văn viết N1 cao cấp 損なう (làm hỏng hại uy tín/sức khỏe)!'],
          ['致命的', 'ちめいてき', 'Mang tính chí mạng sống còn', 'Chú ý dùng trong phê bình lỗi kiến trúc nghiêm trọng!'],
        ],
        'Thuộc lòng cặp động từ: 信頼を築く (xây dựng niềm tin) ↔ 信頼を損なう / 失墜させる (làm sụp đổ niềm tin).',
      ),
      itemWithDiff(
        11,
        3,
        'Để xây dựng hệ sinh thái công nghệ phục vụ thật sự cho giáo dục nhân văn, chúng ta cần liên tục lắng nghe cả tiếng nói từ những vùng khó khăn nhất.',
        'Tầm nhìn EdTech nhân văn',
        '〜に 即して / を よそに せず',
        [
          ['hệ sinh thái', 'エコシステム', 'えこしすてむ'],
          ['thực tế địa phương', '現場の実情に即して', 'げんばのじつじょうにそくして'],
        ],
        [
          ['真[しん]に教育[きょういく]へ貢献[こうけん]するテック・エコシステムを築[きず]くには、都市部[としぶ]だけでなく地方[ちほう]の実情[じつじょう]に即[そく]した丁寧[ていねい]な耳[みみ]の傾[かたむ]け方[かた]が求[もと]められます。', 'Ứng dụng mẫu N1 chuẩn mực: 実情に即して (bám sát sát sao với thực tế sinh động)!'],
          ['便利[べんり]な都市[とし]の論理[ろんり]だけで進[すす]めるのではなく、情報格差[じょうほうかくさ]のある地域[ちいき]の声[こえ]にも寄り添[よりそ]うべきです。', 'Cụm từ nhân văn sâu sắc 寄り添う (đồng hành sát cánh)!'],
        ],
        ['エコシステム', 'に即して', '声'],
        [
          ['Nに即して', 'Nにそくして', 'Bám sát dựa sát theo thực tế/chứng cứ/quy tắc cụ thể N', 'Văn phong N1 chuẩn hơn に沿って khi nói bám thực trạng thực tế (事実に即して)!'],
          ['寄り添う', 'よりそう', 'Sát cánh sẻ chia đồng cảm cùng', 'Một trong những động từ được người Nhật yêu thích nhất hiện nay!'],
        ],
        'Hai từ N1 đẹp nhất về sự thấu hiểu xã hội: 実情に即した支援 (hỗ trợ bám sát thực cảnh) và 人に寄り添う設計 (thiết kế hướng về con người).',
      ),
      itemWithDiff(
        12,
        3,
        'Dù tương lai trí tuệ nhân tạo có tiến xa đến bậc nào, tinh thần cầu thị không ngừng hoàn thiện bản thân vẫn là điều đáng trân quý nhất ở con người chúng ta.',
        'Thông điệp triết lý khép lại bộ luyện N1',
        '〜て やまない / 〜ならざるを 得ない',
        [
          ['tiến xa', '進化を遂げる', 'しんかをとげる'],
          ['trân quý', '尊い / 敬意を払う', 'とうとい / けいいをはらう'],
        ],
        [
          ['将来[しょうらい]AIがどれほど驚異的[きょういてき]な進化[しんか]を遂[と]げようとも、自分自身[じぶんじしん]を高[たか]め続[つづ]けようとする人間[にんげん]の探究心[たんきゅうしん]の尊[とうと]さだけは、いつまでも変[か]わらず輝[かがや]き続[つづ]けるものだと信[しん]じてやみません。', 'Kết thúc đỉnh cao bằng N1: 〜てやみません (hằng tin tưởng thiết tha không nguôi)!'],
          ['どれほど時代[じだい]が移[うつ]り変[か]わろうとも、謙虚[けんきょ]に学[まな]び直[なお]し続[つづ]ける姿勢[しせい]こそ、私[わたし]たちが誇[ほこ]りに思[おも]うべき人間[にんげん]の力[ちから]にほかなりません。', 'Chốt bài sâu sắc hoàn mỹ trình độ JLPT N1!'],
        ],
        ['進化', 'てやみません', '誇り'],
        [
          ['〜てやまない', '〜てやまない', 'Mong ước / tin tưởng / yêu mến khôn nguôi từ tận đáy lòng', 'Chỉ dùng với động từ tâm lý cao đẹp: 願ってやまない (chúc cầu thiết tha), 敬愛してやまない, 期待してやまない!'],
          ['進化を遂げる', 'しんかをとげる', 'Đạt tới bước tiến hóa đột phá lớn', 'Động từ văn viết cấp cao 遂げる (toàn thành kỳ tích)!'],
        ],
        'Sức sáng tạo & lương tri con người chính là giá trị vượt lên trên mọi công cụ công nghệ!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n1-12-kinh-te-vi-mo-chien-luoc-va-quan-tri-n1',
    level: 'N1',
    orderIndex: 12,
    difficulty: 2,
    title: 'Bài 12: Kinh tế Vĩ mô, Chuỗi cung ứng & Chiến lược Doanh nghiệp (JLPT N1)',
    topic: 'Kinh tế Vĩ mô & Quản trị N1',
    description:
      'Làm chủ văn phong báo kinh tế Nikkei trình độ N1: tái cấu trúc chuỗi cung ứng (サプライチェーン), phân tán rủi ro (リスクヘッジ), quản trị minh bạch và đổi mới sáng tạo.',
    targetGrammar: [
      {
        pattern: '〜を 踏まえたうえで / 〜に 即して / 〜ざるを 得ない',
        meaning: 'Ra quyết định chiến lược căn cứ thực tiễn biến động thị trường',
        usageNote: 'Kết cấu chặt chẽ đặc trưng trong báo cáo tài chính và họp cổ đông N1.',
      },
      {
        pattern: '〜に かかわる / 〜を ものともせず / 〜に とどまらず',
        meaning: 'Đánh giá tầm ảnh hưởng sống còn và đột phá xuyên biên giới',
        usageNote: 'Kết hợp nhuần nhuyễn các thuật ngữ Katakana thương mại cấp cao.',
      },
    ],
    coreVocab: [
      { word: 'サプライチェーン', reading: 'さぷらいちぇーん', meaning: 'Chuỗi cung ứng toàn cầu' },
      { word: 'リスクヘッジ', reading: 'りすくへっじ', meaning: 'Phòng ngừa phân tán rủi ro' },
      { word: 'ガバナンス', reading: 'がばなんす', meaning: 'Quản trị doanh nghiệp minh bạch' },
      { word: 'ステークホルダー', reading: 'すてーくほるだー', meaning: 'Các bên liên quan' },
      { word: 'インフレ', reading: 'いんふれ', meaning: 'Lạm phát kinh tế' },
      { word: '買収 / M&A', reading: 'ばいしゅう', meaning: 'Mua bán sáp nhập doanh nghiệp' },
      { word: '黒字転換', reading: 'くろじてんかん', meaning: 'Chuyển lỗ thành có lãi' },
      { word: '収益構造', reading: 'しゅうえきこうぞう', meaning: 'Cấu trúc sinh lời kinh doanh' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Trước tình hình chi phí nguyên vật liệu tăng cao kỷ lục, nhiều doanh nghiệp sản xuất buộc phải xem xét lại toàn bộ chuỗi cung ứng toàn cầu.',
        'Báo cáo tài chính doanh nghiệp',
        '〜を 受け / 〜ざるを 得ない',
        [
          ['chi phí nguyên vật liệu', '原材料コスト', 'げんざいりょうこすと'],
          ['chuỗi cung ứng', 'サプライチェーン', 'さぷらいちぇーん'],
        ],
        [
          ['原材料[げんざいりょう]コストの歴史的[れきしてき]な高騰[こうとう]を受[う]け、多[おお]くのメーカーがグローバルなサプライチェーンの抜本的[ばっぽんてき]な見直[みなお]しを迫[せま]られざるを得[え]なくなっている。', 'Dùng kết cấu chuẩn kinh tế N1: 高騰を受け + 見直し + ざるを得ない!'],
          ['素材価格[そざいかかく]の急騰[きゅうとう]に直面[ちょくめん]し、製造業[せいぞうぎょう]各社[かくしゃ]は供給網[きょうきゅうもう]の全体像[ぜんたいぞう]を再構築[さいこうちく]せざるを得[え]ない状況[じょうきょう]だ。', 'Rõ nét gọn gàng chuẩn phân tích'],
        ],
        ['コスト', 'サプライチェーン', 'ざるを得ない'],
        [
          ['高騰', 'こうとう', 'Giá cả tăng vọt phi mã', 'Chỉ dùng cho giá cả / chi phí / cổ phiếu (không dùng cho nhiệt độ)!'],
          ['抜本的', 'ばっぽんてき', 'Triệt để tận gốc rễ', 'Thường đi với 改革 (cải cách) hoặc 見直し (rà soát lại toàn diện)!'],
        ],
        'Từ khóa báo kinh tế mỗi ngày: サプライチェーン (chuỗi cung ứng) & 原材料高騰 (bão giá nguyên liệu)!',
      ),
      itemWithDiff(
        2,
        1,
        'Để phòng ngừa rủi ro phụ thuộc vào một thị trường duy nhất, ban giám đốc đã quyết định mở rộng đầu tư sang Đông Nam Á.',
        'Quyết định mở rộng thị trường',
        'リスクヘッジ の ため / 〜に 踏み切る',
        [
          ['phòng ngừa rủi ro', 'リスクヘッジ', 'りすくへっじ'],
          ['mở rộng đầu tư', '投資に踏み切る', 'とうしにふみきる'],
        ],
        [
          ['単一[たんいつ]市場[しじょう]への過度[かど]な依存[いぞん]を避[さ]けてリスクヘッジを図[はか]るため、経営陣[けいえいじん]は東南[とうなん]アジアへの新規[しんき]投資[とうし]に踏[ふ]み切[き]った。', 'Động từ chiến lược đắt giá: 踏み切る (quyết đoán dấn bước thực hiện quyết định lớn)!'],
          ['分散[ぶんさん]投資[とうし]による危機[きき]回避[かいひ]を目的[もくてき]として、当社[とうしゃ]はASEAN地域[ちいき]への拠点[きょてん]拡大[かくだい]を決定[けってい]した。', 'Văn phong thông cáo đầu tư'],
        ],
        ['リスクヘッジ', 'マーケット', '踏み切る'],
        [
          ['リスクヘッジ', 'りすくへっじ', 'Phòng hộ phân tán rủi ro (Risk hedging)', 'Cực hay dùng trong họp chiến lược công ty Nhật!'],
          ['踏み切る', 'ふみきる', 'Hạ quyết tâm làm việc lớn sau khi cân nhắc kỹ', 'Collocation vàng: 値上げに踏み切る (tăng giá), 投資に踏み切る!'],
        ],
        'Khi công ty Nhật tung nước cờ mới sau thời gian dài suy tính, họ luôn dùng động từ 踏み切る!',
      ),
      itemWithDiff(
        3,
        1,
        'Chỉ khi tăng cường tính minh bạch trong quản trị doanh nghiệp thì niềm tin của các cổ đông mới có thể được giữ vững lâu dài.',
        'Hội nghị đại hội cổ đông',
        '〜て はじめて / ガバナンス 強化',
        [
          ['tính minh bạch', '透明性', 'とうめいせい'],
          ['quản trị doanh nghiệp', 'ガバナンス', 'がばなんす'],
        ],
        [
          ['企業[きぎょう]ガバナンスの透明性[とうめいせい]を徹底[てってい]してはじめて、株主[かぶぬし]をはじめとするステークホルダーからの信頼[しんらい]を長期[ちょうき]的[てき]に維持[いじ]することができる。', 'Hội tụ trọn bộ thuật ngữ hội đồng quản trị: ガバナンス + ステークホルダー!'],
          ['内部統制[ないぶとうせい]と情報開示[じょうほうかいじ]の健全化[けんぜんか]なくしては、投資家[とうしか]の揺[ゆ]るぎない支持[しじ]は決[けっ]して得[え]られない。', 'Khẳng định rắn chắc bằng 〜なくしては'],
        ],
        ['ガバナンス', 'ステークホルダー', 'はじめて'],
        [
          ['ステークホルダー', 'すてーくほるだー', 'Tất cả các bên liên quan (cổ đông, khách hàng, nhân viên, đối tác)', 'Khác với 株主 (chỉ riêng cổ đông)!'],
          ['ガバナンス', 'がばなんす', 'Quản trị công ty (Corporate Governance)', 'Thường cặp đôi với コンプライアンス (tuân thủ pháp luật)!'],
        ],
        'Bộ đôi thuật ngữ cốt lõi của mọi công ty niêm yết Nhật Bản: ガバナンス & コンプライアンス!',
      ),
      itemWithDiff(
        4,
        2,
        'Trong bối cảnh tỷ giá hối đoái biến động thất thường, việc điều chỉnh cấu trúc chi phí nội bộ là bài toán cấp thiết hơn bao giờ hết.',
        'Phân tích tài chính quý',
        '〜に あって / 急務 と なっている',
        [
          ['tỷ giá hối đoái', '為替レート', 'かわせれーと'],
          ['bài toán cấp thiết', '喫緊の課題 / 急務', 'きっきんのかだい / きゅうむ'],
        ],
        [
          ['為替[かわせ]レートが激[はげ]しく乱高下[らんこうげ]する環境下[かんきょうか]にあって、社内[しゃない]のコスト構造[こうぞう]を見直[みなお]すことはまさに喫緊[きっきん]の課題[かだい]である。', 'Từ vựng N1 đỉnh cao: 乱高下 (lên xuống dữ dội) & 喫緊 (cấp bách ngay tức thì)!'],
          ['通貨[つうか]変動[へんどう]リスクが高[たか]まる今[いま]、固定費[こていひ]を最適化[さいてきか]して収益[しゅうえき]体質[たいしつ]を強化[きょうか]することが何[なに]よりの急務[きゅうむ]だ。', 'Rành mạch chuẩn CFO'],
        ],
        ['レート', 'コスト', '喫緊の課題'],
        [
          ['為替レート', 'かわせれーと', 'Tỷ giá quy đổi ngoại tệ (Forex)', 'Chữ 替 đọc là かわせ — từ không thể thiếu khi làm việc với công ty Nhật!'],
          ['乱高下', 'らんこうげ', 'Biến động trồi sụt dữ dội liên tục', 'Cực hay dùng cho biểu đồ giá cổ phiếu / tỷ giá yên!'],
        ],
        'Đọc chính xác Kanji N1: 喫緊 (きっきん = khẩn thiết cấp bách) và 乱高下 (らんこうげ = trồi sụt thất thường)!',
      ),
      itemWithDiff(
        5,
        2,
        'Nhờ chuyển đổi mô hình sang thu phí định kỳ hàng tháng thay vì bán đứt một lần, công ty đã đạt mức tăng trưởng doanh thu ổn định và chuyển lỗ thành lãi.',
        'Case study SaaS / Business Model',
        '〜を 契機 に / 黒字転換を 果たす',
        [
          ['thu phí định kỳ', 'サブスクリプション', 'さぶすくりぷしょん'],
          ['chuyển lỗ thành lãi', '黒字転換を果たす', 'くろじてんかんをはたす'],
        ],
        [
          ['買[か]い切[き]り型[がた]から月額[げつがく]サブスクリプション型[がた]へとビジネスモデルを転換[てんかん]したことで、安定[あんてい]収益[しゅうえき]が定着[ていちゃく]しついに黒字転換[くろじてんかん]を果[は]たした。', 'Áp dụng khái niệm SaaS Nhật: 買い切り型 (bán đứt) → サブスク (thuê bao)!'],
          ['リカーリング収益[しゅうえき]モデルへの移行[いこう]が軌道[きどう]に乗[の]り、赤字[あかじ]から力強[ちからづよ]いV字[ぶいじ]回復[かいふく]を遂[と]げた。', 'Tự hào với V字回復 (phục hồi hình chữ V ngoạn mục)!'],
        ],
        ['サブスクリプション', 'ビジネスモデル', '黒字転換'],
        [
          ['サブスクリプション', 'さぶすくりぷしょん', 'Mô hình thuê bao định kỳ (hay gọi tắt là サブスク)', 'Katakana phổ biến khắp ứng dụng hiện đại!'],
          ['黒字転換', 'くろじてんかん', 'Bước ngoặt chuyển từ âm (赤字) sang có lợi nhuận dương (黒字)', 'Từ mừng tin chiến thắng kinh doanh!'],
        ],
        'Ghi nhớ bộ đôi màu sắc kinh doanh Nhật: 赤字 (lỗ - viết mực đỏ) ↔ 黒字 (lãi - viết mực đen)!',
      ),
      itemWithDiff(
        6,
        2,
        'Bất kể lạm phát đang làm thu hẹp chi tiêu hộ gia đình, những sản phẩm thực sự mang lại giá trị cốt lõi vẫn ghi nhận lượng đặt hàng tăng mạnh.',
        'Phân tích tâm lý tiêu dùng N1',
        '〜を よそに / 〜に かかわらず',
        [
          ['lạm phát', 'インフレ', 'いんふれ'],
          ['giá trị cốt lõi', '本質的な価値', 'ほんしつてきなかち'],
        ],
        [
          ['インフレによる消費[しょうひ]の冷[ひ]え込[こ]みをよそに、顧客[こきゃく]へ本質的[ほんしつてき]な価値[かち]を届[とど]けるサービスは引[ひ]き続[つづ]き力強[ちからづよ]い受注[じゅちゅう]を伸[の]ばしている。', 'Dùng をよそに cực chuẩn trong bối cảnh thị trường khó khăn!'],
          ['物価高[ぶっかだか]という逆風[ぎゃくふう]にもかかわらず、徹底的[てっていてき]にクオリティを磨[みが]き上[あ]げた製品[せいひん]だけは市場[しじょう]から選[えら]ばれ続[つづ]けている。', 'Dùng 逆風 (ngọn gió ngược khó khăn) & クオリティ (chất lượng)'],
        ],
        ['インフレ', 'クオリティ', 'をよそに'],
        [
          ['冷え込み', 'ひえこみ', 'Sự đóng băng chững lại (tiêu dùng / kinh tế / thời tiết)', 'Danh từ từ động từ 冷え込む!'],
          ['逆風', 'ぎゃくふう', 'Ngọn gió ngược (khó khăn thị trường) ↔ 追い風 (thuận buồm xuôi gió)', 'Cặp ẩn dụ gió kinh tế Nhật siêu hay!'],
        ],
        'Hai hình ảnh gió kinh tế: 追い風 (lợi thế xuôi chiều) vs 逆風 (bất lợi ngược gió)!',
      ),
      itemWithDiff(
        7,
        2,
        'Trước khi quyết định sáp nhập công ty khởi nghiệp đối tác, hội đồng thẩm định cần đánh giá kỹ sự tương đồng về văn hóa tổ chức chứ không chỉ nhìn vào bằng sáng chế.',
        'Chiến lược M&A doanh nghiệp',
        '〜のみならず / 〜を 踏まえたうえで',
        [
          ['sáp nhập', '買収 / M&A', 'ばいしゅう'],
          ['bằng sáng chế', '特許技術', 'とっきょぎじゅつ'],
        ],
        [
          ['スタートアップの買収[ばいしゅう]を決断[けつだん]する際[さい]には、保有[ほゆう]する特許[とっきょ]やテクノロジーのみならず、双方[そうほう]の組織文化[そしきぶんか]の親和性[しんわせい]を踏[ふ]まえたうえで慎重[しんちょう]に見極[みきわ]める必要[ひつよう]がある。', 'M&A chuẩn chuyên gia: 特許 (bằng sáng chế) + 親和性 (độ tương thích văn hóa)!'],
          ['経営統合[けいえいとうごう]を成功[せいこう]させるには、財務[ざいむ]デューデリジェンスに加[くわ]え企業[きぎょう]カルチャーの調和[ちょうわ]を見抜[みぬ]く視点[してん]が欠[か]かせない。', 'Dùng cụm chuyên môn デューデリジェンス (Due Diligence - thẩm định)!'],
        ],
        ['スタートアップ', 'カルチャー', '親和性'],
        [
          ['特許', 'とっきょ', 'Bằng sáng chế độc quyền (Patent)', 'Rất thường đi cùng động từ 取得する (đăng ký lấy được bằng)!'],
          ['親和性', 'しんわせい', 'Tính tương thích hòa hợp lẫn nhau (Compatibility)', 'Từ cao cấp cho cả mảng nhân sự & kỹ thuật!'],
        ],
        'Động từ 慎重に見極める (cân nhắc đánh giá nhìn thấu bản chất) dùng tuyệt đẹp cho mọi quyết định đầu tư!',
      ),
      itemWithDiff(
        8,
        3,
        'Một chiến lược marketing dù có chi ngân sách quảng cáo khổng lồ đến đâu đi nữa, nếu sản phẩm gốc không giữ chân được khách hàng thì cũng đành chịu thất bại.',
        'Nguyên tắc Product-Market Fit',
        'いくら 〜た ところで / 〜に 至っては',
        [
          ['ngân sách quảng cáo', 'マーケティング予算', 'まーけてぃんぐよさん'],
          ['giữ chân khách hàng', 'リテンション / 顧客定着', 'りてんしょん / こきゃくていちゃく'],
        ],
        [
          ['どれほど巨額[きょがく]のマーケティング予算[よさん]を投[とう]じたところで、製品[せいひん]自体[じたい]にリピートしたくなる魅力[みりょく]が欠[か]けていれば長期[ちょうき]的[てき]な定着[ていちゃく]には結[むす]びつかない。', 'Kết cấu 〜たところで sắc lẹm phản bác việc đốt tiền quảng cáo!'],
          ['派手[はで]なプロモーションで一時的[いちじてき]に人[ひと]を集[あつ]めたとて、肝心[かんじん]のユーザー体験[たいけん]が悪[わる]ければ穴[あな]の空[あ]いたバケツと同[おな]じだ。', 'Hình ảnh 穴の空いたバケツ (chiếc xô thủng đáy) kinh điển của dân Growth Marketing!'],
        ],
        ['マーケティング', 'プロモーション', 'たところで'],
        [
          ['穴の空いたバケツ', 'あなのあいたばけつ', 'Xô thủng đáy (đổ user vào đầu trên nhưng chảy hết xuống dưới vì lỗi sản phẩm)', 'Ẩn dụ tăng trưởng SaaS kinh điển!'],
          ['〜とて', '〜とて', 'Dẫu cho có làm thế đi nữa (dạng văn viết cao của 〜ても)', 'Thể hiện trình độ N1 tinh tế!'],
        ],
        'Biết thêm từ ngữ Product Growth cực chất: リピート率 (tỷ lệ quay lại) & 穴の空いたバケツ!',
      ),
      itemWithDiff(
        9,
        3,
        'Sự trì trệ trong việc ra quyết định của các tập đoàn lớn đôi khi lại trở thành cơ hội vàng cho các công ty nhỏ xoay trở nhanh bứt phá lên dẫn đầu.',
        'Cơ hội của doanh nghiệp tinh gọn',
        '〜を よそに / 〜に 乗じて',
        [
          ['tập đoàn lớn', '大手企業', 'おおてきぎょう'],
          ['xoay trở nhanh', '小回りが利く / スピード感', 'こまわりがきく / すぴーどかん'],
        ],
        [
          ['大手企業[おおてきぎょう]の意思決定[いしけってい]の鈍[にぶ]さをよそに、小回[こまわ]りの利[き]くベンチャー企業[きぎょう]が圧倒的[あっとうてき]なスピード感[かん]で市場[しじょう]シェアを奪[うば]い取[と]るケースが増[ふ]えている。', 'Miêu tả sắc nét bằng 小回りが利く (linh hoạt xoay xở nhanh trong ngách hẹp)!'],
          ['巨大[きょだい]組織[そしき]が会議[かいぎ]を重[かさ]ねて足踏[あしぶ]みしている間[あいだ]に、機動力[きどうりょく]に優[すぐ]れたチャレンジャーが一気[いっき]に主導権[しゅどうけん]を握[にぎ]る。', 'Tương phản 足踏み (dậm chân tại chỗ) với 機動力 (cơ động nhanh)!'],
        ],
        ['ベンチャー', 'シェア', '小回りが利く'],
        [
          ['小回りが利く', 'こまわりがきく', 'Vòng cua hẹp -> tổ chức gọn nhẹ xoay trở thích nghi cực nhanh', 'Vốn xuất phát từ xe nhỏ dễ quay đầu, nay khen startup rất đỉnh!'],
          ['意思決定', 'いしけってい', 'Quá trình ra quyết định chiến lược', 'Cụm từ xương sống của văn hóa công sở Nhật!'],
        ],
        'Ghi nhớ: ベンチャー企業 ở Nhật thường mang nghĩa công ty công nghệ khởi nghiệp năng động!',
      ),
      itemWithDiff(
        10,
        3,
        'Đừng chỉ vì chạy theo tốc độ tăng trưởng thần tốc trong một quý mà đánh đổi uy tín thương hiệu được xây dựng suốt nửa thế kỷ qua.',
        'Bài học quản trị rủi ro danh tiếng',
        '〜と 引き換え に / 〜べからず',
        [
          ['uy tín thương hiệu', 'ブランド価値 / 信用', 'ぶらんどうかち / しんよう'],
          ['đánh đổi', '引き換えにする', 'ひきかえにする'],
        ],
        [
          ['わずか一期[いっき]の目先[めさき]の急成長[きゅうせいちょう]と引[ひ]き換[か]えに、半世紀[はんせいき]にわたって築[きず]き上[あ]げてきたブランドへの信頼[しんらい]を損[そこ]なってはならない。', 'Nhấn mạnh sự đánh đổi không cân xứng bằng 〜と引き換えに!'],
          ['瞬間的[しゅんかんてき]な数字[すうじ]を追[お]うあまり、老舗[しにせ]の命[いのち]とも言[い]える顧客[こきゃく]からの信用[しんよう]を失[うしな]うような愚[おろ]かな選択[せんたく]は厳[きび]しく戒[いまし]めるべきだ。', 'Dùng chữ văn hóa đặc trưng Nhật: 老舗 (しにせ = cửa hàng/thương hiệu lâu đời hàng trăm năm)!'],
        ],
        ['ブランド', 'と引き換えに', '信頼'],
        [
          ['老舗', 'しにせ', 'Doanh nghiệp / quán truyền thống lâu đời giữ vững uy tín nhiều thế hệ', 'Chú ý cách đọc đặc biệt しにせ — cực hay xuất hiện ở bài đọc N1!'],
          ['〜と引き換えに', '〜とひきかえに', 'Đánh đổi lấy điều gì (bỏ cái A để đổi lấy cái B)', 'Rất đắt khi viết về bài toán đánh đổi!'],
        ],
        'Bí mật kanji N1: hai chữ 老舗 đọc hoàn toàn là しにせ (tiệm truyền thống lâu đời)!',
      ),
      itemWithDiff(
        11,
        3,
        'Không thể phủ nhận rằng sự bùng nổ của công nghệ tự động hóa đang buộc mỗi nhân viên văn phòng phải liên tục nâng cấp kỹ năng nếu không muốn bị tụt lại.',
        'Chủ đề Reskilling (Đào tạo lại)',
        '〜ことは 否定[ひてい]し えない / リスキリング',
        [
          ['đào tạo lại kỹ năng', 'リスキリング', 'りすきりんぐ'],
          ['tụt lại phía sau', '取り残される', 'とりのこされる'],
        ],
        [
          ['自動化[じどうか]技術[ぎじゅつ]の急速[きゅうそく]な普及[ふきゅう]により、すべてのお仕事[しごと]人[じん]にとってリスキリングを続[つづ]けなければ時代[じだい]に取[と]り残[のこ]される現実[げんじつ]は否定[ひてい]しようがない。', 'Đặt đúng từ thời sự lao động Nhật Bản: リスキリング (Reskilling)!'],
          ['DXの荒波[あらなみ]の中[なか]で、既存[きそん]のスキルに安住[あんじゅう]することなく学び直[まなびなお]しを重[かさ]ねる姿勢[しせい]こそがキャリアを守[まも]る唯一[ゆいいつ]の盾[たて]となる。', 'Gọn sắc và truyền cảm hứng: 安住する (ngủ quên trên vinh quang cũ)!'],
        ],
        ['リスキリング', 'スキル', '否定しようがない'],
        [
          ['リスキリング', 'りすきりんぐ', 'Học bổ sung kỹ năng số mới để thích nghi kỷ nguyên AI/DX', 'Thuật ngữ được chính phủ & doanh nghiệp Nhật đẩy mạnh nhất hiện nay!'],
          ['安住する', 'あんじゅうする', 'Bằng lòng ngủ quên ở vùng an toàn hiện tại', 'Động từ phê bình tinh tế sự lười đổi mới!'],
        ],
        'Từ nóng tại doanh nghiệp Nhật hôm nay: リスキリング (học lại kỹ năng số) & DX (デジタルトランスフォーメーション = chuyển đổi số)!',
      ),
      itemWithDiff(
        12,
        3,
        'Tăng trưởng kinh tế bền vững thực chất chỉ có ý nghĩa khi song hành cùng sự công bằng xã hội và cơ hội phát triển cho mọi tầng lớp nhân dân.',
        'Thông điệp phát triển kinh tế bao trùm',
        '〜て はじめて / 〜に ほかならない',
        [
          ['bền vững', 'サステナブル / 持続可能', 'さすてなぶる / じぞくかのう'],
          ['công bằng xã hội', '社会の公正性', 'しゃかいのこうせいせい'],
        ],
        [
          ['持続可能[じぞくかのう]な経済成長[けいざいせいちょう]とは、富[とみ]の偏[かたよ]りを是正[ぜせい]しあらゆる人々[ひとびと]に開[ひら]かれた成長[せいちょう]チャンスと両立[りょうりつ]してはじめて真[しん]の意味[いみ]を持[も]つものなのだ。', 'Khép lại bộ kinh tế bằng 富の偏りを是正する (chỉnh đốn phân hóa giàu nghèo) + てはじめて!'],
          ['単[たん]にGDPの数字[すうじ]が伸[の]びるだけでなく、社会[しゃかい]全体[ぜんたい]のウェルビーイングを高[たか]めるサステナブルな発展[はってん]こそ私[わたし]たちが目指[めざ]すべき未来[みらい]にほかならない。', 'Hoàn mỹ với ウェルビーイング (Well-being) & サステナブル!'],
        ],
        ['サステナブル', 'ウェルビーイング', 'てはじめて'],
        [
          ['ウェルビーイング', 'うぇるびーいんぐ', 'Trạng thái hạnh phúc toàn diện về vật chất & tinh thần (Well-being)', 'Khái niệm trung tâm trong báo cáo ESG doanh nghiệp Nhật!'],
          ['是正する', 'ぜせいする', 'Chỉnh đốn sửa lại điểm bất công sai lệch', 'Chú ý chữ 是 trong 是非 đọc ぜ!'],
        ],
        'Chúc mừng bạn đã chinh phục Bộ 12 với trọn vẹn thuật ngữ kinh tế N1 thực tế nhất từ Nhật Bản!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n1-13-moi-truong-nang-luong-va-xa-hoi-ben-vung-n1',
    level: 'N1',
    orderIndex: 13,
    difficulty: 2,
    title: 'Bài 13: Biến đổi Khí hậu, Năng lượng Xanh & Xã hội Bền vững (JLPT N1)',
    topic: 'Môi trường & Năng lượng N1',
    description:
      'Làm chủ đề tài nóng trong kỳ thi Đọc hiểu JLPT N1 suốt các năm qua: trung hòa carbon (カーボンニュートラル), kinh tế tuần hoàn (リサイクル), năng lượng tái tạo và bảo vệ sinh thái.',
    targetGrammar: [
      {
        pattern: '〜に とどまらず / 〜を 余儀なくされる / 〜なくしては',
        meaning: 'Phân tích hệ quả môi trường khẩn cấp buộc nhân loại thay đổi',
        usageNote: 'Từ vựng khoa học môi trường chuẩn chuyên đề JLPT N1.',
      },
      {
        pattern: '〜と 相まって / 〜に 即して / 〜て やまない',
        meaning: 'Kết hợp công nghệ xanh và trách nhiệm cộng đồng để bảo vệ Trái Đất',
        usageNote: 'Cách lập luận biện chứng cân bằng giữa kinh tế và sinh thái.',
      },
    ],
    coreVocab: [
      { word: 'カーボンニュートラル', reading: 'かーぼんにゅーとらる', meaning: 'Trung hòa phát thải carbon' },
      { word: '再生可能エネルギー', reading: 'さいせいかのうえねるぎー', meaning: 'Năng lượng tái tạo' },
      { word: '温室効果ガス', reading: 'おんしつこうかがす', meaning: 'Khí nhà kính' },
      { word: 'リサイクル / 循環型社会', reading: 'りさいくる', meaning: 'Tái chế / Xã hội tuần hoàn' },
      { word: '生態系', reading: 'せいたいけい', meaning: 'Hệ sinh thái tự nhiên' },
      { word: 'マイクロプラスチック', reading: 'まいくろぷらすちっく', meaning: 'Vi nhựa đại dương' },
      { word: '異常気象', reading: 'いじょうきしょう', meaning: 'Thời tiết cực đoan bất thường' },
      { word: 'インフラ', reading: 'いんふら', meaning: 'Cơ sở hạ tầng thiết yếu' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Các hiện tượng thời tiết cực đoan ngày càng khốc liệt đang buộc nhiều thành phố ven biển phải cải tạo toàn diện hạ tầng phòng chống thiên tai.',
        'Báo cáo biến đổi khí hậu',
        '〜を 余儀なくされる',
        [
          ['thời tiết cực đoan', '異常気象', 'いじょうきしょう'],
          ['cơ sở hạ tầng', 'インフラ', 'いんふら'],
        ],
        [
          ['深刻化[しんこくか]する異常気象[いじょうきしょう]を前[まえ]に、多[おお]くの沿岸都市[えんがんとし]は防災[ぼうさい]インフラの抜本的[ばっぽんてき]な刷新[さっしん]を余儀[よぎ]なくされている。', 'Dùng 刷新 (đổi mới toàn diện) + を余儀なくされている (N1)!'],
          ['海面[かいめん]上昇[じょうしょう]と豪雨[ごうう]被害[ひがい]の拡大[かくだい]により、都市基盤[としきばん]の大幅[おおはば]な設計[せっけい]変更[へんこう]が避[さ]けられなくなっている。', 'Dễ đọc chuẩn tin tức NHK'],
        ],
        ['インフラ', '異常気象', '余儀なく'],
        [
          ['インフラ', 'いんふら', 'Cơ sở hạ tầng (điện, đường, nước, đê điều)', 'Từ viết tắt phổ biến của Infrastructure tại Nhật!'],
          ['刷新する', 'さっしんする', 'Làm mới cải tổ triệt để (hệ thống, nhân sự, chính sách)', 'Từ N1 đọc là さっしん!'],
        ],
        'Gặp biến cố môi trường buộc phải đổi kế hoạch → nhớ ngay cặp N1: インフラの刷新を余儀なくされる!',
      ),
      itemWithDiff(
        2,
        1,
        'Để hiện thực hóa mục tiêu trung hòa carbon vào giữa thế kỷ này, việc chuyển dịch sang năng lượng tái tạo là điều kiện tiên quyết không thể thiếu.',
        'Chính sách năng lượng quốc gia',
        '〜なくしては 〜ない',
        [
          ['trung hòa carbon', 'カーボンニュートラル', 'かーぼんにゅーとらる'],
          ['năng lượng tái tạo', '再生可能エネルギー', 'さいせいかのうえねるぎー'],
        ],
        [
          ['今世紀[こんせいき]半[なか]ばまでのカーボンニュートラル実現[じつげん]は、太陽光[たいようこう]や風力[ふうりょく]などの再生可能[さいせいかのう]エネルギーへの大胆[だいたん]なシフトなくしては達成[たっせい]し得[え]ない。', 'Ghép カーボンニュートラル + 〜なくしては + 〜得ない (không thể nào đạt được)!'],
          ['クリーンエネルギーの普及[ふきゅう]と蓄電[ちくでん]インフラの整備[せいび]を欠[か]いては、脱炭素[だつたんそ]社会[しゃかい]への道[みち]は開[ひら]けない。', 'Tích hợp クリーンエネルギー (năng lượng sạch)'],
        ],
        ['カーボンニュートラル', 'エネルギー', 'なくしては'],
        [
          ['カーボンニュートラル', 'かーぼんにゅーとらる', 'Cân bằng phát thải khí nhà kính bằng 0 (Net-Zero)', 'Từ khóa xuất hiện dày đặc trên báo chí kinh tế - môi trường Nhật!'],
          ['〜し得ない（得ない）', '〜しえない', 'Không có khả năng thực hiện nổi điều đó', 'Lưu ý 2 cách đọc của 得: え (phủ định えない) vs う (khẳng định うる/える)!'],
        ],
        'Quy tắc vàng phát âm chữ 得 trong ngữ pháp N1: phủ định luôn đọc えない (あり得ない = ありえない)!',
      ),
      itemWithDiff(
        3,
        1,
        'Tình trạng ô nhiễm vi nhựa đại dương không chỉ đe dọa hệ sinh thái biển mà còn âm thầm tác động ngược trở lại sức khỏe con người qua chuỗi thức ăn.',
        'Bài đọc khoa học môi trường',
        '〜のみならず / 〜へと 及ぶ',
        [
          ['vi nhựa', 'マイクロプラスチック', 'まいくろぷらすちっく'],
          ['hệ sinh thái', '生態系', 'せいたいけい'],
        ],
        [
          ['海洋[かいよう]のマイクロプラスチック汚染[おせん]は海[うみ]の生態系[せいたいけい]を脅[おびや]かすのみならず、食物連鎖[しょくもつれんさ]を通[つう]じて人類[じんるい]の健康[けんこう]へも静[しず]かに影[かげ]を落[お]としている。', 'Dùng ẩn dụ tuyệt đẹp: 影を落とす (phủ bóng đen đe dọa lên...)!'],
          ['プラスチックごみ問題[もんだい]は海洋生物[かいようせいぶつ]にとどまらず、私[わたし]たち自身[じしん]の食卓[しょくたく]にまで深刻[しんこく]な影響[えいきょう]を及[およ]ぼしつつある。', 'Văn phong phóng sự: つつある (đang dần tiến triển tới)!'],
        ],
        ['マイクロプラスチック', '生態系', 'のみならず'],
        [
          ['食物連鎖', 'しょくもつれんさ', 'Chuỗi thức ăn cân bằng trong tự nhiên', 'Thuật ngữ sinh thái thường gặp trong đề Đọc hiểu JLPT!'],
          ['脅かす', 'おびやかす', 'Đe dọa gây nguy hiểm (bình yên, sự sống, hệ sinh thái)', 'Chú ý không nhầm với 驚かす (làm giật mình)!'],
        ],
        'Phân biệt 2 động từ rất hay gây nhầm chữ Hán: 脅かす (おびやかす = đe dọa) vs 驚かす (おどろかす = làm kinh ngạc)!',
      ),
      itemWithDiff(
        4,
        2,
        'Thay vì chỉ đốt hoặc chôn lấp rác thải nhựa theo cách truyền thống, mô hình xã hội tuần hoàn đặt trọng tâm vào việc thiết kế sản phẩm dễ tái chế ngay từ ban đầu.',
        'Chiến lược kinh tế tuần hoàn',
        '〜のではなく / 〜を 軸 に',
        [
          ['kinh tế tuần hoàn', 'サーキュラーエコノミー / 循環型社会', 'さーきゅらーえこのみー / じゅんかんがたしゃかい'],
          ['tái chế', 'リサイクル', 'りさいくる'],
        ],
        [
          ['廃棄物[はいきぶつ]を単純[たんじゅん]に焼却[しょうきゃく]・埋立[うめたて]処理[しょり]するのではなく、当初[とうしょ]からリサイクルしやすい設計[せっけい]を軸[じく]とするサーキュラーエコノミーへの転換[てんかん]が急[いそ]がれている。', 'Chuẩn xác thuật ngữ công nghiệp môi trường Nhật: サーキュラーエコノミー!'],
          ['使い捨[つかいす]て文化[ぶんか]から脱却[だっきゃく]し、資源[しげん]を何度[なんど]でも巡[めぐ]らせる循環型[じゅんかんがた]モデルの構築[こうちく]が世界[せかい]の潮流[ちょうりゅう]となっている。', 'Từ vựng N1 sang trọng: 脱却する (thoát ly khỏi thói quen cũ)!'],
        ],
        ['リサイクル', 'サーキュラーエコノミー', '脱却'],
        [
          ['サーキュラーエコノミー', 'さーきゅらーえこのみー', 'Nền kinh tế tuần hoàn tái tạo tài nguyên khép kín', 'Khái niệm mới thay thế hoàn toàn thói quen "mua-dùng-vứt"!'],
          ['使い捨て', 'つかいすて', 'Đồ dùng một lần rồi vứt đi (túi ni lông, đũa dùng 1 lần)', 'Động từ ghép quen thuộc tại siêu thị Nhật!'],
        ],
        'Ghi nhớ cặp giải pháp môi trường: 廃棄物 (rác thải công nghiệp) & 脱却 (thoát khỏi mô hình cũ)!',
      ),
      itemWithDiff(
        5,
        2,
        'Việc quy định chặt chẽ hơn về xả thải công nghiệp bước đầu tuy gây áp lực chi phí cho doanh nghiệp nhỏ, nhưng lại tạo động lực cải tiến công nghệ sạch về dài hạn.',
        'Đánh giá hai mặt chính sách xanh',
        '〜ものの / 長期的[ちょうきてき] に 見れば',
        [
          ['xả thải công nghiệp', '産業廃棄物 / 排出規制', 'さんぎょうはいきぶつ / はいしゅつきせい'],
          ['công nghệ sạch', 'クリーンテクノロジー', 'くりーんてくのろじー'],
        ],
        [
          ['厳格[げんかく]な排出[はいしゅつ]規制[きせい]は短期的[たんきてき]に中小企業[ちゅうしょうきぎょう]へコスト負担[ふたん]を強[し]いるものの、長期的[ちょうきてき]に見[み]ればクリーンテクノロジー革新[かくしん]への力強[ちからづよ]い起爆剤[きばくざい]となる。', 'Dùng ẩn dụ hay: 起爆剤 (ngòi nổ thúc đẩy bứt phá)!'],
          ['環境基準[かんきょうきじゅん]の厳格化[げんかくか]は一時的[いちじてき]な負担[ふたん]増[ぞう]を伴[ともな]うとはいえ、省エネ技術[しょうえねぎじゅつ]の競争力[きょうそうりょく]を飛躍的[ひやくてき]に高[たか]める好機[こうき]にほかならない。', 'Nhấn lợi thế cạnh tranh dài hạn'],
        ],
        ['テクノロジー', 'コスト', 'ものの'],
        [
          ['起爆剤', 'きばくざい', 'Chất xúc tác làm bùng nổ bước ngoặt đổi mới', 'Từ báo chí cực ấn tượng trong các bài phân tích công nghệ!'],
          ['強いる', 'しいる', 'Bắt ép gánh chịu (gánh nặng, nhượng bộ)', 'Đọc ngắn gọn là しいる — rất hay đi kèm 負担 / 我慢!'],
        ],
        'Đọc kỹ động từ N1: 強いる (しいる = ép buộc chịu đựng)! Thường xuất hiện trong 負担を強いる (buộc gánh chịu chi phí)!',
      ),
      itemWithDiff(
        6,
        2,
        'Với tư cách là một người tiêu dùng thông minh, chỉ cần thay đổi thói quen mang theo túi vải và bình nước cá nhân là bạn đã góp phần giảm đáng kể rác thải nhựa rồi.',
        'Lời khuyên hành động xanh thiết thực',
        '〜を 心がける だけ でも / ささやかな 一歩[いっぽ]',
        [
          ['túi vải', 'マイバッグ / エコバッグ', 'まいばっぐ / えこばっぐ'],
          ['bình nước cá nhân', 'マイボトル', 'まいぼとる'],
        ],
        [
          ['賢明[けんめい]な消費者[しょうひしゃ]としてマイバッグやマイボトルを持ち歩[もちある]くことさえ心掛[こころが]ければ、日常[にちじょう]のプラスチックごみを大幅[おおはば]に削減[さくげん]することが可能[かのう]だ。', 'Dùng từ điển hình đời sống Nhật: マイバッグ & マイボトル!'],
          ['エコバッグの活用[かつよう]というささやかな実践[じっせん]であっても、ひとりひとりが続[つづ]けることで大[おお]きな環境負荷[かんきょうふか]低減[ていげん]へとつながる。', 'Truyền cảm hứng xanh gần gũi'],
        ],
        ['マイバッグ', 'エコバッグ', 'マイボトル'],
        [
          ['マイバッグ / マイボトル', 'まいばっぐ / まいぼとる', 'Túi đi chợ cá nhân / Bình nước cá nhân (cách gọi "My ..." kiểu Nhật)', 'Văn hóa Wasei-eigo siêu đáng yêu của người Nhật khi bảo vệ môi trường!'],
          ['心掛ける', 'こころがける', 'Luôn để tâm thực hành đều đặn hàng ngày', 'Động từ rất hay trong lời khuyên lối sống.'],
        ],
        'Vào combini Nhật Bản tính tiền, nhân viên luôn hỏi: レジ袋はいりますか (Anh/chị có lấy túi nilon không?) — nhớ đem マイバッグ nhé!',
      ),
      itemWithDiff(
        7,
        2,
        'Nỗ lực bảo tồn rừng đầu nguồn kết hợp với việc giáo dục thế hệ trẻ ngay từ tiểu học đã giúp tỷ lệ tái trồng rừng ở địa phương phục hồi ngoạn mục.',
        'Điển hình bảo tồn địa phương',
        '〜と 相まって / 〜を 遂げる',
        [
          ['rừng đầu nguồn', '水源林', 'すいげんりん'],
          ['bảo tồn / tái trồng rừng', '保全 / 植林', 'ほぜん / しょくりん'],
        ],
        [
          ['水源林[すいげんりん]の丁寧[ていねい]な保全[ほぜん]活動[かつどう]が小学校[しょうがっこう]からのエコロジー教育[きょういく]と相[あい]まって、地域[ちいき]の森林[しんりん]再生率[さいせいりつ]は目覚[めざ]ましい回復[かいふく]を遂[と]げた。', 'Hòa nhịp xanh giữa tự nhiên và giáo dục bằng と相まって!'],
          ['木々[きぎ]を守[まも]る伝統的[でんとうてき]な知恵[ちえ]と若[わか]い世代[せだい]への環境[かんきょう]啓発[けいはつ]が結[むす]びつき、豊[ゆた]かな緑[みどり]が戻[もど]りつつある。', 'Thấm đẫm tinh thần tôn trọng thiên nhiên'],
        ],
        ['エコロジー', '保全', 'と相まって'],
        [
          ['目覚ましい', 'めざましい', 'Đáng kinh ngạc xuất sắc vượt bậc (tăng trưởng / tiến bộ)', 'Tính từ cực hay thay cho すごい trong bài viết N1!'],
          ['啓発', 'けいはつ', 'Nâng cao nhận thức khai sáng cộng đồng', 'Thường gặp ở chiến dịch an toàn, môi trường: 啓発活動!'],
        ],
        'Đừng dùng mãi すごい nữa: lên N1 hãy dùng 目覚ましい (vượt bậc đáng kinh ngạc) và 顕著な (rõ rệt nổi bật)!',
      ),
      itemWithDiff(
        8,
        3,
        'Thiên nhiên vốn không thuộc sở hữu riêng của thế hệ hiện tại, mà là tài sản chúng ta đang vay mượn tạm từ con cháu mai sau.',
        'Triết lý bảo vệ Trái Đất',
        '〜に ほかならない / 預[あず]かりもの',
        [
          ['tài sản vay mượn', '預かりもの / 借り物', 'あずかりもの / かりもの'],
          ['con cháu mai sau', '未来の世代 / 子孫', 'みらいのせだい / しそん'],
        ],
        [
          ['地球環境[ちきゅうかんきょう]とは現代[げんだい]世代[せだい]が勝手[かって]に消費[しょうひ]してよい所有物[しょゆうぶつ]ではなく、未来[みらい]の子孫[しそん]から一時[いちじ]お預[あず]かりしている大切[たいせつ]なサステナブル資産[しさん]にほかならない。', 'Triết lý sâu sắc mang hơi thở tôn trọng tự nhiên của người Nhật!'],
          ['豊[ゆた]かな自然[しぜん]は祖先[そせん]から受け継[うけつ]いだ遺産[いさん]であると同[おな]じく、次世代[じせだい]へ無傷[むきず]で手渡[てわた]すべき預[あず]かりものである。', 'Văn phong diễn thuyết hùng hồn'],
        ],
        ['サステナブル', '子孫', 'にほかならない'],
        [
          ['預かりもの', 'あずかりもの', 'Vật được gửi gắm giữ hộ rồi sẽ phải trả lại nguyên vẹn', 'Khái niệm nhân sinh quan tuyệt đẹp về môi trường!'],
          ['受け継ぐ', 'うけつぐ', 'Kế thừa tiếp nối di sản từ thế hệ trước', 'Chú ý viết 継ぐ chứ không nhầm 続く!'],
        ],
        'Cặp động từ nối tiếp thế hệ: 祖先から受け継ぐ (kế thừa từ tiền nhân) → 次世代へ引き継ぐ (chuyển giao cho hậu thế)!',
      ),
      itemWithDiff(
        9,
        3,
        'Nếu các quốc gia phát triển cứ tiếp tục đùn đẩy trách nhiệm cắt giảm khí thải cho nhau thì mục tiêu kiềm chế nhiệt độ Trái Đất sẽ mãi chỉ là lời hứa suông.',
        'Phê phán ngoại giao khí hậu',
        '押し付け合って いる よう では / 絵に描いた餅',
        [
          ['đùn đẩy trách nhiệm', '責任を押し付け合う', 'せきにんをおしつけあう'],
          ['lời hứa suông', '絵に描いた餅 / 空手形', 'えにかいたもち / からてがた'],
        ],
        [
          ['先進国[せんしんこく]同士[どうし]が排出削減[はいしゅつさくげん]の責任[せきにん]を互[たが]いに押[お]し付[つ]け合[あ]っているようでは、温暖化[おんだんか]対策[たいさく]の合意[ごうい]など絵[え]に描[か]いた餅[もち]に終[お]わりかねない。', 'Sắc lạnh đúng chuẩn phê bình báo chí: 〜ようでは + 絵に描いた餅!'],
          ['国際社会[こくさいしゃかい]が本気[ほんき]で協調[きょうちょう]しなければ、ゼロカーボンという公約[こうやく]も単[たん]なる美辞麗句[びじれいく]で済[す]まされてしまう。', 'Dùng thành ngữ 4 chữ 美辞麗句 (những lời hoa mỹ sáo rỗng)!'],
        ],
        ['ゼロカーボン', '絵に描いた餅', 'ようでは'],
        [
          ['絵に描いた餅', 'えにかいたもち', 'Bánh dày vẽ trên giấy -> Kế hoạch đẹp trên giấy nhưng vô dụng không ăn được', 'Thành ngữ châm biếm kế hoạch suông nổi tiếng nhất Nhật Bản!'],
          ['美辞麗句', 'びじれいく', 'Lời hoa mỹ sáo rỗng thiếu hành động thực tế', 'Tứ tự thành ngữ cấp cao JLPT N1!'],
        ],
        'Gặp các hứa hẹn nghe rất kêu nhưng thiếu hành động: nhớ ngay 絵に描いた餅 (bánh vẽ)!',
      ),
      itemWithDiff(
        10,
        3,
        'Việc phát triển trí tuệ nhân tạo dù đòi hỏi lượng điện năng tiêu thụ khổng lồ cho các trung tâm dữ liệu, nhưng chính AI cũng đang giúp tối ưu hóa lưới điện thông minh.',
        'Nghịch lý công nghệ & năng lượng',
        '〜ものの / 〜において も 不可欠な 存在',
        [
          ['trung tâm dữ liệu', 'データセンター', 'でーたせんたー'],
          ['lưới điện thông minh', 'スマートグリッド', 'すまーとぐりっど'],
        ],
        [
          ['AI開発[かいはつ]にはデータセンターの膨大[ぼうだい]な電力[でんりょく]消費[しょうひ]が伴[ともな]うものの、他方[たほう]ではスマートグリッドの需給[じゅきゅう]予測[よそく]を最適化[さいてきか]する技術[ぎじゅつ]としても期待[きたい]されている。', 'Hai vế công nghệ xanh thời đại mới: データセンター vs スマートグリッド!'],
          ['デジタル社会[しゃかい]の裏側[うらがわ]でエネルギー負荷[ふか]が増[ま]す一方[いっぽう]、AI制御[せいぎょ]による究極[きゅうきょく]の省エネもまた進化[しんか]を遂[と]げつつある。', 'Cân bằng hai chiều sâu sắc'],
        ],
        ['データセンター', 'スマートグリッド', 'ものの'],
        [
          ['スマートグリッド', 'すまーとぐりっど', 'Mạng lưới điện thông minh điều tiết cung cầu tự động', 'Thuật ngữ kỹ thuật năng lượng hiện đại!'],
          ['需給バランス', 'じゅきゅうばらんす', 'Cán cân cung và cầu (điện năng / thị trường)', 'Cách ghép từ tắt chữ đầu chuẩn Nhật: 需要 + 供給 = 需給!'],
        ],
        'Chiến thuật đoán nghĩa từ Hán ghép Nhật: 需給 = 需要 (Nhu cầu) + 供給 (Cung cấp)!',
      ),
      itemWithDiff(
        11,
        3,
        'Thật khó chấp nhận việc một số tập đoàn gắn nhãn "thân thiện môi trường" lên bao bì sản phẩm chỉ để đánh bóng tên tuổi mà chẳng hề cắt giảm khí thải thực chất.',
        'Phê phán hành vi "Tẩy xanh" (Greenwashing)',
        '〜という の は 〜まじき / 〜に 過ぎない',
        [
          ['gắn nhãn xanh giả tạo', 'グリーンウォッシュ', 'ぐりーんうぉっしゅ'],
          ['đánh bóng tên tuổi', 'イメージアップを図る', 'いめーじあっぷをはかる'],
        ],
        [
          ['実質的[じっしつてき]な削減[さくげん]努力[どりょく]も伴[ともな]わずに「エコ」を謳[うた]って消費[しょうひ]者[しゃ]を欺[あざむ]くグリーンウォッシュは、誠実[せいじつ]な企業[きぎょう]としてあるまじき欺瞞[ぎまん]に過[す]ぎない。', 'Từ vựng thời đại: グリーンウォッシュ (Greenwashing - tẩy xanh trá hình)!'],
          ['環境[かんきょう]配慮[はいりょ]のラベルだけを貼り付[はりつ]けてうわべの好感度[こうかんど]を稼[かせ]ぐ手法[しゅほう]は、いずれ市場[しじょう]から厳[きび]しく見限[みかぎ]られるだろう。', 'Chốt cứng cáp bằng 見限られる (bị thị trường quay lưng bỏ rơi)'],
        ],
        ['グリーンウォッシュ', 'エコ', 'あるまじき'],
        [
          ['グリーンウォッシュ', 'ぐりーんうぉっしゅ', 'Chiêu trò giả vờ thân thiện môi trường để PR (Greenwashing)', 'Xuất hiện thường xuyên trong đề thi bài luận đạo đức doanh nghiệp!'],
          ['謳う', 'うたう', 'Rao giảng, quảng bá rầm rộ cam kết trên bề mặt (chữ 謳 = âu ca)', 'Đọc là うたう!'],
        ],
        'Đừng bỏ lỡ động từ N1 đắt giá 謳う (うたう = tuyên bố quảng bá khẩu hiệu)!',
      ),
      itemWithDiff(
        12,
        3,
        'Bầu trời xanh và đại dương trong lành là món quà vô giá mà chúng ta chỉ có thể gìn giữ bằng trách nhiệm chung tay vượt lên trên biên giới quốc gia.',
        'Lời hiệu triệu bảo vệ hành tinh xanh',
        '〜を 越えて / 〜て やまない',
        [
          ['biên giới quốc gia', '国境を越える', 'こっきょうをこえる'],
          ['gìn giữ lâu dài', '守り抜く', 'まもりぬく'],
        ],
        [
          ['青[あお]い空[そら]と豊[ゆた]かな海[うみ]というかけがえのない地球[ちきゅう]の宝[たから]を未来[みらい]へ残[のこ]すべく、国境[こっきょう]を越[こ]えた連帯[れんたい]の輪[わ]が広がり続[ひろがりつづ]けてやまないことを願[ねが]うばかりだ。', 'Kết đẹp mượt mà với かけがえのない (duy nhất vô giá) + てやまない!'],
          ['私[わたし]たちひとりひとりが地球市民[ちきゅうしみん]としての自覚[じかく]を持[も]ち、この美[うつく]しい緑[みどり]の星[ほし]を次世代[じせだい]へと守[まも]り抜[ぬ]いていかねばならない。', 'Kêu gọi bằng 〜ねばならない trang nghiêm!'],
        ],
        ['エコ', 'かけがえのない', '守り抜く'],
        [
          ['かけがえのない', 'かけがえのない', 'Không có gì thay thế được (duy nhất quý giá vô cùng)', 'Tạo độ rung cảm rất lớn khi nói về Trái Đất, gia đình, sinh mạng!'],
          ['守り抜く', 'まもりぬく', 'Kiên quyết bảo vệ tới cùng bất chấp gian nan', 'Hậu tố 〜抜く mang nghĩa "làm quyết liệt đến tận đích"!'],
        ],
        'Chúc mừng bạn đã hoàn thiện Bộ 13 Chủ đề Môi trường & Năng lượng Bền vững JLPT N1!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n1-14-y-khoa-tam-ly-va-cong-nghe-sinh-hoc-n1',
    level: 'N1',
    orderIndex: 14,
    difficulty: 2,
    title: 'Bài 14: Y khoa Hiện đại, Tâm lý học & Công nghệ Sinh học (JLPT N1)',
    topic: 'Y học & Sức khỏe Tinh thần N1',
    description:
      'Làm chủ đề tài Y tế - Xã hội học thường xuất hiện ở kỳ thi N1: y học dự phòng (予防医療), sức khỏe tâm thần (メンタルヘルス), chỉnh sửa gen và ứng phó già hóa dân số.',
    targetGrammar: [
      {
        pattern: '〜に とどまらず / 〜を 余儀なくされる / 〜といえども',
        meaning: 'Phân tích tiến bộ công nghệ sinh học và giới hạn đạo đức y khoa',
        usageNote: 'Vốn từ chuyên đề tâm lý & sức khỏe cộng đồng chuẩn học thuật N1.',
      },
      {
        pattern: '〜にあたって / 〜極まりない / 〜に 勝る もの は ない',
        meaning: 'Đặt cân bằng giữa can thiệp y khoa và phẩm giá tự nhiên con người',
        usageNote: 'Chú ý cụm danh từ sức khỏe Katakana hiện đại ở Nhật Bản.',
      },
    ],
    coreVocab: [
      { word: 'メンタルヘルス', reading: 'めんたるへるす', meaning: 'Sức khỏe tâm thần' },
      { word: '予防医療', reading: 'よぼういりょう', meaning: 'Y học dự phòng bệnh từ sớm' },
      { word: 'カウンセリング', reading: 'かうんせりんぐ', meaning: 'Tham vấn trị liệu tâm lý' },
      { word: 'リハビリ', reading: 'りはびり', meaning: 'Phục hồi chức năng' },
      { word: 'パンデミック', reading: 'ぱんでみっく', meaning: 'Đại dịch toàn cầu' },
      { word: 'ゲノム編集', reading: 'げのむへんしゅう', meaning: 'Chỉnh sửa bộ gen sinh học' },
      { word: '高齢化社会', reading: 'こうれいかしゃかい', meaning: 'Xã hội siêu già hóa' },
      { word: '生活習慣病', reading: 'せいかつしゅうかんびょう', meaning: 'Bệnh do thói quen sinh hoạt' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Trong xã hội làm việc áp lực cao ngày nay, việc chăm sóc sức khỏe tinh thần nơi công sở trở nên quan trọng không kém gì khám sức khỏe thể chất.',
        'Chính sách nhân sự doanh nghiệp',
        '〜に とどまらず / 〜と 同等 に',
        [
          ['sức khỏe tinh thần', 'メンタルヘルス', 'めんたるへるす'],
          ['khám sức khỏe', '健康診断', 'けんこうしんだん'],
        ],
        [
          ['プレッシャーの高[たか]い現代[げんだい]の職場[しょくば]において、身体[しんたい]の健康診断[けんこうしんだん]にとどまらず、社員[しゃいん]のメンタルヘルスケアが同[おな]じくらい重要視[じゅうようし]されている。', 'Cân xứng rõ ràng giữa thể chất và メンタルヘルス!'],
          ['従業員[じゅうぎょういん]のストレスチェックや心[こころ]のケアを整[ととの]えることは、いまや労働安全[ろうどうあんぜん]に欠[か]かせない要素[ようそ]だ。', 'Dùng đúng thực tế luật Nhật: ストレスチェック (kiểm tra mức độ căng thẳng định kỳ)!'],
        ],
        ['メンタルヘルス', 'プレッシャー', 'ストレスチェック'],
        [
          ['メンタルヘルス', 'めんたるへるす', 'Sức khỏe tinh thần (Mental health)', 'Từ khóa hàng đầu trong chế độ phúc lợi công ty Nhật hiện nay!'],
          ['健康診断', 'けんこうしんだん', 'Khám sức khỏe định kỳ (viết tắt hay dùng: 健診)', 'Bắt buộc hàng năm đối với toàn bộ nhân viên tại Nhật!'],
        ],
        'Tại Nhật Bản, các công ty trên 50 nhân viên bắt buộc thực hiện ストレスチェック mỗi năm một lần để bảo vệ tâm lý người lao động!',
      ),
      itemWithDiff(
        2,
        1,
        'Thay vì đợi đến khi bệnh trở nặng mới tốn kém điều trị, nền y học hiện đại đang chuyển hướng mạnh sang y học dự phòng nhằm phát hiện sớm rủi ro.',
        'Xu hướng chăm sóc sức khỏe N1',
        '〜よりも / 〜へと シフトしつつ ある',
        [
          ['y học dự phòng', '予防医療', 'よぼういりょう'],
          ['phát hiện sớm', '早期発見', 'そうきはっけん'],
        ],
        [
          ['発症[はっしょう]してから高額[こうがく]な治療[ちりょう]を行[おこな]うのではなく、生活習慣病[せいかつしゅうかんびょう]を未然[みぜん]に防[ふせ]ぐ予防医療[よぼういりょう]へと時代[じだい]の軸足[じくあし]が移[うつ]りつつある。', 'Cụm từ chuyên môn chính xác: 予防医療 + 未然に防ぐ (ngăn chặn từ trong trứng nước)!'],
          ['AI画像解析[がぞうかいせき]などを活用[かつよう]して病気[びょうき]の早期発見[そうきはっけん]・早期治療[そうきちりょう]を目指[めざ]すアプローチが急速[きゅうそく]に広[ひろ]まっている。', 'Tích hợp アプローチ (Approach)!'],
        ],
        ['アプローチ', '予防医療', '未然に防ぐ'],
        [
          ['未然に防ぐ', 'みぜんにふせぐ', 'Ngăn ngừa phòng tránh trước khi sự cố hay bệnh tật kịp bùng phát', 'Cụm động từ N1 cực hay!'],
          ['生活習慣病', 'せいかつしゅうかんびょう', 'Nhóm bệnh lối sống (tiểu đường, huyết áp, mỡ máu)', 'Từ y tế quốc dân rất hay xuất hiện ở tin tức Nhật Bản!'],
        ],
        'Nhớ thành ngữ quý giá của y tế & bảo mật: 未然に防ぐ (phòng ngừa từ trước khi xảy ra)!',
      ),
      itemWithDiff(
        3,
        1,
        'Khi đối mặt với hội chứng kiệt sức kéo dài, việc tìm đến chuyên gia tham vấn tâm lý hoàn toàn không phải là biểu hiện của sự yếu đuối.',
        'Gỡ bỏ định kiến tâm lý',
        '〜では 決して ない / カウンセリング',
        [
          ['kiệt sức kéo dài', 'バーンアウト / 燃え尽き症候群', 'ばーんあうと / もえつきしょうこうぐん'],
          ['tham vấn tâm lý', 'カウンセリング', 'かうんせりんぐ'],
        ],
        [
          ['深刻[しんこく]な燃[も]え尽[つ]き症候群[しょうこうぐん]に陥[おちい]った際[さい]、専門家[せんもんか]のカウンセリングを頼[たよ]ることは決[けっ]して心[こころ]の弱[よわ]さなどではない。', 'Dùng thuật ngữ chuẩn: 燃え尽き症候群 (Hội chứng cháy sạch năng lượng / Burnout)!'],
          ['限界[げんかい]を迎[むか]える前[まえ]に第三者[だいさんしゃ]へＳＯＳを出[だ]すことは、自分自身[じぶんじしん]を守[まも]るための賢明[けんめい]で勇気[ゆうき]ある選択[せんたく]なのである。', 'Nhân văn với SOSを出す (phát tín hiệu cầu cứu)!'],
        ],
        ['カウンセリング', 'バーンアウト', '弱さではない'],
        [
          ['カウンセリング', 'かうんせりんぐ', 'Tham vấn trò chuyện trị liệu tâm lý', 'Ngày càng phổ biến trong cả trường học và công sở Nhật.'],
          ['燃え尽き症候群', 'もえつきしょうこうぐん', 'Hội chứng kiệt sức tâm lý (Burnout syndrome)', 'Hoặc gọi bằng Katakana là バーンアウト!'],
        ],
        'Từ vựng rất đáng nhớ cho nhân viên IT hay học sinh ôn thi căng thẳng: 燃え尽き症候群 (cháy sạch cạn pin)!',
      ),
      itemWithDiff(
        4,
        2,
        'Công nghệ chỉnh sửa bộ gen hứa hẹn mở ra hy vọng chữa khỏi nhiều căn bệnh di truyền hiểm nghèo, song lại đặt ra những câu hỏi đạo đức nan giải.',
        'Nghị luận khoa học sinh học N1',
        '〜という 期待 が 寄[よ]せられる 一方[いっぽう] / 〜ざるを 得ない',
        [
          ['chỉnh sửa gen', 'ゲノム編集', 'げのむへんしゅう'],
          ['nan giải', '倫理的なジレンマ', 'りんりてきなじれんま'],
        ],
        [
          ['ゲノム編集技術[へんしゅうぎじゅつ]は難病[なんびょう]の根治療法[こんちりょうほう]に光[ひかり]をもたらす一方[いっぽう]で、生命[せいめい]への過度[かど]な介入[かいにゅう]をめぐる深刻[しんこく]な倫理的[りんりてき]ジレンマを突[つ]き付[つ]けている。', 'Từ vựng học thuật tuyệt đối chuẩn xác: ゲノム編集 + 倫理的ジレンマ!'],
          ['遺伝性疾患[いでんせいしっかん]を克服[こくふく]できる可能性[かのうせい]が高[たか]まる反面[はんめん]、人類[じんるい]は厳格[げんかく]なルール作[づく]りを急[いそ]がざるを得[え]ない。', 'Rõ nét hai mặt khoa học & pháp lý'],
        ],
        ['ゲノム', 'ジレンマ', '一方で'],
        [
          ['ゲノム編集', 'げのむへんしゅう', 'Công nghệ chỉnh sửa DNA/gen sinh học (CRISPR...)', 'Chủ đề thi nghị luận N1 rất ưa chuộng!'],
          ['突き付ける', 'つきつける', 'Đặt thẳng trước mặt buộc phải đối diện giải quyết (vấn đề hóc búa)', 'Động từ rất giàu kịch tính!'],
        ],
        'Cụm cố định trong bài luận xã hội học: 深刻な課題を突き付ける (đặt ra bài toán gai góc buộc ta phải trả lời)!',
      ),
      itemWithDiff(
        5,
        2,
        'Kinh nghiệm ứng phó với đại dịch toàn cầu năm xưa đã dạy cho chúng ta bài học rằng hợp tác chia sẻ dữ liệu y tế xuyên quốc gia mang tính sống còn.',
        'Bài học y tế công cộng quốc tế',
        '〜を 経て / 不可欠[ふかけつ] で ある こと を 痛感[つうかん]した',
        [
          ['đại dịch toàn cầu', 'パンデミック', 'ぱんでみっく'],
          ['sống còn', '死活的 / 不可欠', 'しかつてき / ふかけつ'],
        ],
        [
          ['世界規模[せかいきぼ]のパンデミックという未曾有[みぞう]の危機[きき]を経[へ]て、人類[じんるい]は国境[こっきょう]を越[こ]えた医療[いりょう]データの迅速[じんそく]な共有[きょうゆう]が不可欠[ふかけつ]であることを痛感[つうかん]した。', 'Dùng chữ Kanji N1 ấn tượng: 未曾有 (みぞう = chưa từng có trong tiền lệ lịch sử)!'],
          ['感染症[かんせんしょう]の脅威[きょうい]に際[さい]し、各国[かっこく]の専門家[せんもんか]がリアルタイムで情報[じょうほう]を連携[れんけい]させる体制[たいせい]こそが命[いのち]を救[すく]う鍵[かぎ]となる。', 'Kết hợp リアルタイム (Thời gian thực)!'],
        ],
        ['パンデミック', 'リアルタイム', '未曾有'],
        [
          ['未曾有（の危機）', 'みぞう（のきき）', 'Khủng hoảng chưa từng thấy trong lịch sử nhân loại', 'Chú ý đọc là みぞう (tuyệt đối không đọc theo そ hay ゆう)!'],
          ['パンデミック', 'ぱんでみっく', 'Đại dịch lây lan quy mô toàn cầu', 'Katakana quốc tế chuẩn Nhật Bản.'],
        ],
        'Câu hỏi bẫy phát âm trong đề JLPT N1 kinh điển: 未曾有 đọc chính xác là みぞう!',
      ),
      itemWithDiff(
        6,
        2,
        'Quá trình tập vật lý trị liệu sau chấn thương đòi hỏi sự kiên nhẫn từng chút một chứ không thể nóng vội mong bình phục chỉ sau một đêm.',
        'Lời khuyên động viên bệnh nhân',
        '〜て は ならない / 一朝一夕 に は いかない',
        [
          ['tập vật lý trị liệu', 'リハビリ', 'りはびり'],
          ['chóng vánh sau một đêm', '一朝一夕に', 'いっちょういっせきに'],
        ],
        [
          ['大怪我[おおけが]の後[あと]のリハビリには焦[あせ]りは禁物[きんもつ]であり、地道[じみち]なトレーニングを毎日[まいにち]一歩[いっぽ]ずつ積[つ]み重[かさ]ねていくほかない。', 'Thành ngữ ấm áp: 焦りは禁物 (nóng vội là điều đại kỵ) + トレーニング!'],
          ['身体機能[しんたいきのう]の回復[かいふく]は一朝一夕[いっちょういっせき]に成[な]し遂[と]げられるものではなく、焦[あせ]らず自分[じぶん]のペースを守[まも]り抜[ぬ]く姿勢[しせい]が大切[たいせつ]だ。', 'Dùng thành ngữ 4 chữ 一朝一夕に〜ない!'],
        ],
        ['リハビリ', 'トレーニング', 'ペース'],
        [
          ['リハビリ', 'りはびり', 'Quá trình tập phục hồi chức năng sau chấn thương (viết tắt của リハビリテーション)', 'Thường dùng cả nghĩa bóng cho việc "lấy lại phong độ" sau nghỉ dài!'],
          ['一朝一夕', 'いっちょういっせき', 'Một sớm một chiều (luôn đi cùng phủ định: không thể xong ngày một ngày hai)', 'Thành ngữ N1 đọc là いっちょういっせき!'],
        ],
        'Mẹo hay dùng văn nói vui ở Nhật: nghỉ Tết xong đi làm lại ngày đầu gọi là 仕事の感覚を取り戻すリハビリ!',
      ),
      itemWithDiff(
        7,
        2,
        'Để giải quyết gánh nặng thiếu nhân lực điều dưỡng trong xã hội siêu già hóa, nhiều viện dưỡng lão tại Nhật đang ứng dụng robot hỗ trợ chăm sóc.',
        'Tin xã hội học Nhật Bản hiện đại',
        '〜に あって / 〜が 期待[きたい]されている',
        [
          ['nhân lực điều dưỡng', '介護人材', 'かいごじんざい'],
          ['robot hỗ trợ', '介護ロボット', 'かいごろぼっと'],
        ],
        [
          ['超高齢化社会[ちょうこうれいかしゃかい]に伴[ともな]う介護[かいご]人材[じんざい]の深刻[しんこく]な不足[ふそく]を補[おぎな]うため、多[おお]くの高齢者[こうれいしゃ]施設[しせつ]で最新[さいしん]介護[かいご]ロボットの導入[どうにゅう]が進[すす]んでいる。', 'Bám sát thực tế xã hội Nhật Bản: 超高齢化社会 + 介護ロボット!'],
          ['重労働[じゅうろうどう]であるベッド移乗[いじょう]などをサポートロボットが代行[だいこう]することで、スタッフの腰痛[ようつう]や離職[りしょく]を減[へ]らす取[と]り組[く]みが注目[ちゅうもく]を集[あつ]めている。', 'Thực tế y khoa Nhật: giảm đau lưng chuyển giường cho hộ lý!'],
        ],
        ['ロボット', 'サポート', '介護'],
        [
          ['介護', 'かいご', 'Chăm sóc hộ lý người cao tuổi / người cần trợ giúp sinh hoạt', 'Khác với 看護 (y tá điều dưỡng y khoa trong bệnh viện)!'],
          ['補う', 'おぎなう', 'Bù đắp phần bị thiếu hụt (nhân lực / dinh dưỡng / điểm yếu)', 'Động từ rất hay xuất hiện ở bài đọc!'],
        ],
        'Phân biệt cặp y tế Nhật: 看護 (かんご = điều dưỡng viên y tế) ↔ 介護 (かいご = chăm sóc sinh hoạt người lớn tuổi)!',
      ),
      itemWithDiff(
        8,
        3,
        'Dù công nghệ y khoa có tối tân đến mấy đi nữa, sự đồng cảm chân thành trong ánh mắt và lời động viên của bác sĩ vẫn có sức chữa lành vô cùng lớn.',
        'Triết lý y đức N1',
        '〜と いえども / 〜を 癒[いや]す 力',
        [
          ['tối tân', '最先端の', 'さいせんたんの'],
          ['chữa lành', '癒す', 'いやす'],
        ],
        [
          ['どれほどAI診断[しんだん]や医療技術[いりょうぎじゅつ]が高度[こうど]に進化[しんか]したといえども、医師[いし]の温[あたた]かな眼差[まなざ]しと共感[きょうかん]の言葉[ことば]が持[も]つ心[こころ]を癒[いや]す力[ちから]に代[か]わるものはない。', 'Nhấn mạnh giá trị nhân bản y đức bằng 〜といえども!'],
          ['機械[きかい]による精密[せいみつ]な診察[しんさつ]もさることながら、患者[かんじゃ]の不安[ふあん]にそっと寄[よ]り添[そ]う医師[いし]のコミュニケーションこそが最高[さいこう]の良薬[りょうやく]になる。', 'Tuyệt đẹp với 〜もさることながら + 寄り添う!'],
        ],
        ['コミュニケーション', 'といえども', '寄り添う'],
        [
          ['〜もさることながら', '〜もさることながら', 'Điều X dĩ nhiên là quan trọng rồi, nhưng điều Y càng đáng trân trọng hơn', 'Cấu trúc N1 tôn vinh khéo léo hai giá trị!'],
          ['寄り添う', 'よりそう', 'Sát cánh ân cần lắng nghe sẻ chia cùng ai đó lúc yếu lòng', 'Từ được yêu thích bậc nhất trong ngành chăm sóc y tế Nhật!'],
        ],
        'Ghi chú từ tinh tế của lòng nhân hậu: 悲しみに寄り添う (lặng lẽ ở bên sẻ chia nỗi buồn)!',
      ),
      itemWithDiff(
        9,
        3,
        'Thói quen thức khuya lướt màn hình điện thoại liên tục chính là thủ phạm giấu mặt khiến chất lượng giấc ngủ suy giảm trầm trọng mà nhiều người trẻ chủ quan.',
        'Nghiên cứu giấc ngủ & công nghệ',
        '〜に ほかならない / 〜を 招[まね]く 要因[よういん]',
        [
          ['thức khuya lướt điện thoại', '深夜のスマホ使用', 'しんやのすまほしよう'],
          ['chất lượng giấc ngủ', '睡眠の質', 'すいみんのしつ'],
        ],
        [
          ['寝[ね]る直前[ちょくぜん]までスマホの画面[がめん]を見続[みつづ]ける習慣[しゅうかん]こそ、ブルーライトによって睡眠[すいみん]の質[しつ]を著[いちじる]しく低下[ていか]させる隠[かく]れた元凶[げんきょう]にほかならない。', 'Đích danh chỉ mặt nguyên nhân: ブルーライト + 元凶にほかならない!'],
          ['不眠[ふみん]や慢性疲労[まんせいひろう]の陰[かげ]には、無意識[むいしき]に深夜[しんや]までスクリーンを眺[なが]めてしまう現代人[げんだいじん]の悪習慣[あくしゅうかん]が潜[ひそ]んでいる。', 'Mềm mại tự nhiên và chuẩn y học giấc ngủ'],
        ],
        ['スマホ', 'ブルーライト', 'にほかならない'],
        [
          ['ブルーライト', 'ぶるーらいと', 'Ánh sáng xanh từ màn hình điện thoại/máy tính ức chế melatonin', 'Từ đời sống sức khỏe rất thông dụng tại Nhật!'],
          ['元凶', 'げんきょう', 'Thủ phạm đầu sỏ đứng sau gây ra tai họa / bệnh tật', 'Từ N1 sắc bén khi quy kết nguyên nhân gốc rễ!'],
        ],
        'Học ngay chữ 著しく (いちじるしく = rõ rệt, nghiêm trọng) — phó từ chuẩn học thuật thay thế rất tốt cho とても!',
      ),
      itemWithDiff(
        10,
        3,
        'Mất đi sức khỏe thể chất lẫn tinh thần rồi thì dẫu tài khoản ngân hàng có sở hữu con số lớn lao đến nhường nào đi nữa cũng chẳng thể tận hưởng trọn vẹn cuộc sống.',
        'Triết lý sống cân bằng',
        '〜に 勝[まさ]る 〜は ない / 〜た ところで',
        [
          ['tận hưởng cuộc sống', '人生を謳歌する', 'じんせいをおうかする'],
          ['tài khoản ngân hàng', '莫大な資産 / 預金', 'ばくだいなしさん / よきん'],
        ],
        [
          ['心身[しんしん]の健[すこ]やかさを損[そこ]なってしまったなら、どれほど莫大[ばくだい]な資産[しさん]を手[て]に入[い]れたところで人生[じんせい]を心[こころ]から謳歌[おうか]することなどできはしない。', 'Kết hợp どれほど〜たところで với động từ cực sang: 人生を謳歌する!'],
          ['健康[けんこう]というかけがえのない土台[どだい]に勝[まさ]る富[とみ]はこの世[よ]に存在[そんざい]しないという事実[じじつ]を、私[わたし]たちは決[けっ]して忘[わす]れてはならない。', 'Kinh điển với 〜に勝る〜はない'],
        ],
        ['莫大な', '謳歌する', 'に勝る'],
        [
          ['莫大な', 'ばくだいな', 'Khổng lồ đồ sộ (thường nói về tiền bạc, tài sản, chi phí)', 'So sánh cặp đôi: 莫大な (tiền) ↔ 膨大な (số lượng dữ liệu)!'],
          ['人生を謳歌する', 'じんせいをおうかする', 'Tận hưởng trọn vẹn thanh xuân và niềm vui sống', 'Từ văn chương N1 rất hay!'],
        ],
        'Phân biệt cặp tính từ "đồ sộ" N1: 莫大な資産 (tài sản khổng lồ) vs 膨大なデータ (dữ liệu đồ sộ)!',
      ),
      itemWithDiff(
        11,
        3,
        'Nghiên cứu khoa học chứng minh rằng việc duy trì thói quen đi bộ ngoài thiên nhiên chỉ ba mươi phút mỗi ngày cũng tạo ra hiệu ứng phục hồi tâm trạng vượt bậc.',
        'Lối sống lành mạnh (Wellness)',
        '〜する だけ でも / 顕著[けんちょ] な 効果',
        [
          ['phục hồi tâm trạng', 'ストレス解消 / 気分回復', 'すとれすかいしょう / きぶんかいふく'],
          ['ngoài thiên nhiên', '自然の中 / ウォーキング', 'しぜんのなか / うぉーきんぐ'],
        ],
        [
          ['毎日[まいにち]わずか三十分[さんじゅっぷん]、緑豊[みどりゆた]かな公園[こうえん]でウォーキングをするだけでも、脳[のう]のリラックスとメンタル回復[かいふく]に顕著[けんちょ]な効果[こうか]が現[あらわ]れることが実証[じっしょう]されている。', 'Nhấn mạnh tính dễ thực hiện bằng わずか〜だけでも + 実証されている!'],
          ['自然[しぜん]の光[ひかり]を浴[あ]びながら歩[ある]くシンプルな習慣[しゅうかん]が、高価[こうか]なサプリメントに勝[まさ]る癒[いや]しを心[こころ]にもたらしてくれる。', 'Vận dụng từ サプリメント (thực phẩm chức năng) & リラックス!'],
        ],
        ['ウォーキング', 'メンタル', '顕著'],
        [
          ['顕著（な）', 'けんちょ（な）', 'Rõ rệt nổi bật (kết quả nghiên cứu, số liệu tăng giảm)', 'Tính từ khoa học chuẩn mực N1!'],
          ['実証される', 'じっしょうされる', 'Được thực chứng chứng minh qua số liệu thực tế', 'Dùng trong báo cáo y khoa rất chuẩn.'],
        ],
        'Mẹo đọc số phút: viết 三十分[さんじゅっぷん] bằng Kanji để thống nhất hệ thống hiển thị Furigana!',
      ),
      itemWithDiff(
        12,
        3,
        'Chăm sóc bản thân bằng giấc ngủ đủ đầy, bữa ăn cân bằng và trái tim biết thảnh thơi chính là khoản đầu tư khôn ngoan nhất cho tương lai.',
        'Thông điệp chăm sóc thân-tâm',
        '〜に ほかならない / 〜を 大切[たいせつ] に して',
        [
          ['bữa ăn cân bằng', 'バランスの取れた食事', 'ばらんすのとれたしょくじ'],
          ['khoản đầu tư khôn ngoan', '最も賢明な投資', 'もっともけんめいなとうし'],
        ],
        [
          ['十分[じゅうぶん]な睡眠[すいみん]と栄養[えいよう]バランスの取[と]れた食事[しょくじ]、そして心[こころ]に余白[よはく]を持[も]つライフスタイルこそが、未来[みらい]の自分[じぶん]への最[もっと]も賢明[けんめい]な投資[とうし]にほかならない。', 'Dùng hình ảnh tinh tế 心に余白を持つ (dành khoảng trắng bình yên cho tâm trí)!'],
          ['体[からだ]と心[こころ]の声[こえ]に耳[みみ]を澄[す]ませて日々[ひび]を慈[いつく]しむことこそ、豊[ゆた]かで健康[けんこう]な人生[じんせい]を紡[つむ]ぐ源[みなもと]となる。', 'Văn chương đẹp đến nao lòng: 慈しむ (nâng niu trân trọng)!'],
        ],
        ['バランス', 'ライフスタイル', 'にほかならない'],
        [
          ['心の余白', 'こころのよはく', 'Khoảng lặng thảnh thơi trong tâm hồn (như lề trắng trên trang giấy Washi)', 'Từ khóa thẩm mỹ Washi cực hợp tinh thần Haru Japanese!'],
          ['慈しむ', 'いつくしむ', 'Nâng niu yêu thương trân trọng', 'Chữ Hán cấp cao đầy chất nhân văn!'],
        ],
        'Chúc mừng bạn đã hoàn thành trọn vẹn Bộ 14 Y khoa & Tâm lý học JLPT N1 — đừng quên giữ cho mình một "心の余白" (khoảng lặng tâm hồn) mỗi ngày nhé!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n1-15-van-hoa-lich-su-va-triet-ly-n1',
    level: 'N1',
    orderIndex: 15,
    difficulty: 2,
    title: 'Bài 15: Văn hóa Truyền thống, Bản sắc & Triết lý Hoàn thiện JLPT N1',
    topic: 'Văn hóa, Bản sắc & Tổng hợp Đỉnh cao N1',
    description:
      'Chặng về đích vinh quang của chuỗi 75 bộ (1.050+ câu): tinh thần nghề thủ công Nhật Bản (匠の技), bản sắc văn hóa (アイデンティティ), lãnh đạo khiêm cung và lời kết vượt ngưỡng.',
    targetGrammar: [
      {
        pattern: '〜て やまない / 〜に ほかならない / 〜を 問わず',
        meaning: 'Suy ngẫm triết lý nghệ thuật, truyền thống và di sản tinh thần',
        usageNote: 'Tổng hợp cấu trúc kinh điển dùng trong tiểu luận văn hóa N1.',
      },
      {
        pattern: '〜と あり / 〜を 経て / 〜に 勝る もの は ない',
        meaning: 'Hành trình kiên trì tôi luyện từ người mới N5 tới đỉnh cao N1',
        usageNote: 'Lời nhắn gửi truyền cảm hứng trước kỳ thi JLPT.',
      },
    ],
    coreVocab: [
      { word: 'アイデンティティ', reading: 'あいでんてぃてぃ', meaning: 'Bản sắc cội nguồn' },
      { word: '匠の技', reading: 'たくみのわざ', meaning: 'Kỹ nghệ tinh xảo bậc thầy' },
      { word: '一期一会', reading: 'いちごいちえ', meaning: 'Trân trọng từng lần hội ngộ duy nhất' },
      { word: '守破離', reading: 'しゅはり', meaning: 'Ba chặng học hỏi (Tuân thủ - Đột phá - Sáng tạo riêng)' },
      { word: '伝統文化', reading: 'でんとうぶんか', meaning: 'Văn hóa truyền thống' },
      { word: 'ダイバーシティ', reading: 'だいばーしてぃ', meaning: 'Đa dạng văn hóa' },
      { word: '哲学 / ポリシー', reading: 'てつがく / ぽりしー', meaning: 'Triết lý / Nguyên tắc sống' },
      { word: '誇り', reading: 'ほこり', meaning: 'Niềm tự hào chân chính' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Trong thời đại toàn cầu hóa mạnh mẽ, việc giữ gìn bản sắc văn hóa dân tộc lại càng trở thành điểm tựa tinh thần quý giá.',
        'Bài luận bản sắc văn hóa',
        '〜に おいて こそ / アイデンティティ',
        [
          ['toàn cầu hóa', 'グローバル化', 'ぐろーばるか'],
          ['bản sắc văn hóa', '文化的アイデンティティ', 'ぶんかてきあいでんてぃてぃ'],
        ],
        [
          ['国境[こっきょう]を越[こ]えたグローバル化[か]が進[すす]む時代[じだい]においてこそ、自国[じこく]の文化的[ぶんかてき]アイデンティティを守[まも]り継[つ]ぐことの意味[いみ]がいっそう深[ふか]まっていく。', 'Kết hợp mượt mà グローバル化 & アイデンティティ!'],
          ['世界[せかい]が均質化[きんしつか]する中[なか]、ふるさと固有[こゆう]の歴史[れきし]や伝統文化[でんとうぶんか]は私[わたし]たちの心[こころ]を支[ささ]える確[たし]かな羅針盤[らしんばん]となる。', 'Hình ảnh đẹp: 羅針盤 (la bàn tinh thần)!'],
        ],
        ['グローバル化', 'アイデンティティ', '伝統文化'],
        [
          ['アイデンティティ', 'あいでんてぃてぃ', 'Bản sắc cội nguồn định danh cá nhân & dân tộc', 'Từ khóa trụ cột trong các bài đọc văn hóa học N1!'],
          ['羅針盤', 'らしんばん', 'Chiếc la bàn định hướng con tàu', 'Ẩn dụ dẫn đường cực đẹp cho văn học nghị luận!'],
        ],
        'Ghi nhớ cặp từ hay đi cùng nhau: 均質化 (đồng hóa giống hệt nhau) ↔ 多様性・アイデンティティ!',
      ),
      itemWithDiff(
        2,
        1,
        'Đằng sau một món đồ gốm mộc mạc hay thanh kiếm Nhật sắc bén là tâm huyết hàng chục năm trời rèn luyện không mệt mỏi của người nghệ nhân.',
        'Tinh thần Shokunin (Nghệ nhân Nhật)',
        '〜に 込められた / 匠[たくみ] の 技[わざ]',
        [
          ['đồ gốm mộc mạc', '素朴な陶芸品', 'そぼくなとうげいひん'],
          ['nghệ nhân bậc thầy', '職人 / 匠', 'しょくにん / たくみ'],
        ],
        [
          ['一見[いっけん]素朴[そぼく]な陶器[とうき]の一[ひと]つにも、何十年[なんじゅうねん]もの歳月[さいげつ]をかけて磨[みが]き抜[ぬ]かれた匠[たくみ]の技[わざ]と魂[たましい]が静[しず]かに息[いき]づいている。', 'Thể hiện tinh thần Shokunin Nhật Bản bằng 匠の技 + 息づく!'],
          ['職人気質[しょくにんかたぎ]に支[ささ]えられた伝統工芸[でんとうこうげい]には、妥協[だきょう]を許[ゆる]さないプロフェッショナリズムの美学[びがく]が凝縮[ぎょうしゅく]されている。', 'Tích hợp 職人気質 (khí chất người thợ thủ công) & プロフェッショナリズム!'],
        ],
        ['プロフェッショナリズム', '匠の技', '息づく'],
        [
          ['匠の技', 'たくみのわざ', 'Kỹ nghệ tinh xảo đạt tới tầm nghệ thuật của bậc đại sư thủ công', 'Danh từ tôn kính cao nhất dành cho nghệ nhân Nhật!'],
          ['職人気質', 'しょくにんかたぎ', 'Cốt cách người thợ kỹ tính, hết lòng vì độ hoàn hảo sản phẩm dù không ai nhìn thấy', 'Chú ý chữ 気質 ở đây đọc là かたぎ!'],
        ],
        'Đọc kỹ Kanji văn hóa đặc biệt: 気質 đọc là かたぎ khi nối sau nghề nghiệp như 職人気質 (しょくにんかたぎ)!',
      ),
      itemWithDiff(
        3,
        1,
        'Tinh thần "Nhất kỳ nhất hội" trong trà đạo dạy chúng ta rằng hãy trân trọng cuộc gặp gỡ ngay khoảnh khắc này vì nó sẽ chẳng bao giờ lặp lại y nguyên lần thứ hai.',
        'Triết lý sống Nhật Bản',
        '〜を 教[おし]えて くれる / 一期一会[いちごいちえ]',
        [
          ['nhất kỳ nhất hội', '一期一会', 'いちごいちえ'],
          ['trân trọng', '慈しむ / 大切にする', 'いつくしむ / たいせつにする'],
        ],
        [
          ['茶道[さどう]に根付[ねづ]く「一期一会[いちごいちえ]」の哲学[てつがく]は、二度[にど]と同[おな]じ形[かたち]では訪[おとず]れない今[いま]この瞬間[しゅんかん]の出会[であ]いを全力[ぜんりょく]で慈[いつく]しむべきことを教[おし]えてくれる。', 'Khái niệm đẹp nhất văn hóa Nhật: 一期一会 (Nhất kỳ nhất hội)!'],
          ['この瞬間[しゅんかん]は一生[いっしょう]に一度[いちど]きりという誠意[せいい]をもって人[ひと]に接[せっ]するポリシーこそ、心[こころ]を通[かよ]わせる極意[ごくい]にほかならない。', 'Kết hợp ポリシー (Nguyên tắc sống) + 極意 (bí quyết tinh hoa)!'],
        ],
        ['ポリシー', '一期一会', '慈しむ'],
        [
          ['一期一会', 'いちごいちえ', 'Cả đời chỉ có một dịp hội ngộ độc nhất này, hãy tiếp đãi bằng trọn tấm lòng', 'Thành ngữ trà đạo của Sen no Rikyu nổi tiếng khắp thế giới!'],
          ['極意', 'ごくい', 'Tâm pháp cốt lõi tối thượng của một môn võ hay nghệ thuật', 'Đọc là ごくい!'],
        ],
        'Câu thành ngữ xứng đáng khắc ghi cả đời khi học văn hóa Nhật: 一期一会 (いちごいちえ)!',
      ),
      itemWithDiff(
        4,
        2,
        'Theo triết lý học tập "Thủ - Phá - Ly", người học trước tiên phải rèn thật vững khuôn mẫu căn bản, rồi mới từng bước sáng tạo nên phong cách riêng của mình.',
        'Phương pháp rèn luyện bậc thầy',
        '〜て はじめて / 守破離[しゅはり]',
        [
          ['Thủ - Phá - Ly', '守破離', 'しゅはり'],
          ['khuôn mẫu căn bản', '基本の型', 'きほんのかた'],
        ],
        [
          ['武道[ぶどう]や芸道[げいどう]における「守破離[しゅはり]」が示[しめ]す通[とお]り、まず基本[きほん]の型[かた]を徹底的[てっていてき]に身[み]に付[つ]けてはじめて、自分[じぶん]ならではのオリジナルな表現[ひょうげん]へと飛躍[ひやく]できるのだ。', 'Giải thích chính xác phương pháp truyền thụ danh tiếng Nhật Bản: 守破離!'],
          ['基礎[きそ]を固[かた]める「守[しゅ]」の段階[だんかい]を疎[おろそ]かにしたまま独創性[どくそうせい]を追[お]い求[もと]めても、真[しん]のスタイルは決[けっ]して確立[かくりつ]できない。', 'Gọn sắc với スタイル (phong cách) & 疎かにする (xem nhẹ lơ là)!'],
        ],
        ['オリジナル', 'スタイル', '守破離'],
        [
          ['守破離', 'しゅはり', '3 giai đoạn thành bậc thầy: 守 (Tuân thủ thầy) -> 破 (Phá cách mở rộng) -> 離 (Thoát ly tạo dấu ấn riêng)', 'Triết lý cũng đang được dùng phổ biến cả trong Agile Engineering & Học ngoại ngữ!'],
          ['疎かにする', 'おろそかにする', 'Làm qua loa cẩu thả lơ là bổn phận căn bản', 'Từ N1 kinh điển đọc là おろそか!'],
        ],
        'Học tiếng Nhật cũng hệt như 守破離: từ N5 đến N2 làm chủ chuẩn mẫu ("Thủ"), lên N1 biết biến hóa ("Phá" & "Ly")!',
      ),
      itemWithDiff(
        5,
        2,
        'Trong văn hóa kiến trúc Wabi-Sabi của người Nhật, vẻ đẹp không nằm ở sự hào nhoáng hoàn hảo nhân tạo mà tỏa sáng ngay từ nét mộc mạc mang dấu ấn thời gian.',
        'Thẩm mỹ học Nhật Bản Wabi-Sabi',
        '〜に あるのではなく 〜に こそ 宿[やど]る',
        [
          ['Wabi-Sabi', '侘び寂び', 'わびさび'],
          ['hào nhoáng nhân tạo', '完璧で派手な装飾', 'かんぺきではでなそうしょく'],
        ],
        [
          ['日本[にほん]の「侘[わ]び寂[さ]び」という美学[びがく]において、美[うつく]しさとは人工的[じんこうてき]な完璧[かんぺき]さにあるのではなく、歳月[さいげつ]を刻[きざ]んだ素朴[そぼく]な風合[ふうあ]いにこそ宿[やど]るのである。', 'Đặt đúng cấu trúc đối lập sắc nét: 〜にあるのではなく〜にこそ宿る!'],
          ['不完全[ふかんぜん]さやうつろいゆく時間[じかん]の跡[あと]を愛[めで]るミニマルな感性[かんせい]は、今[いま]や世界[せかい]のデザイナーたちをも魅了[みりょう]してやまない。', 'Tích hợp ミニマル (Minimal) & 魅了してやまない!'],
        ],
        ['ミニマル', 'デザイン', '侘び寂び'],
        [
          ['侘び寂び', 'わびさび', 'Mỹ học Wabi-Sabi: tìm thấy vẻ thanh tao trong sự giản dị, bất toàn và dấu vết thời gian', 'Tinh thần cốt lõi làm nên nét cuốn hút kiến trúc & giấy Washi Nhật!'],
          ['風合い', 'ふうあい', 'Chất liệu bề mặt & cảm xúc mộc mạc tinh tế (vải, gỗ, giấy Washi)', 'Từ thẩm mỹ Nhật cực đẹp!'],
        ],
        'Hiểu 侘び寂び (Wabi-Sabi) cũng chính là hiểu vì sao thiết kế Nhật ưa chuộng màu giấy Washi nhẹ nhàng và nét chữ tinh tế!',
      ),
      itemWithDiff(
        6,
        2,
        'Không một nền văn hóa nào thực sự phát triển cô lập một mình; sự giao thoa cởi mở suốt nhiều thế kỷ mới tạo nên bức tranh nhân loại rực rỡ như hôm nay.',
        'Lịch sử giao lưu văn hóa nhân loại',
        '〜を 経て / 〜に ほかならない',
        [
          ['giao thoa cởi mở', '開かれた交流', 'ひらかれたこうりゅう'],
          ['bức tranh rực rỡ', '多彩なモザイク / 豊かな文化', 'たさいなもざいく / ゆたかなぶんか'],
        ],
        [
          ['いかなる文化[ぶんか]も孤立[こりつ]したまま独自[どくじ]に発展[はってん]したわけではなく、海[うみ]を越[こ]えた長[なが]い交流[こうりゅう]と融合[ゆうごう]を経[へ]て今日[こんにち]の多様[たよう]なモザイクを形作[かたちづく]ったにほかならない。', 'Hoàn mỹ với ダイナミズム & モザイク (bức tranh ghép màu sắc)!'],
          ['異[こと]なる価値観[かちかん]を柔軟[じゅうなん]に受[う]け入[い]れ、自[みずか]らの土台[どだい]と溶[と]け合[あ]わせてきた歴史[れきし]こそが人類[じんるい]の叡智[えいち]の結晶[けっしょう]である。', 'Sang trọng với 叡智 (えいち = trí tuệ minh triết)!'],
        ],
        ['モザイク', '交流', 'にほかならない'],
        [
          ['叡智', 'えいち', 'Trí tuệ uyên bác tinh hoa của nhân loại', 'Từ học thuật trang nghiêm N1!'],
          ['融合', 'ゆうごう', 'Sự dung hòa hòa quyện nhiều yếu tố khác nguồn thành một chỉnh thể mới', 'Phân biệt với 調和 (hài hòa vẫn giữ riêng)!'],
        ],
        'Ghi nhớ cặp từ lịch sử văn hóa: 孤立 (cô lập khép kín) ↔ 交流・融合 (giao lưu & dung hợp)!',
      ),
      itemWithDiff(
        7,
        2,
        'Sự khiêm nhường biết lắng nghe ý kiến từ người đi sau chính là dấu hiệu rõ nét nhất của một bậc thầy thực sự uyên bác.',
        'Phẩm chất người thầy và người lãnh đạo',
        '〜を 問わ ず / 〜に ほかならない',
        [
          ['khiêm nhường', '謙虚さ', 'けんきょさ'],
          ['bậc thầy uyên bác', '真の達人', 'しんのたつじん'],
        ],
        [
          ['年齢[ねんれい]や肩書[かたがき]を問[と]わず後輩[こうはい]の率直[そっちょく]な声[こえ]にも謙虚[けんきょ]に耳[みみ]を傾[かたむ]けられる姿勢[しせい]こそ、真[しん]に器[うつわ]の大[おお]きな達人[たつじん]の証[あかし]にほかならない。', 'Thành ngữ nhân cách N1: 器が大きい (tầm vóc tâm hồn bao dung rộng lớn)!'],
          ['実[みの]るほど頭[こうべ]を垂[た]れる稲穂[いなほ]かな、という諺[ことわざ]の通り、本当[ほんとう]の実力者[じつりょくしゃ]ほど自慢[じまん]せず静[しず]かに学[まな]び続[つづ]けるものだ。', 'Trích dẫn chính xác tục ngữ kinh điển Nhật Bản!'],
        ],
        ['年齢を問わず', '謙虚', '達人'],
        [
          ['実るほど頭を垂れる稲穂かな', 'みのるほどこうべをたれるいなほかな', 'Bông lúa càng trĩu hạt chín vàng lại càng cúi đầu thấp xuống (người càng giỏi càng khiêm nhường)', 'Một trong những câu ca dao giáo dục được yêu thích nhất tại Nhật Bản!'],
          ['器が大きい', 'うつわがおおきい', 'Lòng dạ bao dung rộng lượng, tầm vóc lãnh đạo lớn', 'Cực kỳ khen ngợi khi nói về sếp hay người thầy!'],
        ],
        'Hãy thuộc lòng câu thơ lục bát Nhật Bản: 実るほど頭を垂れる稲穂かな (Càng tài giỏi lại càng khiêm cung)!',
      ),
      itemWithDiff(
        8,
        3,
        'Chính những ngày tháng lặng lẽ tích lũy từng từ vựng, từng chữ Hán tưởng chừng nhỏ bé mới là viên gạch xây nên bức tường thành ngôn ngữ vững chãi.',
        'Động lực kiên trì chinh phục ngoại ngữ',
        '〜に ほかならない / 塵[ちり] も 積[つ]もれば',
        [
          ['lặng lẽ tích lũy', '地道に積み重ねる', 'じみちにつみかさねる'],
          ['bức tường thành vững chãi', '揺るぎない実力の砦', 'ゆるぎないじつりょくのとりで'],
        ],
        [
          ['一見[いっけん]ささいに思[おも]える一日[いちにち]数個[すうこ]の単語[たんご]や漢字[かんじ]を地道[じみち]に積[つ]み重[かさ]ねた日々[ひび]こそが、揺[ゆ]るぎない語学力[ごがくりょく]の城[しろ]を築[きず]き上[あ]げる礎[いしずえ]にほかならない。', 'Đặt đúng từ sâu sắc: 礎 (いしずえ = viên đá móng nền tảng)!'],
          ['「継続[けいぞく]は力[ちから]なり」という名言[めいげん]の通[とお]り、昨日[きのう]の自分[じぶん]をほんの少[すこ]し超[こ]え続[つづ]けた人[ひと]だけが山頂[さんちょう]からの景色[けしき]を見[み]ることができる。', 'Trích câu châm ngôn 継続は力なり (Kiên trì bền bỉ chính là sức mạnh)!'],
        ],
        ['地道に', '継続は力なり', '礎'],
        [
          ['継続は力なり', 'けいぞくはちからなり', 'Bền bỉ kiên trì không bỏ cuộc chính là sức mạnh vô địch', 'Châm ngôn gắn liền với mọi hành trình luyện JLPT!'],
          ['礎', 'いしずえ', 'Viên đá móng đặt nền cho tòa lâu đài / thành công', 'Đọc là いしずえ!'],
        ],
        'Gặp lúc chán nản ôn thi JLPT N1, hãy tự nhủ: 継続は力なり (Kiên trì mỗi ngày dù chỉ 10 phút cũng sẽ tới đích)!',
      ),
      itemWithDiff(
        9,
        3,
        'Nhân dịp hoàn thành trọn vẹn hành trình luyện dịch đầy thử thách này, xin chúc bạn giữ vững ngọn lửa tò mò và tự tin bước vào phòng thi thực chiến.',
        'Lời chúc mốc hoàn thành khóa học',
        '〜にあたり / 〜て やまない',
        [
          ['ngọn lửa tò mò', '知的好奇心の炎', 'ちてきこうきしんのほのお'],
          ['phòng thi thực chiến', '本番の試験会場', 'ほんばんのしけんかいじょう'],
        ],
        [
          ['この過酷[かこく]で充実[じゅうじつ]した翻訳[ほんやく]トレーニングの完走[かんそう]にあたり、あなたが知的好奇心[ちてきこうきしん]の炎[ほのお]を燃[も]やし続[つづ]け、本番[ほんばん]の試験[しけん]で実力[じつりょく]を遺憾[いかん]なく発揮[はっき]されることを願[ねが]ってやみません。', 'Trang nghiêm phấn khởi với 遺憾なく発揮する (phát huy hết 100% thực lực)!'],
          ['七十五[ななじゅうご]セットもの練習[れんしゅう]を乗[の]り越[こ]えた自信[じしん]を胸[むね]に、ぜひ笑顔[えがお]で合格[ごうかく]というゴールテープを切[き]ってください。', 'Dùng thành ngữ ゴールテープを切る (cán đích vạch chiến thắng)!'],
        ],
        ['トレーニング', '本番', '遺憾なく発揮'],
        [
          ['遺憾なく発揮する', 'いかんなくはっきする', 'Phát huy hết cỡ tài năng không để lại chút tiếc nuối nào', 'Lời chúc thi cử cực sang trọng của người Nhật!'],
          ['ゴールテープを切る', 'ごーるてーぷをきる', 'Xé băng về đích thành công mỹ mãn', 'Dùng Katakana kết hợp hình ảnh điền kinh rất sống động!'],
        ],
        'Ghi chú từ 遺憾なく (いかんなく = trọn vẹn không chút hối tiếc), ngược với 遺憾ながら (rất lấy làm tiếc)!',
      ),
      itemWithDiff(
        10,
        3,
        'Đừng sợ hãi mỗi lần viết sai câu tiếng Nhật khi luyện tập; chính những dấu gạch đỏ sửa lỗi hôm nay sẽ bảo vệ bạn khỏi sai lầm ở đời thực ngày mai.',
        'Tâm lý học từ sai lầm',
        '〜を 恐れる べからず / 〜に 他ならない',
        [
          ['viết sai câu', '誤訳やミスをする', 'ごやくやみすをする'],
          ['dấu gạch đỏ sửa lỗi', '添削の赤ペン', 'てんさくのあかぺん'],
        ],
        [
          ['練習[れんしゅう]の段階[だんかい]での誤訳[ごやく]やミスを恐[おそ]れるべからず。今日[きょう]画面[がめん]に刻[きざ]まれた添削[てんさく]のアドバイスこそが、明日[あした]の本番[ほんばん]であなたを助[たす]ける最高[さいこう]の味方[みかた]になるのだから。', 'Mạnh mẽ với 恐れるべからず + 添削 (chấm sửa chi tiết)!'],
          ['間違[まちが]いを恥[は]じて筆[ふで]を止[と]めてしまうくらいなら、何度[なんど]でもトライ＆エラーを繰[く]り返[かえ]して自分[じぶん]の日本語[にほんご]を研[と]ぎ澄[す]ませるほうがよほど近道[ちかみち]だ。', 'Tích hợp トライ＆エラー (Trial & Error)!'],
        ],
        ['アドバイス', 'トライ', '恐れるべからず'],
        [
          ['添削', 'てんさく', 'Việc giáo viên hoặc AI chấm sửa chi tiết câu văn người học viết ra', 'Đọc là てんさく!'],
          ['研ぎ澄ませる', 'とぎすませる', 'Mài giũa cho sắc bén tinh anh (giác quan, câu chữ, kỹ năng)', 'Động từ rất giàu khí chất Nhật Bản!'],
        ],
        'Cứ mạnh dạn gõ Romaji để Haru chấm và 添削 (sửa lỗi chi tiết) — đó là con đường nhanh nhất giỏi tiếng Nhật!',
      ),
      itemWithDiff(
        11,
        3,
        'Hãy coi tiếng Nhật không chỉ như một tấm bằng chứng chỉ treo tường, mà như đôi cánh đưa bạn bước sang những chân trời tri thức và cơ hội rộng mở.',
        'Tầm nhìn mở rộng cơ hội từ ngoại ngữ',
        '〜に とどまらず / 〜と して 羽ばたく',
        [
          ['bằng chứng chỉ', '資格の証明書', 'しかくのしょうめいしょ'],
          ['đôi cánh bay xa', '未来へ羽ばたく翼', 'みらいへはばたくつばさ'],
        ],
        [
          ['日本語[にほんご]を単[たん]なる壁[かべ]に飾[かざ]る資格[しかく]証[しょう]にとどまらず、新[あたら]しい知識[ちしき]と出会[であ]いの地平[ちへい]へ自由[じゆう]に羽[は]ばたくための翼[つばさ]として大切[たいせつ]に育[そだ]てていってほしい。', 'Chắp cánh ngôn ngữ bằng 翼 (đôi cánh) + 羽ばたく (vỗ cánh bay xa)!'],
          ['一級[いっきゅう]合格[ごうかく]という通過点[つうかてん]の先[さき]にこそ、あなた自身[じしん]のキャリアと視野[しや]を無限[むげん]に広[ひろ]げる本当[ほんとう]の冒険[ぼうけん]が待[ま]っている。', 'Xem N1 chỉ là 通過点 (trạm trung chuyển trên đường vươn xa)!'],
        ],
        ['キャリア', '羽ばたく', 'にとどまらず'],
        [
          ['羽ばたく', 'はばたく', 'Tung cánh bay cao vào bầu trời mới', 'Thường gặp ở lời chúc tốt nghiệp: 世界へ羽ばたく!'],
          ['通過点', 'つうかてん', 'Điểm đi qua trong cả hành trình dài (không phải điểm dừng cuối cùng)', 'Tư duy cầu tiến cực hay!'],
        ],
        'Hãy coi tấm bằng JLPT là 通過点 (bước đệm) để tung cánh vươn tới một thế giới rộng mở hơn nữa!',
      ),
      itemWithDiff(
        12,
        3,
        'Bằng tất cả niềm tin yêu dành cho hành trình học tập của bạn, Haru mong rằng mỗi ngày mở sách ra đều là một niềm vui khám phá bất tận.',
        'Thông điệp tri ân khép lại toàn bộ 1.050+ câu',
        '〜を 心[こころ] から 願[ねが]って やまない',
        [
          ['niềm vui khám phá', '発見の喜び', 'はっけんのよろこび'],
          ['bất tận', '尽きることのない', 'つきることのない'],
        ],
        [
          ['あなたの挑戦[ちょうせん]を心[こころ]から応援[おうえん]するHaruより、ページをめくる毎日[まいにち]が尽[つ]きることのない発見[はっけん]と成長[せいちょう]の喜[よろこ]びに満[み]ちあふれるよう願[ねが]ってやみません。', 'Hoàn tất mỹ mãn chuỗi 1.050+ câu với ページをめくる (lật từng trang vở Washi) + 願ってやみません!'],
          ['語学[ごがく]の旅[たび]に終[お]わりはないからこそ、今日[きょう]学[まな]んだ一文[いちぶん]が明日[あした]のあなたを微笑[ほほえ]ませる小[ちい]さな花[はな]となりますように。', 'Lời chúc dịu dàng: hôm nay gieo một câu chữ, ngày mai nở thành hoa xuân Haru!'],
        ],
        ['ページ', '発見の喜び', 'てやみません'],
        [
          ['尽きることのない', 'つきることのない', 'Không bao giờ vơi cạn dứt điểm (niềm vui / suối nguồn cảm hứng)', 'Cụm từ văn chương đẹp tuyệt đối!'],
          ['ページをめくる', 'ぺーじをめくる', 'Lật sang trang sách mới', 'Mềm mại tự nhiên khi mô tả niềm vui đọc học mỗi ngày!'],
        ],
        'Xin chúc mừng! Bạn đã đi hết toàn bộ lộ trình 75 bộ – 1.050+ câu luyện dịch từ N5 đến đỉnh cao JLPT N1 cùng Haru Japanese!',
      ),
    ],
  },
];
