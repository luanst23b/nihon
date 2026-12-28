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

export const EXTRA_ITEMS_N4_BY_SLUG: Record<string, CompactTransItemInput[]> = {
  'luyen-dich-n4-01-kha-nang-va-muc-dich': [
    i3(
      'Sau nửa năm luyện nói mỗi tối, cuối cùng tôi đã có thể trò chuyện tự nhiên bằng tiếng Nhật rồi.',
      'Tổng kết tiến bộ học ngoại ngữ',
      '〜ように なりました',
      [
        ['nửa năm', '半年', 'はんとし'],
        ['tự nhiên', '自然に', 'しぜんに'],
      ],
      [
        ['半年[はんとし]毎晩[まいばん]会話[かいわ]を練習[れんしゅう]して、ようやく自然[しぜん]に日本語[にほんご]が話[はな]せるようになりました。', 'Nhấn mạnh biến đổi từ chưa nói được thành nói được'],
        ['毎晩[まいばん]練習[れんしゅう]を続[つづ]けたおかげで、日本[にほん]人[じん]と楽[たの]しく話[はな]せるようになりました。', 'Kết hợp おかげで'],
      ],
      ['半年', '話せるようになりました'],
      [
        ['話せるようになりました', 'はなせるようになりました', 'Đã trở nên nói được', 'Thể khả năng 話せる + ようになりました.'],
        ['日本語が', 'にほんごが', 'Đối tượng năng lực', 'Trước thể khả năng dùng が thay を.'],
      ],
      'Khi muốn nói trước đây không làm được nay đã làm được, dùng [V-khả năng] + ようになりました.',
    ),
    i3(
      'Để có thể phỏng vấn xin việc ở công ty Nhật Bản, tôi đang ôn luyện kính ngữ mỗi ngày.',
      'Mục tiêu tìm việc tại Nhật',
      'Vる ために',
      [
        ['phỏng vấn', '面接', 'めんせつ'],
        ['kính ngữ', '敬語', 'けいご'],
      ],
      [
        ['日本[にほん]の企業[きぎょう]で面接[めんせつ]を受[う]けるために、毎日[まいにち]敬語[けいご]を練習[れんしゅう]しています。', 'Mục đích có chủ ý ために'],
        ['日本企業[にほんきぎょう]に就職[しゅうしょく]するため、今[いま]しっかり敬語[けいご]を勉強[べんきょう]中です。', 'Văn phong mục tiêu rõ ràng'],
      ],
      ['面接', 'ために', '敬語'],
      [
        ['受けるために', 'うけるために', 'Để tham gia phỏng vấn', 'Cụm cố định 面接を受ける + ために.'],
        ['毎日練習しています', 'まいにちれんしゅうしています', 'Hành động nỗ lực hướng tới đích', 'Sau ために là hành động có ý chí.'],
      ],
      'Phân biệt N4: ために (động từ có ý chí đạt mục tiêu) vs ように (năng lực/trạng thái mong đạt được).',
    ),
    i3(
      'Từ tuần tới nhân viên chúng tôi có thể làm việc tại nhà bằng máy tính hai ngày một tuần.',
      'Cập nhật chế độ làm việc từ xa',
      '〜ことが できます / Thể khả năng',
      [
        ['làm việc tại nhà', '在宅勤務', 'ざいたくきんむ'],
        ['máy tính', 'パソコン', 'ぱそこん'],
      ],
      [
        ['来週[らいしゅう]から週[しゅう]に二日[ふつか]、パソコンを使[つか]って家[いえ]で働[はたら]けるようになります。', 'N4 dùng 働ける tự nhiên'],
        ['来週[らいしゅう]から社員[しゃいん]は週[しゅう]に二回[にかい]、パソコンで在宅勤務[ざいたくきんむ]ができます。', 'Chính xác quy định công sở'],
      ],
      ['パソコン', '週に', '働ける'],
      [
        ['週に二日', 'しゅうにふつか', 'Hai ngày mỗi tuần', 'Khoảng thời gian + に + Số lượng.'],
        ['働ける', 'はたらける', 'Có thể làm việc', '働く nhóm I → 働ける.'],
      ],
      'Chuyển thể khả năng nhóm I: cột う chuyển sang cột え + る.',
    ),
    i3(
      'Tôi đang tiết kiệm tiền để mùa xuân năm sau đón gia đình sang Tokyo du lịch.',
      'Kế hoạch cá nhân ý nghĩa',
      'N を Vる ために 貯金します',
      [
        ['đón gia đình', '家族を呼ぶ', 'かぞくをよぶ'],
        ['tiết kiệm tiền', '貯金します', 'ちょきんします'],
      ],
      [
        ['来年[らいねん]の春[はる]に家族[かぞく]を東京[とうきょう]へ呼[よ]ぶために、今[いま]一生懸命[いっしょうけんめい]貯金[ちょきん]しています。', 'Mục đích + hành động nỗ lực rõ nét'],
        ['来年[らいねん]家族[かぞく]と東京[とうきょう]を旅行[りょこう]するため、毎月[まいつき]アルバイトで貯金[ちょきん]しています。', 'Tự nhiên sát đời sống'],
      ],
      ['家族', 'ために', '貯金'],
      [
        ['呼ぶために', 'よぶために', 'Để gọi/đón gia đình sang', '呼ぶ (よぶ) còn nghĩa là mời/đón người thân sang chơi.'],
        ['貯金しています', 'ちょきんしています', 'Đang tiết kiệm', 'Tích lũy liên tục nên dùng ている.'],
      ],
      'Nhớ dùng ために với danh từ (家族のために) và động từ ý chí (旅行するために).',
    ),
    i3(
      'Vì tiếng ồn ngoài đường lớn quá nên tôi chẳng nghe rõ tiếng thầy giảng bài.',
      'Phàn nàn trong giờ học',
      '〜ので、〜られません / 聞こえません',
      [
        ['nghe rõ', '聞こえます', 'きこえます'],
        ['ồn ào', 'うるさい', 'うるさい'],
      ],
      [
        ['道[みち]の音[おと]がうるさくて、先生[せんせい]の声[こえ]がよく聞[き]こえません。', 'Bắt buộc dùng 聞こえません khi âm thanh tự dội vào tai'],
        ['外[そと]がにぎやかすぎるので、授業[じゅぎょう]の説明[せつめい]がうまく聞[き]き取[と]れません。', 'Dùng 聞き取れません khi khó nghe hiểu'],
      ],
      ['先生', '声', '聞こえません'],
      [
        ['聞こえません', 'きこえません', 'Không nghe thấy được', 'Đừng nhầm: 聞けます (nghe được đài/nhạc chủ động) vs 聞こえます (âm thanh tự lọt vào tai)!'],
        ['声が', 'こえが', 'Tiếng nói', 'Đối tượng lọt vào tai đứng với trợ từ が.'],
      ],
      'Cặp kinh điển N4: 見える/聞こえる (tự nhiên thấy/nghe được) ↔ 見られる/聞ける (có điều kiện xem/nghe chủ động).',
    ),
    i3(
      'Để không quên từ vựng mới học, tôi viết ghi chú vào điện thoại ngay lập tức.',
      'Phương pháp học tập cá nhân',
      'Vない ように 〜しています',
      [
        ['để không quên', '忘れないように', 'わすれないように'],
        ['ghi chú', 'メモします', 'めもします'],
      ],
      [
        ['新[あたら]しい言葉[ことば]を忘[わす]れないように、すぐスマホにメモするようにしています。', 'Ghép 2 mẫu ように chuẩn N4'],
        ['習[なら]った語彙[ごい]を忘[わす]れないよう、その場[ば]でスマートフォンにメモします。', 'Gọn tự nhiên'],
      ],
      ['忘れないように', 'スマホ', 'メモ'],
      [
        ['忘れないように', 'わすれないように', 'Để đừng quên (vô ý)', 'Vì "quên" là việc ngoài ý chí, BẮT BUỘC dùng ように (KHÔNG dùng ために!).'],
        ['メモするようにしています', 'めもするようにしています', 'Cố gắng giữ thói quen ghi chú', 'Vる + ようにしています.'],
      ],
      'Bẫy trọng tâm N4: Mục tiêu phủ định "để không bị quên/trễ/ốm" (Vない) hầu như LUÔN đi với ように!',
    ),
    i3(
      'Chiếc bánh ngọt này trông có vẻ mềm và ngon, nhưng tôi không ăn đồ ngọt được nữa vì đang ăn kiêng.',
      'Từ chối khéo tại tiệc trà',
      '〜そうです (trông có vẻ) + ダイエット中',
      [
        ['mềm', '柔らかい', 'やわらかい'],
        ['ăn kiêng', 'ダイエット', 'だいえっと'],
      ],
      [
        ['このケーキはやわらかくておいしそうですが、いまダイエット中[ちゅう]なので食[た]べられません。', 'Kết hợp そうです + thể khả năng phủ định'],
        ['このケーキ、とてもおいしそうですね。でもダイエットをしているので、今日[きょう]は我慢[がまん]します。', 'Cách từ chối khéo tự nhiên'],
      ],
      ['ケーキ', 'おいしそう', 'ダイエット'],
      [
        ['おいしそう', 'おいしそう', 'Trông có vẻ ngon', 'Tính từ い bỏ い + そう (bất quy tắc いい → よさそう).'],
        ['ダイエット', 'だいえっと', 'Chế độ ăn kiêng', 'Gõ daietto → ダイエット.'],
      ],
      'Nhìn bề ngoài đoán tính chất: bỏ い/な + そうです.',
    ),
    i3(
      'Sớm muộn gì cửa hàng này cũng mở rộng để khách hàng có thể đặt bàn trực tuyến qua mạng.',
      'Kế hoạch nâng cấp dịch vụ',
      '〜ように なります',
      [
        ['đặt chỗ', '予約します', 'よやくします'],
        ['trực tuyến', 'オンライン / ネット', 'おんらいん / ねっと'],
      ],
      [
        ['近[ちか]いうちに、お客[きゃく]さんがオンラインで席[せき]を予約[よやく]できるようになります。', 'Sự thay đổi tích cực trong tương lai'],
        ['もうすぐネットから簡単[かんたん]にテーブルの予約[よやく]ができるようになる予定[よてい]です。', 'Dùng với オンライン / ネット'],
      ],
      ['オンライン', '予約', 'ようになります'],
      [
        ['予約できるようになる', 'よやくできるようになる', 'Sẽ trở nên có thể đặt trước', 'できる + ようになる diễn tả sự mở khóa tính năng mới.'],
        ['オンライン', 'おんらいん', 'Trực tuyến', 'Từ mượn Katakana chuẩn N4-N3.'],
      ],
      'Cập nhật hệ thống cho phép người dùng làm được việc mới: Vできる + ようになる.',
    ),
  ],

  'luyen-dich-n4-02-mong-muon-va-du-dinh': [
    i3(
      'Tôi dự định tốt nghiệp đại học xong sẽ không vội đi làm ngay mà đi du lịch vòng quanh châu Á.',
      'Dự định tuổi trẻ',
      '〜つもりです / 〜予定です',
      [
        ['tốt nghiệp', '卒業します', 'そつぎょうします'],
        ['châu Á', 'アジア', 'あじあ'],
      ],
      [
        ['大学[だいがく]を卒業[そつぎょう]したら、すぐ就職[しゅうしょく]しないでアジアを旅行[りょこう]するつもりです。', 'Phủ định hành động ないで + dự định つもり'],
        ['大学卒業後[だいがくそつぎょうご]、すぐ働[はたら]かずにアジア各国[かっこく]を旅[たび]する予定[よてい]です。', 'Văn phong chín chắn hơn'],
      ],
      ['卒業', 'アジア', 'つもり'],
      [
        ['アジア', 'あじあ', 'Châu Á', 'Viết Katakana アジア.'],
        ['旅行するつもり', 'りょこうするつもり', 'Dự định cá nhân', 'Thể từ điển + つもりです.'],
      ],
      'Đi qua các vùng rộng lớn (vòng quanh châu Á, dạo công viên) dùng trợ từ を trước động từ di chuyển.',
    ),
    i3(
      'Vì sức khỏe dạo này giảm sút, tôi đã quyết định mỗi ngày đi bộ đi làm thay vì đi xe buýt.',
      'Quyết tâm đổi thói quen',
      '〜ことに しました',
      [
        ['sức khỏe', '健康', 'けんこう'],
        ['quyết định', 'ことにしました', 'ことにしました'],
      ],
      [
        ['最近[さいきん]健康[けんこう]が気[き]になるので、バスに乗[の]らずに歩[ある]いて会社[かいしゃ]へ行[い]くことにしました。', 'Quyết tâm tự thân ことにしました'],
        ['体調[たいちょう]のために、バスを使[つか]わないで毎日[まいにち]歩[ある]くことにしたんです。', 'Giải thích nhẹ nhàng với んです'],
      ],
      ['健康', 'バス', '歩くことにしました'],
      [
        ['ことにした', 'ことにした', 'Đã quyết định làm (ý chí mình)', 'Vる / Vない + ことにしました.'],
        ['乗らずに', 'のらずに', 'Mà không đi bằng xe buýt', 'Dạng rút gọn văn viết lịch sự của ないで là ずに (する → せずに).'],
      ],
      'So sánh nhanh: ことにしました (tôi tự chốt) ↔ ことになりました (bên trên/quy định chốt).',
    ),
    i3(
      'Hội nghị quốc tế năm nay được quyết định sẽ tổ chức trực tuyến vào đầu tháng Mười một.',
      'Thông báo lịch trình công ty',
      '〜ことに なりました',
      [
        ['hội nghị', '会議', 'かいぎ'],
        ['đầu tháng 11', '十一月初め', 'じゅういちがつはじめ'],
      ],
      [
        ['今年[ことし]の国際会議[こくさいかいぎ]は、十一月[じゅういちがつ]の初[はじ]めにオンラインで開[ひら]かれることになりました。', 'Bị động + ことになりました khách quan'],
        ['今年[ことし]の国際[こくさい]ミーティングは十一月上旬[じゅういちがつじょうじゅん]にオンラインで開催[かいさい]することになりました。', 'Văn phong chuẩn công sở'],
      ],
      ['オンライン', '十一月', 'ことになりました'],
      [
        ['開かれることになりました', 'ひらかれることになりました', 'Đã được quyết định tổ chức', 'Thể bị động 開かれる + ことになりました nhấn mạnh quyết định tập thể.'],
        ['オンラインで', 'おんらいんで', 'Qua nền tảng trực tuyến', 'Hình thức tổ chức dùng で.'],
      ],
      'Thông báo lịch trình tổ chức mới cho đồng nghiệp hay khách hàng luôn ưu tiên ことになる.',
    ),
    i3(
      'Ban đầu tôi định mua chiếc máy tính màu bạc, nhưng sau đó lại chọn màu đen vì nhẹ hơn.',
      'Kể lại lựa chọn mua đồ',
      'Vようと 思っていたが、〜にしました',
      [
        ['ban đầu', '最初', 'さいしょ'],
        ['nhẹ hơn', '軽い', 'かるい'],
      ],
      [
        ['最初[さいしょ]はシルバーのパソコンを買[か]おうと思[おも]っていましたが、軽[かる]かったので黒[くろ]にしました。', 'Ý định từng có trong quá khứ: Vようと思っていました'],
        ['はじめは銀色[ぎんいろ]のを買[か]うつもりでしたが、もっと軽[かる]い黒[くろ]を選[えら]びました。', 'Cách nói khác rõ ràng'],
      ],
      ['パソコン', '買おうと思って', '軽い'],
      [
        ['買おうと思っていた', 'かおうとおもっていた', 'Đã định mua (nhưng đổi ý)', 'Thể ý hướng (Vよう) + と思っています / 思っていました.'],
        ['軽かったので', 'かるかったので', 'Vì nhẹ hơn', 'Tính từ 軽い → 軽かった.'],
      ],
      'Khi kể lại ý định từng có trước khi đổi ý: [V-ý chí] + と思っていましたが…',
    ),
    i3(
      'Tôi định giữ nguyên tắc mỗi tuần đọc hết ít nhất một cuốn sách hoặc bài báo chuyên ngành.',
      'Xây dựng kỷ luật bản thân',
      '〜ことに しています',
      [
        ['ít nhất', '少なくとも', 'すくなくとも'],
        ['cuốn sách', '本一冊', 'ほんいっさつ'],
      ],
      [
        ['毎週[まいしゅう]少[すく]なくとも一冊[いっさつ]は本[ほん]か専門[せんもん]のニュースを読[よ]むことにしています。', 'Thói quen duy trì ことにしています'],
        ['一週間[いっしゅうかん]に一冊[いっさつ]以上[いじょう]、本[ほん]や記事[きじ]を読[よ]むように心[こころ]がけています。', 'Nâng cao với 心がけています'],
      ],
      ['一冊', '読む', 'ことにしています'],
      [
        ['一冊', 'いっさつ', 'Một cuốn (sách, tạp chí)', 'Loại từ đếm sách vở là 冊 (1冊 いっさつ).'],
        ['ことにしています', 'ことにしています', 'Duy trì nguyên tắc tự đặt', 'Khác ことにした (chỉ điểm bắt đầu chốt).'],
      ],
      'Luôn chia ことにしています ở dạng ている khi nói về thói quen bền bỉ hiện tại.',
    ),
    i3(
      'Nghe nói công ty sẽ không tăng ca vào thứ Tư nữa, mọi người đều vui mừng.',
      'Tin vui nơi làm việc',
      '〜ないことに なりました',
      [
        ['tăng ca', '残業します', 'ざんぎょうします'],
        ['thứ Tư', '水曜日', 'すいようび'],
      ],
      [
        ['水曜日[すいようび]は残業[ざんぎょう]しないことになったと聞[き]いて、みんなとても喜[よろこ]んでいます。', 'Quy định không làm gì: Vない + ことになる'],
        ['毎週水曜日[まいしゅうすいようび]はノー残業[ざんぎょう]デーになるそうで、社員[しゃいん]みんなが嬉[うれ]しそうです。', 'Cụm thực tế tại Nhật (ノー残業デー)'],
      ],
      ['水曜日', '残業', 'ないことになった'],
      [
        ['残業しないことになった', 'ざんぎょうしないことになった', 'Có quyết định không tăng ca', 'Thể ない + ことになりました.'],
        ['喜んでいます', 'よろこんでいます', 'Đang vui mừng', 'Cảm xúc của người thứ ba phải chia ている (không nói 喜びます).'],
      ],
      'Cảm xúc người thứ 3 luôn diễn tả bằng ~ている / ~がっている / ~そうだ.',
    ),
    i3(
      'Tháng tới gia đình tôi có lịch hẹn đi khám răng định kỳ ở bệnh viện gần nhà.',
      'Lịch hẹn y tế',
      '〜る 予定です / 予約しました',
      [
        ['nha sĩ / phòng răng', '歯医者', 'はいしゃ'],
        ['định kỳ', '定期的', 'ていきてき'],
      ],
      [
        ['来月[らいげつ]、家[いえ]の近[ちか]くの歯医者[はいしゃ]へ定期[ていき]チェックに行[い]く予定[よてい]です。', 'Kế hoạch lên lịch trước 予定です'],
        ['来月[らいげつ]、近所[きんじょ]の歯科[しか]で定期検診[ていきけんしん]を受[う]けるつもりです。', 'Từ vựng y tế chuẩn Nhật'],
      ],
      ['来月', '歯医者', '予定です'],
      [
        ['歯医者', 'はいしゃ', 'Nha sĩ / phòng khám răng', 'Người Nhật quen gọi phòng nha là 歯医者さん.'],
        ['行く予定です', 'いくよていです', 'Có lịch đi', 'Dùng cho hẹn đã lên lịch cụ thể trên sổ/lịch.'],
      ],
      'Cấu trúc dự kiến lịch trình: [Vる / Nの] + 予定です.',
    ),
    i3(
      'Tôi không có ý định nghỉ việc công ty này sớm đâu, vì tôi muốn học thêm kỹ năng thiết kế.',
      'Khẳng định gắn bó công việc',
      '〜つもりは ありません',
      [
        ['nghỉ việc', '会社を辞めます', 'かいしゃをやめます'],
        ['thiết kế', 'デザイン', 'でざいん'],
      ],
      [
        ['まだデザインをもっと学[まな]びたいので、すぐこの会社[かいしゃ]を辞[や]めるつもりはありません。', 'Phủ định ý định mạnh mẽ つもりはありません'],
        ['デザインのスキルを身[み]につけたいですから、当分[とうぶん]会社[かいしゃ]を辞[や]める気[き]はありません。', 'Khẩu ngữ 気はありません'],
      ],
      ['デザイン', '辞めるつもりはありません'],
      [
        ['辞めるつもりはありません', 'やめるつもりはありません', 'Tuyệt đối không có ý định bỏ', 'Mạnh hơn 辞めないつもりです (dự định không làm).'],
        ['デザイン', 'でざいん', 'Thiết kế', 'Gõ Romaji dezain → デザイン.'],
      ],
      'So sánh sắc thái phủ định: Vないつもり (dự định là sẽ không làm) vs Vるつもりはない (hoàn toàn không có ý định làm).',
    ),
  ],

  'luyen-dich-n4-03-cho-nhan-va-lam-giup': [
    i3(
      'Khi tôi mới sang Nhật và chưa quen đường, chị Sato đã tốt bụng dẫn tôi đi siêu thị mua đồ.',
      'Kể chuyện nhận được sự giúp đỡ',
      '〜て くれました',
      [
        ['dẫn đi', '連れて行きます', 'つれていきます'],
        ['tốt bụng', '親切に', 'しんせつに'],
      ],
      [
        ['日本[にほん]に来[き]たばかりで道[みち]がわからなかったとき、佐藤[さとう]さんが親切[しんせつ]にスーパーへ連[つ]れて行[い]ってくれました。', 'Mình là người nhận sự giúp đỡ → てくれました'],
        ['来日[らいにち]したばかりのころ、佐藤[さとう]さんがスーパーまで案内[あんない]してくれました。', 'Tự nhiên với 案内してくれます'],
      ],
      ['来たばかり', 'スーパー', '連れて行ってくれました'],
      [
        ['来たばかり', 'きたばかり', 'Vừa mới sang', 'Động từ thể た + ばかり (vừa mới theo cảm nhận thời gian).'],
        ['連れて行ってくれました', 'つれていってくれました', 'Đã dẫn mình đi', 'Người khác dẫn mình đi → bắt buộc dùng くれます!'],
      ],
      'Quy tắc vàng cho-nhận hướng về bản thân: người ta giúp MÌNH dùng くれます; mình giúp người ta dùng あげます.',
    ),
    i3(
      'Cảm ơn anh đã sửa giúp tôi lỗi máy tính này nhé! Không có gì, chuyện nhỏ thôi mà.',
      'Cảm ơn đồng nghiệp sau khi được giúp',
      '〜て くれて ありがとう / どういたしまして',
      [
        ['sửa', '直します / 修理します', 'なおします / しゅうりします'],
        ['lỗi', 'エラー / トラブル', 'えらー / とらぶる'],
      ],
      [
        ['パソコンのエラーを直[なお]してくれて、ありがとうございました。いいえ、大[たい]したことじゃありませんよ。', 'Lịch sự thân thiện giữa đồng nghiệp'],
        ['パソコンを修理[しゅうり]していただき、本当[ほんとう]にありがとうございました。いえいえ、とんでもないです。', 'Kính trọng hơn một bậc'],
      ],
      ['パソコン', '直して', 'ありがとう'],
      [
        ['直してくれてありがとう', 'なおしてくれてありがとう', 'Cảm ơn vì đã sửa giúp tôi', 'Vてくれて + ありがとう diễn tả lòng biết ơn trực tiếp.'],
        ['とんでもないです', 'とんでもないです', 'Không có gì đâu', 'Đáp lại lời cảm ơn trang nhã hơn どういたしまして.'],
      ],
      'Trong môi trường công sở Nhật, nhận lời khen/cảm ơn hãy đáp とんでもないです hoặc いえいえ.',
    ),
    i3(
      'Cuối tuần này tôi sẽ giúp em gái học cách gửi hồ sơ xin việc qua email.',
      'Kể kế hoạch giúp người thân',
      '〜て あげます',
      [
        ['cách gửi', '送り方', 'おくりかた'],
        ['hồ sơ', '書類 / データ', 'しょるい / でーた'],
      ],
      [
        ['今週末[こんしゅうまつ]、妹[いもうと]にメールでの書類[しょるい]の送[おく]り方[かた]を教[おし]えてあげるつもりです。', 'Chỉ giúp em gái dùng てあげる'],
        ['週末[しゅうまつ]、妹[いもうと]がメールで応募書類[おうぼしょるい]を送[おく]るのを手伝[てつだ]ってあげます。', 'Tự nhiên sát ngữ cảnh'],
      ],
      ['妹', 'メール', 'あげます'],
      [
        ['教えてあげる', 'おしえてあげる', 'Chỉ bảo giúp cho', 'Dùng với người ngang hàng hoặc cấp dưới (TUYỆT ĐỐI tránh với sếp/thầy!).'],
        ['送り方', 'おくりかた', 'Cách gửi', 'Vます bỏ ます + 方 (かた).'],
      ],
      'CẤM KỴ văn hóa: Không bao giờ nói với thầy/sếp là 〜てあげます; thay bằng お〜しましょうか.',
    ),
    i3(
      'Chiếc cà vạt đẹp này là quà tôi được bác trưởng phòng tặng khi hoàn thành dự án đầu tiên.',
      'Kể nguồn gốc món quà kỷ niệm',
      'N に 〜て もらいました',
      [
        ['trưởng phòng', '部長', 'ぶちょう'],
        ['dự án', 'プロジェクト', 'ぷろじぇくと'],
      ],
      [
        ['このきれいなネクタイは、最初[さいしょ]のプロジェクトを終[お]えたとき、部長[ぶちょう]にプレゼントしてもらいました。', 'Mình nhận quà từ cấp trên → もらいました'],
        ['最初[さいしょ]のプロジェクトが終[お]わったときに、部長[ぶちょう]からこの素敵[すてき]なネクタイをいただきました。', 'Khiêm nhường ngữ với sếp: いただきました'],
      ],
      ['ネクタイ', 'プロジェクト', '部長'],
      [
        ['部長にもらいました / いただきました', 'ぶちょうにもらいました', 'Nhận từ trưởng phòng', 'Người tặng cho mình đứng với trợ từ に hoặc から.'],
        ['プロジェクト', 'ぷろじぇくと', 'Dự án công việc', 'Gõ purojekuto → プロジェクト.'],
      ],
      'Nhận từ cấp trên/khách: thay もらいます bằng いただきます.',
    ),
    i3(
      'Vì hôm nay trời mưa to quá, tôi nhờ đồng nghiệp lái xe chở tôi ra tận nhà ga.',
      'Nhờ vả khi gặp bất tiện',
      '〜て もらいました',
      [
        ['đồng nghiệp', '同僚', 'どうりょう'],
        ['chở đi', '車で送ります', 'くるまでおくります'],
      ],
      [
        ['今日[きょう]は大雨[おおあめ]が降[ふ]っていたので、同僚[どうりょう]に駅[えき]まで車[くるま]で送[おく]ってもらいました。', 'Mình chủ động nhờ người ta đưa đi → もらいました'],
        ['ひどい雨[あめ]だったので、同僚[どうりょう]にお願[ねが]いして駅[えき]まで車[くるま]に乗[の]せてもらいました。', 'Tự nhiên với 乗せてもらいました (cho đi nhờ)'],
      ],
      ['大雨', '同僚', '送ってもらいました'],
      [
        ['送ってもらいました', 'おくってもらいました', 'Nhờ chở/tiễn đến ga', 'Động từ 送ります mang thêm nghĩa "tiễn/đưa ai đến nơi".'],
        ['乗せてもらう', 'のせてもらう', 'Xin đi nhờ xe', 'Động từ gây khiến ngắn cho lên xe 乗せます.'],
      ],
      'Gặp ý mình nhờ rồi được làm giúp: dùng 〜てもらいました.',
    ),
    i3(
      'Xin lỗi, anh có thể kiểm tra giúp tôi ngữ pháp của bức thư tiếng Nhật này một chút được không?',
      'Nhờ bạn Nhật sửa bài viết',
      '〜て いただけませんか',
      [
        ['kiểm tra', 'チェックします', 'ちぇっくします'],
        ['ngữ pháp', '文法', 'ぶんぽう'],
      ],
      [
        ['すみませんが、この日本語[にほんご]のメールの文法[ぶんぽう]をちょっとチェックしていただけませんか。', 'Nhờ sửa văn bản cực kỳ lịch sự'],
        ['お忙[いそが]しいところ恐縮[きょうしゅく]ですが、この文[ぶん]を見[み]ていただけませんか。', 'Cụm mở lời nhã nhặn'],
      ],
      ['文法', 'チェック', 'いただけませんか'],
      [
        ['チェックしていただけませんか', 'ちぇっくしていただけませんか', 'Có thể kiểm tra giúp tôi không?', 'Cấp độ lịch sự cao nhất của lời nhờ.'],
        ['文法', 'ぶんぽう', 'Ngữ pháp', 'Chú ý trường âm おう → ぶんぽう.'],
      ],
      'Đặt lời nhờ: Thân thiết = てくれる？ | Bạn bình thường = てもらえますか | Cấp trên/người lạ = ていただけませんか.',
    ),
    i3(
      'Chú tôi rất giỏi máy tính nên đã cài đặt giúp tôi toàn bộ phần mềm cần thiết.',
      'Nhờ người thân cài phần mềm',
      'おじが 〜を 入れてくれました',
      [
        ['chú/bác', 'おじ', 'おじ'],
        ['phần mềm', 'ソフト', 'そふと'],
      ],
      [
        ['パソコンに詳[くわ]しいおじが、必要[ひつよう]なソフトを全部[ぜんぶ]入[い]れてくれました。', 'Dùng 詳しい (rành về...) + てくれました'],
        ['おじはコンピュータが上手[じょうず]なので、大切[たいせつ]なソフトをみんなセットしてくれました。', 'Gần gũi gia đình'],
      ],
      ['パソコン', 'ソフト', 'くれました'],
      [
        ['パソコンに詳しい', 'ぱそこんにくわしい', 'Am hiểu về máy tính', 'Lĩnh vực am hiểu dùng trợ từ に trước 詳しい (くわしい).'],
        ['ソフト', 'そふと', 'Phần mềm', 'Viết tắt tự nhiên của ソフトウェア.'],
      ],
      'Rành lĩnh vực gì dùng [Lĩnh vực] + に 詳しい (くわしい).',
    ),
    i3(
      'Mẹ tôi đã gửi một thùng đồ ăn ngon từ Việt Nam sang cho tôi ở ký túc xá.',
      'Nhận bưu phẩm gia đình',
      '母が 〜を 送ってくれました',
      [
        ['từ Việt Nam', 'ベトナムから', 'べとなむから'],
        ['gửi sang', '送ってくれました', 'おくってくれました'],
      ],
      [
        ['ベトナムから母[はは]が寮[りょう]へおいしい食[た]べ物[もの]をたくさん送[おく]ってくれました。', 'Tâm lý đón nhận tình cảm gia đình'],
        ['母[はは]がベトナムからわたしの寮[りょう]においしいお土産[みやげ]を送[おく]ってくれました。', 'Cụm địa chỉ nhận hàng'],
      ],
      ['母', 'ベトナム', '送ってくれました'],
      [
        ['送ってくれました', 'おくってくれました', 'Mẹ gửi cho mình', 'Nhấn mạnh hành động mẹ gửi tới cho người nói.'],
        ['おいしい食べ物', 'おいしいたべもの', 'Đồ ăn ngon', 'Bổ nghĩa tính từ い trực tiếp.'],
      ],
      'Dù là người thân gửi cho mình hay bạn tặng mình, người nói luôn là điểm nhận nên dùng くれました.',
    ),
  ],

  'luyen-dich-n4-04-truyen-dat-va-phong-doan': [
    i3(
      'Theo dự báo thời tiết sáng nay, chiều nay có thể sẽ có bão đổ bộ gần Tokyo.',
      'Nghe dự báo thời tiết',
      '〜によると、〜かもしれません',
      [
        ['dự báo thời tiết', '天気予報', 'てんきよほう'],
        ['bão', '台風', 'たいふう'],
      ],
      [
        ['今朝[けさ]の天気予報[てんきよほう]によると、今日[きょう]の午後[ごご]東京[とうきょう]の近[ちか]くに台風[たいふう]が来[く]るかもしれません。', 'Chuẩn trích dẫn nguồn tin + khả năng thấp 50%'],
        ['天気予報[てんきよほう]では、午後[ごご]から台風[たいふう]が近[ちか]づくそうですよ。', 'Truyền đạt tin chắc chắn hơn với そうです'],
      ],
      ['天気予報', '台風', 'かもしれません'],
      [
        ['〜によると', '〜によると', 'Theo nguồn thông tin từ...', 'Luôn đi kèm そうです hoặc かもしれません ở cuối câu!'],
        ['来るかもしれません', 'くるかもしれません', 'Có thể sẽ tới', 'Thể thông thường + かもしれません.'],
      ],
      'Trích dẫn nguồn tin bắt buộc dùng [Nguồn] によると,… そうです (hoặc …とのことです).',
    ),
    i3(
      'Chị Hoa trông có vẻ mệt mỏi rồi, chắc là hôm qua chị ấy đã tăng ca tới khuya.',
      'Quan sát và suy đoán đồng nghiệp',
      '〜そうです (vẻ ngoài) + のでしょう',
      [
        ['mệt mỏi', '疲れています', 'つかれています'],
        ['tăng ca', '残業します', 'ざんぎょうします'],
      ],
      [
        ['ホアさんはとても疲[つか]れていそうですね。きっときのう遅[おそ]くまで残業[ざんぎょう]したのでしょう。', 'Kết hợp nhận xét vẻ ngoài và phỏng đoán'],
        ['ホアさん、何[なん]だか疲[つか]れた様子[ようす]ですね。昨日[きのう]遅[おそ]くまで働[はたら]いたのかもしれません。', 'Phỏng đoán nhẹ nhàng'],
      ],
      ['ホアさん', '疲れ', '残業'],
      [
        ['疲れていそう', 'つかれていそう', 'Trông có vẻ đang mệt', 'Đang mệt là 疲れている → bỏ る + そう.'],
        ['きっと〜のでしょう', 'きっと〜のでしょう', 'Chắc hẳn là...', 'Phỏng đoán có căn cứ.'],
      ],
      'Phân biệt hai mẫu そうです ở N4: Động/Tính từ bỏ đuôi + そうです ("trông có vẻ"); Thể thông thường + そうです ("nghe nói rằng").',
    ),
    i3(
      'Nghe nói nhà hàng mới khai trương ở góc phố món bánh mì sandwich rất ngon và rẻ.',
      'Chia sẻ tin tức quán mới',
      'V / いA / なAだ + そうです',
      [
        ['khai trương', 'オープンします', 'おーぷんします'],
        ['sandwich', 'サンドイッチ', 'さんどいっち'],
      ],
      [
        ['街角[まちかど]にオープンしたばかりのお店[みせ]は、サンドイッチが安[やす]くておいしいそうですよ。', 'Nghe nói lại đánh giá khách quan'],
        ['新[あたら]しくオープンしたカフェのサンドイッチは安[やす]くておいしいと聞[き]きました。', 'Trích dẫn nhẹ với と聞きました'],
      ],
      ['オープン', 'サンドイッチ', 'おいしいそう'],
      [
        ['おいしいそうです', 'おいしいそうです', 'Nghe nói là ngon lắm', 'Đứng sau tính từ giữ NGUYÊN đuôi い! (KHÔNG bỏ い như mẫu "trông có vẻ"!).'],
        ['サンドイッチ', 'さんどいっち', 'Bánh kẹp sandwich', 'Gõ sandoitchi → サンドイッチ.'],
      ],
      'Cực kỳ nhớ mẹo này: "Trông có vẻ ngon" = おいしそう (bỏ い); "Nghe nói là ngon" = おいしいそう (giữ い)!',
    ),
    i3(
      'Nếu không có phiếu đặt chỗ trước, có lẽ chúng ta sẽ không vào được quán đó tối thứ Sáu.',
      'Cảnh báo đông khách',
      '〜ないと、入れないかもしれません',
      [
        ['phiếu đặt chỗ', '予約', 'よやく'],
        ['không vào được', '入れません', 'はいれません'],
      ],
      [
        ['事前[じぜん]に予約[よやく]がないと、金曜日[きんようび]の夜[よる]はその店[みせ]に入[はい]れないかもしれません。', 'Điều kiện + suy đoán かもしれません'],
        ['予約[よやく]していなければ、金曜[きんよう]の夜[よる]は席[せき]が満席[まんせき]かもしれませんよ。', 'Cụm thực tế bàn ăn 満席'],
      ],
      ['予約', 'ないと', '入れないかもしれません'],
      [
        ['入れないかもしれません', 'はいれないかもしれません', 'Có lẽ không vào được', '入る khả năng → 入れる → 入れない + かもしれません.'],
        ['予約がないと', 'よやくがないと', 'Nếu không có đặt trước', 'Đặt câu điều kiện tự nhiên với と.'],
      ],
      'Xác suất trung bình 40-60% dùng thể thông thường + かもしれません.',
    ),
    i3(
      'Anh Yamada nói là vì chuyến bay bị hoãn một tiếng nên tối nay anh ấy sẽ về trễ.',
      'Chuyển lời cho đồng nghiệp',
      '〜と 言っていました',
      [
        ['chuyến bay', 'フライト / 飛行機', 'ふらいと / ひこうき'],
        ['bị hoãn', '遅れます', 'おくれます'],
      ],
      [
        ['山田[やまだ]さんは飛行機[ひこうき]が一時間[いちじかん]遅[おく]れたので、今夜[こんや]帰[かえ]るのが遅[おそ]くなると言[い]っていました。', 'Trích dẫn lời nói lại dùng と言っていました'],
        ['山田[やまだ]さんによると、フライトが一時間[いちじかん]遅[おく]れるため、今晩[こんばん]は遅[おそ]くなるそうです。', 'Dùng gián tiếp によると〜そうです'],
      ],
      ['飛行機', '遅れ', 'と言っていました'],
      [
        ['遅くなると言っていました', 'おそくなるといっていました', 'Đã nói rằng sẽ muộn', 'Kể lại điều người khác nói trước đó phải dùng と言っていました (quá khứ tiếp diễn)!'],
        ['フライト', 'ふらいと', 'Chuyến bay', 'Gõ furaito → フライト.'],
      ],
      'Kể lại lời người khác đã nhắn/nói: luôn chốt câu bằng 〜と言っていました.',
    ),
    i3(
      'Bánh ngọt hôm nay bán sạch nhanh quá, có vẻ như quán đang được rất nhiều sinh viên ưa chuộng.',
      'Nhận xét quán đông khách',
      '人気のようです / みたい',
      [
        ['được ưa chuộng', '人気があります', 'にんきがあります'],
        ['bán hết', '売り切れます', 'うりきれます'],
      ],
      [
        ['今日[きょう]のケーキはあっという間[ま]に売[う]り切[き]れましたね。学生[がくせい]にとても人気[にんき]があるようです。', 'Phán đoán từ hiện tượng quan sát ようです'],
        ['ケーキがすぐ売[う]り切[き]れたのを見ると、この店[みせ]は学生[がくせい]に大人気[だいにんき]みたいですね。', 'Khẩu ngữ với みたい'],
      ],
      ['ケーキ', '売り切れ', '人気'],
      [
        ['人気があるようです', 'にんきがあるようです', 'Dường như rất hot', 'Nhận định dựa trên chứng cứ nhìn thấy dùng ようです.'],
        ['あっという間に', 'あっというまに', 'Trong chớp mắt', 'Thành ngữ rất hay giúp câu sinh động.'],
      ],
      'Suy đoán bằng trực giác từ hiện tượng quan sát được: V / Nの + ようです / みたいです.',
    ),
    i3(
      'Bạn có biết anh Minh đi công tác Osaka khi nào mới về Tokyo không?',
      'Hỏi câu hỏi lồng',
      'いつ 帰るか 知りませんか',
      [
        ['đi công tác', '出張します', 'しゅっちょうします'],
        ['khi nào về', 'いつ帰るか', 'いつかえるか'],
      ],
      [
        ['大阪[おおさか]へ出張[しゅっちょう]しているミンさんがいつ東京[とうきょう]へ帰[かえ]るか知[し]っていますか。', 'Câu hỏi nghi vấn lồng いつ〜か'],
        ['ミンさんの大阪[おおさか]出張[しゅっちょう]がいつ終[お]わるかご存知[ぞんじ]ですか。', 'Trang trọng hơn với ご存知ですか'],
      ],
      ['出張', 'いつ', '知っていますか'],
      [
        ['いつ〜か知っていますか', 'いつ〜かしっていますか', 'Lồng câu hỏi từ để hỏi', 'Mệnh đề nghi vấn chia thể thông thường + か trước 知っていますか.'],
        ['出張', 'しゅっちょう', 'Công tác xa', 'Từ công sở cực kỳ thông dụng ở N4.'],
      ],
      'Câu hỏi Có/Không lồng vào dùng かどうか (có hay không); câu có từ hỏi dùng [từ hỏi]〜か.',
    ),
    i3(
      'Tôi không chắc tuần sau phòng ban mình có tổ chức liên hoan chào đón nhân viên mới hay không.',
      'Nói chưa rõ thông tin',
      '〜かどうか わかりません',
      [
        ['tiệc chào đón', '歓迎会', 'かんげいかい'],
        ['chưa biết có hay không', 'わかりません', 'わかりません'],
      ],
      [
        ['来週[らいしゅう]の部署[ぶしょ]で新入社員[しんにゅうしゃいん]の歓迎会[かんげいかい]があるかどうか、まだわかりません。', 'Mẫu nghi vấn Có/Không lồng: 〜かどうか'],
        ['来週[らいしゅう]ウェルカムパーティーを開[ひら]くかどうか、まだ決[き]まっていないようです。', 'Tự nhiên công ty quốc tế'],
      ],
      ['歓迎会', 'あるかどうか', 'わかりません'],
      [
        ['あるかどうか', 'あるかどうか', 'Có hay không', 'Danh từ / tính từ な KHÔNG thêm だ trước かどうか!'],
        ['歓迎会', 'かんげいかい', 'Tiệc chào mừng (Welcome party)', 'Ngược lại là 送別会 (tiệc chia tay).'],
      ],
      'Trợ lý ghi nhớ ngữ pháp: trước かどうか luôn bỏ chữ だ của danh từ và tính từ な.',
    ),
  ],

  'luyen-dich-n4-05-dieu-kien-va-nhuong-bo': [
    i3(
      'Nếu bạn nhấn nút màu xanh trên màn hình này thì phiếu hướng dẫn sẽ được in ra ngay.',
      'Hướng dẫn dùng máy tự động',
      '〜と、〜が 出ます',
      [
        ['nhấn nút', 'ボタンを押します', 'ぼたんをおします'],
        ['phiếu / tờ giấy', '紙 / チケット', 'かみ / ちけっと'],
      ],
      [
        ['この画面[がめん]の緑[みどり]のボタンを押[お]すと、ガイドの紙[かみ]がすぐに出[で]てきます。', 'Quy luật máy móc tất yếu dùng と!'],
        ['画面[がめん]のボタンをタップすると、案内[あんない]シートが印刷[いんさつ]されます。', 'Ngôn ngữ màn hình cảm ứng'],
      ],
      ['ボタン', '押すと', '出て'],
      [
        ['ボタンを押すと', 'ぼたんをおすと', 'Hễ bấm nút thì...', 'Thao tác máy móc, quy luật tự nhiên, chỉ đường BẮT BUỘC ưu tiên dùng と!'],
        ['ボタン', 'ぼたん', 'Nút bấm', 'Viết Katakana từ tiếng Bồ Đào Nha ボタン.'],
      ],
      'Mệnh đề と KHÔNG dùng cho ý chí cá nhân/nhờ vả ở vế 2; chỉ dùng cho hệ quả tất yếu/máy móc/lộ trình.',
    ),
    i3(
      'Nếu cuối tuần thời tiết đẹp, chúng ta đi dã ngoại bằng xe buýt với các bạn trong lớp nhé?',
      'Lên kế hoạch rủ rê theo điều kiện',
      'Vたら / よかったら 〜ましょう',
      [
        ['thời tiết đẹp', '天気がいい', 'てんきがいい'],
        ['dã ngoại', 'ピクニック', 'ぴくにっく'],
      ],
      [
        ['週末[しゅうまつ]に天気[てんき]がよかったら、クラスのみんなとバスでピクニックに行[い]きませんか。', 'Rủ rê sau điều kiện bắt buộc dùng たら!'],
        ['土日[どにち]が晴[は]れたら、クラスのメンバーとバスで公園[こうえん]へ行[い]きましょうよ。', 'Tự nhiên với 晴れたら'],
      ],
      ['よかったら', 'バス', 'ピクニック'],
      [
        ['よかったら', 'よかったら', 'Nếu thời tiết đẹp', 'Với rủ rê, nhờ vả hoặc ra lệnh ở vế 2, たら là an toàn và tự nhiên nhất!'],
        ['ピクニック', 'ぴくにっく', 'Chuyến dã ngoại', 'Gõ pikunikku → ピクニック.'],
      ],
      'So sánh 4 mẫu điều kiện: Rủ/nhờ (たら) · Hướng dẫn máy/đường (と) · Chuyện giả định/phản hồi ý (ば) · Bắt lời người khác (なら).',
    ),
    i3(
      'Nếu là món quà tặng bạn thân ở Việt Nam thì bánh trà xanh matcha Nhật Bản sẽ rất được thích đấy.',
      'Tư vấn mua quà theo chủ đề đối phương nêu',
      'N なら 〜が いいですよ',
      [
        ['bánh trà xanh', '抹茶のお菓子', 'まっちゃのおかし'],
        ['quà tặng', 'お土産', 'おみやげ'],
      ],
      [
        ['ベトナムの友達[ともだち]へのお土産[みやげ]なら、日本[にほん]の抹茶[まっちゃ]のお菓子[かし]がきっと喜[よろこ]ばれますよ。', 'Đón chủ đề bằng なら + khuyên'],
        ['ベトナムへ買[か]って帰[かえ]るプレゼントなら、抹茶[まっちゃ]のチョコレートがおすすめですよ。', 'Gợi ý tự nhiên với おすすめ'],
      ],
      ['お土産', 'なら', '抹茶'],
      [
        ['お土産なら', 'おみやげなら', 'Nếu nói về quà mang về thì...', 'Bắt ý lời người nói trước đó dùng なら.'],
        ['喜ばれます', 'よろこばれます', 'Sẽ được yêu thích/đón nhận', 'Bị động gián tiếp thể hiện khách thích.'],
      ],
      'Dùng N なら khi đưa ra lời khuyên tiếp nối chủ đề người nghe vừa nhắc.',
    ),
    i3(
      'Nếu chăm chỉ luyện đọc mỗi ngày mười phút thì chẳng mấy chốc bạn sẽ đọc nhanh lên thôi.',
      'Động viên người học',
      'Vば、すぐ 〜ようになります',
      [
        ['chăm chỉ', '毎日ちゃんと / まじめに', 'まいにちちゃんと / まじめに'],
        ['đọc nhanh', '速く読めます', 'はやくよめます'],
      ],
      [
        ['毎日[まいにち]十分[じゅっぷん]ずつ読[よ]む練習[れんしゅう]をすれば、すぐに速[はや]く読[よ]めるようになりますよ。', 'Điều kiện giả định chung dùng ば chuẩn mực'],
        ['毎日[まいにち]コツコツ読[よ]み続[つづ]ければ、いつの間[ま]にか読[よ]むのが速[はや]くなります。', 'Thành ngữ コツコツ (kiên trì từng chút)'],
      ],
      ['練習すれば', '速く', '読める'],
      [
        ['練習すれば', 'れんしゅうすれば', 'Nếu luyện tập', 'Nhóm III する → すれば; Nhóm I u → eば (読む → 読めば).'],
        ['読めるようになります', 'よめるようになります', 'Sẽ đọc được nhanh', 'Đạt tới khả năng mới.'],
      ],
      'Mẫu ば cực hay dùng trong châm ngôn, điều kiện chung và lời khuyên.',
    ),
    i3(
      'Dù giá thuê phòng gần ga hơi cao một chút nhưng đi làm lại tiết kiệm được rất nhiều thời gian.',
      'So sánh chọn nhà trọ',
      '家賃が 高くても 〜',
      [
        ['tiền thuê nhà', '家賃', 'やちん'],
        ['gần ga', '駅に近い', 'えきにちかい'],
      ],
      [
        ['駅[えき]に近[ちか]くて家賃[やちん]が少[すこ]し高[たか]くても、通勤時間[つうきんじかん]がとても短[みじか]くなります。', 'Nhượng bộ tính từ い: 高くても'],
        ['家賃[やちん]は高[たか]めでも、駅[えき]のそばのマンションなら朝[あさ]すごく楽[らく]ですよ。', 'Nhượng bộ với danh từ/naA + でも'],
      ],
      ['家賃', '高くても', '時間'],
      [
        ['高くても', 'たかくても', 'Dù giá cao đi nữa', 'Tính từ い bỏ い + くても.'],
        ['家賃', 'やちん', 'Tiền thuê nhà hằng tháng', 'Từ vựng sinh hoạt thiết yếu khi thuê phòng Nhật.'],
      ],
      'Nhượng bộ Vても / いAくても / なAでも / Nでも diễn đạt "mặc dù..., nhưng vẫn...".',
    ),
    i3(
      'Hễ trời mưa to vào buổi sáng là chuyến xe buýt đi làm lúc nào cũng bị kẹt xe và đến trễ.',
      'Than phiền giao thông',
      '雨に 降られると / 雨が 降ると いつも〜',
      [
        ['kẹt xe', '渋滞します / 混みます', 'じゅうたいします / こみます'],
        ['đến trễ', '遅れます', 'おくれます'],
      ],
      [
        ['朝[あさ]大雨[おおあめ]が降[ふ]ると、通勤[つうきん]のバスはいつも道[みち]が混[こ]んで遅[おく]れてしまいます。', 'Quy luật lặp đi lặp lại dùng と + てしまいます'],
        ['朝[あさ]たくさん雨[あめ]が降[ふ]ると、かならず交通渋滞[こうつうじゅうたい]でバスが時間通[じかんどお]りに来[き]ません。', 'Tự nhiên sát ngữ cảnh'],
      ],
      ['降ると', 'バス', '遅れて'],
      [
        ['降ると', 'ふると', 'Hễ cứ mưa là...', 'Hiện tượng lặp đi lặp lại gần như tất yếu dùng と!'],
        ['遅れてしまいます', 'おくれてしまいます', 'Lại bị muộn mất', 'Thể てしまいます thể hiện sự tiếc nuối ngoài ý muốn.'],
      ],
      'Vế と + いつも / 必ず diễn tả thói quen lặp đi lặp lại hay xảy ra.',
    ),
    i3(
      'Dù bạn có cố gắng nhấn khởi động lại bao nhiêu lần thì màn hình laptop vẫn không sáng lên.',
      'Mô tả lỗi hỏng thiết bị',
      'いくら Vても 〜ません',
      [
        ['nhấn', '押します', 'おします'],
        ['màn hình', '画面', 'がめん'],
      ],
      [
        ['いくら電源[でんげん]ボタンを押[お]しても、パソコンの画面[がめん]がつきません。', 'Cấu trúc cố định いくら〜ても'],
        ['何[なん]回[かい]やり直[なお]しても、モニターがまったく映[うつ]らないんです。', 'Khẩu ngữ thợ sửa máy'],
      ],
      ['いくら', '押しても', '画面'],
      [
        ['いくら〜ても', 'いくら〜ても', 'Cho dù làm bao nhiêu lần đi nữa', 'Từ để hỏi いくら luôn phối hợp với ても để tăng mức nhượng bộ.'],
        ['画面がつきません', 'がめんがつきません', 'Màn hình không bật lên', 'Tự động từ つく (sáng đèn) dùng trợ từ が.'],
      ],
      'Bộ khung tăng cường nhượng bộ: どんなに / いくら + [Vても / Aくても] + (cũng vẫn không...).',
    ),
    i3(
      'Nếu tháng Mười hai này được thưởng cuối năm, tôi định mua một chiếc camera mới cho chuyến đi Kyoto.',
      'Ước mơ khi có thưởng',
      'ボーナスが 出たら、〜を 買おうと思います',
      [
        ['tiền thưởng', 'ボーナス', 'ぼーなす'],
        ['máy ảnh', 'カメラ', 'かめら'],
      ],
      [
        ['十二月[じゅうにがつ]にボーナスが出[で]たら、京都[きょうと]旅行[りょこう]のために新[あたら]しいカメラを買[か]おうと思[おも]っています。', 'Thực tế trong văn hóa công ty Nhật'],
        ['冬[ふゆ]のボーナスをもらえたら、京都[きょうと]で使[つか]うカメラを買[か]うつもりです。', 'Dùng khả năng もらえたら'],
      ],
      ['ボーナス', '出たら', 'カメラ'],
      [
        ['ボーナスが出る', 'ぼーなすがでる', 'Được nhận thưởng', 'Ở Nhật dùng động từ 出る cho lương/thưởng/kết quả (ボーナスが出る).'],
        ['買おうと思っています', 'かおうとおもっています', 'Đang định mua', 'V-ý chí + と思っています chỉ dự định kéo dài.'],
      ],
      'Ở công ty Nhật, tiền thưởng 2 lần/năm thường gọi là 夏・冬のボーナス.',
    ),
  ],

  'luyen-dich-n4-06-trang-thai-va-chuan-bi': [
    i3(
      'Trước khi khách đối tác tới công ty, hãy sắp xếp sẵn tài liệu và cốc nước lên bàn họp nhé.',
      'Chuẩn bị tiếp khách',
      '〜て おいてください',
      [
        ['sắp xếp / đặt', '並べます / 置きます', 'ならべます / おきます'],
        ['đối tác/khách', 'お客さん / 取引先', 'おきゃくさん / とりひきさき'],
      ],
      [
        ['お客[きゃく]さんが会社[かいしゃ]に来[く]る前[まえ]に、会議室[かいぎしつ]に資料[しりょう]とお水[みず]を並[なら]べておいてください。', 'Hành động chuẩn bị sẵn cho sự việc tiếp theo'],
        ['お客様[きゃくさま]がいらっしゃる前[まえ]に、資料[しりょう]とグラスをテーブルに置[お]いておきましょう。', 'Lịch sự cao với お客様'],
      ],
      ['来る前に', '資料', 'おいて'],
      [
        ['並べておいて', 'ならべておいて', 'Xếp sẵn ra đó trước', 'Vておきます nghĩa là chuẩn bị sẵn trước khi việc chính diễn ra.'],
        ['会議室に', 'かいぎしつに', 'Đặt vào trong phòng họp', 'Nơi đặt để cố định dùng に.'],
      ],
      'Trong khẩu ngữ giao tiếp hàng ngày ở Nhật, 〜ておく rút gọn thành 〜とく (並べておいて → 並べといて).',
    ),
    i3(
      'Trên bảng trắng trong phòng học đã viết sẵn lịch thi cuối kỳ tháng sau rồi.',
      'Nhìn thấy kết quả còn giữ nguyên',
      '〜て あります',
      [
        ['bảng trắng', 'ホワイトボード', 'ほわいとぼーど'],
        ['viết sẵn', '書いてあります', 'かいてあります'],
      ],
      [
        ['教室[きょうしつ]のホワイトボードに、来月[らいげつ]の期末[きまつ]テストのスケジュールが書[か]いてあります。', 'Trạng thái đã được ai đó làm sẵn'],
        ['黒板[こくばん]にテストの予定[よてい]がちゃんと書[か]いてありますよ。', 'Tân ngữ chuyển thành chủ ngữ が trước てあります!'],
      ],
      ['ホワイトボード', 'スケジュール', '書いてあります'],
      [
        ['が書いてあります', 'がかいてあります', 'Đã được viết sẵn', 'CỰC KỲ LƯU Ý: Tha động từ chia Vてあります chuyển tân ngữ を thành が (hoặc は)!'],
        ['ホワイトボードに', 'ほわいとぼーどに', 'Trên mặt bảng', 'Dùng trợ từ に chỉ vị trí tồn tại chữ viết.'],
      ],
      'Cặp phân biệt trọng tâm: ドアが開けてあります (cửa được ai đó cố tình mở sẵn) ↔ ドアが開いています (tình trạng cửa đang mở).',
    ),
    i3(
      'Từ giờ trở đi chắc chắn dân số trẻ của Nhật Bản sẽ giảm dần đi.',
      'Nêu xu hướng biến đổi tương lai',
      'これから 〜て いきます',
      [
        ['giảm đi', '減ります', 'へります'],
        ['từ nay về sau', 'これから', 'これから'],
      ],
      [
        ['これから日本[にほん]の若[わか]い人[ひと]の人口[じんこう]はだんだん減[へ]っていくでしょう。', 'Xu hướng tiến về tương lai dùng ていく'],
        ['今後[こんご]、日本[にほん]では若者[わかもの]の数[かず]が減[へ]り続[つづ]けていくと思[おも]われます。', 'Văn phong xã hội N4-N3'],
      ],
      ['人口', '減っていく'],
      [
        ['減っていく', 'へっていく', 'Sẽ tiếp tục giảm đi trong tương lai', 'Mốc thời gian đi xa dần hiện tại → tương lai dùng Vていきます.'],
        ['減る', 'へる', 'Giảm xuống (tự động từ)', 'Chủ ngữ đứng với が/は.'],
      ],
      'Trục thời gian: Từ quá khứ tiến đến nay dùng 〜てきました; Từ nay tiếp diễn tới tương lai dùng 〜ていきます.',
    ),
    i3(
      'Gần đây càng ngày càng có nhiều quán cà phê dùng robot để phục vụ khách hàng.',
      'Quan sát xu hướng hiện đại',
      '増えて きました',
      [
        ['robot', 'ロボット', 'ろぼっと'],
        ['tăng lên', '増えます', 'ふえます'],
      ],
      [
        ['最近[さいきん]、ロボットを使[つか]ってサービスをするカフェがどんどん増[ふ]えてきました。', 'Biến chuyển từ quá khứ tới hiện tại'],
        ['近頃[ちかごろ]、店員[てんいん]のかわりにロボットが働[はたら]くレストランが増[ふ]えてきていますね。', 'Sát xu hướng thực tế'],
      ],
      ['ロボット', 'カフェ', '増えてきました'],
      [
        ['増えてきました', 'ふえてきました', 'Ngày càng tăng lên tới nay', 'Tăng tiến cho tới thời điểm hiện tại dùng 〜てきました.'],
        ['ロボット', 'ろぼっと', 'Người máy robot', 'Gõ robotto → ロボット.'],
      ],
      'Cặp đối xứng số lượng: 増えます (tăng lên) ↔ 減ります (giảm xuống).',
    ),
    i3(
      'Anh hãy giữ nguyên file hợp đồng gốc ở thư mục này đừng xóa đi nhé.',
      'Nhắc bảo vệ dữ liệu',
      '〜た ままに して おいてください',
      [
        ['giữ nguyên', 'そのままにします', 'そのままにします'],
        ['xóa đi', '消します', 'けします'],
      ],
      [
        ['このフォルダの中[なか]の契約[けいやく]データは消[け]さないで、そのままにしておいてください。', 'Phối hợp giữ nguyên trạng thái + chuẩn bị sẵn'],
        ['原本[げんぽん]のファイルは変更[へんこう]せず、残[のこ]したままにしておいてくださいね。', 'Khẩu ngữ IT công sở'],
      ],
      ['データ', '消さないで', 'そのまま'],
      [
        ['そのままにしておいて', 'そのままにしておいて', 'Cứ để nguyên như thế đi', 'Cụm cửa miệng văn phòng không đụng vào tài liệu gốc.'],
        ['消さないで', 'けさないで', 'Đừng xóa', '消します → 消さない + で.'],
      ],
      'Khi muốn giữ nguyên vị trí hay trạng thái của đồ vật: [Vた / Nの] ままにしておく.',
    ),
    i3(
      'Món ăn vừa nấu xong bày sẵn trên bàn rồi đấy, các bạn ăn đi kẻo nguội mất.',
      'Mời ăn khi đồ đã dọn sẵn',
      '〜て あります',
      [
        ['nguội', '冷めます', 'さめます'],
        ['trên bàn', 'テーブルの上', 'てーぶるのうえ'],
      ],
      [
        ['料理[りょうり]はもうテーブルの上[うえ]に並[なら]べてありますよ。冷[さ]めないうちに食[た]べてくださいね。', 'Bày biện sẵn + dặn dò ấm áp'],
        ['ごはんができて並[なら]べてあるので、温[あたた]かいうちにどうぞ！', 'Câu nói gia đình Nhật điển hình'],
      ],
      ['料理', 'テーブル', '並べてあります'],
      [
        ['並べてあります', 'ならべてあります', 'Đã được bày sẵn ra rồi', 'Kết quả sau khi ai đó đã chuẩn bị bày lên.'],
        ['冷めないうちに', 'さめないうちに', 'Khi chưa kịp nguội', 'Luyện trước mẫu うちに (nhân lúc...).'],
      ],
      'Chú ý phân biệt: đồ ăn nguội đi dùng 冷める (さめる), nước lạnh đi dùng 冷たくなる.',
    ),
    i3(
      'Vì có chuyến công tác đột xuất, tôi đã mua sẵn vé máy bay và đặt khách sạn xong hết rồi.',
      'Báo cáo chuẩn bị công tác',
      'もう 〜て おきました',
      [
        ['công tác', '出張', 'しゅっちょう'],
        ['đặt trước', '予約します', 'よやくします'],
      ],
      [
        ['急[きゅう]な出張[しゅっちょう]が入[はい]ったので、飛行機[ひこうき]のチケットもホテルももう予約[よやく]しておきました。', 'Hoàn thành xong khâu chuẩn bị'],
        ['来週[らいしゅう]の出張[しゅっちょう]のため、すでにチケットとホテルの手配[てはい]をしておきました。', 'Chuyên nghiệp với 手配'],
      ],
      ['出張', 'チケット', '予約しておきました'],
      [
        ['予約しておきました', 'よやくしておきました', 'Đã đặt chuẩn bị xong xuôi', 'Nhấn mạnh tính chủ động hoàn tất trước khi đi.'],
        ['急な出張', 'きゅうなしゅっちょう', 'Chuyến công tác bất ngờ', '急 là tính từ な → 急な + danh từ.'],
      ],
      'Việc đặt chỗ trước để sẵn sàng dùng mẫu 〜ておきました cực kỳ phù hợp.',
    ),
    i3(
      'Đèn hành lang đang bật sáng kìa, chắc nãy có ai đó quên tắt trước khi về.',
      'Quan sát trạng thái trong văn phòng',
      '電気が ついています (tự động từ)',
      [
        ['đang bật', 'ついています', 'ついています'],
        ['quên tắt', '消し忘れます', 'けしわすれます'],
      ],
      [
        ['廊下[ろうか]の電気[でんき]がついていますね。だれかが帰[かえ]るとき消[け]し忘[わす]れたのでしょう。', 'Tự động từ đang bật (がついている)'],
        ['廊下[ろうか]のライトがついたままになっていますよ。', 'Nhấn giữ nguyên tình trạng'],
      ],
      ['電気', 'ついています', '忘れ'],
      [
        ['ついています', 'ついています', 'Đang bật (tự động từ)', 'Thể ている của tự động từ tả trạng thái hiện tại! (がつく ↔ をつける).'],
        ['消し忘れる', 'けしわすれる', 'Quên tắt', 'Vます bỏ ます + 忘れます = quên làm gì đó!'],
      ],
      'Ghép Vます + 忘れます là cách nói cực gọn chỉ việc quên làm động tác đó (買い忘れる, 書き忘れる, 消し忘れる).',
    ),
  ],

  'luyen-dich-n4-07-so-sanh-va-muc-do': [
    i3(
      'Chiếc điện thoại này mỏng hơn và nhẹ hơn nhiều so với mẫu máy năm ngoái.',
      'Đánh giá sản phẩm công nghệ',
      'A は B より ずっと いA です',
      [
        ['mỏng', '薄い', 'うすい'],
        ['mẫu năm ngoái', '去年のモデル', 'きょねんのもでる'],
      ],
      [
        ['このスマホは去年[きょねん]のモデルよりずっと薄[うす]くて軽[かる]いです。', 'Nhấn mức chênh lệch lớn với ずっと'],
        ['今年[ことし]の新[あたら]しいスマートフォンは、去年[きょねん]のものと比[くら]べてかなり薄[うす]いです。', 'Tự nhiên với と比べて'],
      ],
      ['スマホ', 'より', '薄くて', '軽い'],
      [
        ['〜よりずっと〜', '〜よりずっと〜', 'Hơn hẳn so với...', 'Phó từ ずっと đặt ngay trước tính từ để tăng chênh lệch!'],
        ['薄い', 'うすい', 'Mỏng manh', 'Ngược lại là 厚い (あつい - dày).'],
      ],
      'So sánh chênh lệch lớn luôn đệm thêm ずっと vào trước tính từ.',
    ),
    i3(
      'Cà phê ở tiệm này ngon nhưng ngọt quá mức đối với tôi.',
      'Nhận xét hương vị món uống',
      '〜すぎます (Quá mức)',
      [
        ['ngọt', '甘い', 'あまい'],
        ['quá mức', '甘すぎます', 'あますぎます'],
      ],
      [
        ['この店[みせ]のコーヒーはおいしいですが、わたしにはちょっと甘[あま]すぎます。', 'Chủ thể cảm nhận わたしには + いA すぎます'],
        ['ここのカフェラテは味[あじ]がいいんですけど、かなり甘[あま]すぎると思[おも]います。', 'Đánh giá cá nhân mượt'],
      ],
      ['コーヒー', '甘すぎます'],
      [
        ['甘すぎます', 'あますぎます', 'Ngọt quá mức cho phép', 'Tính từ い bỏ い + すぎる (nhóm II).'],
        ['わたしには', 'わたしには', 'Đối với riêng tôi thì', 'Nêu chuẩn đánh giá riêng bằng には.'],
      ],
      'Công thức すぎる: Vます bỏ ます / いA bỏ い / なA bỏ な + すぎる (mẫu luôn mang nghĩa chê/quá độ bất tiện).',
    ),
    i3(
      'Trong tất cả các thành phố tôi từng đến, Kyoto là nơi bình yên và dễ sống nhất.',
      'Đánh giá địa điểm yêu thích',
      '今までで 一番 〜です',
      [
        ['dễ sống', '住みやすい', 'すみやすい'],
        ['bình yên', '穏やか / 落ち着いている', 'おだやか / おちついている'],
      ],
      [
        ['これまで行[い]った町[まち]の中[なか]で、京都[きょうと]が一番[いちばん]落[お]ち着[つ]いていて住[す]みやすいです。', 'Kết hợp Nhất + やすい (dễ làm gì)'],
        ['今[いま]まで訪[おとず]れた都市[とし]で、京都[きょうと]が最[もっと]も静[しず]かで住[す]みやすいと思[おも]います。', 'Trang trọng tự nhiên'],
      ],
      ['中で', '京都', '一番', '住みやすい'],
      [
        ['〜の中で一番', '〜のなかでいちばん', 'So sánh bậc nhất', 'Phạm vi vật/địa điểm đóng bằng の中で.'],
        ['住みやすい', 'すみやすい', 'Dễ sống (tiện sinh hoạt)', 'Vます bỏ ます + やすい (dễ làm) ↔ にくい (khó làm).'],
      ],
      'Động từ 住みます + やすい → 住みやすい (tính từ い: dễ sống, thuận tiện).',
    ),
    i3(
      'Bài tập hôm qua không khó bằng bài kiểm tra thử tuần trước đâu.',
      'So sánh mức độ không bằng',
      '〜ほど 〜ない',
      [
        ['bài kiểm tra thử', '模擬テスト', 'もぎてすと'],
        ['không khó bằng', '難しくない', 'むずかしくない'],
      ],
      [
        ['きのうの宿題[しゅくだい]は、先週[せんしゅう]のテストほど難[むずか]しくなかったですよ。', 'Mẫu so sánh kém bắt buộc dùng ほど + phủ định'],
        ['昨日[きのう]の問題[もんだい]は先週[せんしゅう]の小[しょう]テストほど大変[たいへん]じゃありませんでした。', 'Dùng cho tính từ な'],
      ],
      ['宿題', 'テスト', 'ほど', '難しかった'],
      [
        ['〜ほど〜ない', '〜ほど〜ない', 'Không bằng...', 'BẮT BUỘC đi với phủ định ở cuối câu (khác với より đi câu khẳng định!).'],
        ['難しくなかった', 'むずかしくなかった', 'Đã không khó bằng', '難しい → 難しくない → 難しくなかった.'],
      ],
      'Nhớ cặp đối xứng so sánh: A は B より lớn/đắt hơn ↔ B は A ほど lớn/đắt không bằng (phủ định!).',
    ),
    i3(
      'Hôm nay vừa uống rượu quá nhiều vừa thức khuya thì mai chắc chắn đầu sẽ đau lắm đấy.',
      'Cảnh báo hậu quả',
      '飲みすぎると 〜',
      [
        ['uống quá nhiều', '飲みすぎます', 'のみすぎます'],
        ['đau đầu', '頭が痛くなる', 'あたまがいたくなる'],
      ],
      [
        ['今日[きょう]お酒[さけ]を飲[の]みすぎたり夜更[よふ]かししたりすると、あしたきっと頭[あたま]が痛[いた]くなりますよ。', 'Kết hợp すぎたり + と dự báo hậu quả'],
        ['そんなに飲[の]みすぎて遅[おそ]くまで起[お]きていたら、明日[あした]頭痛[ずつう]がしますよ。', 'Tự nhiên khẩu ngữ'],
      ],
      ['お酒', '飲みすぎ', '頭が痛く'],
      [
        ['飲みすぎます', 'のみすぎます', 'Uống quá đà', '飲みます bỏ ます + すぎます.'],
        ['痛くなります', 'いたくなります', 'Trở nên đau', '痛く + なります (biến đổi trạng thái).'],
      ],
      'Biến đổi từ trạng thái chưa đau sang đau dùng 痛くなる (không giữ tĩnh là 痛い).',
    ),
    i3(
      'Phòng tập gym này có trang thiết bị mới, nhưng phí thành viên hàng tháng lại hơi đắt.',
      'Đánh giá dịch vụ',
      '〜わりに / 〜し',
      [
        ['phòng gym', 'ジム', 'じむ'],
        ['hàng tháng', '毎月', 'まいつき'],
      ],
      [
        ['このスポーツジムは機械[きかい]が新[あたら]しくていいですが、毎月[まいつき]の料金[りょうきん]がちょっと高[たか]すぎます。', 'Cân nhắc ưu và nhược'],
        ['ここのジムは設備[せつび]がきれいですが、月謝[げっしゃ]が高[たか]めなのが残念[ざんねん]です。', 'Cụm đánh giá tự nhiên'],
      ],
      ['ジム', '新しい', '高い'],
      [
        ['ジム', 'じむ', 'Phòng tập gym', 'Gõ Romaji jimu → ジム.'],
        ['毎月の料金', 'まいつきのりょうきん', 'Phí hàng tháng', 'Cước phí dịch vụ nói chung dùng 料金 (りょうきん).'],
      ],
      'Tiền học phí gọi là 学費, phí dịch vụ phòng tập/điện nước gọi là 料金.',
    ),
    i3(
      'Chữ Kanji của anh ấy viết gọn gàng nên người nước ngoài cũng rất dễ đọc.',
      'Khen chữ viết dễ nhìn',
      '読みやすい (Dễ đọc)',
      [
        ['dễ đọc', '読みやすい', 'よみやすい'],
        ['người nước ngoài', '外国人', 'がいこくじん'],
      ],
      [
        ['彼[かれ]が書[か]いた漢字[かんじ]はきれいなので、外国人[がいこくじん]にもとても読[よ]みやすいです。', 'Chủ thể đối tượng nhận biết dùng にも'],
        ['彼[かれ]の文字[もじ]はていねいで見[み]やすく、だれでも簡単[かんたん]に読[よ]めます。', 'Tự nhiên với 見やすい'],
      ],
      ['漢字', '外国人', '読みやすい'],
      [
        ['読みやすい', 'よみやすい', 'Dễ đọc', '読む bỏ ます → 読み + やすい.'],
        ['外国人にも', 'がいこくじんにも', 'Ngay cả với người nước ngoài cũng...', 'Đánh giá mức độ dễ đối với đối tượng cụ thể dùng に.'],
      ],
      'Cặp hậu tố tính từ hay nhất N4: ~やすい (dễ làm / dễ hỏng) ↔ ~にくい (khó làm / bền khó hỏng).',
    ),
    i3(
      'Món mì này nhìn rất hấp dẫn, hơn nữa còn dễ nấu tại nhà chỉ trong mười phút.',
      'Giới thiệu công thức nấu ăn',
      '〜やすいし、〜',
      [
        ['dễ làm', '作りやすい', 'つくりやすい'],
        ['nhà', '家', 'いえ'],
      ],
      [
        ['このラーメンはおいしそうだし、家[いえ]でも十分[じゅうぶん]で作[つく]りやすいですよ。', 'Liệt kê 2 điểm cộng với し'],
        ['このパスタは見た目[みため]もよくて、十分間[じゅっぷんかん]で簡単[かんたん]に作[つく]れます。', 'Ngắn gọn dễ nhớ'],
      ],
      ['おいしそう', '作りやすい'],
      [
        ['十分で', 'じゅっぷんで', 'Trong vòng 10 phút', 'Giới hạn thời gian hoàn thành việc gì dùng で!'],
        ['作りやすい', 'つくりやすい', 'Dễ làm/chế biến', '作る bỏ ます + やすい.'],
      ],
      'Thời hạn hoàn thành xong một công việc (trong 10 phút xong bài) BẮT BUỘC dùng trợ từ で (十分でできます).',
    ),
  ],

  'luyen-dich-n4-08-the-bi-dong-doi-song': [
    i3(
      'Sáng nay lúc lên tàu điện đông người, tôi bị người bên cạnh vô tình giẫm lên chân.',
      'Kể sự cố đi tàu (bị động phiền toái)',
      '〜に 〜を Vられ (bị động gây phiền)',
      [
        ['giẫm lên', '踏みます', 'ふみます'],
        ['tàu đông', '満員電車', 'まんいんでんしゃ'],
      ],
      [
        ['今朝[けさ]の満員電車[まんいんでんしゃ]で、隣[となり]の人[ひと]に足[あし]を踏[ふ]まれました。', 'Chuẩn mẫu bị động thiệt thòi Nhật Bản'],
        ['朝[あさ]、込[こ]んでいる電車[でんしゃ]の中[なか]で誰[だれ]かに足[あし]を踏[ふ]まれて痛[いた]かったです。', 'Thêm cảm giác bị đau'],
      ],
      ['満員電車', '足', '踏まれました'],
      [
        ['足を踏まれました', 'あしをふまれました', 'Bị ai đó giẫm vào chân', '踏む nhóm I → 踏まれる; người gây ra hành động đứng với に!'],
        ['満員電車で', 'まんいんでんしゃで', 'Trên tàu chật cứng người', 'Địa điểm xảy ra sự việc dùng で.'],
      ],
      'Đừng quên ở bị động sở hữu (bị làm đau tay/chân mình): [Người gây] に + [Bộ phận] を + [V-bị động].',
    ),
    i3(
      'Trong giờ họp vừa rồi tôi được sếp khen ngợi về bản báo cáo tháng này.',
      'Tin vui được khen',
      '部長に 褒められました',
      [
        ['khen ngợi', '褒めます', 'ほめます'],
        ['bản báo cáo', 'レポート / 報告書', 'れぽーと / ほうこくしょ'],
      ],
      [
        ['さっきの会議[かいぎ]で、今月[こんげつ]のレポートについて社長[しゃちょう]に褒[ほ]められました。', 'Bị động tích cực (được khen)'],
        ['会議[かいぎ]中[ちゅう]、上司[じょうし]に今月[こんげつ]の報告書[ほうこくしょ]がよくできたと褒[ほ]めていただきました。', 'Lịch sự hơn khi nhắc sếp'],
      ],
      ['会議', 'レポート', '褒められました'],
      [
        ['褒められました', 'ほめられました', 'Đã được khen', '褒める nhóm II → 褒められる.'],
        ['について', 'について', 'Về chủ đề/vấn đề gì', 'Luyện trước cụm đứng cạnh từ loại danh từ.'],
      ],
      'Mẹo: "Được ai đó khen/mời" cũng dùng câu bị động: 〜に褒められました / 招待されました.',
    ),
    i3(
      'Lễ hội âm nhạc và pháo hoa năm nay sẽ được tổ chức tại công viên trung tâm vào Chủ Nhật.',
      'Đọc tin tức sự kiện',
      '〜が 開かれます / 行われます',
      [
        ['pháo hoa', '花火大会', 'はなびたいかい'],
        ['tổ chức', '開かれます / 行われます', 'ひらかれます / おこなわれます'],
      ],
      [
        ['今年[ことし]の音楽[おんがく]イベントと花火大会[はなびたいかい]は、日曜日[にちようび]に中央公園[ちゅうおうこうえん]で開[ひら]かれます。', 'Bị động sự kiện vật vô tri'],
        ['日曜[にちよう]の夕方[ゆうがた]、公園[こうえん]でコンサートと花火大会[はなびたいかい]が行[おこな]われます。', 'Dùng 行われます (được tiến hành) chuẩn báo chí'],
      ],
      ['花火大会', '公園', '開かれます'],
      [
        ['開かれます / 行われます', 'ひらかれます / おこなわれます', 'Được tổ chức (khách quan)', 'Khi chủ thể thực hiện là ban tổ chức không cần nêu tên, dùng bị động rất hay!'],
        ['中央公園で', 'ちゅうおうこうえんで', 'Tại công viên trung tâm', 'Nơi diễn ra sự kiện dùng で.'],
      ],
      'Trong tin tức công cộng, "sự kiện được tổ chức" hay dùng 行われます hoặc 開催されます.',
    ),
    i3(
      'Trên đường đi làm về tối qua, tôi bị cơn mưa bất chợt làm ướt sũng hết cả người.',
      'Sự cố bị mắc mưa (bị động gián tiếp)',
      '雨に 降られました',
      [
        ['mắc mưa', '雨に降られます', 'あめにふられます'],
        ['ướt hết', 'ぬれました', 'ぬれました'],
      ],
      [
        ['きのうの夜[よる]、帰[かえ]る途中[とちゅう]で急[きゅう]な雨[あめ]に降[ふ]られて、すっかりぬれてしまいました。', 'Bị động với hiện tượng thiên nhiên ảnh hưởng xấu'],
        ['帰り道[かえりみち]でにわか雨[あめ]に降[ふ]られて大変[たいへん]でした。', 'Rút gọn gọn ghẽ kiểu Nhật'],
      ],
      ['途中で', '雨に降られて', 'ぬれて'],
      [
        ['雨に降られて', 'あめにふられて', 'Bị mưa trút xuống người', 'Ngay cả tự động từ (降る, 死ぬ, 来る) cũng chia bị động để diễn đạt cảm giác XUI XẺO phiền toái cho người nói!'],
        ['ぬれてしまいました', 'ぬれてしまいました', 'Ướt mất tiêu rồi', 'Đóng đuôi tiếc nuối てしまう.'],
      ],
      'Đặc sản ngữ pháp Nhật: Bị động gián tiếp với thiên nhiên/người thân (雨に降られる = bị dính mưa, 子どもに泣かれる = bị con khóc quấy).',
    ),
    i3(
      'Ngôn ngữ này từng được sử dụng ở nhiều nước châu Á hơn hai trăm năm trước.',
      'Kiến thức lịch sử văn hóa',
      '〜は 〜で 使われていました',
      [
        ['ngôn ngữ', '言葉 / 言語', 'ことば / げんご'],
        ['hai trăm năm trước', '二百年前', 'にひゃくねんまえ'],
      ],
      [
        ['この言葉[ことば]は二百年[にひゃくねん]以上前[いじょうまえ]に、アジアの多[おお]くの国[くに]で使[つか]われていました。', 'Bị động kéo dài ở quá khứ'],
        ['かつてこの言語[げんご]は、アジア各地[かくち]で広[ひろ]く使用[しよう]されていました。', 'Văn viết trang trọng'],
      ],
      ['アジア', '使われていました'],
      [
        ['使われていました', 'つかわれていました', 'Từng được sử dụng', 'Thể bị động + ていました (tình trạng phổ biến trong quá khứ).'],
        ['二百年以上前に', 'にひゃくねんいじょうまえに', 'Hơn 200 năm trước', 'Đặt mốc lịch sử gọn gàng.'],
      ],
      'Khi mô tả sản phẩm sản xuất hay ngôn ngữ sử dụng rộng rãi: 造られる・使われる (dùng で nếu có chủ thể cộng đồng, から/で nếu chất liệu).',
    ),
    i3(
      'Chữ viết tiếng Nhật được viết bằng ba loại chữ là Hiragana, Katakana và chữ Kanji.',
      'Giới thiệu chữ viết tiếng Nhật',
      '〜で 書かれます',
      [
        ['chữ viết', '文字', 'もじ'],
        ['ba loại chữ', '三種類の文字', 'さんしゅるいのもじ'],
      ],
      [
        ['日本語[にほんご]はひらがな、カタカナ、漢字[かんじ]の三[みっ]つの文字[もじ]で書[か]かれています。', 'Thể bị động dùng với phương tiện viết で'],
        ['日本語[にほんご]の文章[ぶんしょう]は、漢字[かんじ]とひらがなとカタカナを組[く]み合[あ]わせて書[か]かれます。', 'Mô tả cách kết hợp 3 bảng chữ'],
      ],
      ['ひらがな', 'カタカナ', '漢字', '書かれ'],
      [
        ['書かれています', 'かかれています', 'Được viết bằng', 'Dùng trợ từ で đứng sau loại chữ/ngôn ngữ.'],
        ['カタカナ・ひらがな', 'かたかな・ひらがな', 'Đôi chữ Kana', 'Gõ kata / hira để chuyển chuẩn.'],
      ],
      'Nêu tên nguyên liệu hoặc phương tiện cấu tạo thông thường: dùng trợ từ で (trừ nguyên liệu biến đổi bản chất không thấy gốc như rượu làm từ gạo mới dùng から).',
    ),
    i3(
      'Đứa bé kia vì làm vỡ chiếc cốc thủy tinh nên bị mẹ mắng một trận.',
      'Tình huống gia đình',
      '母に 叱られました',
      [
        ['làm vỡ', '割ります', 'わります'],
        ['mắng', '叱ります', 'しかります'],
      ],
      [
        ['あの子[こ]はガラスのコップを割[わ]ってしまったので、お母[かあ]さんに叱[しか]られました。', 'Nguyên nhân hậu quả kết hợp bị động'],
        ['あの子[こ]はグラスを割[わ]って、母親[ははおや]に厳[きび]しく怒[おこ]られました。', 'Khẩu ngữ thường hay dùng 怒られました'],
      ],
      ['ガラス', '割って', '叱られました'],
      [
        ['叱られました', 'しかられました', 'Bị mẹ mắng', 'Nhóm I 叱る → 叱られる.'],
        ['ガラスのコップ', 'がらすのこっぷ', 'Cốc thủy tinh', 'Chất liệu thủy tinh nói ガラス, cái ly nói コップ hoặc グラス.'],
      ],
      'Trong đời sống Nhật hay dùng cả 叱られる (bị trách dạy) lẫn 怒られる (bị nổi giận mắng).',
    ),
    i3(
      'Trong siêu thị này các loại túi nhựa dùng một lần không được phát miễn phí nữa đâu.',
      'Chính sách bảo vệ môi trường',
      '無料で 配られません',
      [
        ['túi ni lông', 'レジ袋', 'れじぶくろ'],
        ['phát miễn phí', '無料で配ります', 'むりょうでくばります'],
      ],
      [
        ['このスーパーでは、プラスチックのレジ袋[ぶくろ]はもう無料[むりょう]で配[くば]られていません。', 'Thông lệ hiện tại không phát miễn phí nữa'],
        ['今[いま]のスーパーでは、買い物袋[かいものぶくろ]は無料[むりょう]でもらえないことになっています。', 'Tự nhiên sát thực tế'],
      ],
      ['スーパー', 'プラスチック', '無料'],
      [
        ['レジ袋', 'れじぶくろ', 'Túi mua hàng ở quầy tính tiền', 'Siêu thị Nhật thu phí vài yên với レジ袋 từ năm 2020.'],
        ['プラスチック', 'ぷらすちっく', 'Nhựa dẻo', 'Chất liệu nói chung Katakana.'],
      ],
      'Nếu đi siêu thị không mang túi riêng (マイバッグ), nhân viên hỏi có cần túi không là 「レジ袋はいりますか」.',
    ),
  ],

  'luyen-dich-n4-09-sai-khien-va-xin-phep': [
    i3(
      'Thầy giáo bắt chúng tôi đọc to đoạn văn tiếng Nhật này hai lần để luyện phát âm.',
      'Kể chuyện học trên lớp',
      '先生は 学生に 〜を 読ませました',
      [
        ['đọc to', '声を出して読みます', 'こえをだしてよみます'],
        ['phát âm', '発音', 'はつおん'],
      ],
      [
        ['先生[せんせい]は発音[はつおん]の練習[れんしゅう]のために、わたしたちにその文章[ぶんしょう]を二回[にかい]大[おお]きな声[こえ]で読[よ]ませました。', 'Chuẩn sai khiến ngoại động từ (ai bắt ai làm gì)'],
        ['先生[せんせい]は学生[がくせい]たちに日本語[にほんご]の文[ぶん]を二回[にかい]音読[おんどく]させました。', 'Cụm từ chuyên môn 音読 (đọc thành tiếng)'],
      ],
      ['先生', '発音', '読ませました'],
      [
        ['わたしたちに〜読ませました', 'わたしたちによませました', 'Bắt chúng tôi đọc', 'Khi có tân ngữ を ở sau (文章を), người thực hiện BẮT BUỘC đi với trợ từ に (không dùng を!).'],
        ['読ませます', 'よませます', 'Bắt/cho đọc', '読む → 読ませる (nhóm I đổi hàng あ + せる).'],
      ],
      'Quy tắc trợ từ sai khiến cực chuẩn: Nội động từ (đi/chạy/cười) cho phép người làm nhận を hoặc に; Ngoại động từ (có を sẵn) người làm BẮT BUỘC nhận に!',
    ),
    i3(
      'Vì có việc gia đình gấp nên xin phép cho tôi nghỉ làm hôm nay được không ạ?',
      'Xin nghỉ đột xuất (Thể sai khiến xin phép)',
      '〜させて いただけませんか',
      [
        ['việc gấp gia đình', '家の急用', 'いえのきゅうよう'],
        ['cho tôi nghỉ', '休ませて', 'やすませて'],
      ],
      [
        ['家族[かぞく]の急用[きゅうよう]がありますので、今日[きょう]は会社[かいしゃ]を休[やす]ませていただけませんか。', 'Mẫu xin phép lịch sự bậc nhất ở Nhật'],
        ['急[きゅう]な家庭[かてい]の用事[ようじ]ができてしまい、本日[ほんじつ]お休[やす]みをさせていただけないでしょうか。', 'Trang trọng qua email công ty'],
      ],
      ['急用', '休ませていただけませんか'],
      [
        ['休ませていただけませんか', 'やすませていただけませんか', 'Xin cho phép tôi nghỉ được không?', 'Sai khiến 休ませる + ていただけませんか: vừa nhún nhường vừa cực chuẩn lễ nghi công sở!'],
        ['今日', 'きょう', 'Hôm nay', 'Email trang trọng hơn viết 本日 (ほんじつ).'],
      ],
      'Khi xin phép cấp trên làm việc riêng của mình (nghỉ/về sớm/đi/tham dự): LUÔN dùng Vさせてください / Vさせていただけませんか!',
    ),
    i3(
      'Xin đừng bắt trẻ con học thêm quá khuya mà không có thời gian chơi thể thao.',
      'Ý kiến giáo dục con trẻ',
      '〜に 〜させないで ください',
      [
        ['trẻ con', '子供', 'こども'],
        ['quá khuya', '夜遅くまで', 'よるおそくまで'],
      ],
      [
        ['スポーツをする時間[じかん]もないのに、子供[こども]に夜遅[よるおそ]くまで勉強[べんきょう]させないでください。', 'Sai khiến phủ định không bắt ép'],
        ['小[ちい]さい子[こ]を夜遅[よるおそ]くまで塾[じゅく]に通[かよ]わせるのはよくないと思[おも]います。', 'Dùng nội động từ sai khiến 通わせる (cho đi học thêm)'],
      ],
      ['子供', '遅く', '勉強させないで'],
      [
        ['勉強させないで', 'べんきょうさせないで', 'Đừng ép học', 'する → させる → させない + で.'],
        ['スポーツ', 'すぽーつ', 'Thể thao', 'Bổ sung cụm không có thời gian để vui chơi.'],
      ],
      'Động từ nhóm III chia sai khiến: する → させる, 来る → こさせる.',
    ),
    i3(
      'Bố mẹ tôn trọng ước mơ nên đã cho phép anh trai tôi đi du học ở Đức.',
      'Kể về sự ủng hộ của gia đình',
      '〜に行かせて くれました',
      [
        ['tôn trọng', '応援します / 認めます', 'おうえんします / みとめます'],
        ['du học', '留学', 'りゅうがく'],
      ],
      [
        ['両親[りょうしん]は兄[あに]の夢[ゆめ]を応援[おうえん]して、ドイツへ留学[りゅうがく]させてくれました。', 'Sai khiến cho phép làm điều mình muốn'],
        ['父[ちち]と母[はは]は兄[あに]が望[のぞ]んでいたドイツ留学[りゅうがく]を許[ゆる]して行[い]かせてくれました。', 'Diễn đạt giàu chiều sâu'],
      ],
      ['両親', 'ドイツ', '留学させてくれました'],
      [
        ['行かせてくれました', 'いかせてくれました', 'Đã đồng ý cho đi', 'Khi cha mẹ ủng hộ cho con làm việc gì, thể sai khiến mang nghĩa "cho phép" rất tích cực!'],
        ['ドイツへ', 'どいつへ', 'Sang Đức', 'Tên nước viết Katakana.'],
      ],
      'Thể sai khiến có 2 sắc thái: bắt buộc (ép làm) hoặc cho phép (đồng ý để làm điều người ta muốn).',
    ),
    i3(
      'Xin lỗi đã để anh phải đợi lâu dưới trời mưa như thế này ạ.',
      'Lời xin lỗi khi đến muộn',
      'お待たせして すみません',
      [
        ['để ai phải đợi', '待たせます', 'またせます'],
        ['dưới trời mưa', '雨の中', 'あめのなか'],
      ],
      [
        ['こんな雨[あめ]の中[なか]で長[なが]い間[あいだ]お待[ま]たせして、本当[ほんとう]にすみませんでした。', 'Câu xin lỗi chuẩn bản xứ'],
        ['雨[あめ]なのに、お待[ま]たせしてしまい申[もう]し訳[わけ]ございません。', 'Trang trọng khi hẹn đối tác'],
      ],
      ['雨', 'お待たせして', 'すみません'],
      [
        ['お待たせして', 'おまたせして', 'Để ngài phải chờ', 'Cụm cố định kinh điển từ sai khiến: お + 待たせ + して (chờ giúp mình).'],
        ['雨の中で', 'あめのなかで', 'Giữa trời mưa', 'Bối cảnh thời tiết bao trùm dùng の中で.'],
      ],
      'Nhân viên cửa hàng khi khách đợi luôn nói câu cửa miệng: 「大変お待たせいたしました！」',
    ),
    i3(
      'Hãy để tôi phụ giúp anh mang một phần vali hành lý ra xe taxi nhé.',
      'Đề nghị giúp đỡ tinh tế',
      'わたしに 〜させてください',
      [
        ['phụ giúp', '手伝います', 'てつだいます'],
        ['taxi', 'タクシー', 'たくしー'],
      ],
      [
        ['荷物[にもつ]の半分[はんぶん]をタクシーまで運[はこ]ぶのを、ぜひわたしに手伝[てつだ]わせてください。', 'Sai khiến xin được làm gì'],
        ['重[おも]そうなので、スーツケースを一[ひと]つタクシーまでお持[も]ちさせてください。', 'Lịch sự hơn nữa'],
      ],
      ['タクシー', '手伝わせてください'],
      [
        ['手伝わせてください', 'てつだわせてください', 'Xin hãy để tôi giúp một tay', '手伝う nhóm I → 手伝わせる (chú ý う biến thành わ chứ không あ!).'],
        ['運ぶのを', 'はこぶのを', 'Việc mang vác (danh từ hóa bằng の)', 'Thể từ điển + の đứng làm tân ngữ trực tiếp cho 手伝う.'],
      ],
      'Rất nhớ quy tắc động từ kết thúc bằng う/います chia cột あ thành わ (手伝う → 手伝わせる, 買う → 買わせる).',
    ),
    i3(
      'Thầy giáo không cho phép dùng từ điển trên điện thoại trong giờ kiểm tra viết chữ Hán.',
      'Quy định phòng thi',
      '使わせて くれません',
      [
        ['từ điển', '辞書', 'じしょ'],
        ['giờ kiểm tra', 'テストの時間', 'てすとのじかん'],
      ],
      [
        ['漢字[かんじ]のテストの時間[じかん]には、先生[せんせい]はスマホの辞書[じしょ]アプリを使[つか]わせてくれません。', 'Sai khiến phủ định (không cho phép dùng)'],
        ['漢字[かんじ]テストの間[あいだ]は、携帯[けいたい]の辞書[じしょ]を使[つか]うことが許[ゆる]されていません。', 'Dạng bị động quy định'],
      ],
      ['テスト', 'スマホ', '使わせてくれません'],
      [
        ['使わせてくれません', 'つかわせてくれません', 'Không cho phép chúng tôi dùng', '使わせる (cho dùng) + てくれません (không làm cho mình).'],
        ['テストの時間には', 'てすとのじかんには', 'Vào giờ thi thì', 'Khoảng thời gian quy định cụ thể nhấn bằng には.'],
      ],
      'Nói "ai đó không cho phép mình làm gì": [Người ta] は Vさせてくれません.',
    ),
    i3(
      'Tôi đã làm mẹ rất lo lắng vì mải làm thêm mà quên gọi điện báo về nhà.',
      'Chia sẻ cảm xúc áy náy (Sai khiến tâm lý)',
      '心配させてしまいました',
      [
        ['lo lắng', '心配します', 'しんぱいします'],
        ['làm thêm', 'アルバイト', 'あるばいと'],
      ],
      [
        ['アルバイトに夢中[むちゅう]になって家[いえ]へ電話[でんわ]するのを忘[わす]れてしまい、母[はは]を心配[しんぱい]させてしまいました。', 'Sai khiến tâm lý gây lo lắng cho người khác'],
        ['バイトが忙[いそが]しくて連絡[れんらく]できなかったせいで、母[はは]にとても心配[しんぱい]をかけてしまいました。', 'Cách nói khác cực chuẩn: 心配をかける'],
      ],
      ['アルバイト', '母', '心配させて'],
      [
        ['心配させてしまいました', 'しんぱいさせてしまいました', 'Lỡ làm cho mẹ lo mất rồi', 'Các động từ tâm lý (安心する, 心配する, がっかりする) chia sai khiến để nói làm người ta có cảm xúc đó!'],
        ['夢中になって', 'むちゅうになって', 'Mải mê vào...', 'N4 từ vựng rất hay dùng.'],
      ],
      'Gặp ý "làm ai vui/buồn/lo lắng": hãy dùng sai khiến (喜ばせる / 悲しませる / 心配させる).',
    ),
  ],

  'luyen-dich-n4-10-ton-kinh-va-khiem-nhuong': [
    i3(
      'Thưa giám đốc, ngày mai ngài có tham dự buổi tiệc chào mừng nhân viên mới không ạ?',
      'Hỏi lịch cấp trên bằng tôn kính ngữ',
      'お / ご〜に なりますか',
      [
        ['giám đốc', '社長', 'しゃちょう'],
        ['tham dự', '出席します', 'しゅっせきします'],
      ],
      [
        ['社長[しゃちょう]、あしたの新入社員[しんにゅうしゃいん]歓迎会[かんげいかい]にご出席[しゅっせき]になりますか。', 'Công thức chuẩn ご + danh từ Hán-Nhật + になります'],
        ['社長[しゃちょう]、明日[あした]の歓迎[かんげい]パーティーにはいらっしゃいますか。', 'Thay 行く/来る bằng いらっしゃる cực tự nhiên'],
      ],
      ['社長', 'ご出席になりますか'],
      [
        ['ご出席になりますか', 'ごしゅっせきになりますか', 'Ngài có dự không ạ?', 'Nhóm III gốc Hán dùng ご + [N] + になります (nhóm thuần Nhật dùng お〜になります).'],
        ['いらっしゃいますか', 'いらっしゃいますか', 'Ngài có đến không?', 'Động từ tôn kính đặc biệt của 行く・来る・いる.'],
      ],
      'Công thức tôn kính ngữ toàn năng: お + Vます + になります (hoặc ご + N Hán-Nhật + になります).',
    ),
    i3(
      'Xin lỗi trưởng phòng, bản thiết kế sản phẩm mới tôi đã gửi vào email của ngài rồi ạ.',
      'Báo cáo gửi file qua email công ty',
      'お送りいたしました (Khiêm nhường)',
      [
        ['bản thiết kế', 'デザイン案', 'でざいんあん'],
        ['gửi (khiêm nhường)', 'お送りしました', 'おおくりしました'],
      ],
      [
        ['部長[ぶちょう]、新商品[しんしょうひん]のデザインデータを先[さき]ほどメールでお送[おく]りいたしました。', 'Khiêm nhường ngữ chuẩn email công ty Nhật'],
        ['部長[ぶちょう]、新[あたら]しいデザインの資料[しりょう]はすでにお送[おく]りしてございます。', 'Lịch sự cấp cao'],
      ],
      ['部長', 'デザイン', 'お送り'],
      [
        ['お送りいたしました', 'おおくりいたしました', 'Em đã gửi lên ngài rồi ạ', 'お + 送(り) + いたしました (khiêm nhường hơn cả お送りしました).'],
        ['デザイン', 'でざいん', 'Thiết kế', 'Gõ Romaji dezain → デザイン.'],
      ],
      'Trong email công ty Nhật gần như luôn dùng cặp này: "Em đã gửi" = お送りいたしました; "Mong ngài xem qua" = ご覧いただけますと幸いです.',
    ),
    i3(
      'Ngày mười lăm tháng sau giám đốc công ty chúng tôi sẽ có chuyến công tác sang Singapore.',
      'Thông báo lịch trình cấp trên cho đối tác',
      '出張 なさいます / いらっしゃいます',
      [
        ['tháng sau', '来月', 'らいげつ'],
        ['Singapore', 'シンガポール', 'しんがぽーる'],
      ],
      [
        ['来月[らいげつ]の十五日[じゅうごにち]に、当社[とうしゃ]の社長[しゃちょう]がシンガポールへ出張[しゅっちょう]なさいます。', 'Dùng なさいます tôn kính hành động sếp'],
        ['来月[らいげつ]の十五日[じゅうごにち]に、弊社[へいしゃ]の社長[しゃちょう]はシンガポールへ出張[しゅっちょう]に参[まい]ります。', 'Khiêm nhường nói với đối tác ngoài về sếp nhà mình: dùng 弊社 + 参ります!'],
      ],
      ['社長', 'シンガポール', '出張'],
      [
        ['出張なさいます', 'しゅっちょうなさいます', 'Ngài đi công tác', 'Nhấn mạnh hành động tôn trọng (khi nói trong nội bộ công ty về sếp mình).'],
        ['シンガポール', 'しんがぽーる', 'Quốc gia Singapore', 'Gõ shingapo-ru → シンガポール.'],
      ],
      'Lưu ý tinh tế văn hóa Nhật (uchi-soto): Trong công ty nâng sếp (社長はおっしゃいました); nhưng khi nói chuyện với KHÁCH HÀNG bên ngoài thì phải hạ cả sếp công ty mình (社長の山田はただいま外出しております)!',
    ),
    i3(
      'Thưa khách hàng, xin mời ngài ký tên và điền số điện thoại vào mặt dưới tờ phiếu này ạ.',
      'Hướng dẫn khách hàng thanh toán / đăng ký',
      'お書きください / ご記入ください',
      [
        ['ký tên', 'サイン', 'さいん'],
        ['điền vào', '記入します', 'きにゅうします'],
      ],
      [
        ['お客様[きゃくさま]、こちらにサインとご連絡先[れんらくさき]のお電話番号[でんわばんごう]をご記入[きにゅう]ください。', 'Mẫu chuyên nghiệp cửa hàng/ngân hàng'],
        ['恐れ入[おそ]りますが、下[した]の枠[わく]にお名前[なまえ]とお電話番号[でんわばんごう]をお書[か]きください。', 'お + Vます + ください cực lịch sự'],
      ],
      ['お客様', 'サイン', '電話番号', 'ご記入'],
      [
        ['ご記入ください', 'ごきにゅうください', 'Xin vui lòng điền', 'Động từ Hán-Nhật lịch sự mời làm: ご + N + ください.'],
        ['サイン', 'さいん', 'Chữ ký', 'Kỹ thuật viết tên/chữ ký quen thuộc.'],
      ],
      'Mời khách làm thao tác nhẹ nhàng: luôn dùng お + Vます + ください (お座りください = mời ngồi, お待ちください = vui lòng đợi).',
    ),
    i3(
      'Cô giáo có biết quán ăn Việt Nam ngon nào ở khu vực quanh nhà ga không ạ?',
      'Hỏi ý kiến cô giáo bằng từ đặc biệt',
      'ご存知ですか (Biết không ạ)',
      [
        ['biết (tôn kính)', 'ご存知ですか', 'ごぞんじですか'],
        ['món Việt Nam', 'ベトナム料理', 'べとなむりょうり'],
      ],
      [
        ['先生[せんせい]、駅[えき]の近[ちか]くにおいしいベトナム料理[りょうり]のお店[みせ]をご存知[ぞんじ]ですか。', 'Tôn kính ngữ bắt buộc của 知っています'],
        ['先生[せんせい]は駅[えき]のそばにいいベトナムレストランがあるのをご存知[ぞんじ]でしょうか。', 'Mềm hơn với でしょうか'],
      ],
      ['先生', 'ベトナム', 'ご存知ですか'],
      [
        ['ご存知ですか', 'ごぞんじですか', 'Thầy/cô có biết không ạ?', 'Tuyệt đối KHÔNG dùng 知っていますか với người trên; trả lời mình biết dùng 存じております, không biết dùng 存じ上げません!'],
        ['ベトナム料理', 'べとなむりょうり', 'Ẩm thực Việt Nam', 'Kết hợp tự động từ Katakana.'],
      ],
      'Thuộc lòng cặp 知る: Tôn kính = ご存知 (ごぞんじ) | Khiêm nhường = 存じております / 存じません.',
    ),
    i3(
      'Tôi xin phép được hỏi quý danh và tên công ty của ngài một chút được không ạ?',
      'Khiêm nhường hỏi thông tin đối tác',
      'お名前を 伺っても よろしいでしょうか',
      [
        ['hỏi/nghe (khiêm nhường)', '伺います', 'うかがいます'],
        ['quý danh', 'お名前', 'おなまえ'],
      ],
      [
        ['恐れ入[おそ]りますが、お名前[なまえ]と会社名[かいしゃめい]をお伺[うかが]いしてもよろしいでしょうか。', 'Câu hỏi tiếp đón khách VIP chuẩn mực Nhật'],
        ['失礼[しつれい]ですが、どちらの会社[かいしゃ]の方[かた]かお名前[なまえ]を伺[うかが]えますか。', 'Ngắn gọn lịch thiệp'],
      ],
      ['お名前', '伺い', 'よろしいでしょうか'],
      [
        ['伺います', 'うかがいます', 'Hỏi / Đến thăm / Nghe (khiêm nhường)', 'Thay cho cả 聞きます (hỏi) và 行きます (tới văn phòng khách)!'],
        ['よろしいでしょうか', 'よろしいでしょうか', 'Có tiện không ạ?', 'Dạng trang trọng bậc cao của いいですか.'],
      ],
      'Động từ 伺う (うかがう) siêu tiện dụng ở JLPT N4–N2: vừa là khiêm nhường của 聞く (hỏi/nghe), vừa là của 行く (đến thăm nhà/công ty khách).',
    ),
    i3(
      'Chủ nhật tuần này anh có rảnh không? Em định qua văn phòng nhờ thầy xem lại bài luận này ạ.',
      'Xin phép qua phòng thầy hướng dẫn',
      '研究室へ 参ります / 伺います',
      [
        ['phòng nghiên cứu', '研究室', 'けんきゅうしつ'],
        ['đến gặp (khiêm nhường)', '伺います / 参ります', 'うかがいます / まいります'],
      ],
      [
        ['先生[せんせい]、今週[こんしゅう]の日曜日[にちようび]はお時間[じかん]がございますか。研究室[けんきゅうしつ]へ伺[うかが]ってレポートを見[み]ていただきたいのですが。', 'Dùng ございます + 伺います chuẩn lễ phép'],
        ['先生[せんせい]の部屋[へや]へ参[まい]りまして、このレポートをご覧[らん]いただいてもよろしいでしょうか。', 'Kết hợp 参る (mình đi tới) + ご覧いただく (nhờ thầy xem)'],
      ],
      ['ございます', '伺', 'レポート'],
      [
        ['ございます', 'ございます', 'Có (lịch sự bậc cao của あります)', 'Dùng cho giờ rảnh hoặc đồ đạc phục vụ khách (お時間ございますか).'],
        ['伺います', 'うかがいます', 'Em xin phép ghé qua chỗ thầy', 'Hướng về người bề trên dùng 伺う (tới chỗ đối phương) tốt hơn 参る (chung chung).'],
      ],
      'Chú ý phân biệt tinh tế: 参ります (mình đi/đến nói chung) ↔ 伺います (tới thăm đúng nhà/phòng của ngài).',
    ),
    i3(
      'Quà đặc sản Việt Nam này tuy nhỏ bé nhưng xin kính tặng gia đình anh Yamada dùng thử ạ.',
      'Tặng quà trang trọng kiểu Nhật',
      '差し上げます / 召し上がってください',
      [
        ['tặng (khiêm nhường)', '差し上げます', 'さしあげます'],
        ['dùng (tôn kính)', '召し上がってください', 'めしあがってください'],
      ],
      [
        ['つまらないものですが、ベトナムのお土産[みやげ]です。どうぞご家族[かぞく]で召[め]し上[あ]がってください。', 'Câu cửa miệng văn hóa tặng quà Nhật chuẩn sách giáo khoa'],
        ['こちらはベトナムの名産[めいさん]でございます。よろしければ皆[みな]さまでお召[め]し上[あ]がりください。', 'Văn phong giao tiếp lịch thiệp hiện đại'],
      ],
      ['ベトナム', 'お土産', '召し上がって'],
      [
        ['召し上がってください', 'めしあがってください', 'Xin mời dùng thử (ăn/uống)', 'Tôn kính của 食べます / 飲みます.'],
        ['つまらないものですが', 'つまらないものですが', '"Món quà mọn không đáng gì"', 'Thành ngữ khiêm tốn truyền thống khi trao quà tay ở Nhật.'],
      ],
      'Khi tặng quà cho người Nhật có thể nói nhẹ nhàng: 「これ、お口に合うといいんですが…」 ("Hy vọng món này hợp khẩu vị của anh/chị") hoặc 「つまらないものですが…」.',
    ),
  ],
};

export const EXTRA_SETS_N4: TranslationSetSeed[] = [
  {
    slug: 'luyen-dich-n4-11-tu-dien-may-tinh-va-xu-ly-su-co',
    level: 'N4',
    orderIndex: 11,
    difficulty: 1,
    title: 'Bài 11: Công nghệ văn phòng, Email & Xử lý sự cố máy móc',
    topic: 'Văn phòng & IT thực tế',
    description:
      'Luyện mẫu N4 miêu tả thiết bị hỏng (壊れました), trạng thái còn lưu (〜てあります), làm lỡ (〜てしまいました) và từ vựng IT Katakana.',
    targetGrammar: [
      {
        pattern: '自動詞 ています vs 他動詞 てあります',
        meaning: 'Trạng thái tự nhiên vs trạng thái có chủ ý tác động',
        usageNote: 'Rất hay dùng phân biệt lỗi máy móc (止まっています) vs cấu hình có sẵn (設定してあります).',
      },
      {
        pattern: '〜て しまいました',
        meaning: 'Lỡ làm mất rồi / Hoàn thành xong toàn bộ',
        usageNote: 'Diễn đạt sự hối tiếc khi lỡ xóa file, gửi nhầm mail.',
      },
    ],
    coreVocab: [
      { word: 'パソコン', reading: 'ぱそこん', meaning: 'Máy tính' },
      { word: 'データ', reading: 'でーた', meaning: 'Dữ liệu' },
      { word: 'パスワード', reading: 'ぱすわーど', meaning: 'Mật khẩu' },
      { word: 'コピー', reading: 'こぴー', meaning: 'Sao chép / In' },
      { word: 'エラー', reading: 'えらー', meaning: 'Lỗi hệ thống' },
      { word: 'バックアップ', reading: 'ばっくあっぷ', meaning: 'Sao lưu' },
      { word: 'メール', reading: 'めーる', meaning: 'Thư điện tử' },
      { word: '設定', reading: 'せってい', meaning: 'Cài đặt' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Ôi hỏng rồi, máy tính công ty bỗng nhiên không mở nguồn được nữa.',
        'Báo sự cố đột ngột',
        '急に 〜なく なりました',
        [
          ['bỗng nhiên', '急に', 'きゅうに'],
          ['nguồn điện', '電源', 'でんげん'],
        ],
        [
          ['大変[たいへん]です、会社[かいしゃ]のパソコンの電源[でんげん]が急[きゅう]に入[はい]らなくなりました。', 'Dùng tự động từ 入る → 入らなくなる'],
          ['すみません、パソコンが急[きゅう]に動[うご]かなくなってしまいました。', 'Kết hợp なくなってしまいました'],
        ],
        ['パソコン', '急に', '入らなくなりました'],
        [
          ['入らなくなりました', 'はいらなくなりました', 'Đã trở nên không bật lên được nữa', '可能性・状態: 電源が入る (nguồn vào) → 入らない → 入らなくなる.'],
          ['パソコン', 'ぱそこん', 'Máy vi tính', 'Dùng trợ từ の trước 電源.'],
        ],
        'Máy tính bật nguồn: 電源が入る (tự động từ) / 電源を入れる (tha động từ mình bấm bật).',
      ),
      itemWithDiff(
        2,
        1,
        'Vì quên sao lưu trước khi cài đặt lại, tôi đã lỡ xóa mất hết dữ liệu báo cáo.',
        'Kể sự cố mất dữ liệu',
        '〜て しまいました',
        [
          ['sao lưu', 'バックアップ', 'ばっくあっぷ'],
          ['lỡ xóa mất', '消してしまいました', 'けしてしまいました'],
        ],
        [
          ['バックアップをとるのを忘[わす]れて、レポートのデータを全部[ぜんぶ]消[け]してしまいました。', 'Sự tiếc nuối mất dữ liệu với てしまいました'],
          ['バックアップを忘[わす]れたままやり直[なお]したせいで、データ消[け]えちゃいました。', 'Khẩu ngữ ちゃいました = てしまいました'],
        ],
        ['バックアップ', 'データ', '消してしまいました'],
        [
          ['消してしまいました', 'けしてしまいました', 'Đã lỡ tay xóa sạch', '消す chia thể て + しまう diễn tả lỡ hỏng việc.'],
          ['バックアップ', 'ばっくあっぷ', 'Sao lưu dự phòng', 'Gõ bakkuappu → バックアップ.'],
        ],
        'Trong đời sống IT ở Nhật hay dùng cụm バックアップを取る (tạo bản sao lưu).',
      ),
      itemWithDiff(
        3,
        1,
        'Mật khẩu mạng wifi của văn phòng được ghi sẵn ở mặt sau tờ hướng dẫn.',
        'Chỉ chỗ xem mật khẩu',
        '〜に 書[か]いて あります',
        [
          ['mật khẩu', 'パスワード', 'ぱすわーど'],
          ['mặt sau', '裏', 'うら'],
        ],
        [
          ['オフィスWi-Fiのパスワードは、案内[あんない]の紙[かみ]の裏[うら]に書[か]いてありますよ。', 'Trạng thái ghi sẵn dùng てあります'],
          ['パスワードなら、このマニュアルの最後[さいご]のページに載[の]っています。', 'Thay bằng 載っています (được đăng/in sẵn)'],
        ],
        ['パスワード', '裏', '書いてあります'],
        [
          ['裏に書いてあります', 'うらにかいてあります', 'Có viết sẵn ở mặt sau', 'Mặt trước = 表 (おもて), Mặt sau = 裏 (うら).'],
          ['オフィス', 'おふぃす', 'Văn phòng', 'Từ vựng N4 công sở.'],
        ],
        'Học cặp danh từ đối lập N4: 表 (mặt trước/bên ngoài) ↔ 裏 (mặt sau/mặt trái).',
      ),
      itemWithDiff(
        4,
        1,
        'Trước khi gửi email cho khách, hãy kiểm tra kỹ lại lỗi chính tả một lần nhé.',
        'Nhắc trước khi gửi',
        '送る 前に チェックして おいてください',
        [
          ['lỗi sai', 'ミス', 'みす'],
          ['kiểm tra lại', '見直します / チェックします', 'みなおします / ちぇっくします'],
        ],
        [
          ['お客[きゃく]さんにメールを送[おく]る前[まえ]に、ミスがないかよくチェックしておいてください。', 'Mối quan hệ chuẩn bị kỹ trước khi gửi'],
          ['送信[そうしん]する前[まえ]に、間違[まちが]いがないかどうかもう一[いち]度見直[どみなお]しておきましょう。', 'Cẩn trọng câu chữ trước khi nhấn Send'],
        ],
        ['メール', 'ミス', 'チェックして'],
        [
          ['ミスがないか', 'みすがないか', 'Xem có lỗi sai nào không', 'Lồng câu hỏi phụ ないか trước チェックします.'],
          ['おいてください', 'おいてください', 'Làm sẵn trước nhé', 'Bảo đảm an toàn trước bước gửi mail.'],
        ],
        'Lỗi gõ nhầm hay sai sót trong việc gọi là ミス (Gõ Romaji misu → ミス).',
      ),
      itemWithDiff(
        5,
        2,
        'Nếu nhấn vào nút tải về này thì phần mềm tự động sẽ được cài vào máy.',
        'Hướng dẫn cài app/software',
        '〜と、自動的に 入ります',
        [
          ['tải về', 'ダウンロード', 'だうんろーど'],
          ['phần mềm', 'ソフト', 'そふと'],
        ],
        [
          ['このダウンロードボタンを押[お]すと、新[あたら]しいソフトが自動[じどう]でパソコンに入[はい]ります。', 'Thao tác máy tính tất yếu dùng と'],
          ['こちらをクリックすれば、ソフトが自動的[じどうてき]にインストールされます。', 'Từ vựng IT インストール (cài đặt)'],
        ],
        ['ダウンロード', 'ボタン', 'ソフト'],
        [
          ['ダウンロード', 'だうんろーど', 'Tải xuống', 'Dùng Katakana: daunro-do → ダウンロード.'],
          ['クリック', 'くりっく', 'Nhấp chuột', 'Thao tác chuột máy tính cơ bản.'],
        ],
        'Nút/thao tác hay dùng khi dùng app: ダウンロード (tải xuống), インストール (cài đặt), アップデート (cập nhật).',
      ),
      itemWithDiff(
        6,
        2,
        'Có vẻ như mạng Internet bị đứt kết nối rồi vì chẳng mở được trang web nào cả.',
        'Chẩn đoán mất mạng',
        '〜ようです / 接続できません',
        [
          ['trang web', 'サイト', 'さいと'],
          ['kết nối', 'つながります / 接続します', 'つながります / せつぞくします'],
        ],
        [
          ['どのサイトも開[ひら]けないので、インターネットが切[き]れてしまったようです。', 'Đánh giá qua biểu hiện ようです'],
          ['どのページも表示[ひょうじ]されないから、ネットにつながらないみたいですね。', 'Khẩu ngữ thường gặp trong phòng'],
        ],
        ['サイト', 'インターネット', 'ようです'],
        [
          ['開けない', 'ひらけない', 'Không mở ra được', '開く (mở file/tab) chia khả năng phủ định → 開けない.'],
          ['切れてしまったようです', 'きれてしまったようです', 'Dường như đã bị đứt mất rồi', 'Dùng tự động từ 切れる cho mạng/pin/dây!'],
        ],
        'Mất kết nối mạng hay hết pin ở Nhật: ネットが切れる / 充電が切れる.',
      ),
      itemWithDiff(
        7,
        2,
        'Chiếc máy in tầng ba giấy bị kẹt suốt sáng nay, bạn gọi kỹ thuật viên sang xem giúp nhé.',
        'Báo hỏng máy in văn phòng',
        '〜ので、見に来て もらえますか',
        [
          ['kỹ thuật viên', 'エンジニア / スタッフ', 'えんじにあ / すたっふ'],
          ['giấy kẹt', '紙が詰まります', 'かみがつまります'],
        ],
        [
          ['三階[さんがい]のプリンターは今朝[けさ]からずっと紙[かみ]が詰[つ]まっているので、スタッフに見[み]に来[き]てもらえませんか。', 'Nêu hiện trạng và nhờ người sang sửa'],
          ['コピー機[き]の調子[ちょうし]が悪[わる]いため、エンジニアに来[き]てチェックしてもらいましょう。', 'Cách giải quyết theo nhóm'],
        ],
        ['プリンター', '紙', 'もらえませんか'],
        [
          ['紙が詰まる', 'かみがつまる', 'Bị kẹt giấy', 'Từ 詰まる (tắc/kẹt) dùng cho cả ống nước, máy in lẫn giao thông.'],
          ['見に来てもらえませんか', 'みにきてもらえませんか', 'Nhờ sang xem giúp được không?', 'Vます bỏ ます + に来る + てもらう.'],
        ],
        'Gặp máy móc trục trặc không rõ nguyên nhân dùng cụm chuẩn: 調子が悪いです.',
      ),
      itemWithDiff(
        8,
        2,
        'Nhờ cập nhật phiên bản phần mềm mới nhất nên lỗi hệ thống lần trước đã hoàn toàn biến mất.',
        'Báo cáo kết quả sửa lỗi',
        '〜た おかげで、〜なくなりました',
        [
          ['nhờ vào', 'おかげで', 'おかげで'],
          ['lỗi hệ thống', 'エラー / バグ', 'えらー / ばぐ'],
        ],
        [
          ['ソフトを最新[さいしん]バージョンにアップデートしたおかげで、前[まえ]のエラーはもう出[で]なくなりました。', 'Dùng おかげで (nhờ việc tốt) + なくなる'],
          ['システムを更新[こうしん]したおかげで、バグがきれいになくなりましたよ。', 'Từ vựng dev IT thực tế バグ'],
        ],
        ['おかげで', 'エラー', '出なくなりました'],
        [
          ['おかげで', 'おかげで', 'Nhờ vào điều tốt', 'Đưa kết quả tích cực đi kèm lý do tốt (ngược với せいで khi chê trách).'],
          ['バージョン', 'ばーじょん', 'Phiên bản', 'Katakana kỹ thuật phổ biến.'],
        ],
        'Học cặp đối nghĩa: おかげで (nhờ có... - kết quả tốt) ↔ せいで (tại vì... - kết quả xấu).',
      ),
      itemWithDiff(
        9,
        3,
        'Hôm nay tôi lỡ quên mang thẻ nhân viên ở căn hộ nên phải mượn thẻ tạm của quầy bảo vệ.',
        'Sự cố quên thẻ đi làm',
        '忘れて しまい、〜なければ なりませんでした',
        [
          ['thẻ nhân viên', '社員証', 'しゃいんしょう'],
          ['mượn tạm', '借ります', 'かります'],
        ],
        [
          ['今日[きょう]はアパートに社員証[しゃいんしょう]を忘[わす]れてしまったので、受付[うけつけ]でカードをお借[か]りしなければなりませんでした。', 'Tường thuật đủ nguyên nhân và hệ quả quá khứ'],
          ['家[いえ]に社員証[しゃいんしょう]を忘[わす]れてしまい、守衛室[しゅえいしつ]で臨時[りんじ]カードを借[か]りました。', 'Từ vựng thực tế công ty Nhật'],
        ],
        ['アパート', '社員証', 'カード'],
        [
          ['忘れてしまった', 'わすれてしまった', 'Lỡ quên mất tiêu', 'Nhấn sự cố ngoài ý muốn.'],
          ['かりなければなりませんでした', 'かりなければなりませんでした', 'Đã phải mượn (quá khứ)', 'Chia quá khứ cả phần なりません → なりませんでした!'],
        ],
        'Thể nghĩa vụ なければなりません chia quá khứ thành なければなりませんでした (lúc đó tôi đã phải...).',
      ),
      itemWithDiff(
        10,
        3,
        'Dù có sửa đi sửa lại mấy lần nữa thì thiết kế trang chủ này trông vẫn hơi khó nhìn.',
        'Góp ý thiết kế giao diện',
        '〜てみても 見にくい',
        [
          ['trang chủ', 'ホームページ / トップページ', 'ほーむぺーじ / とっぷぺーじ'],
          ['khó nhìn', '見にくい', 'みにくい'],
        ],
        [
          ['何[なん]度[ど]直[なお]してみても、このホームページのデザインはまだ少[すこ]し見[み]にくいです。', 'Đánh giá thiết kế UI bằng 見にくい'],
          ['いろいろ工夫[くふう]してみても、まだトップページの文字[もじ]が読[よ]みにくいと思[おも]います。', 'Góp ý cụ thể về chữ khó đọc'],
        ],
        ['デザイン', '見にくい'],
        [
          ['直してみても', 'なおしてみても', 'Dù thử sửa lại xem sao', 'てみる (thử làm) + ても (dù cho).'],
          ['見にくい', 'みにくい', 'Khó nhìn / rối mắt', '見る bỏ ます + にくい (tính từ い chỉ sự khó khăn).'],
        ],
        'Phân biệt dễ gặp: 見にくい (みにくい = khó nhìn) vs 醜い (みにくい = xấu xí).',
      ),
      itemWithDiff(
        11,
        3,
        'Trước khi rời khỏi bàn làm việc, nhân viên đều phải khóa màn hình máy tính cẩn thận.',
        'Nội quy bảo mật thông tin',
        '離れる 前に、ロックしなければ なりません',
        [
          ['rời khỏi chỗ', '席を離れます', 'せきをはなれます'],
          ['khóa màn hình', '画面をロックします', 'がめんをろっくします'],
        ],
        [
          ['席[せき]を離[はな]れる前[まえ]に、社員[しゃいん]はかならずパソコンの画面[がめん]をロックしなければなりません。', 'Quy định bảo mật chuẩn công ty Nhật'],
          ['机[つくえ]から離[はな]れるときは、いつもPCにロックをかけるようにしてください。', 'Diễn đạt gọn theo thói quen công ty'],
        ],
        ['席', 'パソコン', 'ロック'],
        [
          ['席を離れる', 'せきをはなれる', 'Rời khỏi bàn/ghế', 'Động từ rời điểm xuất phát dùng trợ từ を (家を出る, 席を離れる)!'],
          ['ロック', 'ろっく', 'Khóa (máy/cửa)', 'Gõ rokku → ロック.'],
        ],
        'Các động từ rời điểm xuất phát (出る, 卒業する, 降りる, 離れる) luôn nhận trợ từ を!',
      ),
      itemWithDiff(
        12,
        3,
        'Nếu tập thói quen sao chép tài liệu quan trọng vào hai nơi khác nhau thì sau này sẽ yên tâm hơn nhiều.',
        'Lời khuyên quản lý dữ liệu',
        '〜ておけば、安心です',
        [
          ['khác nhau', '別の', 'べつの'],
          ['yên tâm', '安心です', 'あんしんです'],
        ],
        [
          ['大切[たいせつ]なデータは別[べつ]の場所[ばしょ]にもコピーしておけば、あとでずっと安心[あんしん]ですよ。', 'Kết hợp ておく (làm sẵn) + ば (nếu)'],
          ['重要[じゅうよう]な資料[しりょう]を二か所[にかしょ]に保存[ほぞん]しておくと、いざというとき困[こま]りません。', 'Cảnh báo chuẩn doanh nghiệp'],
        ],
        ['データ', 'コピー', '安心'],
        [
          ['コピーしておけば', 'こぴーしておけば', 'Nếu chuẩn bị sao chép sẵn', 'ておく (nhóm I) chia điều kiện ば → ておけば!'],
          ['別の場所', 'べつのばしょ', 'Nơi khác', 'Tính từ の: 別の + N.'],
        ],
        'Ghép ておけば = "hễ chuẩn bị sẵn trước như thế thì...".',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n4-12-mua-sam-bao-hanh-va-doi-tra-hang',
    level: 'N4',
    orderIndex: 12,
    difficulty: 2,
    title: 'Bài 12: Mua sắm, Đổi trả hàng, Hỏi bảo hành & Khiếu nại nhẹ',
    topic: 'Dịch vụ khách hàng & Mua sắm',
    description:
      'Luyện mẫu N4 giao tiếp cửa hàng Nhật: xin đổi size (サイズ交換), hỏi hóa đơn (レシート), bảo hành đồ điện tử và thanh toán bằng QR/thẻ.',
    targetGrammar: [
      {
        pattern: '〜て いただけませんか / 〜てもらえますか',
        meaning: 'Yêu cầu nhân viên đổi/sửa giúp',
        usageNote: 'Kết hợp giải thích lý do bằng んですが để câu xin giúp cực kỳ nhẹ nhàng.',
      },
      {
        pattern: '〜て しまったので',
        meaning: 'Giải trình hàng bị lỗi / lỡ mua nhầm',
        usageNote: 'Nêu nguyên nhân khách quan trước khi nhờ hỗ trợ.',
      },
    ],
    coreVocab: [
      { word: 'サイズ', reading: 'さいず', meaning: 'Kích cỡ' },
      { word: 'レシート', reading: 'れしーと', meaning: 'Hóa đơn' },
      { word: 'ポイントカード', reading: 'ぽいんとかーど', meaning: 'Thẻ tích điểm' },
      { word: 'サービス', reading: 'さーびす', meaning: 'Dịch vụ' },
      { word: '返品', reading: 'へんぴん', meaning: 'Trả hàng' },
      { word: '交換', reading: 'こうかん', meaning: 'Đổi hàng' },
      { word: '壊れる', reading: 'こわれる', meaning: 'Bị hỏng' },
      { word: '保証', reading: 'ほしょう', meaning: 'Bảo hành' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Quý khách có thẻ tích điểm của cửa hàng chúng tôi không ạ?',
        'Câu hỏi quen thuộc tại quầy thu ngân',
        '〜を お持ちですか',
        [['thẻ tích điểm', 'ポイントカード', 'ぽいんとかーど']],
        [
          ['ポイントカードはお持[も]ちですか。', 'Câu nhân viên hỏi khách 100% ở mọi cửa hàng Nhật'],
          ['当店[とうてん]のポイントカードはございますか。', 'Cấp độ bách hóa sang trọng'],
        ],
        ['ポイントカード', 'お持ちですか'],
        [
          ['お持ちですか', 'おもちですか', 'Quý khách có mang theo không?', 'Tôn kính đặc biệt: お + 持ち + です.'],
          ['ポイントカード', 'ぽいんとかーど', 'Thẻ tích điểm', 'Gõ pointoka-do → ポイントカード.'],
        ],
        'Khi thu ngân hỏi ポイントカードはお持ちですか: có thì đưa thẻ; không thì đáp 大丈夫です hoặc ありません.',
      ),
      itemWithDiff(
        2,
        1,
        'Xin lỗi, chiếc áo khoác tôi mua hôm qua hơi chật nên cho tôi đổi sang cỡ L được không?',
        'Xin đổi size quần áo',
        '〜に 交換して もらえますか',
        [
          ['áo khoác', 'コート / ジャケット', 'こーと / じゃけっと'],
          ['đổi sang', '交換します', 'こうかんします'],
        ],
        [
          ['すみません、きのう買[か]ったジャケットが少[すこ]しきついので、Lサイズに交換[こうかん]していただけませんか。', 'Giải thích きつい (chật) + xin đổi cỡ L'],
          ['昨日[きのう]ここで買[か]ったコートが小[ちい]さかったので、もっと大[おお]きいサイズに替[か]えてもらえますか。', 'Tự nhiên với サイズに替える'],
        ],
        ['サイズ', '交換', 'いただけませんか'],
        [
          ['Lサイズに交換する', 'Lさいずにこうかんする', 'Đổi sang cỡ L', 'Kết quả đổi sang dùng trợ từ に!'],
          ['きつい', 'きつい', 'Chật / bó chẽn', 'Ngược lại (rộng quá) dùng ゆるい hoặc 大きい.'],
        ],
        'Quần áo chật không vừa gọi là きつい; rộng thùng thình gọi là ゆるい.',
      ),
      itemWithDiff(
        3,
        1,
        'Nếu vẫn còn giữ hóa đơn mua hàng thì trong vòng bảy ngày có thể trả hàng được ạ.',
        'Nhân viên giải thích quy định đổi trả',
        '〜が あれば 〜ことができます',
        [
          ['hóa đơn', 'レシート', 'れしーと'],
          ['bảy ngày', '七日間', 'なのかかん'],
        ],
        [
          ['レシートが残[のこ]っていれば、七日間[なのかかん]以内[いない]でしたら返品[へんぴん]することができます。', 'Điều kiện trả hàng rõ ràng'],
          ['レシートをお持[も]ちであれば、一週間[いっしゅうかん]まで交換[こうかん]も返品[へんぴん]も可能[かのう]です。', 'Trang nhã chuẩn dịch vụ Nhật'],
        ],
        ['レシート', '返品'],
        [
          ['レシート', 'れしーと', 'Biên lai / hóa đơn', 'Khi cần trả hàng ở Nhật, KHÔNG được vứt レシート!'],
          ['以内', 'いない', 'Trong vòng / trở lại', '七日間以内 = trong vòng 7 ngày.'],
        ],
        'Luôn giữ lại レシート vài ngày sau khi mua đồ đắt tiền ở Nhật.',
      ),
      itemWithDiff(
        4,
        1,
        'Cửa hàng này có dùng thẻ tín dụng hoặc thanh toán điện tử trên điện thoại được không?',
        'Hỏi phương thức thanh toán',
        '〜で 払うことが できますか',
        [
          ['thanh toán / trả tiền', '払います', 'はらいます'],
          ['thẻ', 'カード', 'かーど'],
        ],
        [
          ['こちらではクレジットカードやスマホ決済[けっさい]で払[はら]うことができますか。', 'Cụm từ thanh toán hiện đại スマホ決済'],
          ['お支払[しはら]いはカードや電子[でんし]マネーも使[つか]えますか。', 'Thực tế mọi quầy tính tiền ở Nhật'],
        ],
        ['クレジットカード', 'スマホ', '払う'],
        [
          ['電子マネー', 'でんしまねー', 'Tiền điện tử (Suica/PayPay)', 'Rất thịnh hành tại siêu thị, máy bán nước Nhật.'],
          ['〜で払います', '〜ではらいます', 'Trả bằng phương tiện gì', 'Phương thức trả tiền dùng で.'],
        ],
        'Từ vựng thu ngân hay nghe: お支払いはいかがなさいますか ("Quý khách thanh toán bằng hình thức nào ạ?").',
      ),
      itemWithDiff(
        5,
        2,
        'Vì tai nghe Bluetooth vừa mua tuần trước bị rè không nghe được một bên, xin hãy kiểm tra giúp tôi.',
        'Mang đồ điện tử đi bảo hành',
        '片方しか 聞こえないので',
        [
          ['tai nghe', 'イヤホン', 'いやほん'],
          ['một bên', '片方', 'かたほう'],
        ],
        [
          ['先週[せんしゅう]買[か]ったばかりのイヤホンが片方[かたほう]しか聞[き]こえないので、ちょっと見[み]ていただけませんか。', 'しか〜ない chuẩn N4 + nhờ kiểm tra'],
          ['先日[せんじつ]購入[こうにゅう]したワイヤレスイヤホンが片耳[かたみみ]しか音[おと]が出[で]ないんですが、修理[しゅうり]できますか。', 'Khẩu ngữ hỏi thẳng bảo hành'],
        ],
        ['イヤホン', 'しか', '見ていただけませんか'],
        [
          ['片方しか聞こえない', 'かたほうしかきこえない', 'Chỉ nghe được có mỗi 1 bên', 'Phủ định đi với しか để nhấn thiếu hụt.'],
          ['買ったばかり', 'かったばかり', 'Mới mua tức thì gần đây', 'Tăng tính thuyết phục yêu cầu bảo hành.'],
        ],
        'Mẫu Vたばかり cực hữu dụng để nhấn món đồ mới mua về chưa lâu đã hỏng.',
      ),
      itemWithDiff(
        6,
        2,
        'Chiếc túi này giá bao nhiêu đã bao gồm thuế rồi ạ? Vâng, số tiền này đã gồm thuế tiêu dùng rồi.',
        'Hỏi giá sau thuế ở cửa hàng',
        '税込み ですか',
        [
          ['túi', 'バッグ', 'ばっぐ'],
          ['đã bao gồm thuế', '税込み', 'ぜいこみ'],
        ],
        [
          ['このバッグのお値段[ねだん]は税[ぜい]込[こ]みですか。はい、消費税[しょうひぜい]が含[ふく]まれています。', 'Rất chuẩn hỏi giá có thuế chưa'],
          ['このかばんは税[ぜい]込[こ]み価格[かかく]ですか。ええ、その金額[きんがく]のままお支払[しはら]いいただけます。', 'Hội thoại mua bán tự nhiên'],
        ],
        ['バッグ', '税込み'],
        [
          ['税込み vs 税抜', 'ぜいこみ vs ぜいぬき', 'Đã gồm thuế vs Chưa gồm thuế', 'Thuế tiêu dùng ở Nhật thường là 10% (8% đồ mang đi).'],
          ['含まれています', 'ふくまれています', 'Đã bao gồm ở trong', 'Bị động thể tiếp diễn của 含む.'],
        ],
        'Nhìn bảng giá Nhật chú ý nhãn 税込 (đã có thuế) vs 税抜 (lúc trả tiền sẽ cộng thêm 10% thuế!).',
      ),
      itemWithDiff(
        7,
        2,
        'Bởi vì hàng bạn đặt hôm nay tạm hết nên khoảng ba ngày nữa cửa hàng sẽ gửi tận căn hộ giúp bạn.',
        'Thông báo giao hàng tận nơi',
        '〜までに 届きます / 送ります',
        [
          ['đặt hàng', '注文します', 'ちゅうもんします'],
          ['căn hộ', 'マンション / アパート', 'まんしょん / あぱーと'],
        ],
        [
          ['ご注文[ちゅうもん]の商品[しょうひん]は今[いま]在庫[ざいこ]がありませんので、三日[みっか]ほどでアパートへお届[とど]けします。', 'Nêu thời hạn giao + お届けします'],
          ['あいにく今[いま]売[う]り切[き]れておりますので、三日後[みっかご]にマンションまで郵送[ゆうそう]させていただきます。', 'Văn phong chăm sóc khách hàng Nhật'],
        ],
        ['注文', 'アパート', '届けます'],
        [
          ['お届けします', 'おとどけします', 'Sẽ giao hàng tận tay', 'Khiêm nhường của 届けます (giao tận nơi).'],
          ['三日ほどで', 'みっかほどで', 'Trong khoảng 3 ngày nữa', 'Thời hạn hoàn tất hoặc vận chuyển dùng で.'],
        ],
        'Nhận hàng tại nhà chuyển phát nhanh ở Nhật gọi là 宅配便 (たくはいびん).',
      ),
      itemWithDiff(
        8,
        2,
        'Tôi muốn nhờ bọc món quà sinh nhật này thật đẹp vì đây là quà tặng cô giáo.',
        'Nhờ gói quà ở cửa hàng',
        'プレゼント用に 包んで いただけますか',
        [
          ['gói lại', '包みます', 'つつみます'],
          ['quà tặng', 'プレゼント', 'ぷれぜんと'],
        ],
        [
          ['先生[せんせい]へのプレゼントなので、きれいにお包[つつ]みいただけますか。', 'Nhờ nhân viên gói quà miễn phí (dịch vụ phổ biến ở Nhật)'],
          ['贈[おく]り物用[ものよう]ですので、ラッピングをお願[ねが]いできますか。', 'Dùng từ mượn gói quà ラッピング'],
        ],
        ['プレゼント', '包んで'],
        [
          ['ラッピング', 'らっぴんぐ', 'Gói quà giấy nơ đẹp', 'Ở bách hóa Nhật thường miễn phí ラッピング!'],
          ['お包みいただけますか', 'おつつみいただけますか', 'Nhờ gói đẹp giúp ạ', 'Khiêm nhường lịch sự khi hỏi dịch vụ.'],
        ],
        'Ở Nhật muốn nhờ gói quà sinh nhật cực nhanh hãy nói: 「プレゼント用にお願いします」.',
      ),
      itemWithDiff(
        9,
        3,
        'Mặc dù sản phẩm này hơi đắt hơn hàng thường nhưng lại được bảo hành hoàn toàn trong hai năm.',
        'So sánh chọn mua hàng chất lượng',
        '〜わりに / 〜のに + 保証が ついています',
        [
          ['được bảo hành', '保証がついています', 'ほしょうがついています'],
          ['hai năm', '二年間', 'にねんかん'],
        ],
        [
          ['この商品[しょうひん]は普通[ふつう]のものより少[すこ]し高[たか]いですが、二年間[にねんかん]の完全保証[かんぜんほしょう]がついています。', 'Đánh giá lợi ích bảo hành'],
          ['値段[ねだん]は高[たか]めなものの、二年保証[にねんほしょう]が付[つ]いているので安心[あんしん]して買[か]えます。', 'Yên tâm sử dụng lâu dài'],
        ],
        ['高い', '二年間', '保証'],
        [
          ['保証がついています', 'ほしょうがついています', 'Đi kèm chế độ bảo hành', 'Dịch vụ/tính năng đính kèm dùng が付いている.'],
          ['安心して買えます', 'あんしんしてかえます', 'Có thể yên tâm mua', 'Động từ tâm lý an toàn.'],
        ],
        'Hỏi về hạn bảo hành sản phẩm ở cửa hàng điện máy Nhật: 保証期間はどのくらいですか.',
      ),
      itemWithDiff(
        10,
        3,
        'Vì đặt nhầm số lượng hai cái thay vì một cái trên mạng nên tôi đang gửi email xin hủy bớt.',
        'Xử lý đặt nhầm đơn online',
        '間違えて しまい、キャンセルしたいです',
        [
          ['hủy đơn', 'キャンセルします', 'きゃんせるします'],
          ['đặt nhầm', '間違えます', 'まちがえます'],
        ],
        [
          ['ネットショッピングで一[ひと]つのはずが二個[にこ]に間違[まちが]えて注文[ちゅうもん]してしまったため、今[いま]キャンセルのメールを送[おく]っています。', 'Lý giải sự nhầm lẫn và cách xử lý'],
          ['数量[すうりょう]を間違[まちが]えて注文[ちゅうもん]してしまったので、一[ひと]つだけキャンセルしたいと思[おも]います。', 'Rõ ràng mạch lạc'],
        ],
        ['注文', '間違えて', 'キャンセル'],
        [
          ['キャンセルします', 'きゃんせるします', 'Hủy bỏ lịch/đơn hàng', 'Gõ Romaji kyanseru → キャンセル.'],
          ['間違えてしまった', 'まちがえてしまった', 'Đã lỡ nhầm mất', 'Nhấn lỗi sơ suất ngoài ý muốn.'],
        ],
        'Từ khóa cực thiết yếu: 注文 (đặt hàng), キャンセル (hủy), 変更 (thay đổi).',
      ),
      itemWithDiff(
        11,
        3,
        'Cửa hàng mới nằm đối diện siêu thị đang phát phiếu giảm giá nhân dịp khai trương tuần này.',
        'Tin khuyến mãi hàng xóm',
        '〜を 配っています',
        [
          ['đối diện', '向かい', 'むかい'],
          ['phiếu giảm giá', '割引券 / クーポン', 'わりびきけん / くーぽん'],
        ],
        [
          ['スーパーの向[む]かいにできた新[あたら]しいお店[みせ]は、今週[こんしゅう]オープン記念[きねん]のクーポンを配[くば]っていますよ。', 'Thông tin đời sống sinh động'],
          ['スーパーの反対側[はんたいがわ]のお店[みせ]がオープンセールで割引[わりびき]クーポンを配[くば]っているそうです。', 'Kết hợp そうです + Katakana'],
        ],
        ['スーパー', '向かい', 'クーポン'],
        [
          ['〜の向かいに', '〜のむかいに', 'Ở phía đối diện bên đường', 'Phân biệt với 隣 (liền kề sát vách).'],
          ['配っています', 'くばっています', 'Đang phát tờ rơi/phiếu', 'Thể tiếp diễn hoạt động khuyến mãi.'],
        ],
        'Từ vựng mua sắm sale: セール (đợt giảm giá), クーポン (phiếu ưu đãi), ポイント (điểm tích).',
      ),
      itemWithDiff(
        12,
        3,
        'Nếu tính cả tiền phí vận chuyển thì mua ở cửa hàng gần nhà vẫn rẻ hơn mua trên mạng.',
        'So sánh chi phí mua hàng',
        '送料を入れると 〜のほうが 安いです',
        [
          ['phí vận chuyển', '送料', 'そうりょう'],
          ['trên mạng', 'ネット', 'ねっと'],
        ],
        [
          ['送料[そうりょう]も計算[けいさん]に入[い]れると、ネットで買[か]うより近[ちか]くのスーパーで買[か]うほうが安[やす]いです。', 'Đánh giá thực tế mua sắm thông minh'],
          ['送料[そうりょう]がかかりますから、近所[きんじょ]の店[みせ]で買[か]ったほうがずっとお得[とく]ですよ。', 'Dùng お得 (lời/hời hơn)'],
        ],
        ['送料', 'ネット', '安い'],
        [
          ['送料', 'そうりょう', 'Cước phí ship hàng', 'Từ xuất hiện trên mọi web mua sắm Nhật: 送料無料 (miễn phí ship)!'],
          ['計算に入れる', 'けいさんにいれる', 'Tính gộp vào phép tính', 'Cụm tự nhiên diễn đạt khi cân nhắc giá.'],
        ],
        'Mua đồ trên mạng ở Nhật hãy để ý nhãn 送料無料 (そうりょうむりょう - Freeship).',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n4-13-di-chuyen-xe-co-va-su-co-giao-thong',
    level: 'N4',
    orderIndex: 13,
    difficulty: 2,
    title: 'Bài 13: Chuyển tàu, Tai nạn nhỏ & Văn hóa giao thông Nhật',
    topic: 'Giao thông & Xử lý chậm trễ',
    description:
      'Làm chủ diễn đạt chuyển tuyến tàu (乗り換え), trễ giờ do tai nạn, quên đồ trên tàu và xin giấy xác nhận trễ tàu (遅延証明書).',
    targetGrammar: [
      {
        pattern: '〜ために / 〜せいで 遅れました',
        meaning: 'Bị trễ do nguyên nhân tắc đường/thời tiết',
        usageNote: 'Dùng ため trong báo cáo khách quan công sở và せいで trong phàn nàn tự nhiên.',
      },
      {
        pattern: 'Vて しまいます / Vて おきます',
        meaning: 'Lỡ để quên / Kiểm tra trước giờ đi',
        usageNote: 'Xử lý sự cố thường gặp khi di chuyển tại đô thị lớn.',
      },
    ],
    coreVocab: [
      { word: '乗り換え', reading: 'のりかえ', meaning: 'Đổi/chuyển tuyến tàu' },
      { word: '電車', reading: 'でんしゃ', meaning: 'Tàu điện' },
      { word: '遅れる', reading: 'おくれる', meaning: 'Đến muộn/trễ' },
      { word: '渋滞', reading: 'じゅうたい', meaning: 'Kẹt xe' },
      { word: '忘れる', reading: 'わすれる', meaning: 'Bỏ quên' },
      { word: 'シートベルト', reading: 'しーとべると', meaning: 'Dây an toàn' },
      { word: '路線', reading: 'ろせん', meaning: 'Tuyến đường tàu' },
      { word: 'バス停', reading: 'ばすてい', meaning: 'Trạm xe buýt' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Xin lỗi, muốn đi sân bay Narita thì tôi phải đổi tàu ở ga nào vậy ạ?',
        'Hỏi nhân viên nhà ga',
        'どの駅で 乗り換えたら いいですか',
        [
          ['chuyển tàu', '乗り換えます', 'のりかえます'],
          ['ga nào', 'どの駅', 'どのえき'],
        ],
        [
          ['すみません、成田空港[なりたくうこう]へ行[い]きたいんですが、どの駅[えき]で乗[の]り換[か]えたらいいですか。', 'Câu hỏi đường chuẩn nhất N4: [Từ để hỏi] Vたらいいですか!'],
          ['成田[なりた]まで行[い]くには、どこで乗[の]り換[か]えればよろしいでしょうか。', 'Cách hỏi đường thanh lịch'],
        ],
        ['乗り換えたらいいですか', '成田空港'],
        [
          ['乗り換えたらいいですか', 'のりかえたらいいですか', 'Nên đổi tàu ở đâu thì được?', 'Mẫu xin chỉ dẫn cực hữu ích: Từ để hỏi + Vたらいいですか.'],
          ['どの駅で', 'どのえきで', 'Tại nhà ga nào', 'Hành động đổi tàu thực hiện tại ga → dùng trợ từ で.'],
        ],
        'Ghi nhớ: Lên xe 乗る dùng に; Xuống xe 降りる dùng を; Đổi xe ở ga dùng で!',
      ),
      itemWithDiff(
        2,
        1,
        'Vì xe buýt hôm nay bị kẹt xe nên tôi đã đến lớp trễ mười phút.',
        'Xin lỗi thầy cô khi vào lớp trễ',
        '渋滞で 遅れて すみません',
        [
          ['kẹt xe', '渋滞', 'じゅうたい'],
          ['trễ 10 phút', '十分遅れました', 'じゅっぷんおくれました'],
        ],
        [
          ['すみません、道路[どうろ]が渋滞[じゅうたい]していたので、授業[じゅぎょう]に十分[じゅっぷん]遅[おく]れてしまいました。', 'Đặt giờ học/cuộc họp sau に + 遅れる!'],
          ['バスが渋滞[じゅうたい]に巻き込[まきこ]まれたせいで、十分[じゅっぷん]遅刻[ちこく]しました。', 'Dùng với せいで'],
        ],
        ['渋滞', '遅れて'],
        [
          ['授業に遅れる', 'じゅぎょうにおくれる', 'Trễ giờ học', 'Cái mà mình bị lỡ giờ đến trễ (cuộc họp, chuyến tàu, tiết học) bắt buộc dùng trợ từ に!'],
          ['渋滞していた', 'じゅうたいしていた', 'Xe cộ đang kẹt cứng', 'Trạng thái kẹt kéo dài dùng ている.'],
        ],
        'Trễ cái gì luôn dùng に: 電車に遅れる (lỡ tàu), 会議に遅れる (trễ họp).',
      ),
      itemWithDiff(
        3,
        1,
        'Khi ngồi trên ô tô, tất cả mọi người nhất định phải thắt dây an toàn.',
        'Nhắc an toàn giao thông',
        'シートベルトを しなければなりません',
        [
          ['dây an toàn', 'シートベルト', 'しーとべると'],
          ['thắt vào', '締めます / します', 'しめます / します'],
        ],
        [
          ['車[くるま]に乗[の]るときは、みんなかならずシートベルトを締[し]めなければなりません。', 'Động từ chuẩn thắt dây là 締めます (しめます)'],
          ['自動車[じどうしゃ]では後[うし]ろの席[せき]でもシートベルトをしなければいけませんよ。', 'Quy định ngồi ghế sau ở Nhật'],
        ],
        ['シートベルト', '車', 'なりません'],
        [
          ['シートベルトを締める', 'しーとべるとをしめる', 'Thắt dây an toàn', 'Động từ thắt dây/cà vạt hay dùng 締める hoặc する.'],
          ['シートベルト', 'しーとべると', 'Dây an toàn', 'Gõ shi-toberuto → シートベルト.'],
        ],
        'Ở Nhật, luật yêu cầu cả người ngồi hàng ghế sau trên cao tốc cũng PHẢI thắt シートベルト.',
      ),
      itemWithDiff(
        4,
        1,
        'Tôi lỡ để quên túi xách trên toa tàu điện vừa xuống mất rồi, phải làm sao bây giờ?',
        'Tìm người giúp khi quên đồ ở ga',
        '忘れて しまったんですが、どうしたら いいですか',
        [
          ['để quên', '忘れてしまいました', 'わすれてしまいました'],
          ['phải làm sao', 'どうしたらいいですか', 'どうしたらいいですか'],
        ],
        [
          ['すみません、さっき乗[の]っていた電車[でんしゃ]にかばんを忘[わす]れてしまったんですが、どうしたらいいですか。', 'Báo nhân viên ga cực kỳ khẩn thiết và chuẩn xác'],
          ['電車[でんしゃ]の中[なか]にバッグを置[お]き忘[わす]れてしまいました。どうすれば見[み]つかりますか。', 'Tự nhiên khẩu ngữ'],
        ],
        ['電車', '忘れて', 'どうしたらいいですか'],
        [
          ['どうしたらいいですか', 'どうしたらいいですか', 'Làm thế nào bây giờ ạ?', 'Xin lời khuyên khi gặp rắc rối: どうしたらいいですか.'],
          ['電車にかばんを忘れる', 'でんしゃにかばんをわすれる', 'Bỏ quên đồ trên tàu', 'Nơi quên đồ luôn nhận trợ từ に.'],
        ],
        'Nếu bỏ quên đồ ở ga Nhật, hãy chạy ngay tới phòng nhân viên ga (駅員室) nói câu này!',
      ),
      itemWithDiff(
        5,
        2,
        'Nếu không bắt chuyến tàu tốc hành lúc tám giờ thì sẽ không kịp giờ họp với khách hàng.',
        'Tính toán giờ đi gặp khách',
        '〜ないと、間に合いません',
        [
          ['kịp giờ', '間に合います', 'まにあいます'],
          ['tàu tốc hành', '急行', 'きゅうこう'],
        ],
        [
          ['八時[はちじ]の急行[きゅうこう]電車[でんしゃ]に乗[の]らないと、お客[きゃく]さんとの会議[かいぎ]に間[ま]に合[あ]いませんよ。', 'Cụm từ cố định 間に合う (kịp giờ)'],
          ['八時[はちじ]の急行[きゅうこう]に乗[の]れなければ、打[う]ち合[あ]わせの時間に遅[おく]れてしまいます。', 'Dùng khả năng phủ định 乗れなければ'],
        ],
        ['急行', '乗らないと', '間に合いません'],
        [
          ['間に合いません', 'まにあいません', 'Không kịp giờ mất', 'Kịp cuộc hẹn dùng trợ từ に: 会議に間に合う!'],
          ['急行', 'きゅうこう', 'Tàu tốc hành bỏ bớt ga nhỏ', 'Phân biệt: 各駅停車 (dừng mọi ga) vs 急行 / 特急.'],
        ],
        'Cặp động từ thời gian: 間に合う (kịp giờ) ↔ 遅れる (trễ giờ) đều đi với trợ từ に.',
      ),
      itemWithDiff(
        6,
        2,
        'Gần đây giá xăng tăng lên liên tục nên nhiều người chuyển sang đi xe đạp điện đi làm.',
        'Xu hướng tiết kiệm đi lại',
        '〜て、〜ようになりました',
        [
          ['giá xăng', 'ガソリン代', 'がそりんだい'],
          ['tăng lên', '高くなります', 'たかくなります'],
        ],
        [
          ['最近[さいきん]ガソリン代[だい]がどんどん高[たか]くなって、自転車[じてんしゃ]で通勤[つうきん]する人[ひと]が増[ふ]えました。', 'Nguyên nhân kinh tế đời sống'],
          ['ガソリンの値段[ねだん]が上[あ]がり続[つづ]けているため、電動自転車[でんどうじてんしゃ]で会社[かいしゃ]へ行[い]くようになりました。', 'Xu hướng thay đổi thói quen'],
        ],
        ['ガソリン', '高くなって', '自転車'],
        [
          ['ガソリン代', 'がそりんだい', 'Tiền xăng', 'Chữ 代 (だい - tiền phí/cước) nối danh từ như 電気代, 水道代, タクシー代.'],
          ['どんどん', 'どんどん', 'Ngày một nhanh chóng', 'Phó từ tả sự biến đổi liên tục.'],
        ],
        'Tiền chi tiêu cố định như điện/nước/xăng/điện thoại gắn hậu tố 〜代 (だい).',
      ),
      itemWithDiff(
        7,
        2,
        'Tàu điện tuyến này thường chạy rất đúng giờ, hầu như không bao giờ bị chậm quá năm phút.',
        'Giới thiệu tàu điện Nhật Bản',
        'めったに 〜ません',
        [
          ['đúng giờ', '時間どおり', 'じかんどおり'],
          ['hầu như không', 'めったに〜ない', 'めったに〜ない'],
        ],
        [
          ['この路線[ろせん]の電車[でんしゃ]はいつも時間[じかん]どおりに来[き]て、五分[ごふん]以上[いじょう]遅[おく]れることはめったにありません。', 'Văn phong đánh giá tích cực'],
          ['日本[にほん]の電車[でんしゃ]は大変正確[たいへんせいかく]で、ほとんど遅延[ちえん]しません。', 'Dùng từ 遅延 (trễ chuyến)'],
        ],
        ['電車', '時間どおり', 'めったに'],
        [
          ['時間どおり', 'じかんどおり', 'Đúng theo lịch giờ', 'Danh từ + どおり (y như/đúng theo...).'],
          ['めったに〜ない', 'めったに〜ない', 'Hiếm khi, hầu như không', 'Luôn chốt phủ định ở cuối câu!'],
        ],
        'Độ hiếm thấp dần: 時々 (thỉnh thoảng) > たまに (lâu lâu mới) > めったに〜ない (hầu như không).',
      ),
      itemWithDiff(
        8,
        2,
        'Nếu đường cao tốc kẹt nặng thế này thì có lẽ đi tàu điện ngầm nhanh hơn đấy.',
        'Đổi phương án di chuyển',
        '〜なら、〜のほうが 速いですよ',
        [
          ['đường cao tốc', '高速道路', 'こうそくどうろ'],
          ['tàu điện ngầm', '地下鉄', 'ちかてつ'],
        ],
        [
          ['高速道路[こうそくどうろ]がこんなに混[こ]んでいるなら、地下鉄[ちかてつ]で行[い]ったほうが速[はや]いかもしれませんよ。', 'Đánh giá tại chỗ và khuyên đi tàu ngầm'],
          ['これほど渋滞[じゅうたい]しているようでしたら、タクシーより地下鉄[ちかてつ]のほうが確実[かくじつ]です。', 'Chuyên nghiệp thực tế'],
        ],
        ['こんなに', '地下鉄', 'ほうが速い'],
        [
          ['混んでいるなら', 'こんでいるなら', 'Nếu đông kẹt thế này thì', 'Bắt lấy hiện trạng mắt thấy dùng なら.'],
          ['地下鉄', 'ちかてつ', 'Tàu điện ngầm', 'Phương tiện trục chính ở các thành phố lớn Nhật.'],
        ],
        'Đường phố đông đúc người hoặc xe tắc đều dùng tự động từ 混んでいます (こんでいます).',
      ),
      itemWithDiff(
        9,
        3,
        'Vì trận động đất nhẹ sáng sớm hôm nay mà nhiều chuyến tàu tạm thời bị dừng kiểm tra an toàn.',
        'Bản tin sự cố hạ tầng',
        '地震の せいで / ため 〜が 止まっています',
        [
          ['động đất', '地震', 'じしん'],
          ['dừng lại', '止まります', 'とまります'],
        ],
        [
          ['今朝[けさ]の早[はや]くにあった地震[じしん]のため、安全確認[あんぜんかくにん]で多[おお]くの電車[でんしゃ]が一時[いちじ]止[と]まっています。', 'Chuẩn mẫu thông báo phát thanh nhà ga'],
          ['小[ちい]さな地震[じしん]の影響[えいきょう]で、いくつか路線[ろせん]の運転[うんてん]が見合[みあ]わされています。', 'Cụm thực tế nhà ga Nhật 運転見合わせ'],
        ],
        ['地震', '電車', '止まっています'],
        [
          ['止まっています', 'とまっています', 'Hiện vẫn đang dừng chạy', 'Thể ている của tự động từ 止まる diễn tả hiện trạng vẫn tiếp diễn.'],
          ['安全確認', 'あんぜんかくにん', 'Kiểm tra rà soát an toàn', 'Quy trình bắt buộc của ngành đường sắt Nhật.'],
        ],
        'Nghe loa phát thanh ga khi trễ do kẹt kỹ thuật: hãy chú ý chữ 運転見合わせ (tạm ngừng chạy) và 遅延 (trễ chuyến).',
      ),
      itemWithDiff(
        10,
        3,
        'Trước khi xuống xe buýt, bạn nhớ ấn nút chuông báo dừng trước nhé.',
        'Hướng dẫn đi xe buýt ở Nhật',
        '降りる 前に、〜を 押します',
        [
          ['xuống xe buýt', 'バスを降ります', 'ばすをおります'],
          ['nút bấm', 'ボタン', 'ぼたん'],
        ],
        [
          ['バスを降[お]りる前[まえ]に、降車[こうしゃ]ボタンを忘[わす]れずに押[お]してくださいね。', 'Hướng dẫn thiết thực mọi học viên sang Nhật'],
          ['次[つぎ]のバス停[てい]で降[お]りたいときは、前[まえ]もってボタンを押[お]しておきましょう。', 'Dễ áp dụng ngay'],
        ],
        ['バス', '降りる前に', 'ボタン'],
        [
          ['バスを降りる', 'ばすをおります', 'Xuống khỏi xe buýt', 'CHÚ Ý: Lên xe dùng に (バスに乗る), xuống xe dùng を (バスを降りる)!'],
          ['忘れずに', 'わすれずに', 'Không được quên', '忘れる → 忘れない → 忘れずに (văn gọn hơn 忘れないで).'],
        ],
        'Đừng bao giờ nhầm trợ từ lên xuống phương tiện: 乗る đi に ↔ 降りる đi を!',
      ),
      itemWithDiff(
        11,
        3,
        'Ở Nhật Bản, mọi người thường nhận giấy xác nhận trễ tàu ở ga để nộp lại cho công ty khi tàu bị trễ.',
        'Giới thiệu văn hóa công sở & nhà ga',
        '〜を もらって、提出します',
        [
          ['giấy xác nhận trễ tàu', '遅延証明書', 'ちえんしょうめいしょ'],
          ['nộp', '提出します / 出します', 'ていしゅつします / だします'],
        ],
        [
          ['日本[にほん]では電車[でんしゃ]が遅[おく]れたとき、駅[えき]で遅延証明書[ちえんしょうめいしょ]をもらって会社[かいしゃ]に出[だ]します。', 'Kiến thức văn hóa thực tế cực giá trị'],
          ['通勤電車[つうきんでんしゃ]が遅延[ちえん]したら、証明書[しょうめいしょ]を受け取[うけと]って職場[しょくば]へ提出[ていしゅつ]するのが一般的[いっぱんてき]です。', 'Chuẩn mực chuyên nghiệp'],
        ],
        ['電車', '遅延証明書', '会社'],
        [
          ['遅延証明書', 'ちえんしょうめいしょ', 'Giấy xác nhận trễ tàu', 'Phát miễn phí ngay ở cổng soát vé mỗi khi tàu trễ >= 5 phút!'],
          ['もらって出す', 'もらってだす', 'Xin lấy rồi nộp', 'Mối quan hệ trình tự công việc.'],
        ],
        'Kỹ năng sống tại Nhật: nếu tàu trễ làm bạn muộn làm, nhớ lấy 遅延証明書 (hoặc tải online từ web hãng tàu)!',
      ),
      itemWithDiff(
        12,
        3,
        'Để tránh bị lạc đường khi đi du lịch lần đầu, tôi đã tải sẵn bản đồ ngoại tuyến về điện thoại.',
        'Kinh nghiệm du lịch tự túc',
        '道に 迷わない ように',
        [
          ['lạc đường', '道に迷います', 'みちにまよいます'],
          ['bản đồ', '地図', 'ちず'],
        ],
        [
          ['初[はじ]めての旅行[りょこう]で道[みち]に迷[まよ]わないように、スマホにオフラインの地図[ちず]をダウンロードしておきました。', 'Kết hợp N4 mượt mà: Vないように + Vておく'],
          ['見知[みし]らぬ土地[とち]でも迷[まよ]わないよう、地図[ちず]アプリを事前[じぜん]に入[い]れておきました。', 'Tự nhiên với アプリ'],
        ],
        ['迷わないように', 'スマホ', '地図'],
        [
          ['道に迷わないように', 'みちにまよわないように', 'Để không bị lạc đường', 'Cụm cố định 道に迷う + thể ないように (tránh rủi ro vô tình).'],
          ['ダウンロードしておきました', 'だうんろーどしておきました', 'Đã tải sẵn trước đó rồi', 'Hoàn thành phòng bị.'],
        ],
        'Khi đi du lịch nhớ dùng cụm 道に迷う (lạc đường) chia 迷わないように.',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n4-14-suc-khoe-kham-benh-va-phong-tranh',
    level: 'N4',
    orderIndex: 14,
    difficulty: 2,
    title: 'Bài 14: Khám bệnh, Hiệu thuốc, Dị ứng & Bảo vệ sức khỏe',
    topic: 'Y tế & Sức khỏe đời sống',
    description:
      'Luyện mô tả triệu chứng, dị ứng đồ ăn (アレルギー), xin thuốc theo đơn tại hiệu thuốc (薬局) và dặn dò bác sĩ.',
    targetGrammar: [
      {
        pattern: '〜すぎて / 〜て しまいます',
        meaning: 'Hậu quả do sinh hoạt quá độ',
        usageNote: 'Kết hợp 寝不足, 食べすぎ để mô tả nguyên nhân mắc bệnh.',
      },
      {
        pattern: '〜ないで ください / 〜ほうが いい',
        meaning: 'Lưu ý bác sĩ dặn kiêng cữ',
        usageNote: 'Gồm phân biệt thuốc uống trước/sau bữa ăn (食前・食後).',
      },
    ],
    coreVocab: [
      { word: 'アレルギー', reading: 'あれるぎー', meaning: 'Dị ứng' },
      { word: '熱', reading: 'ねつ', meaning: 'Sốt' },
      { word: '薬局', reading: 'やっきょく', meaning: 'Hiệu thuốc' },
      { word: 'ビタミン', reading: 'びたみん', meaning: 'Vitamin' },
      { word: '症状', reading: 'しょうじょう', meaning: 'Triệu chứng' },
      { word: '食後', reading: 'しょくご', meaning: 'Sau bữa ăn' },
      { word: 'インフルエンザ', reading: 'いんふるえんざ', meaning: 'Cúm mùa' },
      { word: 'マスク', reading: 'ますく', meaning: 'Khẩu trang' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Xin bác sĩ lưu ý giúp, tôi bị dị ứng tôm và cua ạ.',
        'Khai báo y tế / Gọi món ăn',
        '〜の アレルギーが あります',
        [
          ['dị ứng', 'アレルギー', 'あれるぎー'],
          ['tôm và cua', 'えびとかに', 'えびとかに'],
        ],
        [
          ['すみませんが、わたしはえびとかにのアレルギーがあります。', 'Khai báo ngắn gọn chính xác'],
          ['えび・かににアレルギーがあるので、気[き]をつけていただきたいです。', 'Dùng ở nhà hàng hay bệnh viện đều chuẩn'],
        ],
        ['アレルギー', 'あります'],
        [
          ['アレルギーがある', 'あれるぎーがある', 'Bị dị ứng món gì', 'Cực kỳ quan trọng cho an toàn sức khỏe khi ăn ngoài!'],
          ['えびとかに', 'えびとかに', 'Tôm và cua', 'Hải sản hay dùng viết Kana đơn giản.'],
        ],
        'Nếu có dị ứng món nào, luôn ghi sẵn mẫu này: [Tên đồ ăn] のアレルギーがあります.',
      ),
      itemWithDiff(
        2,
        1,
        'Bởi vì trong lớp có nhiều bạn bị cảm cúm mùa nên tôi luôn đeo khẩu trang mỗi ngày.',
        'Phòng bệnh mùa đông',
        'マスクを します / つけます',
        [
          ['cúm mùa', 'インフルエンザ', 'いんふるえんざ'],
          ['khẩu trang', 'マスク', 'ますく'],
        ],
        [
          ['クラスでインフルエンザがはやっているので、毎日[まいにち]マスクをつけています。', 'Đang đeo khẩu trang phòng bệnh: つけています'],
          ['学校[がっこう]でインフルエンザになった人[ひと]が多[おお]いため、いつもマスクをしています。', 'Dễ nhớ với マスクをする'],
        ],
        ['クラス', 'インフルエンザ', 'マスク'],
        [
          ['インフルエンザ', 'いんふるえんざ', 'Bệnh cúm mùa nặng', 'Phân biệt cảm thường (風邪) với cúm dịch (インフルエンザ).'],
          ['マスクをする / つける', 'ますくをする', 'Đeo khẩu trang', 'Gõ masuku → マスク.'],
        ],
        'Khi nhắc phòng bệnh dịch, động từ "lây lan thịnh hành" là はやっています.',
      ),
      itemWithDiff(
        3,
        1,
        'Loại thuốc này bạn hãy uống với nước ấm sau khi ăn cơm xong ba mươi phút nhé.',
        'Nghe dược sĩ hướng dẫn uống thuốc',
        '〜た 後で、飲んでください',
        [
          ['dược sĩ', '薬剤師', 'やくざいし'],
          ['nước ấm', 'ぬるま湯 / お湯', 'ぬるまゆ / おゆ'],
        ],
        [
          ['この薬[くすり]は食後[しょくご]三十分[さんじゅっぷん]ぐらいに、温[あたた]かいお湯[ゆ]といっしょに飲[の]んでください。', 'Lời dặn dược sĩ tại 薬局'],
          ['ご飯[はん]を食[た]べたあと三十分[さんじゅっぷん]以内[いない]に、お湯[ゆ]で飲[の]んでくださいね。', 'Khẩu ngữ dễ nhớ'],
        ],
        ['薬', 'お湯', '飲んで'],
        [
          ['食後', 'しょくご', 'Sau bữa ăn', 'Nhãn thuốc Nhật hay ghi: 食前 (trước ăn), 食後 (sau ăn), 就寝前 (trước ngủ).'],
          ['お湯', 'おゆ', 'Nước nóng/ấm', 'Không gọi 水 (nước lạnh); nước đun ấm là お湯 (おゆ)!'],
        ],
        'Đi khám ở Nhật xong sẽ cầm đơn thuốc (処方箋) qua hiệu thuốc ngoài bệnh viện (薬局) lấy thuốc.',
      ),
      itemWithDiff(
        4,
        1,
        'Tôi bị đau bụng từ sáng sớm đến giờ, hình như hôm qua tôi ăn đồ lạnh quá nhiều rồi.',
        'Kể triệu chứng cho bác sĩ',
        '〜から 痛くて、〜すぎた みたいです',
        [
          ['đau bụng', 'お腹が痛い', 'おなかがいたい'],
          ['ăn quá nhiều', '食べすぎました', 'たべすぎました'],
        ],
        [
          ['今朝[けさ]からお腹[なか]が痛[いた]いんです。きのう冷[つめ]たいものを食[た]べすぎたみたいです。', 'Chuẩn mẫu kể bệnh với んです + みたいです'],
          ['朝早[あさはや]くからずっと腹痛[ふくつう]があって、たぶん冷[つめ]たいものを食[た]べすぎました。', 'Tự nhiên sát thực tế'],
        ],
        ['お腹', '痛い', '食べすぎ'],
        [
          ['痛いんです', 'いたいんです', 'Em bị đau bụng ạ', 'Kể triệu chứng bệnh cho bác sĩ cực hay đệm đuôi んです (cần bác sĩ giúp/nghe).'],
          ['冷たいもの', 'つめたいもの', 'Đồ ăn/uống lạnh', 'Đồ mát nhiệt độ thấp nói 冷たい (nước lạnh, kem).'],
        ],
        'Khi đi khám bệnh kể triệu chứng luôn dùng んです để ngữ điệu tự nhiên như xin tư vấn.',
      ),
      itemWithDiff(
        5,
        2,
        'Khi đi khám bệnh ở Nhật, bạn nhất định phải mang theo thẻ bảo hiểm y tế và thẻ lưu trú.',
        'Hướng dẫn giấy tờ đi viện',
        '〜を 持って行かなければ なりません',
        [
          ['thẻ bảo hiểm', '保険証', 'ほけんしょう'],
          ['thẻ lưu trú', '在留カード', 'ざいりゅうかーど'],
        ],
        [
          ['日本[にほん]で病院[びょういん]へ行[い]くとき、かならず保険証[ほけんしょう]と在留[ざいりゅう]カードを持[も]って行[い]かなければなりません。', 'Kiến thức pháp lý sống ở Nhật'],
          ['日本[にほん]のクリニックにかかる際[さい]は、健康保険証[けんこうほけんしょう]と在留[ざいりゅう]カードをお忘[わす]れなく。', 'Cụm thực tế tại phòng khám'],
        ],
        ['病院', '保険証', '在留カード'],
        [
          ['保険証', 'ほけんしょう', 'Thẻ bảo hiểm y tế', 'Có 保険証 tại Nhật bạn chỉ cần trả 30% viện phí!'],
          ['在留カード', 'ざいりゅうかーど', 'Thẻ ngoại kiều cư trú', 'Thẻ định danh công dân nước ngoài sống >= 3 tháng tại Nhật.'],
        ],
        'Lưu ý thực tế ở Nhật: phòng khám nhỏ địa phương thường gọi là クリニック hoặc 病院.',
      ),
      itemWithDiff(
        6,
        2,
        'Nhân viên hiệu thuốc dặn tôi rằng sau khi uống thuốc cảm thì không nên lái xe ô tô.',
        'Truyền đạt lời dặn bác sĩ/dược sĩ',
        '〜ないで くださいと 言われました',
        [
          ['thuốc cảm', '風邪薬', 'かぜぐすり'],
          ['lái xe', '運転', 'うんてん'],
        ],
        [
          ['薬局[やっきょく]の人[ひと]に、この風邪薬[かぜぐすり]を飲[の]んだ後[あと]は車[くるま]を運転[うんてん]しないほうがいいと言[い]われました。', 'Kể lại lời khuyên bằng bị động 言われました'],
          ['薬剤師[やくざいし]さんから、飲[の]んでから車[くるま]の運転[うんてん]はしないでくださいと注意[ちゅうい]されました。', 'Rất sát ngữ cảnh thực tế'],
        ],
        ['薬局', '運転', '言われました'],
        [
          ['風邪薬', 'かぜぐすり', 'Thuốc cảm cúm', '薬 (くすり) khi ghép sau danh từ hay biến âm thành ぐすり!'],
          ['言われました', 'いわれました', 'Được dặn rằng...', 'Chủ thể kể lại lời bác sĩ/dược sĩ khuyên mình.'],
        ],
        'Biến âm ghép từ với 薬: 風邪 + 薬 = 風邪薬 (かぜぐすり), 飲み + 薬 = 飲み薬 (thuốc uống).',
      ),
      itemWithDiff(
        7,
        2,
        'Vì công việc phải nhìn màn hình máy tính suốt cả ngày nên mắt tôi mỏi quá trời.',
        'Tâm sự dân văn phòng',
        '〜ばかり 見て います',
        [
          ['mỏi mắt', '目が疲れます', 'めがつかれます'],
          ['cả ngày', '一日中', 'いちにちじゅう'],
        ],
        [
          ['仕事[しごと]で一日中[いちにちじゅう]パソコンの画面[がめん]ばかり見[み]ているので、目[め]がとても疲[つか]れます。', 'Cấu trúc Vてばかり / Nばかり (toàn làm mỗi việc gì)'],
          ['デスクワークで長時間[ちょうじかん]モニターを見続[みつづ]けているせいで、目[め]が痛[いた]くなってきました。', 'Sát thực tế văn phòng'],
        ],
        ['一日中', 'パソコン', '疲れます'],
        [
          ['画面ばかり見て', 'がめんばかりみて', 'Chỉ toàn nhìn màn hình', 'Danh từ + ばかり diễn tả sự lặp đi lặp lại quá nhiều 1 thứ.'],
          ['目が疲れます', 'めがつかれます', 'Mỏi mắt', 'Động từ 疲れる mô tả từng bộ phận cũng được.'],
        ],
        'Mẫu phàn nàn thói quen thiên lệch: [N] ばかり + Vている (甘いものばかり食べている = toàn ăn đồ ngọt!).',
      ),
      itemWithDiff(
        8,
        2,
        'Bổ sung đủ vitamin từ trái cây tươi sẽ giúp cơ thể không dễ bị cảm lạnh vào mùa đông.',
        'Mẹo tăng đề kháng',
        '〜と 風邪を ひきにくくなります',
        [
          ['vitamin', 'ビタミン', 'びたみん'],
          ['trái cây', '果物 / フルーツ', 'くだもの / ふるーつ'],
        ],
        [
          ['新鮮[しんせん]な果物[くだもの]からビタミンをよくとると、冬[ふゆ]でも風邪[かぜ]をひきにくくなりますよ。', 'Sử dụng とると + にくくなります'],
          ['毎日[まいにち]フルーツでビタミンCを補給[ほきゅう]すれば、風邪[かぜ]に負[ま]けない体[からだ]になります。', 'Giàu sức gợi'],
        ],
        ['ビタミン', '風邪', 'ひきにくく'],
        [
          ['ひきにくくなります', 'ひきにくくなります', 'Trở nên khó bị cảm', '引きます bỏ ます + にくい (khó mắc bệnh) → く + なります.'],
          ['ビタミンをとる', 'びたみんをとる', 'Bổ sung hấp thụ vitamin', 'Dùng động từ とる (lấy/hấp thụ dưỡng chất).'],
        ],
        'Thuộc cặp rất hay trong bài đọc sức khỏe: 病気になる/風邪をひきにくい (khó ốm) vs 疲れやすい (dễ mệt).',
      ),
      itemWithDiff(
        9,
        3,
        'Nếu cơn sốt ba mươi tám độ rưỡi này đến ngày mai vẫn không hạ xuống thì tôi phải đi bệnh viện.',
        'Theo dõi cơn sốt tại nhà',
        '〜ても 下がらなかったら 〜',
        [
          ['ba mươi tám độ rưỡi', '三十八度半', 'さんじゅうはちどはん'],
          ['hạ sốt', '熱が下がります', 'ねつがさがります'],
        ],
        [
          ['三十八度[さんじゅうはちど]五分[ごぶ]の熱[ねつ]が、あしたになっても下[さ]がらなかったら病院[びょういん]へ行[い]かなければなりません。', 'Cách đọc nhiệt độ 38.5 chuẩn Nhật = 38度5分!'],
          ['高熱[こうねつ]があしたまで続[つづ]くようなら、すぐに内科[ないか]へ診[み]てもらいに行[い]きます。', 'Chính xác chọn khoa 内科 (khoa nội)'],
        ],
        ['熱', '下がらなかったら', '病院'],
        [
          ['38.5度', 'さんじゅうはちどごぶ', 'Đọc độ sốt thân nhiệt Nhật', 'Phần thập phân độ sốt ở Nhật đọc là 分 (ぶ): 38度5分 (ごぶ) hay 38.5 (てんご).'],
          ['熱が下がる', 'ねつがさがる', 'Hạ sốt', 'Lên cơn sốt là 熱が出る / 上がる; hạ xuống là 下がる!'],
        ],
        'Độ C thân nhiệt ở Nhật nói [Số] 度 (ど), phần lẻ sau dấu phẩy nói [Số] 分 (ぶ).',
      ),
      itemWithDiff(
        10,
        3,
        'Bác sĩ bảo tình trạng của tôi không nghiêm trọng lắm đâu, chỉ cần ngủ nghỉ vài ngày là khỏi thôi.',
        'Kể lại chẩn đoán trấn an',
        '〜ば 治ると 言われました',
        [
          ['không nghiêm trọng', '大したことはない', 'たいしたことはない'],
          ['khỏi bệnh', '治ります', 'なおります'],
        ],
        [
          ['先生[せんせい]に大[たい]したことはないから、二三日[にさんにち]ゆっくり休[やす]めば治[なお]ると言[い]われました。', 'Trích dẫn nhẹ nhàng qua bị động'],
          ['お医者[いしゃ]さんは「心配[しんぱい]いりません、よく眠[ねむ]ればすぐ元気[げんき]になりますよ」とおっしゃいました。', 'Dùng tôn kính trực tiếp của thầy thuốc'],
        ],
        ['休めば', '治る', '言われました'],
        [
          ['治ります', 'なおります', 'Khỏi bệnh / hồi phục', 'Chữ Hán 治 (khỏi bệnh); sửa đồ dùng chữ 直! Đọc giống nhau (なおる)!'],
          ['大したことはない', 'たいしたことはない', 'Không có gì nặng/đáng ngại', 'Cụm từ trấn an cực thông dụng.'],
        ],
        'Phân biệt chữ Hán cùng âm なおす/なおる: 治す (chữa khỏi bệnh), 直す (sửa máy/sửa bài).',
      ),
      itemWithDiff(
        11,
        3,
        'Nghe nói dạo này có nhiều người trẻ hay bị mất ngủ vì sử dụng điện thoại ngay trước khi ngủ.',
        'Hiện tượng xã hội hiện đại',
        '〜すぎて / 〜ので 眠れない',
        [
          ['mất ngủ', '眠れません', 'ねむれません'],
          ['người trẻ', '若い人', 'わかいひと'],
        ],
        [
          ['最近[さいきん]、寝[ね]る直前[ちょくぜん]までスマホを見[み]ていて、夜[よる]よく眠[ねむ]れない若[わか]い人[ひと]が多[おお]いそうです。', 'Khả năng ngủ 眠れる → 眠れない + そうです'],
          ['ベッドでスマホを触[さわ]りすぎるせいで、睡眠不足[すいみんぶそく]になる若者[わかもの]が増[ふ]えていると聞[き]きました。', 'Sát xu hướng thực tế'],
        ],
        ['スマホ', '眠れない', 'そうです'],
        [
          ['眠れない', 'ねむれない', 'Không ngủ được (trằn trọc)', '寝ます (nhằm đi nằm) khác 眠ります (chìm vào giấc ngủ → 眠れません)!'],
          ['直前まで', 'ちょくぜんまで', 'Cho tới sát ngay trước lúc', 'Nhấn thời điểm cận kề.'],
        ],
        'Phân biệt tinh tế: 寝ます (lên giường đi ngủ) vs 眠ります (ngủ say giấc → 眠れない = mất ngủ).',
      ),
      itemWithDiff(
        12,
        3,
        'Dù công việc cuối năm bận rộn thế nào đi nữa, hãy cố gắng duy trì thói quen khám sức khỏe mỗi năm một lần.',
        'Lời khuyên cuối năm',
        'どんなに 〜ても 〜ことに してください',
        [
          ['khám sức khỏe', '健康診断', 'けんこうしんだん'],
          ['mỗi năm một lần', '一年に一回', 'いちねんにいっかい'],
        ],
        [
          ['年末[ねんまつ]の仕事[しごと]がどんなに忙[いそが]しくても、一年[いちねん]に一回[いっかい]はかならず健康診断[けんこうしんだん]を受[う]けるようにしてください。', 'Lời dặn chu đáo bằng ようにしてください'],
          ['どんなに忙[いそが]しい年[とし]でも、年[ねん]に一度[いちど]の健康[けんこう]チェックは忘[わす]れないようにしましょうね。', 'Kết hợp Katakana nhẹ nhàng'],
        ],
        ['忙しくても', '一年に一回', '健康診断'],
        [
          ['健康診断を受ける', 'けんこうしんだんをうける', 'Đi kiểm tra sức khỏe định kỳ', 'Thường các công ty Nhật tổ chức khám mỗi năm một lần cho toàn nhân viên!'],
          ['〜ようにしてください', '〜ようにしてください', 'Hãy cố gắng giữ việc gì', 'Khuyên làm thành thói quen tích cực.'],
        ],
        'Khám kiểm tra: 試験を受ける (thi), 面接を受ける (phỏng vấn), 健康診断を受ける (khám sức khỏe) đều dùng động từ 受ける!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n4-15-van-hoa-nhat-va-nhung-dieu-can-tranh',
    level: 'N4',
    orderIndex: 15,
    difficulty: 2,
    title: 'Bài 15: Phong tục Nhật Bản, Quà cáp & Quy tắc ứng xử (Tổng hợp N4)',
    topic: 'Văn hóa Nhật & Ứng xử thông minh',
    description:
      'Tổng hợp trọng tâm N4 (〜ば・〜たら・敬語・ように・まま) vào các tình huống văn hóa thực tế khi thăm nhà người Nhật, đền chùa và bàn ăn.',
    targetGrammar: [
      {
        pattern: '〜と いわれています / 〜そうです',
        meaning: 'Nghe nói / Người ta nói rằng về phong tục',
        usageNote: 'Giới thiệu nét văn hóa khách quan không thiên vị.',
      },
      {
        pattern: '〜た まま / 〜ないで',
        meaning: 'Giữ nguyên tình trạng / Không làm hành động A mà làm B',
        usageNote: 'Chỉ ra những điều cấm kỵ khi đi vào nhà hoặc ngồi bàn ăn Nhật.',
      },
    ],
    coreVocab: [
      { word: '玄関', reading: 'げんかん', meaning: 'Hiên cửa vào nhà' },
      { word: 'スリッパ', reading: 'すりっぱ', meaning: 'Dép đi trong nhà' },
      { word: 'マナー', reading: 'まなー', meaning: 'Phép lịch sự' },
      { word: 'お邪魔します', reading: 'おじゃまします', meaning: 'Xin phép làm phiền (khi vào nhà)' },
      { word: 'いただきます', reading: 'いただきます', meaning: 'Xin mời ăn (trước bữa)' },
      { word: 'お守り', reading: 'おまもり', meaning: 'Bùa hộ mệnh' },
      { word: '伝統', reading: 'でんとう', meaning: 'Truyền thống' },
      { word: '乾杯', reading: 'かんぱい', meaning: 'Cạn ly / Chúc mừng' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Khi bước vào nhà của người Nhật, phải cởi giày ở hiên cửa và đi dép trong nhà vào.',
        'Văn hóa thăm nhà Nhật',
        '〜を 脱いで、〜を はきます',
        [
          ['hiên cửa', '玄関', 'げんかん'],
          ['dép trong nhà', 'スリッパ', 'すりっぱ'],
        ],
        [
          ['日本人[にほんじん]の家[いえ]に入[はい]るときは、玄関[げんかん]で靴[くつ]を脱[ぬ]いで、スリッパをはかなければなりません。', 'Đủ trình tự cởi giày và xỏ dép'],
          ['お宅[たく]にお邪魔[じゃま]する際[さい]は、玄関[げんかん]で靴[くつ]を脱[ぬ]いでスリッパに履[は]き替[か]えます。', 'Dùng với お邪魔 và 履き替える'],
        ],
        ['玄関', '靴', 'スリッパ'],
        [
          ['スリッパをはく', 'すりっぱをはく', 'Xỏ dép trong nhà', 'Giày/dép/quần/tất luôn đi với động từ はく!'],
          ['脱いで', 'ぬいで', 'Cởi ra', '脱ぐ (ぬぐ) chia thể て là 脱いで (có biến âm đục い!).'],
        ],
        'Ghi nhớ quy tắc vào nhà Nhật: ở 玄関 (bậc thềm thấp) luôn quay mũi giày hướng ra cửa sau khi cởi!',
      ),
      itemWithDiff(
        2,
        1,
        'Vừa bước qua cửa nhà người ta, hãy nói lịch sự câu "Xin phép làm phiền anh/chị ạ."',
        'Lời chào lúc vào nhà',
        '〜と 言います',
        [['xin làm phiền', 'お邪魔します', 'おじゃまします']],
        [
          ['人[ひと]の家[いえ]に入[はい]るときは、「お邪魔[じゃま]します」と言[い]います。', 'Câu giao tiếp bắt buộc tại Nhật'],
          ['相手[あいて]の部屋[へや]に上[あ]がる際[さい]、「失礼[しつれい]します」「お邪魔[じゃま]します」と挨拶[あいさつ]しましょう。', 'Lịch thiệp hơn nữa'],
        ],
        ['家', 'お邪魔します'],
        [
          ['お邪魔します', 'おじゃまします', 'Tôi xin phép làm phiền nhé', 'Lúc đi về thì nói お邪魔しました (quá khứ)!'],
          ['と言います', 'といいます', 'Nói rằng...', 'Trích dẫn nguyên câu thoại dùng ngoặc 「...」 + と.'],
        ],
        'Đi thăm nhà/phòng: lúc vào = お邪魔します, lúc về = お邪魔しました.',
      ),
      itemWithDiff(
        3,
        1,
        'Không được đi giày dính bùn đất bước thẳng vào trong chiếu tatami đâu nhé.',
        'Cảnh báo tránh phạm kiêng kỵ nhà Nhật',
        '〜た まま 〜てはいけません',
        [
          ['chiếu tatami', '畳', 'たたみ'],
          ['đi nguyên giày', '靴をはいたまま', 'くつをはいたまま'],
        ],
        [
          ['靴[くつ]をはいたまま、畳[たたみ]の部屋[へや]に入[はい]ってはいけません。', 'Ứng dụng chuẩn mẫu Vたまま'],
          ['外[そと]の靴[くつ]のままで畳[たたみ]の上[うえ]に上[あ]がらないでくださいね。', 'Khuyên nhẹ cho khách lần đầu tới Nhật'],
        ],
        ['靴', 'はいたまま', '畳'],
        [
          ['はいたまま', 'はいたまま', 'Cứ mang nguyên như thế', 'Để nguyên trạng thái không đổi trong lúc làm V2 dùng Vたまま.'],
          ['畳', 'たたみ', 'Chiếu cói tatami', 'Phòng kiểu Nhật gọi là 和室 (わしつ).'],
        ],
        'Cấu trúc giữ nguyên tình trạng: Vたまま (giày còn đi nguyên, đèn còn bật nguyên, ngủ gật khi TV đang mở).',
      ),
      itemWithDiff(
        4,
        1,
        'Ở bàn ăn Nhật Bản, không được cắm thẳng đôi đũa vào bát cơm đâu đấy.',
        'Quy tắc trên bàn ăn',
        '〜を 立てては いけません',
        [
          ['đũa', '箸 / お箸', 'はし / おはし'],
          ['bát cơm', 'ご飯茶碗', 'ごはんちゃわん'],
        ],
        [
          ['日本[にほん]の食事[しょくじ]では、ご飯[はん]の上[うえ]にお箸[はし]を立[た]ててはいけません。', 'Cấm kỵ văn hóa cực lớn trên bàn ăn Nhật'],
          ['ご飯[はん]に箸[はし]を突[つ]き刺[さ]すのはとても悪[わる]いマナーとされています。', 'Giải thích trang trọng'],
        ],
        ['ご飯', '箸', 'いけません'],
        [
          ['お箸を立てる', 'おはしをたてる', 'Cắm đũa thẳng đứng', 'Hành động này chỉ dùng trong nghi lễ cúng người mất (仏壇), tuyệt đối kỵ trên bàn cơm!'],
          ['マナー', 'まなー', 'Phép lịch sự văn hóa', 'Gõ mana- → マナー.'],
        ],
        'Hai điều đại kỵ với đũa Nhật: 立て箸 (cắm đũa vào cơm) và 渡し箸 (chuyền thức ăn từ đũa sang đũa)!',
      ),
      itemWithDiff(
        5,
        2,
        'Nếu đến chùa đầu năm mới, nhiều người thường mua bùa may mắn và rút một lá quẻ đầu xuân.',
        'Trải nghiệm năm mới Nhật Bản',
        'お寺や 神社に 行ったら 〜',
        [
          ['bùa may mắn', 'お守り', 'おまもり'],
          ['quẻ đầu xuân', 'おみくじ', 'おみくじ'],
        ],
        [
          ['お正月[しょうがつ]に神社[じんじゃ]へお参[まい]りに行[い]ったら、お守[まも]りを買[か]ったりおみくじを引[ひ]いたりします。', 'Hoạt động sơ đi lễ đầu năm 初詣'],
          ['新年[しんねん]に神社[じんじゃ]を訪[おとず]れると、みんなおみくじを引[ひ]いて運勢[うんせい]を見[み]ます。', 'Tự nhiên giàu hình ảnh'],
        ],
        ['神社', 'お守り', 'おみくじ'],
        [
          ['おみくじを引く', 'おみくじをひく', 'Rút lá quẻ', 'Động từ rút thẻ, rút quẻ, kéo đàn là 引く (ひく)!'],
          ['お守り', 'おまもり', 'Bùa bình an/học giỏi', 'Treo cặp đi học hoặc bỏ ví.'],
        ],
        'Cặp văn hóa chùa/đền Nhật: đi đền Thần đạo = 神社 (có cổng Torii đỏ), đi chùa Phật giáo = お寺.',
      ),
      itemWithDiff(
        6,
        2,
        'Dù là lúc uống rượu hay ăn cơm, trước khi cụng ly mọi người đều cùng hô to "Chúc mừng/Cạn ly!".',
        'Văn hóa tiệc tùng Nhật Bản',
        '〜前に、みんなで 〜と 言います',
        [
          ['cạn ly', '乾杯', 'かんぱい'],
          ['nhân viên mới', 'みんな', 'みんな'],
        ],
        [
          ['パーティーで飲[の]み物[もの]を飲[の]む前[まえ]に、みんなでいっしょに「乾杯[かんぱい]！」と言[い]います。', 'Thói quen nhập tiệc trước khi uống ngụm đầu'],
          ['全員[ぜんいん]のグラスにビールが注[そそ]がれたら、一斉[いっせい]に「乾杯[かんぱい]」をするのがルールです。', 'Quy tắc công sở Nhật Bản'],
        ],
        ['パーティー', '乾杯'],
        [
          ['乾杯', 'かんぱい', 'Chúc sức khỏe / Cạn ly (Kanpai)', 'Ở Nhật không tự uống trước khi sếp/nhóm hô 乾杯!'],
          ['グラス', 'ぐらす', 'Ly thủy tinh uống bia/rượu', 'Từ mượn đồ uống văn phòng.'],
        ],
        'Ở Nhật tiệc công ty gọi là 飲み会 (のみかい); người mới vào ngồi gần lối ra để dễ hỗ trợ phục vụ.',
      ),
      itemWithDiff(
        7,
        2,
        'Khi ngồi trong bồn tắm nước nóng suối khoáng onsen, tuyệt đối không được ngâm khăn tắm xuống nước nhé.',
        'Quy định tắm suối nước nóng',
        'タオルを 湯船に 入れては いけません',
        [
          ['khăn tắm', 'タオル', 'たおる'],
          ['bồn ngâm nước nóng', 'お湯 / 湯船', 'おゆ / ゆぶね'],
        ],
        [
          ['温泉[おんせん]に入[はい]るときは、タオルをお湯[ゆ]の中[なか]に入[い]れてはいけませんよ。', 'Quy tắc bất di bất dịch khi đi Onsen'],
          ['お湯[ゆ]にタオルをつけるとマナー違反[いはん]になりますから、頭[あたま]の上[うえ]などに置[お]いてくださいね。', 'Khuyên chỗ để khăn đúng chuẩn Nhật'],
        ],
        ['温泉', 'タオル', 'いけません'],
        [
          ['タオル', 'たおる', 'Khăn mặt nhỏ', 'Khi ngâm nước, mọi người hay gập gọn タオル đặt lên đỉnh đầu hoặc trên thành đá!'],
          ['入れてはいけません', 'いれてはいけません', 'Không được nhúng/bỏ vào', 'Bắt buộc tuân thủ giữ nước chung sạch sẽ.'],
        ],
        'Quy tắc Onsen 2 bước: 1. Tắm rửa sạch bằng xà phòng trước khi bước xuống bồn; 2. Tuyệt đối không nhúng タオル vào bồn chung!',
      ),
      itemWithDiff(
        8,
        2,
        'Nghe nói ở Nhật không có thói quen đưa tiền bo cho nhân viên phục vụ nhà hàng hay tài xế taxi.',
        'Giới thiệu thói quen tiền tip tại Nhật',
        'チップを 渡す 習慣は ありません',
        [
          ['tiền bo/tip', 'チップ', 'ちっぷ'],
          ['tài xế', '運転手', 'うんてんしゅ'],
        ],
        [
          ['日本[にほん]のレストランやタクシーでは、スタッフにチップを渡[わた]す習慣[しゅうかん]はないそうです。', 'Kiến thức du lịch thực tế'],
          ['日本[にほん]にはチップという習慣[しゅうかん]がないので、お金[かね]を余分[よぶん]に払[はら]う必要[ひつよう]はありません。', 'Giải thích rõ cho du khách'],
        ],
        ['レストラン', 'タクシー', 'チップ'],
        [
          ['チップ', 'ちっぷ', 'Tiền tip / tiền boa', 'Ở Nhật nếu bạn để quên tiền lẻ trên bàn, phục vụ sẽ chạy theo trả lại bạn đấy!'],
          ['習慣はない', 'しゅうかんはない', 'Không có tập quán này', 'Danh từ 習慣 + はありません.'],
        ],
        'Thái độ phục vụ chu đáo ở Nhật được gọi là おもてなし (lòng hiếu khách tận tâm không đòi tiền boa).',
      ),
      itemWithDiff(
        9,
        3,
        'Nếu được mời đến bữa tiệc ăn tối tại nhà bạn người Nhật, bạn nên đem theo một chút bánh kẹo làm quà.',
        'Ứng xử tinh tế khi đi ăn nhờ',
        '招待されたら、〜を 持って行ったほうが いいです',
        [
          ['được mời', '招待されます', 'しょうたいされます'],
          ['bánh kẹo quà', 'お菓子', 'おかし'],
        ],
        [
          ['日本[にほん]の友達[ともだち]の家[いえ]の夕食[ゆうしょく]に招待[しょうたい]されたら、ちょっとお菓子[かし]などを持[も]って行[い]ったほうがいいですよ。', 'Ghép bị động + điều kiện + khuyên'],
          ['お宅[たく]に招[まね]かれた際[さい]は、手土産[てみやげ]にケーキやフルーツを持参[じさん]するのが親切[しんせつ]です。', 'Cụm từ lịch sự 手土産 (quà cầm tay đi thăm)'],
        ],
        ['招待されたら', 'お菓子', '持って行ったほうがいい'],
        [
          ['招待されたら', 'しょうたいされたら', 'Nếu được mời tới', 'Bị động 招待される chia điều kiện たら.'],
          ['手土産', 'てみやげ', 'Quà mang biếu khi ghé chơi', 'Khác một chút với お土産 (quà đặc sản du lịch).'],
        ],
        'Khi đi thăm nhà nhau ở Nhật, đem theo túi bánh/hoa quả nhỏ gọi là 手土産 (てみやげ).',
      ),
      itemWithDiff(
        10,
        3,
        'Vì ở Nhật có bốn mùa thay đổi rõ rệt nên mỗi mùa đều có lễ hội truyền thống và món ăn đặc trưng.',
        'Giới thiệu nét đẹp bốn mùa Nhật Bản',
        '季節ごとに 〜が あります',
        [
          ['bốn mùa', '四季', 'しき'],
          ['lễ hội truyền thống', '伝統的なお祭り', 'でんとうてきなおまつり'],
        ],
        [
          ['日本[にほん]には四季[しき]がはっきりあるので、季節[きせつ]ごとに伝統的[でんとうてき]なお祭[まつ]りや旬[しゅん]の料理[りょうり]があります。', 'Sắc thái câu chuẩn N4-N3'],
          ['日本[にほん]は春夏秋冬[しゅんかしゅうとう]の変化[へんか]が豊[ゆた]かで、その季節[きせつ]ならではの行事[ぎょうじ]が楽[たの]しめます。', 'Văn phong du lịch chuyên nghiệp'],
        ],
        ['四季', '伝統的', 'お祭り'],
        [
          ['伝統的', 'でんとうてき', 'Mang tính truyền thống', 'Tính từ な gắn đuôi 〜的 (てき) biến danh từ thành tính từ trạng thái!'],
          ['四季', 'しき', 'Tứ quý (4 mùa Xuân-Hạ-Thu-Đông)', 'Đồ ăn đúng mùa gọi là 旬の食べ物 (しゅんのたべもの).'],
        ],
        'Hậu tố tính từ hóa 〜的 (てき) siêu hữu ích: 伝統的 (truyền thống), 国際的 (quốc tế), 具体的 (cụ thể).',
      ),
      itemWithDiff(
        11,
        3,
        'Khi gặp người lần đầu trong kinh doanh, người Nhật thường trao danh thiếp cẩn thận bằng cả hai tay.',
        'Nghi thức trao danh thiếp công sở',
        '名刺を 両手で 交換します',
        [
          ['danh thiếp', '名刺', 'めいし'],
          ['bằng cả hai tay', '両手で', 'りょうてで'],
        ],
        [
          ['ビジネスで初[はじ]めて会[あ]うとき、日本人[にほんじん]は名刺[めいし]を両手[りょうて]でていねいに交換[こうかん]します。', 'Nghi thức kinh doanh tối quan trọng tại Nhật'],
          ['初対面[しょたいめん]の場[ば]では、相手[あいて]の目[め]を見[み]ながら両手[りょうて]で名刺[めいし]を受[う]け取[と]ります。', 'Văn phong doanh nghiệp chuyên sâu'],
        ],
        ['ビジネス', '名刺', '両手で'],
        [
          ['両手で', 'りょうてで', 'Bằng cả hai tay', 'Phương thức dùng tay thực hiện đi với で (片手で bằng 1 tay, 両手で bằng 2 tay).'],
          ['名刺交換', 'めいしこうかん', 'Trao đổi danh thiếp', 'Không bao giờ nhét ngay danh thiếp khách vào túi quần sau mà đặt ngay ngắn lên bàn họp!'],
        ],
        'Bí quyết công sở Nhật (ビジネスマナー): trao và nhận danh thiếp luôn giữ bằng 両手 (cả hai tay), không che chữ trên thẻ.',
      ),
      itemWithDiff(
        12,
        3,
        'Dù có khác biệt về ngôn ngữ và tập quán, nếu chúng ta tôn trọng lẫn nhau thì chắc chắn sẽ trở thành những người bạn tốt.',
        'Thông điệp giao lưu văn hóa kết bài N4',
        '〜が 違っても、〜ば きっと 〜になれます',
        [
          ['khác biệt', '違います', 'ちがいます'],
          ['tôn trọng', '尊敬します / 大切にします', 'そんけいします / たいせつにします'],
        ],
        [
          ['言葉[ことば]や習慣[しゅうかん]が違[ちが]っても、お互[たが]いを大切[たいせつ]にし合[あ]えば、きっと良[よ]い友達[ともだち]になれると思[おも]います。', 'Kết nối mượt nhượng bộ + điều kiện + khả năng'],
          ['文化[ぶんか]が異[こと]なっていても、相手[あいて]を尊重[そんちょう]し合[あ]うことができれば、すばらしい関係[かんけい]が築[きず]けます。', 'Thông điệp nhân văn truyền cảm hứng'],
        ],
        ['言葉', '違っても', '友達'],
        [
          ['違っても', 'ちがっても', 'Dù có khác nhau đi nữa', 'Nhượng bộ giữ tinh thần cởi mở.'],
          ['なれると思います', 'なれるとおもいます', 'Tin rằng sẽ có thể trở thành', 'なる khả năng → なれる + と思います.'],
        ],
        'Gặt hái thành công N4 bằng việc phối hợp linh hoạt nhiều mệnh đề điều kiện & nhượng bộ trong cùng một câu dài!',
      ),
    ],
  },
];
