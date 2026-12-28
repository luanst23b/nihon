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

export const EXTRA_ITEMS_N2_BY_SLUG: Record<string, CompactTransItemInput[]> = {
  'luyen-dich-n2-01-van-phong-va-thong-bao-trang-trong': [
    i3(
      'Nhân dịp khai trương chi nhánh mới tại Hà Nội, công ty chúng tôi xin gửi lời cảm ơn chân thành tới quý khách hàng.',
      'Thông cáo báo chí trang trọng',
      'N に あたり / Vる に あたって',
      [
        ['khai trương', 'オープン / 開店', 'おーぷん / かいてん'],
        ['chi nhánh', '支店', 'してん'],
      ],
      [
        ['ハノイ支店[してん]の新規[しんき]オープンにあたり、日頃[ひごろ]ご愛顧[あいこ]いただいているお客様[きゃくさま]に心[こころ]より感謝[かんしゃ]申[もう]し上[あ]げます。', 'Chuẩn văn thông báo doanh nghiệp Nhật Bản'],
        ['新支店[しんしてん]を開設[かいせつ]するにあたって、皆[みな]さまへ厚[あつ]く御礼[おんれい]申[もう]し上[あ]げます。', 'Văn phong trang trọng với 開設'],
      ],
      ['ハノイ', 'にあたり', '感謝'],
      [
        ['〜にあたり', '〜にあたり', 'Nhân bước ngoặt chuẩn bị khởi đầu việc lớn', 'Đi với danh từ sự kiện hoặc thể từ điển Vる + にあたり (thể nhấn sự kiện trang trọng!).'],
        ['心より感謝申し上げます', 'こころよりかんしゃもうしあげます', 'Xin trân trọng gửi lời cảm ơn từ tận đáy lòng', 'Cụm từ vàng trong bài phát biểu khai mạc Nhật!'],
      ],
      'に際して dùng ngay lúc chuyển giao/thực hiện sự kiện (rời đi/bước vào); にあたり thiên về hướng tích cực chuẩn bị khởi sự trang trọng!',
    ),
    i3(
      'Khi đăng ký tài khoản ngân hàng mới, quý khách vui lòng mang theo giấy tờ xác minh nhân thân.',
      'Hướng dẫn quầy giao dịch',
      '〜に 際して',
      [
        ['tài khoản', '口座', 'こうざ'],
        ['xác minh nhân thân', '本人確認書類', 'ほんにんかくにんしょるい'],
      ],
      [
        ['新規口座[しんきこうざ]の開設[かいせつ]に際[さい]して、本人確認書類[ほんにんかくにんしょるい]を必[かなら]ずお持[も]ちください。', 'Văn phong hành chính chuẩn JLPT N2'],
        ['口座[こうざ]をお作[つく]りになる際[さい]は、身分証明書[みぶんしょうめいしょ]をご持参[じさん]願[ねが]います。', 'Thay thế với 際・ご持参'],
      ],
      ['口座', 'に際して', '本人確認書類'],
      [
        ['〜に際して', '〜にさいして', 'Khi thực hiện thủ tục / vào đúng thời điểm đó', 'Văn viết cực phổ biến tại ngân hàng, bệnh viện, sân bay!'],
        ['ご持参', 'ごじさん', 'Mang theo (tôn trọng hướng khách hàng)', 'Danh từ từ 持参 (mang đến).'],
      ],
      'Cụm cố định ngân hàng Nhật: 口座開設 (mở tài khoản), 本人確認 (xác minh danh tính).',
    ),
    i3(
      'Do hệ thống đang bảo trì định kỳ, dịch vụ tra cứu trực tuyến sẽ tạm ngưng từ một giờ sáng mai.',
      'Thông báo hệ thống bảo trì',
      'N につき (Lý do trên biển báo/thông báo)',
      [
        ['bảo trì', 'メンテナンス', 'めんてなんす'],
        ['tạm ngưng', '休止します', 'きゅうしします'],
      ],
      [
        ['システムメンテナンスにつき、明日午前一時[あしたごぜんいちじ]よりオンライン検索[けんさく]を一時休止[いちじきゅうし]いたします。', 'Cách viết につき ngắn gọn đúng chuẩn màn hình thông báo Nhật!'],
        ['定期点検[ていきてんけん]のため、夜間[やかん]のサービス提供[ていきょう]を停止[ていし]させていただきます。', 'Tăng tính nhún nhường văn bản'],
      ],
      ['メンテナンス', 'につき', '休止'],
      [
        ['Nにつき', 'Nにつき', 'Bởi vì lý do N (chỉ dùng trên biển báo, thông báo ngắn)', 'Nghiêm cấm dùng khi chat nói chuyện đời thường! (Chỉ ghép trực tiếp với danh từ như 工事中につき, 清掃中につき!).'],
        ['一時休止', 'いちじきゅうし', 'Tạm dừng hoạt động ngắn hạn', 'Chú ý 一時 (tạm thời) ≠ いつも.'],
      ],
      'Biển hay gặp khắp nước Nhật: 清掃中につき立入禁止 (Cấm vào do đang dọn vệ sinh), 定休日につき休業 (Nghỉ do ngày nghỉ định kỳ).',
    ),
    i3(
      'Mỗi khi chuyển sang bộ phận mới, ai cũng cần khoảng thời gian đầu để làm quen với quy trình làm việc.',
      'Nhận xét môi trường doanh nghiệp',
      'N に あたって',
      [
        ['bộ phận mới', '新しい部署', 'あたらしいぶしょ'],
        ['quy trình', '業務フロー / 手順', 'ぎょうむふろー / てじゅん'],
      ],
      [
        ['新[あたら]しい部署[ぶしょ]へ異動[いどう]するにあたって、誰[だれ]でも最初[さいしょ]は業務[ぎょうむ]に慣[な]れる時間[じかん]が必要[ひつよう]です。', 'Dùng 異動 (luân chuyển nội bộ) + にあたって chuẩn công ty'],
        ['新[しん]チームへの配属[はいぞく]にあたり、まずルールや手順[てじゅん]を把握[はあく]することが大切[たいせつ]です。', 'Sắc thái quản lý nhân sự'],
      ],
      ['部署', 'にあたって', '慣れる'],
      [
        ['部署へ異動する', 'ぶしょへいどうする', 'Chuyển phòng ban nội bộ công ty', 'Đồng âm với 移動 (di chuyển chỗ) nhưng chữ 異 thể hiện chuyển công tác/chức vụ trong một công ty!'],
        ['把握する', 'はあくする', 'Nắm vững bao quát toàn bộ', 'Động từ rất hay xuất hiện trong bài đọc N2.'],
      ],
      'Phân biệt hai âm いどう: 移動 (di chuyển vị trí địa lý) ↔ 異動 (thuyên chuyển chức vụ, phòng ban nội bộ - 人事異動).',
    ),
    i3(
      'Trước khi tiến hành ký kết hợp đồng chính thức, hai bên đã trao đổi kỹ lưỡng mọi điều khoản bảo mật.',
      'Bản tin hợp tác kinh doanh',
      '〜に 先立って',
      [
        ['ký kết hợp đồng', '契約締結 / 契約', 'けいやくていけつ / けいやく'],
        ['bảo mật', 'セキュリティ / 機密保持', 'せきゅりてぃ / きみつほじ'],
      ],
      [
        ['正式[せいしき]な契約[けいやく]に先立[さきだ]って、双方[そうほう]で情報[じょうほう]セキュリティの条件[じょうけん]を十分[じゅうぶん]に話し合[はなしあ]いました。', 'Trình tự chuẩn bị bước đệm trang trọng bằng に先立って'],
        ['本契約[ほんけいやく]を結[むす]ぶのに先立[さきだ]ち、秘密保持[ひみつほじ]について合意[ごうい]を得[え]ました。', 'Văn phong thương mại cao cấp'],
      ],
      ['契約', '先立って', 'セキュリティ'],
      [
        ['Nに先立って', 'Nにさきだって', 'Ngay trước khi bước vào việc lớn N diễn ra', 'Trang trọng hơn 前に gấp nhiều lần, chỉ dùng cho sự kiện lớn (khai mạc, phát hành, ký kết)!'],
        ['双方', 'そうほう', 'Cả hai bên đối tác', 'Từ ngữ thương thảo.'],
      ],
      'Gặp dấu hiệu mốc sự kiện lớn chuẩn bị nổ ra: 〜に先立ち / 〜に先立って = "Trước thềm sự kiện...".',
    ),
    i3(
      'Nhân viên phục vụ xin cảm ơn quý khách đã luôn tin tưởng và sử dụng sản phẩm của cửa hàng suốt mười năm qua.',
      'Thư tri ân khách hàng',
      'ご愛用 いただき / 申し上げます',
      [
        ['tin dùng', 'ご愛用・ご利用', 'ごあいよう・ごりよう'],
        ['mười năm qua', '十年間', 'じゅうねんかん'],
      ],
      [
        ['十年間[じゅうねんかん]にわたり弊社製品[へいしゃせいひん]をご愛用[あいよう]いただき、誠[まこと]にありがとうございます。', 'Phối hợp にわたり + ご愛用いただき'],
        ['長[なが]きにわたって当店[とうてん]のサービスをご利用[りよう]くださり、厚[あつ]く御礼[おんれい]申[もう]し上[あ]げます。', 'Lịch sự trang trọng chuẩn cửa hàng lớn'],
      ],
      ['十年間', 'わたり', '誠に'],
      [
        ['〜にわたり / にわたって', '〜にわたり', 'Trải dài suốt cả quãng thời gian/phạm vi', 'Thường gặp ở kỷ niệm 10 năm, khu vực rộng lớn.'],
        ['誠に', 'まことに', 'Thực lòng / Vô cùng (trang trọng)', 'Cặp cố định văn dịch vụ: 誠にありがとうございます / 誠に申し訳ございません.'],
      ],
      'Cặp khiêm xưng công ty mình vs khách hàng: Công ty mình = 弊社 / 当社; Khách = 御社 (nói) / 貴社 (viết)!',
    ),
    i3(
      'Nhân sự kiện hội thảo công nghệ lớn sắp tới, ban tổ chức sẽ phát hành vé tham dự ưu đãi đặt sớm.',
      'Quảng bá sự kiện lớn',
      '〜を 記念して / にあたって',
      [
        ['hội thảo công nghệ', 'テクノロジーカンファレンス', 'てくのろじーかんふぁれんす'],
        ['vé đặt sớm', '早期割引チケット', 'そうきわりびきちけっと'],
      ],
      [
        ['今回[こんかい]のテクノロジーカンファレンス開催[かいさい]にあたり、早期割引[そうきわりびき]チケットを販売[はんばい]いたします。', 'Thông cáo phát hành chuẩn sự kiện IT'],
        ['大規模[だいきぼ]なテックイベントの開催[かいさい]に際[さい]し、特別[とくべつ]な先行予約[せんこうよやく]を受[う]け付[つ]けております。', 'Văn phong PR sự kiện'],
      ],
      ['テクノロジー', 'あたり', 'チケット'],
      [
        ['早期割引', 'そうきわりびき', 'Ưu đãi đặt sớm (Early bird)', 'Hay viết tắt gọn trên vé là 早割 (はやわり)!'],
        ['受付けております', 'うけつけております', 'Hiện đang mở cổng tiếp nhận', 'Khiêm nhường ngữ tiếp diễn tự nhiên.'],
      ],
      'Khái niệm đặt vé/đặt hàng sớm tại Nhật: 早割 (はやわり - chiết khấu sớm).',
    ),
    i3(
      'Từ tháng sau trở đi, khu vực tầng hầm đỗ xe sẽ tạm thời đóng cửa sửa chữa nên mong quý khách thông cảm.',
      'Biển thông báo tòa nhà',
      '〜につき、ご理解を お願いいたします',
      [
        ['tầng hầm', '地下駐車場', 'ちかちゅうしゃじょう'],
        ['thông cảm', 'ご理解', 'ごりかい'],
      ],
      [
        ['来月[らいげつ]より地下駐車場[ちかちゅうしゃじょう]は工事中[こうじちゅう]につき閉鎖[へいさ]いたします。何卒[なにとぞ]ご理解[りかい]のほどお願[ねが]いいたします。', 'Chuẩn mực thông báo tòa nhà lớn ở Nhật'],
        ['改修工事[かいしゅうこうじ]に伴[ともな]い、来月[らいげつ]から駐車場[ちゅうしゃじょう]はご利用[りよう]いただけません。ご了承ください。', 'Cụm cửa miệng văn minh Nhật ご了承ください'],
      ],
      ['工事中', 'につき', 'ご理解'],
      [
        ['工事中につき', 'こうじちゅうにつき', 'Do đang thi công công trình', 'Cấu trúc cực kỳ thông dụng trên phố Nhật Bản!'],
        ['何卒ご理解のほど', 'なにとぞごりかいのほど', 'Kính mong quý vị hết sức thông cảm', '何卒 (なにとぞ) dùng trong thỉnh cầu trang trọng.'],
      ],
      'Biểu thức đóng cuối thư/bảng thông báo kinh điển: ご理解とご協力のほどよろしくお願いいたします.',
    ),
  ],

  'luyen-dich-n2-02-bat-buoc-va-tam-ly': [
    i3(
      'Mặc dù rất tiếc nhưng vì chi phí nguyên vật liệu tăng vọt nên chúng tôi buộc lòng phải điều chỉnh giá bán.',
      'Thư thông báo tăng giá gửi đối tác',
      '〜ざるを得ない',
      [
        ['chi phí nguyên liệu', '原材料費', 'げんざいりょうひ'],
        ['điều chỉnh giá', '価格を改定する', 'かかくをかいていする'],
      ],
      [
        ['原材料費[げんざいりょうひ]の高騰[こうとう]により、心苦[こころぐる]しいのですが価格[かかく]を改定[かいてい]せざるを得[え]ません。', 'Dùng chuẩn bất quy tắc する → せざるを得ない!'],
        ['コスト上昇[じょうしょう]のため、やむを得[え]ず値上[ねあ]げさせていただくことになりました。', 'Lịch sự xin thông cảm trong kinh doanh'],
      ],
      ['コスト', '改定', 'ざるを得ません'],
      [
        ['Vない + ざるを得ない', 'Vない + ざるをえない', 'Không còn cách nào khác, buộc lòng phải làm (dù không hề muốn)', 'CHÚ Ý: Động từ する chia BẤT QUY TẮC là せざるを得ない (KHÔNG nói しざる)!'],
        ['高騰', 'こうとう', 'Tăng vọt phi mã (giá cả/chi phí)', 'Từ kinh tế kinh điển của JLPT N2.'],
      ],
      'Đừng quên bất quy tắc duy nhất của mẫu này: しない → せざるを得ない!',
    ),
    i3(
      'Dù bản thân đang mệt mỏi rã rời, nhưng vì đây là dự án mình đứng tên phụ trách nên không thể bỏ dở giữa chừng được.',
      'Thể hiện tinh thần trách nhiệm',
      '〜わけには いかない',
      [
        ['đứng ra phụ trách', '責任者を務める / 担当する', 'せきにんしゃをつとめる / たんとうする'],
        ['bỏ dở', '投げ出す', 'なげだす'],
      ],
      [
        ['どれほど疲[つか]れていても、自分[じぶん]が担当[たんとう]しているプロジェクトを途中[とちゅう]で投[な]げ出[だ]すわけにはいきません。', 'Ràng buộc đạo đức nghề nghiệp với わけにはいかない'],
        ['体調[たいちょう]がすぐれなくとも、責任者[せきにんしゃ]として仕事[しごと]を放[ほう]り出[だ]すわけにはいかないのです。', 'Khẳng định bản lĩnh người dẫn dắt'],
      ],
      ['プロジェクト', '途中で', 'わけにはいきません'],
      [
        ['投げ出す / 放り出す', 'なげだす / ほうりだす', 'Bỏ mặc ném giữa chừng', 'Từ ghép rất hay dùng khi nói về trách nhiệm công việc.'],
        ['わけにはいかない', 'わけにはいかない', 'Không thể làm thế được vì đạo lý / giữ uy tín', 'Khác với ざるを得ない (bị ép phải LÀM), わけにはいかない thiên về (không thể KHÔNG làm hoặc không thể ĐỂ XẢY RA)!'],
      ],
      'So sánh cặp bất khả kháng N2: せざるを得ない (buộc phải làm) ↔ しないわけにはいかない (không thể nào không làm = phải làm).',
    ),
    i3(
      'Khi nhìn thấy những giọt nước mắt vui mừng của vận động viên thắng cuộc, khán giả cả sân vận động không kìm nổi xúc động.',
      'Tả không khí xúc động thể thao',
      '〜ずには いられない / 〜て たまらない',
      [
        ['vận động viên', '選手', 'せんしゅ'],
        ['xúc động', '感動する', 'かんどうする'],
      ],
      [
        ['選手[せんしゅ]のうれし涙[なみだ]を見[み]て、スタジアムの観客[かんきゃく]全員[ぜんいん]が感動[かんどう]せずにはいられませんでした。', 'Phản ứng cảm xúc không cưỡng lại nổi: Vずにはいられない!'],
        ['勝利[しょうり]の涙[なみだ]を目の前[めのまえ]にして、胸[むね]が熱[あつ]くならずにはいられませんでした。', 'Hình tượng giàu cảm xúc'],
      ],
      ['スタジアム', '感動', 'ずにはいられません'],
      [
        ['Vずにはいられない', 'Vずにはいられない', 'Cảm xúc/bản năng tự nhiên trào dâng không nhịn được phải...', 'Lưu ý bất quy tắc する → せずにはいられない!'],
        ['スタジアム', 'すたじあむ', 'Sân vận động', 'Gõ sutajiamu → スタジアム.'],
      ],
      'Cặp cảm xúc tự phát vs nghĩa vụ: Vずにはいられない (tự nhiên bật cười/khóc/làm theo bản năng) ↔ Vざるを得ない (bị ép logic hoàn cảnh buộc phải làm)!',
    ),
    i3(
      'Đã nhận lời mời trang trọng từ đối tác lâu năm rồi thì dù lịch có kín đến đâu tôi cũng không thể vắng mặt được.',
      'Giữ chữ tín trong kinh doanh',
      '欠席する わけには いかない',
      [
        ['đối tác lâu năm', '長年のパートナー', 'ながねんのぱーとなー'],
        ['vắng mặt', '欠席します', 'けっせきします'],
      ],
      [
        ['長年[ながねん]のビジネスパートナーから招[まね]かれた以上[いじょう]、どれほど忙[いそが]しくても欠席[けっせき]するわけにはいきません。', 'Kết hợp 以上 (một khi đã...) + わけにはいきません'],
        ['大事[だいじ]な取引先[とりひきさき]のお誘[さそ]いですから、不参加[ふさんか]というわけにはいかないんです。', 'Chân thành trong lời nói'],
      ],
      ['パートナー', '欠席', 'わけにはいきません'],
      [
        ['招待された以上', 'しょうたいされたいじょう', 'Một khi đã được mời', 'Tăng tính tất yếu ở vế sau.'],
        ['欠席する', 'けっせきする', 'Vắng mặt không tham dự', 'Ngược lại là 出席する (có mặt tham dự).'],
      ],
      'Khi muốn nói "dù kẹt cũng buộc phải đến tham dự": 出席しないわけにはいかない / 欠席するわけにはいかない.',
    ),
    i3(
      'Khi ngửi thấy mùi thơm của bánh mì vừa nướng mới ra lò ở góc phố, chẳng ai nhịn nổi mà không ghé vào mua.',
      'Miêu tả sức hút khó cưỡng',
      '買わずには いられない',
      [
        ['mùi thơm', 'いい香り', 'いいかおり'],
        ['vừa nướng xong', '焼きたて', 'やきたて'],
      ],
      [
        ['街角[まちかど]で焼[や]きたてのパンのいい香[かお]りがすると、つい店[みせ]に入[はい]って買[か]わずにはいられなくなります。', 'Bản năng thèm ăn tự phát dùng ずにはいられない cực chuẩn!'],
        ['おいしそうなにおいに誘[さそ]われて、買[か]わずにはいられない気持[きも]ちになりますよ。', 'Tạo cảm giác gần gũi đời thường'],
      ],
      ['焼きたて', 'パン', 'ずにはいられ'],
      [
        ['焼きたて', 'やきたて', 'Vừa mới nướng nóng hổi xong', 'Hậu tố 〜たて gắn sau Vます (nhấn vừa mới xong tươi nguyên): 作りたて, できたて!'],
        ['つい', 'つい', 'Vô tình không kìm được', 'Phó từ đi cực chuẩn với ずにはいられない!'],
      ],
      'Hậu tố đắt giá: Vます + たて (đồ ăn nóng hổi vừa làm xong) vs Vた + ばかり (cảm giác thời gian mới diễn ra chưa lâu).',
    ),
    i3(
      'Vì hệ thống máy chủ gặp trục trặc nghiêm trọng ngay trước giờ ra mắt nên toàn đội kỹ thuật buộc phải thức trắng đêm xử lý.',
      'Tình huống khẩn cấp ngành IT',
      '対応せざるを 得なかった',
      [
        ['máy chủ', 'サーバー', 'さーばー'],
        ['thức trắng đêm', '徹夜で対応する', 'てつやでたいおうする'],
      ],
      [
        ['リリース直前[ちょくぜん]にサーバーで深刻[しんこく]なエラーが起[お]き、チーム全員[ぜんいん]で徹夜[てつや]対応[たいおう]せざるを得[え]ませんでした。', 'Kể sự kiện khẩn cấp quá khứ buộc phải làm'],
        ['公開前夜[こうかいぜんや]のシステム障害[しょうがい]のため、エンジニアたちは朝[あさ]まで作業[さぎょう]を続[つづ]けざるを得[え]なかったのです。', 'Sát thực tế ngành công nghệ'],
      ],
      ['サーバー', '徹夜', 'せざるを得ません'],
      [
        ['サーバー', 'さーばー', 'Máy chủ (Server)', 'Gõ sa-ba- → サーバー.'],
        ['徹夜', 'てつや', 'Thức thâu đêm suốt sáng', 'Một danh từ làm thêm đêm cực quen thuộc của sinh viên/IT Nhật.'],
      ],
      'Văn phong IT Nhật dùng chữ リリース (phát hành bản mới) và 障害 (lỗi sự cố hệ thống).',
    ),
    i3(
      'Bí mật riêng tư mà bạn thân tin tưởng kể cho nghe thì dù thế nào tôi cũng không thể tiết lộ cho người khác biết.',
      'Cam kết giữ bí mật',
      '話す わけには いかない',
      [
        ['bí mật', '秘密', 'ひみつ'],
        ['tiết lộ', '漏らす / 話す', 'もらす / はなす'],
      ],
      [
        ['親友[しんゆう]が信[しん]じて打[う]ち明[あ]けてくれた秘密[ひみつ]は、何[なん]があっても他人[たにん]に漏[も]らすわけにはいきません。', 'Đạo đức giữ lời hứa với bạn thân'],
        ['信[しん]じられて聞[き]いた大切[たいせつ]な秘密[ひみつ]ですから、口外[こうがい]するわけにはいかないのです。', 'Cụm từ chuyên sâu 口外する (tiết lộ ra ngoài miệng)'],
      ],
      ['秘密', 'わけにはいきません'],
      [
        ['打ち明ける', 'うちあける', 'Thổ lộ tâm sự chuyện thầm kín', 'Động từ tâm lý rất hay ở N2!'],
        ['口外する', 'こうがいする', 'Tiết lộ cho người ngoài biết', 'Hán tự ghép nghĩa cực sắc.'],
      ],
      'Khi muốn nói "không thể hé nửa lời": 口外するわけにはいかない / 言えることではない.',
    ),
    i3(
      'Nếu lượng đơn đặt hàng tiếp tục giảm kéo dài thế này, công ty có nguy cơ phải đóng cửa một số chi nhánh không hiệu quả.',
      'Nhận định tình hình kinh doanh',
      '閉鎖せざるを 得なくなる',
      [
        ['đóng cửa chi nhánh', '支店を閉鎖する', 'してんをへいさする'],
        ['tiếp tục giảm', '減り続ける', 'へりつづける'],
      ],
      [
        ['このまま注文[ちゅうもん]が減[へ]り続[つづ]ければ、一部[いちぶ]の支店[してん]を閉鎖[へいさ]せざるを得[え]なくなるかもしれません。', 'Kết hợp ば + ざるを得なくなる (sẽ rơi vào thế buộc phải...)'],
        ['売上[うりあげ]の減少[げんしょう]が止[と]まらなければ、不採算[ふさいさん]の店舗[てんぽ]を畳[たた]まざるを得[え]なくなります。', 'Thành ngữ 店を畳む (đóng tiệm rút lui)'],
      ],
      ['支店', '閉鎖', 'ざるを得なく'],
      [
        ['〜ざるを得なくなる', '〜ざるをえなくなる', 'Sẽ rơi vào tình thế bất đắc dĩ phải làm', 'Dạng dự báo tương lai của ざるを得ない!'],
        ['閉鎖する', 'へいさする', 'Đóng cửa ngừng hoạt động vĩnh viễn/dài hạn', 'Phân biệt với 休止 (tạm ngừng một lát).'],
      ],
      'Biến thể tương lai cực chuẩn N2: せざるを得なくなる ("sẽ đến lúc không còn đường nào khác ngoài việc phải...").',
    ),
  ],

  'luyen-dich-n2-03-dieu-kien-chinh-thuc-va-moc': [
    i3(
      'Chừng nào chưa tự mình trực tiếp nếm thử thất bại thì người ta khó mà hiểu hết được giá trị của sự chuẩn bị.',
      'Chiêm nghiệm từ trải nghiệm thực tế',
      '〜ない ことには 〜ない',
      [
        ['chừng nào chưa...', '〜ないことには', '〜ないことには'],
        ['thất bại', '失敗します', 'しっぱいします'],
      ],
      [
        ['実際[じっさい]に自分[じぶん]で失敗[しっぱい]してみないことには、準備[じゅんび]の大切[たいせつ]さはなかなか理解[りかい]できません。', 'Khẳng định điều kiện tiên quyết không thể bỏ qua: Vないことには〜ない!'],
        ['一度[いちど]つまずいてみないことには、本当[ほんとう]の意味[いみ]が身[み]にしみてわからないものです。', 'Sắc thái văn viết đầy suy ngẫm'],
      ],
      ['失敗', 'みないことには', 'できない'],
      [
        ['Vないことには〜ない', 'Vないことには〜ない', 'Nếu chưa làm bước A trước thì đừng hòng có kết quả B', 'Mệnh đề sau LUÔN ở dạng phủ định (không thể, chưa, khó mà)!'],
        ['なかなか〜ない', 'なかなか〜ない', 'Không dễ dàng mà làm nổi ngay', 'Cặp phó từ ăn ý tuyệt đối với ないことには.'],
      ],
      'Nhớ công thức cặp đôi N2: [Điều kiện] ないことには、[Kết quả phủ định] ない / できない.',
    ),
    i3(
      'Một khi còn được công ty tin tưởng giao trọng trách này, tôi xin hứa sẽ cố gắng cống hiến đến cùng.',
      'Cam kết trách nhiệm lãnh đạo',
      '〜限り (Chừng nào tình trạng còn duy trì)',
      [
        ['trọng trách', '重要な役割 / 責任', 'じゅうようなやくわり / せきにん'],
        ['cống hiến', '全力を尽くす / 貢献する', 'ぜんりょくをつくす / こうけんする'],
      ],
      [
        ['この大切[たいせつ]な役割[やくわり]を任[まか]されている限[かぎ]り、全力[ぜんりょく]を尽[つ]くして貢献[こうけん]する決意[けつい]です。', 'Dùng Vている + 限り diễn tả trong phạm vi điều kiện còn tiếp diễn'],
        ['会社[かいしゃ]から信頼[しんらい]されている限[かぎ]りは、最後[さいご]まで責任[せきにん]を果[は]たしたいと思[おも]います。', 'Thể hiện tinh thần tận tụy'],
      ],
      ['限り', '役割', '全力'],
      [
        ['〜ている限り', '〜ているかぎり', 'Chừng nào mà trạng thái này còn kéo dài thì...', 'Phạm vi giới hạn cam kết trong điều kiện hiện hành!'],
        ['全力を尽くす', 'ぜんりょくをつくす', 'Dốc cạn toàn bộ sức lực', 'Cụm từ vàng khi cam kết công việc.'],
      ],
      'Khác với 限りだ (cảm xúc cực điểm như 嬉しい限りだ), ở giữa câu Vている限り nghĩa là "chừng nào vẫn còn...".',
    ),
    i3(
      'Sau khi đã lắng nghe ý kiến từ tất cả các bộ phận liên quan, ban giám đốc mới đưa ra quyết định cuối cùng.',
      'Quy trình quản lý minh bạch',
      '〜た うえで (Sau khi cân nhắc/thực hiện bước nền rồi mới...)',
      [
        ['bộ phận liên quan', '関係部署', 'かんけいぶしょ'],
        ['đưa ra quyết định', '決定を下す / 決める', 'けっていをくだす / きめる'],
      ],
      [
        ['関連[かんれん]するすべての部署[ぶしょ]の意見[いけん]を聞[き]いたうえで、最終的[さいしゅうてき]な決定[けってい]を下[くだ]しました。', 'Quy trình từng bước trang trọng: Vたうえで'],
        ['スタッフ全員[ぜんいん]としっかり話[はな]し合[あ]ったうえで、方針[ほうしん]を決[き]めることになりました。', 'Chính thức văn phong quản lý'],
      ],
      ['意見を聞いたうえで', '決定'],
      [
        ['Vたうえで', 'Vたうえで', 'Sau khi đã thực hiện bước nền A đầy đủ rồi mới làm B', 'Chuỗi chuẩn công sở: 検討したうえで (sau khi xem xét kỹ), 確認したうえで (sau khi check xong).'],
        ['決定を下す', 'けっていをくだす', 'Ban hành quyết định chính thức', 'Cụm động từ N2 văn viết rất chắc!'],
      ],
      'N3 có Vてから (sau khi làm A theo trình tự thời gian thường); lên N2 với văn phong công việc trang trọng hãy dùng Vたうえで!',
    ),
    i3(
      'Phải đến khi tự mình chuyển ra sống độc lập một mình, tôi mới thực sự thấu hiểu nỗi vất vả của cha mẹ.',
      'Nhận thức trưởng thành',
      '〜て はじめて (Mãi tới bước ngoặt đó mới nhận ra)',
      [
        ['sống độc lập', '一人暮らし / 自立する', 'ひとりぐらし / じりつする'],
        ['thấu hiểu', '実感する / わかる', 'じっかんする / わかる'],
      ],
      [
        ['実際[じっさい]に自分[じぶん]で一人暮[ひとりぐ]らしをしてみてはじめて、両親[りょうしん]の苦労[くろう]が本当[ほんとう]にわかりました。', 'Mốc nhận thức sâu sắc bằng てはじめて'],
        ['親元[おやもと]を離[はな]れて生活[せいかつ]してはじめて、家族[かぞく]のありがたみを実感[じっかん]したんです。', 'Chạm cảm xúc biết ơn gia đình'],
      ],
      ['一人暮らし', 'はじめて', 'わかりました'],
      [
        ['〜てはじめて', '〜てはじめて', 'Phải trải qua mốc X rồi lần đầu mới thấm/biết được Y', 'Vế sau luôn diễn tả sự NGỘ RA / BẮT ĐẦU!'],
        ['ありがたみ', 'ありがたみ', 'Giá trị đáng trân trọng của điều gì', 'Từ ありがたい chuyển sang danh từ bằng hậu tố み!'],
      ],
      'Nhiều tính từ い thay い bằng み để thành danh từ trừu tượng cực hay ở N2: 苦しみ, 楽しみ, 温かみ, ありがたみ!',
    ),
    i3(
      'Chừng nào nhân viên vẫn còn không hiểu rõ lý do đằng sau quy định mới thì việc áp dụng sẽ gặp nhiều trở ngại.',
      'Phân tích quản trị thay đổi',
      '〜ない ことには',
      [
        ['lý do đằng sau', '背景 / 理由', 'はいけい / りゆう'],
        ['trở ngại', 'トラブル / 支障', 'とらぶる / ししょう'],
      ],
      [
        ['新[あたら]しいルールの背景[はいけい]をスタッフがよく理解[りかい]しないことには、スムーズな導入[どうにゅう]は難[むずか]しいでしょう。', 'Lập luận sắc bén bằng ないことには'],
        ['なぜ変[か]えるのか納得[なっとく]してもらわないことには、現場[げんば]での定着[ていちゃく]は望[のぞ]めません。', 'Tư duy quản lý đội ngũ chuyên sâu'],
      ],
      ['ルール', 'ないことには', 'スムーズ'],
      [
        ['納得する', 'なっとくする', 'Thông suốt tâm phục khẩu phục', 'Khác với chỉ hiểu mặt chữ (理解する): 納得 là hiểu và đồng thuận trong lòng!'],
        ['導入', 'どうにゅう', 'Áp dụng đưa cái mới vào triển khai', 'Từ khóa trong các dự án cải cách công ty.'],
      ],
      'Phân biệt cặp: 理解する (hiểu logic) ↔ 納得する (tâm phục khẩu phục chấp nhận làm theo)!',
    ),
    i3(
      'Theo phạm vi dữ liệu điều tra hiện có, chưa có bằng chứng nào cho thấy sản phẩm này gây ảnh hưởng xấu tới môi trường.',
      'Trích dẫn phạm vi thông tin',
      '〜知る 限り (Trong phạm vi hiểu biết)',
      [
        ['dữ liệu điều tra', '調査データ', 'ちょうさでーた'],
        ['ảnh hưởng xấu', '悪影響', 'あくえいきょう'],
      ],
      [
        ['現在[げんざい]の調査[ちょうさ]データを確認[かくにん]する限[かぎ]り、環境[かんきょう]への悪影響[あくえいきょう]を示[しめ]す証拠[しょうこ]は見[み]つかっていません。', 'Giới hạn phát ngôn thận trọng khách quan: 〜限り'],
        ['わたしが調[しら]べた限[かぎ]りでは、この製品[せいひん]が自然[しぜん]を害[がい]するという報告[ほうこく]はありません。', 'Cụm cửa miệng giới nghiên cứu/báo cáo 調べた限りでは'],
      ],
      ['データ', '限り', '悪影響'],
      [
        ['私が知る限り / 調べた限りでは', 'わたしがしるかぎり', 'Trong phạm vi những gì tôi nắm được / khảo sát thì', 'Cách bảo vệ uy tín lập luận không bao giờ nói vống 100% khi không có dữ liệu!'],
        ['悪影響', 'あくえいきょう', 'Tác động tiêu cực', 'Ngược lại là 好影響 (tác động tốt).'],
      ],
      'Gặp ý rào trước phạm vi thông tin: 私の知る限りでは (theo tôi được biết) / 見た限り (qua những gì quan sát được).',
    ),
    i3(
      'Chỉ cần còn giữ được sức khỏe tốt và niềm đam mê học hỏi thì ở độ tuổi nào bạn cũng có thể bắt đầu thử thách mới.',
      'Lời khuyên truyền cảm hứng sống',
      '〜さえ 〜ば / 〜ない 限り',
      [
        ['niềm đam mê', '情熱 / パッション', 'じょうねつ / ぱっしょん'],
        ['thử thách', 'チャレンジ', 'ちゃれんじ'],
      ],
      [
        ['健康[けんこう]と学[まな]びたいという情熱[じょうねつ]を失[うしな]わない限[かぎ]り、何歳[なんさい]からでも新[あたら]しいチャレンジができます。', 'Điều kiện duy trì: Vない限り (chừng nào không đánh mất...)'],
        ['体力[たいりょく]と好奇心[こうきしん]さえ保[たも]っていれば、いくつになってもスタートを切[き]れるものです。', 'Văn phong ấm áp giàu động lực'],
      ],
      ['情熱', '失わない限り', 'チャレンジ'],
      [
        ['〜ない限り', '〜ないかぎり', 'Chừng nào vẫn chưa / không làm điều tiêu cực này thì vẫn...', 'Ví dụ kinh điển: 雨が降らない限り (chừng nào trời chưa mưa thì lễ hội vẫn tổ chức)!'],
        ['チャレンジ', 'ちゃれんじ', 'Thử thách mạo hiểm mới', 'Gõ charenji → チャレンジ.'],
      ],
      'Hai cặp nghĩa hữu dụng của Vない限り: "Chừng nào chưa/không X thì vẫn Y" vs Vている限り: "Chừng nào vẫn đang giữ X thì Y".',
    ),
    i3(
      'Sau khi kiểm tra kỹ năng lực ứng viên qua vòng thực hành thực tế, phòng nhân sự mới gửi thư mời nhận việc.',
      'Quy trình tuyển dụng chuẩn mực',
      '〜を 経て / 〜た うえで',
      [
        ['vòng thực hành', '実技テスト / 課題テスト', 'じつぎてすと / かだいてすと'],
        ['thư mời nhận việc', '内定通知 / オファー', 'ないていつうち / おふぁー'],
      ],
      [
        ['実際[じっさい]のスキルテストで能力[のうりょく]を確認[かくにん]したうえで、人事部[じんじぶ]より内定[ないてい]のオファーをお送[おく]りします。', 'Quy trình chuẩn doanh nghiệp công nghệ'],
        ['実技試験[じつぎしけん]を経[へ]て合格[ごうかく]した方[かた]にのみ、正式[せいしき]な採用通知[さいようつうち]を出[だ]しています。', 'Trang trọng qua trình tự xét tuyển'],
      ],
      ['テスト', '確認したうえで', 'オファー'],
      [
        ['内定 / オファー', 'ないてい / おふぁー', 'Thông báo trúng tuyển chính thức', 'Gõ ofa- → オファー; từ Nhật chính thống là 内定 (ないてい)!'],
        ['〜たうえで', '〜たうえで', 'Trên cơ sở đã kiểm định xong xuôi mới làm tiếp', 'Trình tự quy trình chặt chẽ.'],
      ],
      'Trong quy trình tuyển dụng Nhật Bản: 書類選考 (duyệt hồ sơ) → 面接 (phỏng vấn) → 内定 (trúng tuyển / offer).',
    ),
  ],

  'luyen-dich-n2-04-nhuong-bo-va-hai-mat': [
    i3(
      'Tuy mùa xuân đã bắt đầu theo lịch rồi, nhưng tuần này gió bắc vẫn thổi khiến buổi sáng trời khá rét.',
      'Nhận xét thời tiết giao mùa',
      '〜とは いえ (Tuy nói là vậy nhưng thực tế lại...)',
      [
        ['mùa xuân', '春', 'はる'],
        ['gió bắc', '北風', 'きたかぜ'],
      ],
      [
        ['暦[こよみ]の上[うえ]ではもう春[はる]とはいえ、今週[こんしゅう]はまだ北風[きたかぜ]が冷[つめ]たくて朝[あさ]はかなり寒[さむ]いです。', 'Dùng N + とはいえ mở câu văn báo/MC cực chuẩn!'],
        ['春[はる]になったとはいうものの、まだコートを手放[てばな]せない日[ひ]が続[つづ]いていますね。', 'Lịch sự tinh tế với 手放せない (chưa thể bỏ áo khoác)'],
      ],
      ['春とはいえ', '北風', '寒い'],
      [
        ['〜とはいえ', '〜とはいえ', 'Tuy nói là vậy thật đấy, nhưng sự thật thì...', 'Văn viết cao cấp thừa nhận vế 1 là đúng về mặt định nghĩa/tình trạng, nhưng vế 2 vẫn khác!'],
        ['暦の上では', 'こよみのうえでは', 'Xét trên mặt lịch âm/dương', 'Cụm cửa miệng người Nhật khi nói về mùa!'],
      ],
      'Chú ý cấu trúc nối とはいえ: N + とはいえ (lưu ý KHÔNG có だ! 春とはいえ, 休みとはいえ).',
    ),
    i3(
      'Dù biết rõ việc thức khuya lướt mạng gây hại cho mắt và giấc ngủ, nhiều người vẫn không sao bỏ thói quen đó được.',
      'Tâm lý mâu thuẫn thói quen',
      'Vつつも (Biết rõ/đang nghĩ vậy mà vẫn hành động ngược)',
      [
        ['lướt mạng', 'ネットを見る / スマホを触る', 'ねっとをみる / すまほをさわる'],
        ['biết rõ ràng là', 'わかっていながら / 知りつつも', 'わかっていながら / しりつつも'],
      ],
      [
        ['目[め]や睡眠[すいみん]に悪[わる]いとわかっていながらも、つい夜遅[よるおそ]くまでスマホを見続[みつづ]けてしまいます。', 'Mâu thuẫn nội tâm thực tế'],
        ['体[からだ]によくないと知[し]りつつも、寝[ね]る前[まえ]のSNSをなかなかやめられない人[ひと]が多[おお]いです。', 'Dùng chuẩn Vます + つつも!'],
      ],
      ['知りつつも', 'スマホ', 'SNS'],
      [
        ['Vます + つつも', 'Vます + つつも', 'Mặc dù trong tâm vẫn biết/vừa làm vừa thấy áy náy nhưng vẫn...', 'Văn viết tinh tế hơn ながら của từ vựng tâm lý: 思いしつつも, 知りつつも, 反省しつつも!'],
        ['なかなかやめられない', 'なかなかやめられない', 'Mãi không dứt bỏ ra được', 'Khả năng phủ định + なかなか.'],
      ],
      'Gặp ý "biết mười mươi là không tốt nhưng vẫn làm": わかっていながら / 知りつつも.',
    ),
    i3(
      'Công việc tự do (freelance) có ưu điểm là chủ động thời gian, nhưng mặt trái là thu nhập thiếu ổn định.',
      'Phân tích hai mặt nghề nghiệp',
      '〜反面 (Mặt trái song hành cùng ưu điểm)',
      [
        ['làm tự do', 'フリーランス', 'ふりーらんす'],
        ['thu nhập', '収入', 'しゅうにゅう'],
      ],
      [
        ['フリーランスは時間[じかん]を自由[じゆう]に使[つか]える反面[はんめん]、毎月[まいつき]の収入[しゅうにゅう]が不安定[ふあんてい]になりがちです。', 'Cân xứng Ưu (自由) ↔ Nhược (不安定) với 反面 + がち!'],
        ['自由[じゆう]に働[はたら]けるメリットがある反面[はんめん]、収入[しゅうにゅう]が安定[あんてい]しないという厳[きび]しさもあります。', 'Mạch lạc trong bài phân tích N2'],
      ],
      ['フリーランス', '反面', '収入'],
      [
        ['〜反面', '〜はんめん', 'Xét một mặt thì rất tốt, nhưng mặt ngược lại thì...', 'CHỈ dùng khi hai vế nói về CÙNG MỘT ĐỐI TƯỢNG với 2 mặt đối lập ưu-nhược!'],
        ['不安定', 'ふあんてい', 'Thiếu ổn định bấp bênh', 'Tiền tố phủ định 不 (ふ) ghép trước 安定.'],
      ],
      'Từ khóa ngành nghề mới: フリーランス (làm tự do), リモートワーク (làm từ xa), 副業 (nghề tay trái).',
    ),
    i3(
      'Tuy đã mua về đầy đủ thiết bị tập thể dục chuyên dụng rồi đấy, nhưng bận quá nên suốt một tháng qua chẳng động tới lần nào.',
      'Sự thật hụt hẫng nhẹ',
      '〜た ものの (Tuy là đã làm A rồi đấy, nhưng mà...)',
      [
        ['thiết bị tập', 'トレーニング器具', 'とれーにんぐきぐ'],
        ['suốt 1 tháng', '一か月ずっと', 'いっかげつずっと'],
      ],
      [
        ['立派[りっぱ]なトレーニング器具[きぐ]を一式[いっしき]買[か]ったものの、忙[いそが]しくて一[いっ]か月[かげつ]一度[いちど]も使[つか]っていません。', 'Cú rẽ hụt hẫng kinh điển dùng ものの!'],
        ['ジム用品[ようひん]をそろえたものの、仕事[しごと]に追[お]われてぜんぜん運動[うんどう]できていないんです。', 'Thực tế hài hước hay gặp'],
      ],
      ['トレーニング', '買ったものの', '使っていません'],
      [
        ['〜たものの', '〜たものの', 'Tuy đã thực hiện xong A thật đấy, nhưng kết cục thực tế chẳng được như mong...', 'Sắc thái tiếc nuối hoặc ngỡ ngàng nhẹ sau bước đầu đã làm!'],
        ['一式', 'いっしき', 'Trọn một bộ đầy đủ', 'Đếm bộ dụng cụ đồng bộ.'],
      ],
      'Nhớ công thức nhượng bộ tiếc nuối: 始めたものの (bắt đầu rồi đấy nhưng...), 買ったものの (mua rồi đấy nhưng...).',
    ),
    i3(
      'Dù giá nhiên liệu hàng không tăng cao, nhu cầu du lịch quốc tế năm nay vẫn phục hồi nhanh chóng ngoài dự kiến.',
      'Tin tức kinh tế hàng không',
      '〜にもかかわらず / 〜ものの',
      [
        ['nhu cầu', '需要', 'じゅよう'],
        ['phục hồi', '回復します', 'かいふくします'],
      ],
      [
        ['航空燃料[こうくうねんりょう]が高騰[こうとう]しているにもかかわらず、今年[ことし]の海外旅行[かいがいりょこう]の需要[じゅよう]は予想以上[よそういじょう]に回復[かいふく]しています。', 'Tương phản nghịch lý rõ ràng trên báo chí N2'],
        ['チケットが高[たか]くなっているとはいえ、国際線[こくさいせん]の利用者[りようしゃ]は急速[きゅうそく]に戻[もど]りつつあります。', 'Dùng つつある (đang trong quá trình phục hồi dần)!'],
      ],
      ['需要', 'にもかかわらず', '回復'],
      [
        ['回復しつつある', 'かいふくしつつある', 'Đang từng bước phục hồi dần', 'Vます + つつある là mẫu N2 cực hay chỉ xu hướng đang dịch chuyển ngay lúc này!'],
        ['需要', 'じゅよう', 'Nhu cầu thị trường', 'Cặp kinh tế: 需要 (cầu) ↔ 供給 (cung).'],
      ],
      'Học ngay 2 công năng hoàn toàn khác của つつ: Vつつも (tuy vậy mà vẫn) ↔ Vつつある (đang trong đà chuyển biến dần dần!).',
    ),
    i3(
      'Mặc dù tôi không hẳn là người hướng ngoại thích đám đông, nhưng khi bàn luận chuyên môn thì tôi lại nói rất hăng say.',
      'Phác họa tính cách hai mặt',
      '〜とは いえ / 〜ものの',
      [
        ['hướng ngoại', '外向的 / 社交的', 'がいこうてき / しゃこうてき'],
        ['chuyên môn', '専門分野', 'せんもんぶんや'],
      ],
      [
        ['決[けっ]して社交的[しゃこうてき]な性格[せいかく]というわけではないものの、専門[せんもん]のテーマになると熱心[ねっしん]に話[はな]します。', 'Cân bằng hai nét tính cách chân thực'],
        ['人前[ひとまえ]で話[はな]すのは得意[とくい]ではない反面[はんめん]、専門分野[せんもんぶんや]の議論[ぎろん]なら積極的[せっきょくてき]に参加[さんか]します。', 'Phản chiếu mặt mạnh qua 反面'],
      ],
      ['テーマ', 'ものの', '専門'],
      [
        ['テーマになる', 'てーまになる', 'Chạm đúng tới chủ đề...', 'Gõ te-ma → テーマ.'],
        ['社交的', 'しゃこうてき', 'Hướng ngoại cởi mở giao tiếp', 'Từ vựng mô tả tính cách trong CV ứng tuyển N2!'],
      ],
      'Cặp tính cách phỏng vấn tại Nhật: 社交的 (hòa đồng cởi mở) ↔ 内向的 (hướng nội điềm đạm).',
    ),
    i3(
      'Tuy đồng tình với mục tiêu giảm thiểu rác thải nhựa của thành phố, nhưng lộ trình thực hiện hiện tại còn hơi vội vàng.',
      'Góp ý chính sách công',
      '〜には 賛成だが、〜という 面も ある',
      [
        ['rác thải nhựa', 'プラスチックごみ', 'ぷらすちっくごみ'],
        ['đồng tình', '賛成します', 'さんせいします'],
      ],
      [
        ['プラスチックごみを減[へ]らす目標[もくひょう]には賛成[さんせい]であるものの、今[いま]の進[すす]め方[かた]は少[すこ]し急[きゅう]ぎすぎではないかと思[おも]います。', 'Thể hiện quan điểm vừa đồng thuận mục tiêu vừa phản biện cách làm'],
        ['環境対策[かんきょうたいさく]の趣旨[しゅし]は理解[りかい]しつつも、移行期間[いこうきかん]が短[みじか]すぎる点[てん]が気[き]になります。', 'Văn phong bình luận xã hội chuẩn N2'],
      ],
      ['プラスチック', '賛成', 'ものの'],
      [
        ['目標には賛成', 'もくひょうにはさんせい', 'Đồng ý với mục tiêu (còn phần khác thì giữ ý kiến)', 'Nhấn đối lập nhẹ chữ は ở には!'],
        ['急ぎすぎではないか', 'いそぎすぎではないか', 'Phải chăng là hơi vội quá rồi không', 'Câu hỏi tu từ mềm mại tránh đối đầu gay gắt!'],
      ],
      'Bí quyết góp ý phản biện tinh tế kiểu Nhật: Khen/đồng thuận ý tưởng trước (~には賛成であるものの), rồi mới đưa băn khoăn dưới dạng câu hỏi mềm (~ではないでしょうか)!',
    ),
    i3(
      'Dẫu biết rằng thay đổi thói quen cũ không bao giờ là chuyện dễ dàng, mỗi bước nhỏ mỗi ngày đều có ý nghĩa lớn.',
      'Lời nhắn truyền động lực',
      '簡単では ない とはいえ',
      [
        ['dẫu biết là không dễ', '簡単ではないとはいえ', 'かんたんではないとはいえ'],
        ['ý nghĩa lớn', '大きな意味', 'おおきないみ'],
      ],
      [
        ['古[ふる]い習慣[しゅうかん]を変[か]えるのは決[けっ]して簡単[かんたん]ではないとはいえ、毎日[まいにち]の一歩[いっぽ]には大[おお]きな意味[いみ]があります。', 'Dùng とはいえ nối nhận định thực tế với niềm tin tích cực'],
        ['長年[ながねん]の癖[くせ]を直[なお]すのは難[むずか]しいものの、小[ちい]さな前進[ぜんしん]のすべてに価値[かち]があるのです。', 'Sắc thái triết lý N2 rõ rệt'],
      ],
      ['習慣', 'ではないとはいえ', '意味'],
      [
        ['決して〜ない', 'けっして〜ない', 'Tuyệt nhiên không bao giờ', 'Nhấn mạnh mức phủ định tuyệt đối.'],
        ['一歩', 'いっぽ', 'Một bước tiến nhỏ', 'Chú ý biến âm số 1 với 歩 = いっぽ (hai bước にほ, ba bước さんぽ!).'],
      ],
      'Kết hợp N2: [Mệnh đề thừa nhận] + とはいえ、[Khẳng định giá trị vững tin].',
    ),
  ],

  'luyen-dich-n2-05-pham-vi-va-phuong-cham': [
    i3(
      'Suốt ba năm liền kể từ ngày dự án khởi động, cả đội ngũ đã làm việc không ngừng nghỉ.',
      'Báo cáo tổng kết dài hạn',
      '〜に わたって (Suốt phạm vi thời gian/không gian)',
      [
        ['ba năm liền', '三年間にわたって', 'さんねんかんにわたって'],
        ['đội ngũ', 'チーム / メンバー', 'ちーむ / めんばー'],
      ],
      [
        ['プロジェクトが始[はじ]まって以来[いらい]、三年間[さんねんかん]にわたってチーム全員[ぜんいん]が全力[ぜんりょく]で取[と]り組[く]み続[つづ]けました。', 'Mức độ kéo dài trang trọng にわたって'],
        ['三年[さんねん]もの長[なが]きにわたり、メンバーが一丸[いちがん]となって走[はし]り抜[ぬ]けました。', 'Thành ngữ 一丸となる (đồng lòng thành một khối)!'],
      ],
      ['プロジェクト', 'わたって', 'チーム'],
      [
        ['三年間におよび / わたって', 'さんねんかんにわたって', 'Kéo dài xuyên suốt 3 năm trời', 'CHÚ Ý: Đứng sau thời gian, khoảng cách rộng, lĩnh vực nhiều nhánh dùng にわたって (bổ nghĩa danh từ: にわたる + N)!'],
        ['〜て以来', '〜ていらい', 'Kể từ dấu mốc sự kiện A trở đi mãi đến nay', 'Nhấn mốc khởi đầu quan trọng.'],
      ],
      'Mẫu bổ nghĩa danh từ cực hay của N2: 三年間にわたる研究 (nghiên cứu kéo dài suốt 3 năm), 全国にわたる調査 (điều tra trên toàn quốc).',
    ),
    i3(
      'Qua lần thực tập tại doanh nghiệp Nhật Bản, tôi đã học được phong cách giao tiếp chuyên nghiệp thực thụ.',
      'Bài thu hoạch thực tập',
      '〜を 通じて / を 通して (Thông qua phương tiện/trải nghiệm)',
      [
        ['thực tập', 'インターンシップ', 'いんたーんしっぷ'],
        ['phong cách', 'スタイル / マナー', 'すたいる / まなー'],
      ],
      [
        ['日本企業[にほんきぎょう]でのインターンシップを通[つう]じて、実際[じっさい]のビジネスにおけるプロのマナーを学[まな]びました。', 'Thông qua cơ hội trải nghiệm thực tế bằng を通じて'],
        ['研修期間[けんしゅうきかん]を通[とお]して、職場[しょくば]でのコミュニケーションの大切[たいせつ]さを身[み]をもって知[し]りました。', 'Dùng với を通して cũng cực chuẩn'],
      ],
      ['インターンシップ', '通じて', 'マナー'],
      [
        ['〜を通じて / を通して', '〜をつうじて / をとおして', 'Thông qua môi trường/người/trải nghiệm gì để học hoặc đạt được điều gì', 'Còn mang nghĩa thứ 2 khi đi với thời gian mùa: 一年を通じて = suốt cả 4 mùa trong năm!'],
        ['プロ', 'ぷろ', 'Chuyên nghiệp', 'Gõ puro → プロ.'],
      ],
      'Nhớ hai công năng của 〜を通じて: 1. Thông qua cầu nối (友達を通じて知り合う); 2. Xuyên suốt bốn mùa (一年を通じて暖かい)!',
    ),
    i3(
      'Mức hỗ trợ học bổng hàng tháng sẽ được xét cấp tương ứng với kết quả học tập và hoàn cảnh của từng sinh viên.',
      'Thông báo quy chế học bổng',
      '〜に 応じて (Tùy ứng theo từng mức biến thiên)',
      [
        ['học bổng', '奨学金', 'しょうがくきん'],
        ['tương ứng với', 'に応じて', 'におうじて'],
      ],
      [
        ['奨学金[しょうがくきん]の金額[きんがく]は、学生[がくせい]の成績[せいせき]や状況[じょうきょう]に応[おう]じて決定[けってい]されます。', 'Chuẩn văn bản quy chế N2: に応じて!'],
        ['テストの点数[てんすう]と生活状況[せいかつじょうきょう]に応[おう]じたサポートを受[う]けることができます。', 'Dạng bổ nghĩa danh từ に応じた!'],
      ],
      ['奨学金', 'に応じて', '決定'],
      [
        ['Nに応じて', 'Nにおうじて', 'Tùy ứng linh hoạt theo từng mức biến số của N', 'Thường gặp ở: 年齢に応じて (theo độ tuổi), 収入に応じて (theo thu nhập), レベルに応じて (theo trình độ)!'],
        ['奨学金', 'しょうがくきん', 'Học bổng', 'Từ thiết yếu với du học sinh.'],
      ],
      'Phân biệt cặp kinh điển hay thi nhất JLPT N2: に沿って (đi bám dọc sát theo bản kế hoạch/chỉ đạo cố định KHÔNG đổi) ↔ に応じて (thay đổi linh hoạt tương ứng với từng cấp độ khách hàng/tuổi tác)!',
    ),
    i3(
      'Toàn bộ nhân viên đều phải triển khai quy trình phục vụ khách hàng bám sát đúng theo cẩm nang công ty ban hành.',
      'Yêu cầu tuân thủ quy chuẩn hệ thống',
      '〜に 沿って (Bám sát y theo kế hoạch/nguyên tắc có sẵn)',
      [
        ['cẩm nang', 'マニュアル', 'まにゅある'],
        ['bám sát', '沿って', 'そって'],
      ],
      [
        ['社員全員[しゃいんぜんいん]が会社[かいしゃ]のマニュアルに沿[そ]って、丁寧[ていねい]な接客[せっきゃく]を行[おこな]う必要[ひつよう]があります。', 'Dùng chính xác に沿って (không tách rời nguyên tắc cố định)'],
        ['本社[ほんしゃ]が定[さだ]めた基本方針[きほんほうしん]に沿[そ]ったサービスを展開[てんかい]しています。', 'Dạng bổ nghĩa danh từ に沿った'],
      ],
      ['マニュアル', 'に沿って', '接客'],
      [
        ['Nに沿って', 'Nにそって', 'Bám sát dọc theo con đường / đường lối / manual / chính sách cố định', 'Nghĩa đen là đi men dọc theo con sông (川に沿って歩く), nghĩa bóng là tuân theo đường lối/kế hoạch!'],
        ['接客', 'せっきゃく', 'Chăm sóc tiếp đón khách', 'Từ vựng chuẩn ngành dịch vụ Nhật.'],
      ],
      'Mẹo nhớ vĩnh viễn: 川に沿って (men theo con sông thẳng một đường) → 方針に沿って (bám theo đúng tôn chỉ)!',
    ),
    i3(
      'Chiến dịch bảo vệ đại dương lần này đã nhận được sự hưởng ứng của hơn một trăm nghìn tình nguyện viên trên khắp toàn quốc.',
      'Bản tin phong trào cộng đồng',
      '全国に わたり / に わたって',
      [
        ['tình nguyện viên', 'ボランティア', 'ぼらんてぃあ'],
        ['toàn quốc', '全国', 'ぜんこく'],
      ],
      [
        ['この海[うみ]を守[まも]るキャンペーンには、全国[ぜんこく]にわたって十万人以上[じゅうまんにんいじょう]のボランティアが参加[さんか]しました。', 'Mở rộng không gian rộng khắp bằng 全国にわたって'],
        ['海洋保護[かいようほご]プロジェクトは国内[こくない]全域[ぜんいき]にわたり、多[おお]くのボランティアに支[ささ]えられました。', 'Bị động trang trọng văn báo chí'],
      ],
      ['キャンペーン', '全国', 'にわたって', 'ボランティア'],
      [
        ['ボランティア', 'ぼらんてぃあ', 'Tình nguyện viên', 'Gõ borantia → ボランティア.'],
        ['キャンペーン', 'きゃんぺーん', 'Chiến dịch phong trào', 'Từ khóa Marketing & xã hội phổ biến.'],
      ],
      'Chú ý viết Katakana đúng chữ nhỏ của ボランティア (ti + a = ティ, không viết チラ!).',
    ),
    i3(
      'Thông qua những buổi giao lưu ẩm thực định kỳ, sinh viên Việt Nam và Nhật Bản càng thêm gắn kết hiểu nhau hơn.',
      'Tổng kết hoạt động giao lưu văn hóa',
      '〜を 通して',
      [
        ['giao lưu', '交流', 'こうりゅう'],
        ['gắn kết/hiểu nhau', '理解を深める', 'りかいをふかめる'],
      ],
      [
        ['定期的[ていきてき]な料理[りょうり]の交流[こうりゅう]イベントを通[とお]して、ベトナムと日本[にほん]の学生[がくせい]のきずながいっそう深[ふか]まりました。', 'Dùng cầu nối sự kiện văn hóa bằng を通して'],
        ['食文化[しょくぶんか]の交流[こうりゅう]を通[つう]じて、お互[たが]いの国[くに]への理解[りかい]がより豊[ゆた]かになりました。', 'Giàu cảm xúc nhân văn'],
      ],
      ['イベント', 'ベトナム', '通して'],
      [
        ['きずなが深まる', 'きずながふかまる', 'Tình gắn kết keo sơn bền chặt hơn', 'Từ đẹp hay dùng trong sự kiện kết nối cộng đồng.'],
        ['いっそう', 'いっそう', 'Càng thêm một bậc nữa', 'Phó từ văn viết thay cho もっと!'],
      ],
      'Học chữ いっそう (hơn nữa, thêm một tầng cao) để văn phong N2 tự nhiên thoát khỏi もっと.',
    ),
    i3(
      'Công ty phần mềm chúng tôi thiết kế lộ trình học tập phù hợp theo từng mục tiêu và tốc độ tiếp thu của học viên.',
      'Giới thiệu sản phẩm EdTech thông minh',
      '目標や ペースに 応じて',
      [
        ['lộ trình học', '学習プラン / カリキュラム', 'がくしゅうぷらん / かりきゅらむ'],
        ['tốc độ tiếp thu', '習得スピード', 'しゅうとくすぴーど'],
      ],
      [
        ['当社[とうしゃ]のアプリは、学習者[がくしゅうしゃ]一人[ひとり]ひとりの目標[もくひょう]やスピードに応[おう]じて最適[さいてき]なプランを作成[さくせい]します。', 'Ứng dụng hoàn hảo mẫu に応じて + IT EdTech'],
        ['それぞれの方[かた]のレベルとペースに応[おう]じた学習[がくしゅう]カリキュラムをご提供[ていきょう]しています。', 'Văn phong PR sản phẩm sắc nét'],
      ],
      ['アプリ', 'スピード', 'に応じて'],
      [
        ['一人ひとりの〜に応じて', 'ひとりひとりの〜におうじて', 'Cá nhân hóa đáp ứng theo từng cá nhân', 'Khẩu hiệu chuẩn mực trong giới thiệu sản phẩm AI hiện nay!'],
        ['最適な', 'さいてきな', 'Tối ưu nhất', 'Tính từ な: 最適なプラン.'],
      ],
      'Từ khóa vàng của sản phẩm thông minh cá nhân hóa tại Nhật: カスタマイズ (cá nhân hóa) + に応じた最適化 (tối ưu theo).',
    ),
    i3(
      'Khu vườn truyền thống này suốt bốn mùa trong năm lúc nào cũng mang một vẻ đẹp khác biệt thu hút du khách.',
      'Giới thiệu cảnh quan du lịch',
      '一年を 通じて',
      [
        ['bốn mùa trong năm', '一年を通じて', 'いちねんをつうじて'],
        ['vẻ đẹp', '美しさ / 魅力', 'うつくしさ / みりょく'],
      ],
      [
        ['この伝統的[でんとうてき]な日本庭園[にほんていえん]は、一年[いちねん]を通[つう]じて四季[しき]折々[おりおり]の美[うつく]しい景色[けしき]が楽[たの]しめます。', 'Ý thứ 2 của を通じて: suốt cả chu kỳ thời gian'],
        ['この庭園[ていえん]は年間[ねんかん]を通[とお]して、季節[きせつ]ごとに異[こと]なる魅力[みりょく]で観光客[かんこうきゃく]を惹[ひ]きつけています。', 'Từ vựng mô tả cảnh đẹp N2'],
      ],
      ['伝統的', 'を通じて', '四季'],
      [
        ['四季折々', 'しきおりおり', 'Từng mùa thay đổi sắc thái riêng biệt', 'Thành ngữ bốn chữ văn chương Nhật cực đẹp!'],
        ['一年を通じて / 通して', 'いちねんをつうじて', 'Xuyên suốt quanh năm bốn mùa', 'Khẳng định tính liên tục đều đặn không ngắt quãng.'],
      ],
      'Cụm cố định cần thuộc trong văn cảnh du lịch/thời tiết Nhật: 一年を通じて (suốt cả năm), 生涯を通じて (suốt cả cuộc đời).',
    ),
  ],

  'luyen-dich-n2-06-nguy-co-va-tac-hai': [
    i3(
      'Nếu không khắc phục lỗ hổng bảo mật này ngay lập tức thì dữ liệu khách hàng có nguy cơ bị rò rỉ ra ngoài.',
      'Cảnh báo khẩn cấp kỹ thuật',
      '〜かねない (Có nguy cơ dẫn đến kết cục xấu)',
      [
        ['lỗ hổng', '脆弱性 / 欠陥', 'ぜいじゃくせい / けっかん'],
        ['rò rỉ', '漏えいする / 漏れる', 'ろうえいする / もれる'],
      ],
      [
        ['このセキュリティの穴[あな]をすぐ直[なお]さないと、顧客[こきゃく]データが外部[がいぶ]に漏[も]れかねません。', 'Cảnh báo nguy cơ tiềm ẩn cực sắc bằng かねない!'],
        ['システム上の問題[もんだい]を放置[ほうち]すれば、大事[だいじ]な情報[じょうほう]が流出[りゅうしゅつ]しかねない危険[きけん]があります。', 'Chuẩn báo cáo rủi ro IT'],
      ],
      ['セキュリティ', 'データ', 'かねません'],
      [
        ['Vます + かねない', 'Vます + かねない', 'Hoàn toàn có khả năng xảy ra hậu quả xấu đó mất đấy!', 'LUÔN dùng để cảnh báo KẾT QUẢ XẤU / RỦI RO (KHÔNG dùng để dự báo chuyện tốt như sẽ trúng xổ số!)!'],
        ['放置する', 'ほうちする', 'Bỏ mặc không xử lý ngay', 'Từ cực hay gặp đi trước かねない!'],
      ],
      'Cặp dễ nhầm nhất JLPT N2: 〜かねない (có nguy cơ xấu xảy ra!) ↔ 〜かねる (từ chối lịch sự: tôi e là không thể đáp ứng được).',
    ),
    i3(
      'Một sai sót nhỏ ở khâu kiểm tra an toàn thực phẩm có thể ảnh hưởng trực tiếp tới uy tín lâu năm và tính mạng người dùng.',
      'Nhấn tầm quan trọng sống còn',
      '〜に かかわる (Liên quan ảnh hưởng lớn tới chuyện hệ trọng)',
      [
        ['uy tín', '信用 / 信頼', 'しんよう / しんらい'],
        ['tính mạng', '命', 'いのち'],
      ],
      [
        ['食品[しょくひん]チェックのたった一[ひと]つのミスが、長年[ながねん]の信用[しんよう]や消費者の命[いのち]にかかわる重大[じゅうだい]な問題[もんだい]になります。', 'Đặt chuyện hệ trọng trước にかかわる!'],
        ['衛生管理[えいせいかんり]での油断[ゆだん]は、企業[きぎょう]の信頼[しんらい]と人命[じんめい]にかかわる大事故[だいじこ]を招[まね]きかねません。', 'Phối hợp đôi N2: にかかわる + かねない'],
      ],
      ['ミス', '命', 'にかかわる'],
      [
        ['〜にかかわる', '〜にかかわる', 'Ảnh hưởng tới tận gốc rễ vấn đề sống còn', 'CHỈ ghép sau danh từ cực kỳ trọng đại: 命 (tính mạng), 人生 (cuộc đời), 名誉 (danh dự), 死活 (sinh tử)!'],
        ['重大な問題', 'じゅうだいなもんだい', 'Vấn đề nghiêm trọng lớn', 'Bổ nghĩa chắc câu văn.'],
      ],
      'Nếu chuyện bình thường không quá sinh tử ("cuộc họp về lịch tuần tới") dùng に関する, TUYỆT ĐỐI không dùng にかかわる!',
    ),
    i3(
      'Việc ngủ thiếu giấc kéo dài không những làm giảm khả năng tập trung ban ngày mà còn gây hại cho tim mạch nữa.',
      'Cảnh báo sức khỏe y khoa',
      '〜ばかりか 〜も',
      [
        ['thiếu ngủ', '睡眠不足', 'すいみんぶそく'],
        ['khả năng tập trung', '集中力', 'しゅうちゅうりょく'],
      ],
      [
        ['睡眠不足[すいみんぶそく]が続[つづ]くと、昼間[ひるま]の集中力[しゅうちゅうりょく]が落[お]ちるばかりか、心臓[しんぞう]など健康[けんこう]にも悪影響[あくえいきょう]を及[およ]ぼします。', 'Mở rộng mức độ nghiêm trọng từ A sang B mạnh hơn: ばかりか!'],
        ['夜更[よふ]かしが続[つづ]くと、仕事[しごと]のミスが増[ふ]えるばかりか体[からだ]まで壊[こわ]しかねません。', 'Phối ばかりか + かねない cực mượt'],
      ],
      ['睡眠不足', '集中力', 'ばかりか'],
      [
        ['〜ばかりか', '〜ばかりか', 'Không những dừng lại ở mức độ A mà thậm chí nghiêm trọng hơn cả là B', 'Mạnh hơn だけでなく một bậc trong lập luận báo chí!'],
        ['集中力が落ちる', 'しゅうちゅうりょくがおちる', 'Suy giảm khả năng tập trung', 'Từ chuyên ngành sức khỏe phổ biến.'],
      ],
      'Gặp vế 2 nhấn thêm "hơn thế nữa còn..." (thường kèm thêm chữ まで / も): dùng 〜ばかりか.',
    ),
    i3(
      'Lái xe khi đầu óc không tỉnh táo vì buồn ngủ rất dễ gây ra tai nạn nghiêm trọng cho chính mình và người đi đường.',
      'Cảnh báo an toàn giao thông',
      '大事故を 起こしかねない',
      [
        ['tỉnh táo', '意識がはっきりしている', 'いしきがはっきりしている'],
        ['tai nạn lớn', '大きな事故', 'おおきなじこ'],
      ],
      [
        ['眠気[ねむけ]を感[かん]じたまま運転[うんてん]を続[つづ]けると、大[おお]きな事故[じこ]を起[お]こしかねません。', 'Cảnh báo trực diện rủi ro bằng かねない'],
        ['居眠[いねむ]り運転[うんてん]は自分[じぶん]だけでなく他[ほか]の人[ひと]の命[いのち]をも奪[うば]いかねない危険[きけん]な行為[こうい]です。', 'Nhấn mạnh hậu quả khôn lường'],
      ],
      ['運転', '大きな事故', 'かねません'],
      [
        ['〜たまま運転する', '〜たままうんてんする', 'Cứ giữ nguyên cơn buồn ngủ mà cầm lái', 'Kết hợp まま để chỉ tình trạng nguy hiểm.'],
        ['起こしかねない', 'おこしかねない', 'Có nguy cơ gây ra tai nạn bất cứ lúc nào', '起こす (làm xảy ra sự cố) + かねない.'],
      ],
      'Ở Nhật khi buồn ngủ lúc lái xe trên cao tốc, tài xế bắt buộc ghé khu trạm nghỉ dọc đường gọi là サービスエリア (SA/PA) chợp mắt ngay!',
    ),
    i3(
      'Lời đồn thất thiệt chưa được kiểm chứng trên mạng xã hội có thể làm tổn hại nặng nề tới tương lai của một cá nhân.',
      'Bình luận đạo đức mạng',
      '将来に かかわる 問題',
      [
        ['lời đồn', 'うわさ / デマ', 'うわさ / でま'],
        ['tương lai', '将来', 'しょうらい'],
      ],
      [
        ['SNSでの確認[かくにん]されていないうわさやデマは、一[ひと]りの人間[にんげん]の将来[しょうらい]にかかわる深刻[しんこく]な傷[きず]を残[のこ]しかねません。', 'Kết hợp cả にかかわる và かねない cực sắc'],
        ['根拠[こんきょ]のない情報[じょうほう]の拡散[かくさん]は、相手[あいて]の人生[じんせい]を大[おお]きく傷[きず]つける危険性[きけんせい]があります。', 'Văn phong xã luận sâu sắc'],
      ],
      ['SNS', 'デマ', '将来にかかわる'],
      [
        ['デマ', 'でま', 'Tin đồn thất thiệt bịa đặt', 'Từ ngắn Katakana chuẩn báo chí Nhật Bản!'],
        ['将来にかかわる', 'しょうらいにかかわる', 'Liên quan vận mệnh tương lai', 'Đặt tầm quan trọng đúng ngữ cảnh!'],
      ],
      'Từ dùng rất nhiều trên thời sự Nhật về tin giả trên mạng: デマ情報 (tin bịa đặt) và 拡散 (phát tán lan truyền).',
    ),
    i3(
      'Trận mưa đá bất thường không chỉ làm hư hại mùa màng của nông dân mà còn khiến giá thực phẩm tăng theo.',
      'Tin thời sự nông nghiệp - kinh tế',
      '被害を 与えた ばかりか',
      [
        ['mùa màng', '農作物', 'のうさくぶつ'],
        ['thiệt hại', '被害', 'ひがい'],
      ],
      [
        ['異常[いじょう]な天候[てんこう]は農作物[のうさくぶつ]に大[おお]きな被害[ひがい]を与[あた]えたばかりか、食品[しょくひん]の価格[かかく]まで引[ひ]き上[あ]げました。', 'Tác động dây chuyền 2 tầng dùng ばかりか + まで!'],
        ['悪天候[あくてんこう]は畑[はたけ]に損害[そんがい]を出[だ]したばかりか、スーパーでの野菜[やさい]の値段[ねだん]にも影響[えいきょう]しています。', 'Gần gũi đời sống thực tế'],
      ],
      ['農作物', '被害', 'ばかりか'],
      [
        ['被害を与える', 'ひがいをあたえる', 'Gây ra thiệt hại cho...', 'Bị hại nhận trợ từ に: 農作物に被害を与える (ngược lại nhận thiệt hại là 被害を受ける).'],
        ['引き上げる', 'ひきあげる', 'Kéo đẩy tăng mức lên (giá cả/thuế)', 'Chữ N2 hay gặp cùng kinh tế!'],
      ],
      'Cặp động từ chính sách/giá: 引き上げる (đẩy tăng lên) ↔ 引き下げる (hạ giảm xuống).',
    ),
    i3(
      'Nếu không có biện pháp giảm căng thẳng kịp thời, làm việc quá tải kéo dài dễ làm suy kiệt cả tinh thần lẫn thể chất.',
      'Nhắc nhở cân bằng Work-Life',
      'ストレスが 溜まると 〜かねない',
      [
        ['căng thẳng', 'ストレス', 'すとれす'],
        ['làm việc quá tải', '過労 / 働きすぎ', 'かろう / はたらきすぎ'],
      ],
      [
        ['ストレスを解消[かいしょう]しないまま働[はたら]きすぎると、体[からだ]ばかりか心[こころ]の健康[けんこう]まで崩[くず]しかねません。', 'Tổng hợp kiến thức chăm sóc sức khỏe công sở'],
        ['休息[きゅうそく]をとらずに無理[むり]を続[つづ]ければ、心身[しんしん]ともにバランスを崩[くず]す危険[きけん]が高[たか]まります。', 'Chính xác tâm sinh lý với バランス'],
      ],
      ['ストレス', 'ばかりか', 'かねません'],
      [
        ['ストレスを解消する', 'すとれすをかいしょうする', 'Giải tỏa xả stress', 'Cụm từ cố định đi với ストレス: 溜まる (tích tụ) và 解消する (giải tỏa)!'],
        ['バランスを崩す', 'ばらんすをくずす', 'Làm mất cân bằng / suy sụp', 'Dùng cho sức khỏe, dinh dưỡng, tài chính.'],
      ],
      'Khi hỏi ai bị mệt hay suy giảm sức khỏe: 体調を崩す (たいちょうをくずす - đổ bệnh xuống sức).',
    ),
    i3(
      'Việc trì hoãn giải quyết mâu thuẫn nhỏ trong nhóm rất có thể sẽ biến thành sự rạn nứt lớn cho toàn dự án.',
      'Kinh nghiệm quản lý nhóm',
      '放っておくと 〜になりかねない',
      [
        ['trì hoãn / bỏ mặc', '先延ばしする / 放っておく', 'さきのばしする / ほっておく'],
        ['mâu thuẫn', 'トラブル / 意見の対立', 'とらぶる / いけんのたいりつ'],
      ],
      [
        ['チーム内[ない]の小[ちい]さな意見[いけん]の対立[たいりつ]を放[ほう]っておくと、プロジェクト全体[ぜんたい]の大[おお]きな問題[もんだい]になりかねません。', 'Cảnh báo rủi ro đội nhóm chuẩn N2'],
        ['小[ちい]さな誤解[ごかい]も早[はや]めに解決[かいけつ]しなければ、大[おお]きな亀裂[きれつ]につながりかねないのです。', 'Sắc thái quản trị sâu sắc'],
      ],
      ['チーム', 'プロジェクト', 'なりかねません'],
      [
        ['放っておく', 'ほっておく', 'Để mặc kệ phớt lờ nó', 'Thường rút gọn văn nói thành ほっとく!'],
        ['〜につながりかねない', '〜につながりかねない', 'Rất dễ dẫn dây chuyền tới hậu quả xấu', 'Nối つながる + かねない cực tự nhiên!'],
      ],
      'Mẫu kết nối chuỗi nhân quả tiêu cực cực tốt: 小さなミス → 大きな問題につながりかねない.',
    ),
  ],

  'luyen-dich-n2-07-khac-biet-va-chuyen-xau': [
    i3(
      'Thất bại lần này chẳng qua chính là hệ quả trực tiếp của việc chúng ta đã chủ quan không kiểm tra kỹ bước cuối.',
      'Phân tích nguyên nhân cốt lõi',
      '〜に ほかならない (Chính là... chứ không phải gì khác)',
      [
        ['chủ quan / lơ là', '油断', 'ゆだん'],
        ['chẳng qua chính là', 'にほかならない', 'にほかならない'],
      ],
      [
        ['今回[こんかい]の失敗[しっぱい]は、最終[さいしゅう]チェックを怠[おこた]った油断[ゆだん]の結果[けっか]にほかなりません。', 'Chốt nguyên nhân khẳng định dứt khoát bằng にほかならない!'],
        ['うまくいかなかったのは、確認不足[かくにんぶそく]という油断[ゆだん]のせいにほかならないと思[おも]います。', 'Thể hiện tinh thần tự kiểm điểm'],
      ],
      ['失敗', 'チェック', 'にほかなりません'],
      [
        ['Nにほかならない', 'Nにほかならない', 'Chính xác đích thị là N chứ không thể nào khác được', 'Văn phong nghị luận khẳng định chắc nịch lý do cốt lõi!'],
        ['怠る', 'おこたる', 'Lơ là bỏ bê không làm trách nhiệm', 'Động từ trang trọng hay đứng trước 準備・確認・注意.'],
      ],
      'Khi muốn chỉ thẳng bản chất nguyên nhân duy nhất: [Nguyên nhân N] にほかならない.',
    ),
    i3(
      'Bây giờ đang là lúc cấp bách xử lý đơn hàng bị lỗi, làm gì còn tâm trí đâu mà đi ăn tiệc liên hoan nữa!',
      'Từ chối khẩn trương trong tình huống áp lực',
      '〜どころでは ない (Hoàn toàn không phải lúc để...)',
      [
        ['đang lúc khẩn cấp', '緊急対応中', 'きんきゅうたいおうちゅう'],
        ['còn tâm trí đâu mà', 'どころではない', 'どころではない'],
      ],
      [
        ['今[いま]はエラー対応[たいおう]で忙[いそが]しくて、パーティーに行[い]くどころではありませんよ。', 'Thể hiện hoàn cảnh trái ngược căng thẳng bằng どころではない!'],
        ['大量[たいりょう]のトラブルを抱[かか]えていて、ゆっくり飲[の]み会[かい]に参加[さんか]するどころじゃないんです。', 'Khẩu ngữ dồn dập khi đang bù đầu'],
      ],
      ['エラー', 'パーティー', 'どころではありません'],
      [
        ['Vる / N + どころではない', 'どころではない', 'Hoàn cảnh đang bận/nguy cấp quá, hoàn toàn không thể nghĩ tới việc V được!', 'Khác với Vわけにはいかない (vì đạo lý nên kìm); どころではない nhấn HOÀN CẢNH THỰC TẾ QUÁ BẬN/KẸT!'],
        ['抱える', 'かかえる', 'Ôm giữ gánh trên tay hàng đống việc/nợ', 'Động từ đi rất hợp với トラブル / 問題 / 悩み.'],
      ],
      'Câu cửa miệng hài hước hoặc gấp gáp ở Nhật: 遊ぶどころじゃない (làm gì có tâm trạng/thời gian mà đi chơi!).',
    ),
    i3(
      'Sản phẩm ứng dụng học tập này không chỉ dành riêng cho học sinh sinh viên mà còn hữu ích cho cả người đi làm bận rộn.',
      'Mở rộng đối tượng áp dụng',
      '〜に 限らず (Không chỉ gói gọn trong phạm vi...)',
      [
        ['người đi làm', '社会人', 'しゃかいじん'],
        ['không giới hạn ở', 'に限らず', 'にかぎらず'],
      ],
      [
        ['この学習[がくしゅう]アプリは学生[がくせい]に限[かぎ]らず、忙[いそが]しい社会人[しゃかいじん]にも大[おお]いに役立[やくだ]ちます。', 'Mở rộng không giới hạn đối tượng: Nに限らず!'],
        ['若[わか]い世代[せだい]に限[かぎ]らず、どんな年齢[ねんれい]の方[かた]にも使[つか]っていただけます。', 'Văn phong PR chuẩn sản phẩm đại chúng'],
      ],
      ['アプリ', 'に限らず', '社会人'],
      [
        ['Nに限らず', 'Nにかぎらず', 'Không chỉ bó hẹp riêng trong nhóm N mà rộng khắp cả nhóm khác', 'Luôn dùng ngay sau danh từ (không chia động từ!).'],
        ['大いに', 'おおいに', 'Rất nhiều / Cực kỳ đắc lực', 'Phó từ trang trọng nâng nghĩa cho 役立つ!'],
      ],
      'Ghi nhớ phân biệt: Nに限らず (mở rộng phạm vi toàn bộ các đối tượng, vd 男に限らず女も) ↔ Nばかりでなく (chỉ bổ sung thêm 1 đối tượng B).',
    ),
    i3(
      'Với tình trạng tắc đường kẹt cứng dài hàng cây số thế này thì chắc chẳng kịp ra sân bay bằng xe buýt đâu, huống hồ là đi bộ.',
      'Ước lượng mức độ khó',
      '〜どころか (Huống hồ là / Còn lâu mới tới mức)',
      [
        ['sân bay', '空港', 'くうこう'],
        ['huống chi / đừng nói đến', 'どころか', 'どころか'],
      ],
      [
        ['これほどの渋滞[じゅうたい]では、バスで空港[くうこう]に着[つ]くどころか、駅[えき]まで行[い]くことさえ難[むずか]しいです。', 'Đừng nhầm どころではない (không có lúc) với どころか (cách xa một trời một vực)!'],
        ['今日[きょう]は道[みち]がひどく混[こ]んでいて、時間通[じかんどお]りに着[つ]くどころか、一時間[いちじかん]も遅[おく]れてしまいました。', 'Ví dụ tương phản mức độ cực chuẩn của どころか'],
      ],
      ['渋滞', '空港', 'どころか'],
      [
        ['AどころかB', 'AどころかB', 'Chẳng những không đạt được A mà thực tế còn tệ/khác xa gấp bội (tới tận B)!', 'Học viên hay nhầm lẫn どころか và どころではない! どころか = không những không A mà thực chất là B trái ngược hoàn toàn!'],
        ['これほどの', 'これほどの', 'Tầm cỡ mức độ lớn như thế này', 'Bổ nghĩa danh từ mạnh mẽ.'],
      ],
      'Phân biệt cặp song sinh: Xどころではない (đang kẹt quá không rảnh để làm X) ↔ XどころかY (còn lâu mới đạt X, đằng này ngược hẳn lại là Y)!',
    ),
    i3(
      'Động lực thành công của anh ấy không phải điều gì xa vời, chính là thái độ kiên trì không sợ mắc lỗi.',
      'Khẳng định chìa khóa thành công',
      '〜に ほかならない',
      [
        ['bí quyết thành công', '成功の秘訣', 'せいこうのひけつ'],
        ['kiên trì', '粘り強さ / 継続', 'ねばりづよさ / けいぞく'],
      ],
      [
        ['彼[かれ]の成功[せいこう]の秘訣[ひけつ]は、失敗[しっぱい]を恐[おそ]れず粘[ねば]り強[づよ]く続[つづ]けた姿勢[しせい]にほかなりません。', 'Nhấn mạnh chốt lõi thuyết phục bằng にほかなりません'],
        ['ここまで成長[せいちょう]できたのは、間違[まちが]いを恐[おそ]れないチャレンジ精神[せいしん]の結果[けっか]にほかならないのです。', 'Diễn đạt mạnh mẽ tràn đầy cảm hứng'],
      ],
      ['成功', '姿勢', 'にほかなりません'],
      [
        ['粘り強い', 'ねばりづよい', 'Bền bỉ dẻo dai không nản chí', 'Từ vựng mô tả tố chất cực hay trong phỏng vấn Nhật!'],
        ['チャレンジ精神', 'ちゃれんじせいしん', 'Tinh thần dám dấn thân thử thách', 'Kết hợp Katakana và Kanji tự nhiên.'],
      ],
      'Chấm phỏng vấn Nhật cực thích phẩm chất 粘り強さ (sự bền bỉ bám trụ vượt khó).',
    ),
    i3(
      'Mùa hè năm nay nắng nóng kéo dài đến mức ngay cả ban đêm tắt điều hòa đi là không tài nào ngủ nổi.',
      'Miêu tả mức nắng nóng kỷ lục',
      'エアコンどころではない / 〜に 限らず',
      [
        ['tắt điều hòa', 'エアコンを消す', 'えあこんをけす'],
        ['không chỉ ban ngày', '昼間に限らず', 'ひるまにかぎらず'],
      ],
      [
        ['今年[ことし]の夏[なつ]は昼間[ひるま]に限[かぎ]らず夜[よる]も暑[あつ]すぎて、エアコンなしでは眠[ねむ]れないほどです。', 'Dùng 昼間に限らず mở rộng sang cả ban đêm!'],
        ['猛暑[もうしょ]が続[つづ]き、扇風機[せんぷうき]どころかエアコンを一日中[いちにちじゅう]つけていても涼[すず]しくありません。', 'Quạt máy còn chẳng ăn thua huống gì... dùng どころか!'],
      ],
      ['に限らず', 'エアコン', '眠れない'],
      [
        ['猛暑', 'もうしょ', 'Cái nóng gay gắt như thiêu đốt mùa hè Nhật', 'Tin thời sự mùa hè Nhật nhắc từ này hàng ngày (熱中症 say nắng do 猛暑).'],
        ['扇風機どころか', 'せんぷうきどころか', 'Nói chi tới quạt máy (chẳng thấm vào đâu)', 'Dùng どころか tăng nấc tương phản rất rõ!'],
      ],
      'Từ mùa hè Nhật Bản cần biết: 猛暑 (nắng nóng đỉnh điểm), 熱帯夜 (đêm oi nóng >= 25°C), 熱中症 (sốc nhiệt).',
    ),
    i3(
      'Với tình hình giá cả leo thang thế này, lương của tôi chẳng đủ dư đồng nào để đi du lịch nước ngoài cả, nói chi đến mua xe.',
      'Than phiền áp lực chi tiêu',
      '〜どころではない',
      [
        ['giá cả leo thang', '物価高', 'ぶっかだか'],
        ['dư dả', '余裕がある', 'よゆうがある'],
      ],
      [
        ['これだけ物価[ぶっか]が上[あ]がると、新[あたら]しい車[くるま]を買[か]うどころか、海外旅行[かいがいりょこう]に行[い]く余裕[よゆう]もありません。', 'Nối chặt 2 bậc khả năng tài chính bằng どころか'],
        ['物価高[ぶっかだか]のせいで生活[せいかつ]に余裕[よゆう]がなく、今[いま]は旅行[りょこう]どころではないんです。', 'Than thực tế với どころではない'],
      ],
      ['物価', '余裕', 'ありません'],
      [
        ['余裕がある / ない', 'よゆうがある', 'Có dư dả (về tiền, thời gian, tinh thần)', 'Cụm cửa miệng siêu thông dụng của người Nhật!'],
        ['物価高', 'ぶっかだか', 'Tình trạng giá cả đắt đỏ leo thang', 'Nghe mỗi ngày trên bản tin kinh tế Nhật.'],
      ],
      'Mẫu "đủ sức / đủ rảnh / đủ tiền để làm gì": [Vる] 余裕がある / ない (VD: 休む余裕がない).',
    ),
    i3(
      'Bất kể giới tính hay độ tuổi nào, ai có niềm đam mê lập trình đều có thể tham gia khóa đào tạo miễn phí này.',
      'Thông báo tuyển sinh rộng mở',
      '年齢・性別に 限らず',
      [
        ['lập trình', 'プログラミング', 'ぷろぐらみんぐ'],
        ['khóa đào tạo', 'トレーニング / 講座', 'とれーにんぐ / こうざ'],
      ],
      [
        ['性別[せいべつ]や年齢[ねんれい]に限[かぎ]らず、プログラミングに興味[きょうみ]がある方[かた]ならどなたでも無料講座[むりょうこうざ]に参加[さんか]できます。', 'Thông báo chuẩn sắc nét mọi khóa học công nghệ'],
        ['経験[けいけん]の有無[うむ]に限[かぎ]らず、熱意[ねつい]さえあれば誰[だれ]でも応募可能[おうぼかのう]です。', 'Cụm từ thực tế tuyển sinh/tuyển dụng IT'],
      ],
      ['性別', 'に限らず', 'プログラミング'],
      [
        ['プログラミング', 'ぷろぐらみんぐ', 'Lập trình code', 'Gõ puroguramingu → プログラミング.'],
        ['どなたでも', 'どなたでも', 'Bất kỳ ai (dạng lịch sự của だれでも)', 'Nhớ dùng cho thông báo tuyển dụng/khách hàng.'],
      ],
      'Dạng tôn kính thân thiện của だれでも (bất cứ ai) là どなたでも.',
    ),
  ],

  'luyen-dich-n2-08-email-va-tu-choi-mem': [
    i3(
      'Thành thật xin lỗi quý khách, sản phẩm phiên bản giới hạn hiện tại đã hết hàng nên chúng tôi e là không thể đáp ứng yêu cầu giao ngay hôm nay được ạ.',
      'Thư từ chối lịch sự chuyên nghiệp',
      '〜かねます (Không thể làm / từ chối lịch sự)',
      [
        ['phiên bản giới hạn', '限定モデル / 限定商品', 'げんていもでる / げんていしょうひん'],
        ['e là không thể', '〜かねます', '〜かねます'],
      ],
      [
        ['誠[まこと]に申[もう]し訳[わけ]ございませんが、限定[げんてい]モデルはただいま在庫切[ざいこぎ]れのため、本日中[ほんじつちゅう]のご発送[はっそう]はいたしかねます。', 'Kính ngữ kinh doanh đỉnh cao: いたしかねます!'],
        ['あいにく限定商品[げんていしょうひん]が完売[かんばい]しておりまして、ご希望[きぼう]に沿[そ]いかねます。', 'Dùng cụ thể ご希望に沿いかねます (không thể đáp ứng mong muốn)'],
      ],
      ['限定', 'いたしかねます'],
      [
        ['Vます + かねます', 'Vます + かねます', 'Rất lấy làm tiếc nhưng chúng tôi không thể đáp ứng được...', 'Tuyệt đối KHÔNG dùng できません khi từ chối khách hàng Nhật; hãy dùng いたしかねます / お受けしかねます!'],
        ['在庫切れ / 完売', 'ざいこぎれ / かんばい', 'Hết hàng trong kho / Bán hết sạch', 'Từ dùng chính xác trong thương mại điện tử & cửa hàng.'],
      ],
      'Từ khóa từ chối lịch sự chuẩn JLPT N2 công sở: わかりかねます (tôi e không biết rõ), いたしかねます (không thể làm), お答えしかねます (xin phép miễn trả lời).',
    ),
    i3(
      'Ngay sau khi nhận được phản hồi xác nhận từ phía trụ sở chính, tôi sẽ liên lạc báo lại cho anh ngay lập tức.',
      'Cam kết phản hồi qua email công sở',
      '〜次第 (Ngay sau khi xong bước A sẽ lập tức làm B)',
      [
        ['xác nhận', '確認', 'かくにん'],
        ['liên lạc ngay', 'ご連絡いたします', 'ごれんらくいたします'],
      ],
      [
        ['本社[ほんしゃ]からの確認[かくにん]が取[と]れ次第[しだい]、すぐにお客様[きゃくさま]へご連絡[れんらく]いたします。', 'Mẫu N2 vàng trong email công ty Nhật: Vます + 次第!'],
        ['責任者[せきにんしゃ]より返答[へんとう]が届[とど]き次第[しだい]、折[お]り帰[かえ]しメールをお送[おく]りいたします。', 'Cụm từ cố định 折り返し (gọi/nhắn phản hồi ngay lại)'],
      ],
      ['確認', '次第', 'ご連絡'],
      [
        ['Vます + 次第', 'Vます + しだい', 'Ngay tức thì sau khi V vừa hoàn tất (vế sau là hành động tiếp theo của mình)', 'CHÚ Ý: Vế sau của Vます + 次第 KHÔNG dùng cho việc đã xảy ra ở quá khứ! Chỉ dùng cho kế hoạch cam kết trong tương lai gần!'],
        ['折り返しご連絡いたします', 'おりかえしごれんらくいたします', 'Tôi sẽ lập tức phản hồi lại ngay', 'Câu cửa miệng số 1 khi tiếp nhận cuộc gọi công ty ở Nhật.'],
      ],
      'Không nhầm hai chức năng của 次第: 1. Vます + 次第 (ngay sau khi xong sẽ làm: 決まり次第連絡します); 2. N + 次第 (tùy thuộc vào: 努力次第だ)!',
    ),
    i3(
      'Trước khi triển khai cập nhật hệ thống diện rộng, đội kỹ thuật sẽ gửi email thông báo trước ba ngày.',
      'Email thông báo bảo trì trước khi chạy',
      'アップデートに 先立ち',
      [
        ['cập nhật', 'アップデート', 'あっぷでーと'],
        ['diện rộng', '全体 / 大規模', 'ぜんたい / だいきぼ'],
      ],
      [
        ['大規模[だいきぼ]なシステムアップデートに先立[さきだ]ち、三日前[みっかまえ]までに事前[じぜん]の案内[あんない]メールをお送[おく]りいたします。', 'Lịch trình chuẩn văn phòng chuyên nghiệp'],
        ['全社[ぜんしゃ]アップデートに先立[さきだ]って、各部署[かくぶしょ]へメールでお知[し]らせする予定[よてい]です。', 'Cụm từ 事前にお知らせする'],
      ],
      ['システム', 'アップデート', '先立ち'],
      [
        ['〜に先立ち', '〜にさきだち', 'Trước thềm sự kiện', 'Thể cắt gọn 〜に先立ち (trang trọng như viết báo cáo, thông báo nội bộ).'],
        ['アップデート', 'あっぷでーと', 'Cập nhật nâng cấp hệ thống', 'Gõ appude-to → アップデート.'],
      ],
      'Trong văn viết chuẩn Nhật, các từ ghép nối hay cắt đuôi て thành dạng ます trang trọng: にあたり, に際し, に先立ち.',
    ),
    i3(
      'Dù rất cảm kích trước lời mời hợp tác của quý công ty, nhưng vì nguồn lực hiện tại không đủ nên chúng tôi xin phép từ chối lần này.',
      'Thư từ chối hợp tác giữ thiện chí',
      '〜お受け しかねます',
      [
        ['nguồn lực', 'リソース / 人手', 'りそーす / ひとで'],
        ['từ chối lần này', '今回は見送る / お断り', 'こんかいはみおくる / おことわり'],
      ],
      [
        ['せっかくのお誘[さそ]いで大変恐縮[たいへんきょうしゅく]ですが、現在[げんざい]の人員不足[じんいんぶそく]により今回[こんかい]はお受[う]けしかねます。', 'Từ chối giữ thể diện đối tác tối đa: 大変恐縮ですが〜しかねます!'],
        ['貴社[きしゃ]のご提案[ていあん]は魅力的[みりょくてき]ですが、今[いま]のリソースでは対応[たいおう]いたしかねますこと、何卒[なにとぞ]ご容赦[ようしゃ]ください。', 'Độ lịch sự doanh nghiệp bậc nhất với ご容赦ください'],
      ],
      ['大変恐縮ですが', 'しかねます'],
      [
        ['大変恐縮ですが', 'たいへんきょうしゅくですが', 'Xin vô cùng thất lễ / ngại quá nhưng...', 'Đệm từ làm mềm lời từ chối không thể thiếu khi nói với khách/sếp!'],
        ['お受けしかねます', 'おうけしかねます', 'E rằng chúng tôi không thể nhận lời', 'Công thức: お + Vます + しかねます!'],
      ],
      'Bộ khung email từ chối giữ quan hệ lâu dài tại Nhật: せっかくのお話ですが + (lý do) + 今回は見送らせていただきます / いたしかねます.',
    ),
    i3(
      'Tài liệu hợp đồng cần ký đóng dấu ngay sau khi in xong xin hãy gửi chuyển phát nhanh tới chi nhánh Osaka.',
      'Chỉ thị văn phòng liên vùng',
      '〜が 終わり 次第',
      [
        ['đóng dấu', 'ハンコを押す / 押印する', 'はんこをおす / おういんする'],
        ['in xong', '印刷が終わる', 'いんさつがおわる'],
      ],
      [
        ['契約書[けいやくしょ]の印刷[いんさつ]と押印[おういん]が終[お]わり次第[しだい]、すぐ大阪支社[おおさかししゃ]へ郵送[ゆうそう]してください。', 'Chuyển giao khâu tiếp theo ngay khi vừa xong bằng 次第'],
        ['書類[しょるい]へのサインが済[す]み次第[しだい]、速達[そくたつ]で大阪[おおさか]へ送[おく]っていただけますか。', 'Dùng với 速達 (gửi hỏa tốc) + サイン'],
      ],
      ['契約書', '終わり次第', '大阪'],
      [
        ['終わり次第 / 済み次第', 'おわりしだい', 'Ngay sau khi kết thúc xong xuôi', 'Cụm từ điều phối workflow rất tự nhiên tại công sở Nhật.'],
        ['押印する', 'おういんする', 'Đóng con dấu đỏ lên giấy tờ', 'Thay 印鑑を押す trang trọng hơn trong email công việc.'],
      ],
      'Gửi thư hỏa tốc qua bưu điện Nhật gọi là 速達 (そくたつ).',
    ),
    i3(
      'Về yêu cầu giảm giá ba mươi phần trăm cho đơn lẻ này, rất tiếc nhân viên bán hàng như tôi không thể tự quyết định được.',
      'Xử lý khách trả giá vượt thẩm quyền',
      '判断しかねます / 決定いたしかねます',
      [
        ['giảm giá', '値下げ / 割引', 'ねさげ / わりびき'],
        ['tự quyết định', '私の方で判断する', 'わたしのほうではんだんする'],
      ],
      [
        ['三割[さんわり]のお値引[ねび]きにつきましては、私[わたくし]の一存[いちぞん]では判断[はんだん]いたしかねます。', 'Câu từ chối lịch sự chuyên nghiệp giữ ranh giới quyền hạn'],
        ['この割引条件[わりびきじょうけん]は担当者[たんとうしゃ]の私[わたし]だけではお決[き]めしかねますので、上司[じょうし]に確認[かくにん]いたします。', 'Nhẹ nhàng chuyển sang hỏi cấp trên'],
      ],
      ['値引き', '私', 'しかねます'],
      [
        ['〜につきましては', '〜につきましては', 'Về vấn đề này thì xin trả lời rằng...', 'Dạng lịch sự cao hơn について trong giải trình dịch vụ!'],
        ['判断いたしかねます', 'はんだんいたしかねます', 'Tôi e không đủ thẩm quyền tự quyết', 'Văn phong đàm phán Nhật bản rất chuẩn mực.'],
      ],
      'Từ dùng khi khách đòi vượt quyền của bạn: 上司に確認のうえ折り返しご連絡いたします (để tôi hỏi sếp rồi liên lạc lại ngay).',
    ),
    i3(
      'Khi có bất kỳ thay đổi nào về danh sách khách tham dự, xin vui lòng báo cho ban thư ký biết chậm nhất trước ngày họp ba ngày.',
      'Thông báo hạn cuối đăng ký',
      '〜までに お知らせ くださいますよう',
      [
        ['danh sách', 'リスト / 名簿', 'りすと / めいぼ'],
        ['ban thư ký', '事務局', 'じむきょく'],
      ],
      [
        ['参加者[さんかしゃ]のリストに変更[へんこう]がございましたら、開催[かいさい]の三日前[みっかまえ]までに事務局[じむきょく]へお知[し]らせください。', 'Văn phong sự kiện/hội nghị chính quy'],
        ['出席者[しゅっせきしゃ]の変更[へんこう]がある際[さい]は、遅[おく]くとも三日前[みっかまえ]までにご連絡[れんらく]くださいますようお願[ねが]いいたします。', 'Mẫu thư điện tử tiêu chuẩn cấp cao 〜くださいますよう'],
      ],
      ['リスト', '変更', '事務局'],
      [
        ['遅くとも〜までに', 'おそくとも〜までに', 'Chậm nhất muộn nhất là trước thời hạn...', 'Ràng buộc deadline lịch thiệp nhưng chắc chắn!'],
        ['事務局', 'じむきょく', 'Ban thư ký / Ban tổ chức hành chính', 'Đầu mối liên hệ chuẩn ở Nhật.'],
      ],
      'Gặp email hội thảo/trường học Nhật hầu như luôn thấy câu kết: 〜くださいますようお願い申し上げます.',
    ),
    i3(
      'Kết quả kiểm tra năng lực ứng viên sẽ được gửi qua email cho tất cả mọi người ngay sau khi hội đồng chấm xong.',
      'Thư xác nhận sau phỏng vấn',
      '確定 次第、メールにて ご案内します',
      [
        ['kết quả', '結果', 'けっか'],
        ['thông báo', 'ご案内 / お知らせ', 'ごあんない / おしらせ'],
      ],
      [
        ['選考結果[せんこうけっか]につきましては、決[き]まり次第[しだい]、全員[ぜんいん]にメールにてご案内[あんない]いたします。', 'Chuẩn email nhân sự Nhật (にて = bằng phương tiện email)!'],
        ['審査[しんさ]が終了[しゅうりょう]し次第[しだい]、応募者[おうぼしゃ]の皆[みな]さまへ個別[こべつ]にご連絡[れんらく]差[さ]し上[あ]げます。', 'Lịch sự trân trọng ứng viên'],
      ],
      ['結果', '決まり次第', 'メール'],
      [
        ['メールにて', 'めーるにて', 'Bằng email / Qua hòm thư điện tử', 'Trợ từ văn viết にて tương đương lịch sự của で chỉ công cụ/nơi chốn!'],
        ['選考結果', 'せんこうけっか', 'Kết quả xét tuyển', 'Cụm từ cố định HR Nhật Bản.'],
      ],
      'Trong email trang trọng: thay 会社で・メールで bằng 弊社にて・メールにて tạo đẳng cấp ngay lập tức!',
    ),
  ],

  'luyen-dich-n2-09-phan-tich-du-lieu-va-luan-diem': [
    i3(
      'Bất kể trình độ xuất phát điểm hay độ tuổi nào, ai kiên trì ôn tập mỗi ngày đều có thể cải thiện phát âm rõ rệt.',
      'Khẳng định phương pháp công bằng',
      'N を 問わず (Bất kể không phân biệt N)',
      [
        ['trình độ / độ tuổi', 'レベルや年齢', 'れべるやねんれい'],
        ['bất kể', 'を問わず', 'をとわず'],
      ],
      [
        ['最初[さいしょ]のレベルや年齢[ねんれい]を問[と]わず、毎日[まいにち]コツコツ練習[れんしゅう]を続[つづ]ければ誰[だれ]でも発音[はつおん]が良[よ]くなります。', 'Nhấn không phân biệt điều kiện bằng を問わず!'],
        ['これまでの経験[けいけん]の有無[うむ]を問[と]わず、継続[けいぞく]した人[ひと]ほど確[たし]かに上達[じょうたつ]するものです。', 'Văn phong thuyết phục chặt chẽ'],
      ],
      ['レベル', '年齢', 'を問わず'],
      [
        ['Nを問わず', 'Nをとわず', 'Bất kể, không phân biệt yếu tố N', 'Cực hay đi theo cặp đối lập: 男女を問わず (nam nữ), 国籍を問わず (quốc tịch), 天気を問わず (nắng mưa)!'],
        ['上達する', 'じょうたつする', 'Tiến bộ lên tay rõ rệt', 'Động từ chỉ sự giỏi lên về kỹ năng, ngôn ngữ, thể thao!'],
      ],
      'Mẹo: Gặp các danh từ ghép có hai mặt (男女, 年齢, 経験の有無, 昼夜) → lựa chọn số 1 là 〜を問わず!',
    ),
    i3(
      'Dựa trên dữ liệu phản hồi của hơn năm trăm người dùng tháng vừa qua, đội ngũ kỹ thuật đã cải tiến lại màn hình chính.',
      'Báo cáo phát triển sản phẩm theo dữ liệu',
      '〜を もとに / を 踏まえて',
      [
        ['phản hồi', 'フィードバック', 'ふぃーどばっく'],
        ['cải tiến', '改善します', 'かいぜんします'],
      ],
      [
        ['先月[せんげつ]の五百人[ごひゃくにん]以上[いじょう]のユーザーからのフィードバックをもとに、ホーム画面[がめん]を改善[かいぜん]しました。', 'Lấy làm nền tảng vật liệu gốc xây dựng: をもとに!'],
        ['実際[じっさい]のアンケート結果[けっか]を踏[ふ]まえて、デザインをより見[み]やすく作り直[つくりなお]しました。', 'Căn cứ thực trạng đánh giá bước tiếp bằng を踏まえて'],
      ],
      ['ユーザー', 'フィードバック', 'をもとに'],
      [
        ['〜をもとに', '〜をもとに', 'Lấy A làm dữ liệu/nguyên liệu nền tảng để làm ra B', 'Dùng cho tiểu thuyết dựa trên chuyện thật, sản phẩm cải tiến từ ý kiến khách hàng!'],
        ['〜を踏まえて', '〜をふまえて', 'Dựa trên việc đã cân nhắc đánh giá tình hình thực tế A để vạch ra bước B', 'Văn phong chiến lược doanh nghiệp cực chuẩn!'],
      ],
      'Từ khóa văn hóa sản xuất Nhật nổi tiếng thế giới: 改善 (かいぜん - liên tục cải tiến hoàn thiện từng ngày!).',
    ),
    i3(
      'Theo thống kê gần đây, số lượng thanh niên thích du lịch trải nghiệm một mình có xu hướng gia tăng liên tục.',
      'Phân tích xu hướng số liệu',
      '増加する 傾向に ある',
      [
        ['số liệu thống kê', '統計データ', 'とうけいでーた'],
        ['có xu hướng', '傾向にある', 'けいこうにある'],
      ],
      [
        ['最近[さいきん]の統計[とうけい]によると、一人旅[ひとりたび]を好[この]む若者[わかもの]が増[ふ]える傾向[けいこう]にあります。', 'Kết thúc nhận xét xu hướng bằng 傾向にある!'],
        ['近頃[ちかごろ]のデータでは、単独[たんどく]で旅行[りょこう]を楽[たの]しむ若[わか]い世代[せだい]が増加傾向[ぞうかけいこう]にあるようです。', 'Cụm từ văn phong báo chí 増加傾向'],
      ],
      ['一人旅', '増える', '傾向にあります'],
      [
        ['Vる / Nの + 傾向にある', 'けいこうにある', 'Có xu hướng diễn biến nghiêng về chiều đó', 'Cực kỳ hay xuất hiện trong phần Đọc hiểu biểu đồ/thống kê JLPT N2!'],
        ['好む', 'このむ', 'Ưa chuộng thích làm', 'Văn viết của 好き!'],
      ],
      'Khung câu ăn điểm viết luận/báo cáo N2: 〜によると、〜が増える(・減る)傾向にある ("Theo thống kê..., có xu hướng tăng/giảm...").',
    ),
    i3(
      'Xét trên thực tế tỷ lệ người già ngày càng cao tại địa phương, việc thiết kế hệ thống giao thông thân thiện hơn là điều cấp bách.',
      'Phân tích quy hoạch xã hội',
      '〜を 踏まえて',
      [
        ['tỷ lệ người già', '高齢化率', 'こうれいかりつ'],
        ['cấp bách', '急務 / 不可欠', 'きゅうむ / ふかけつ'],
      ],
      [
        ['地域[ちいき]の高齢化[こうれいか]が進[すす]んでいる現状[げんじょう]を踏[ふ]まえて、誰[だれ]もが使[つか]いやすい交通[こうつう]システムを整[ととの]えることが急務[きゅうむ]です。', 'Cân nhắc bối cảnh thực tế xã hội bằng を踏まえて + 急務!'],
        ['お年寄[としよ]りが増[ふ]えている現実[げんじつ]を踏[ふ]まえ、さらに移動[いどう]しやすい街[まち]づくりが求[もと]められています。', 'Văn phong kiến nghị xã hội chuẩn N2'],
      ],
      ['を踏まえて', 'システム', '交通'],
      [
        ['現状を踏まえて', 'げんじょうをふまえて', 'Trên cơ sở nhận thức rõ thực trạng hiện nay', 'Cặp danh từ hay đi đầu câu lập luận chiến lược!'],
        ['システムを整える', 'しすてむをととのえる', 'Hoàn thiện chỉnh đốn hệ thống', 'Động từ 整える (sắp xếp chỉnh chu cho đi vào quỹ đạo).'],
      ],
      'Ba từ báo cáo tình hình thực tế N2 hay nhất: 現状を踏まえて (nhận thức thực trạng), 問題点を受け止めて (tiếp thu tồn đọng).',
    ),
    i3(
      'Dựa vào dữ liệu lịch sử làm bài của người học, trí tuệ nhân tạo sẽ điều chỉnh lại độ khó của bộ câu hỏi.',
      'Giải thích cơ chế AI thích ứng',
      '〜を もとに 調整します',
      [
        ['lịch sử làm bài', '学習履歴データ', 'がくしゅうりれきでーた'],
        ['độ khó', '難易度', 'なんいど'],
      ],
      [
        ['学習者[がくしゅうしゃ]の履歴[りれき]データをもとに、AIが問題[もんだい]の難易度[なんいど]を自動的[じどうてき]に調整[ちょうせい]します。', 'Giải thích chính xác bản chất Adaptive AI'],
        ['これまで解[と]いた結果[けっか]をもとに、AIシステムが次[つぎ]の出題[しゅつだい]レベルを最適[さいてき]に調整[ちょうせい]してくれるのです。', 'Sáng nghĩa và hiện đại'],
      ],
      ['データ', 'をもとに', 'AI'],
      [
        ['難易度', 'なんいど', 'Mức độ khó dễ', 'Quen thuộc trong giáo dục và lập trình game/thi cử!'],
        ['履歴', 'りれき', 'Lịch sử quá trình đã qua', 'Cũng có trong 履歴書 (sơ yếu lý lịch CV).'],
      ],
      'Khái niệm thuật toán cá nhân hóa trong giáo dục số Nhật gọi là 適応型学習 (てきおうがたがくしゅう) / アダプティブラーニング!',
    ),
    i3(
      'Trong những năm gần đây, các doanh nghiệp Nhật Bản có xu hướng chuyển dần từ họp giấy tốn kém sang sử dụng tài liệu số.',
      'Xu hướng chuyển đổi xanh công sở',
      '〜から 〜へ 移行する 傾向に ある',
      [
        ['tài liệu giấy', '紙の資料', 'かみのしりょう'],
        ['tài liệu số', 'デジタルデータ', 'でじたるでーた'],
      ],
      [
        ['近年[きんねん]、日本[にほん]の企業[きぎょう]では紙[かみ]の資料[しりょう]からデジタルデータへ移行[いこう]する傾向[けいこう]にあります。', 'Diễn đạt sự dịch chuyển phương thức kinh doanh rất chuẩn N2'],
        ['ペーパーレス化[か]が進[すす]む中[なか]、タブレットなどで資料[しりょう]を共有[きょうゆう]する職場[しょくば]が増[ふ]えつつあります。', 'Cụm từ văn hóa công ty hiện đại Nhật: ペーパーレス!'],
      ],
      ['デジタル', 'データ', '傾向にあります'],
      [
        ['ペーパーレス化', 'ぺーぱーれすか', 'Không dùng giấy tờ (Paperless)', 'Xu hướng lớn tại các văn phòng Nhật hiện nay!'],
        ['移行する', 'いこうする', 'Dịch chuyển chuyển đổi sang trạng thái mới', 'Kết hợp tự nhiên: AからBへ移行する.'],
      ],
      'Văn phòng hiện đại Nhật rất chuộng các từ ghép hậu tố 〜化 (hóa): ペーパーレス化 (phi giấy tờ), デジタル化 (số hóa), グローバル化 (toàn cầu hóa).',
    ),
    i3(
      'Khảo sát cho thấy dù bận rộn, thế hệ nhân viên trẻ vẫn sẵn sàng chi tiêu nhiều hơn cho việc học kỹ năng và trải nghiệm du lịch.',
      'Phân tích hành vi tiêu dùng mới',
      '〜に お金を かける 傾向に ある',
      [
        ['kỹ năng', 'スキル', 'すきる'],
        ['khảo sát', '調査 / アンケート', 'ちょうさ / あんけーと'],
      ],
      [
        ['調査[ちょうさ]によると、若[わか]い会社員[かいしゃいん]ほど忙[いそが]しくてもスキルアップや旅行[りょこう]にお金[かね]をかける傾向[けいこう]にあります。', 'Báo cáo tiêu dùng chuẩn JLPT N2'],
        ['アンケート結果[けっか]からは、自己投資[じことうし]や体験[たいけん]を重視[じゅうし]する若者[わかもの]が増[ふ]えていることがわかります。', 'Từ vựng kinh tế thực tế: 自己投資 (tự đầu tư bản thân)!'],
      ],
      ['アンケート', 'スキル', '傾向にあります'],
      [
        ['お金をかける', 'おかねをかける', 'Chi tiền đầu tư vào...', 'Đầu tư tiền bạc/thời gian dùng động từ かける (時間をかける / お金をかける).'],
        ['スキルアップ', 'すきるあっぷ', 'Nâng cấp trình độ kỹ năng', 'Từ khóa công việc siêu phổ biến ở Nhật!'],
      ],
      'Cặp động từ đầu tư công sức: 時間をかける (tốn thời gian), 手間をかける (tốn công sức), お金をかける (đầu tư tiền).',
    ),
    i3(
      'Bất kể kết quả thử nghiệm ban đầu có đạt kỳ vọng hay chưa, chúng ta đều cần phân tích nguyên nhân kỹ càng trước khi kết luận.',
      'Nguyên tắc nghiên cứu khoa học',
      '成功か どうかを 問わず / 踏まえて',
      [
        ['thử nghiệm', 'テスト / 実験', 'てすと / じっけん'],
        ['kết luận', '結論を出す', 'けつろんをだす'],
      ],
      [
        ['テストの結果[けっか]が思[おも]いどおりだったかどうかを問[と]わず、結論[けつろん]を出[だ]す前[まえ]に原因[げんいん]を分析[ぶんせき]すべきです。', 'Cấu trúc sắc nét 〜かどうかを問わず!'],
        ['実験[じっけん]の成否[せいひ]にかかわらず、データを冷静[れいせい]に分析[ぶんせき]したうえで次[つぎ]の判断[はんだん]を下[くだ]しましょう。', 'Lập luận khoa học với 成否にかかわらず'],
      ],
      ['テスト', 'を問わず', '原因'],
      [
        ['〜かどうかを問わず', '〜かどうかをとわず', 'Bất chấp việc có đạt thế hay không thì đều phải...', 'Dùng câu nghi vấn lồng trước を問わず rất đắt giá!'],
        ['結論を出す', 'けつろんをだす', 'Đưa ra kết luận cuối cùng', 'Động từ ra kết quả là 出す (giống 答えを出す, 結果を出す).'],
      ],
      'Cặp biến thể cấp cao hơn tương tự を問わず là にかかわらず (không phụ thuộc vào biến số phía trước).',
    ),
  ],

  'luyen-dich-n2-10-luan-diem-va-ket-luan': [
    i3(
      'Để tránh xảy ra lại sự cố tương tự trong tương lai, công ty không nên chỉ sửa lỗi bề ngoài mà cần xem xét lại toàn bộ quy trình.',
      'Đề xuất cải tổ hệ thống',
      '〜べきでは ないか (Chẳng phải là nên... hay sao?)',
      [
        ['sự cố tương tự', '同様のトラブル', 'どうようのとらぶる'],
        ['xem xét lại', '見直す', 'みなおす'],
      ],
      [
        ['同様[どうよう]のトラブルを防[ふせ]ぐため、表面[ひょうめん]だけを直[なお]すのではなく、仕組[しく]み全体[ぜんたい]を見直[みなお]すべきではないでしょうか。', 'Đặt câu hỏi đề xuất lịch sự đầy sức nặng: べきではないでしょうか!'],
        ['再発防止[さいはつぼうし]のために、プロセス全体[ぜんたい]を根本[こんぽん]から見直[みなお]すべきではないかと思[おも]います。', 'Từ vựng chuẩn quản trị rủi ro 再発防止 (phòng ngừa tái phát)'],
      ],
      ['トラブル', '見直す', 'べきでは'],
      [
        ['見直す', 'みなおす', 'Rà soát đánh giá lại toàn diện để cải thiện', 'Động từ ghép 〜直す làm lại cho chuẩn (見直す, 作り直す, 考え直す)!'],
        ['〜べきではないか', '〜べきではないか', 'Chẳng phải là chúng ta nên làm vậy sao?', 'Mềm mại hơn べきだ nhưng giàu sức thuyết phục người nghe đồng thuận!'],
      ],
      'Góp ý mang tính xây dựng trong cuộc họp công ty Nhật: kết câu bằng 〜てはいかがでしょうか hoặc 〜べきではないでしょうか.',
    ),
    i3(
      'Nếu không có biện pháp giải quyết tận gốc rễ nguyên nhân thì tình trạng tắc nghẽn này rồi cũng chẳng còn cách nào khác ngoài việc lặp lại.',
      'Kết luận tính bức thiết',
      '〜ほか ない (Không còn cách nào khác ngoài việc...)',
      [
        ['tận gốc rễ', '根本的', 'こんぽんてき'],
        ['lặp lại', '繰り返す', 'くりかえす'],
      ],
      [
        ['原因[げんいん]を根本的[こんぽんてき]に解決[かいけつ]しない限[かぎ]り、この混雑[こんざつ]はこれからも繰[く]り返[かえ]されるほかありません。', 'Chốt thực tế không tránh khỏi bằng ほかありません!'],
        ['元[もと]の原因[げんいん]を取[と]り除[のぞ]かなければ、同[おな]じ問題[もんだい]が続[つづ]くほかないと思[おも]います。', 'Mạch lạc súc tích'],
      ],
      ['根本的', '解決', 'ほかありません'],
      [
        ['Vる + ほかない', 'Vる + ほかない', 'Không còn lựa chọn/kịch bản nào khác ngoài việc...', 'Văn viết trang trọng hơn của しかない!'],
        ['根本的に', 'こんぽんてきに', 'Từ tận gốc rễ nền tảng', 'Cặp từ nghị luận N2: 表面的 (bề nổi) ↔ 根本的 (tận gốc).'],
      ],
      'Trong văn viết N2, ưu tiên dùng ほかない / よりほかない / ほか仕方がない thay cho chữ しかない hay dùng khi nói!',
    ),
    i3(
      'Chính vì ngôn ngữ luôn phản ánh văn hóa và lối sống của một dân tộc nên học tiếng Nhật cũng chính là học cách thấu hiểu con người Nhật Bản.',
      'Chân lý đúc kết',
      '〜ものだ (Bản chất chân lý)',
      [
        ['phản ánh', '反映する', 'はんえいする'],
        ['lối sống', '生き方 / 暮らし方', 'いきかた / くらし'],
      ],
      [
        ['言葉[ことば]はその国[くに]の文化[ぶんか]や暮[く]らし方[かた]を反映[はんえい]するものだからこそ、日本語[にほんご]を学[まな]ぶことは日本[にほん]の心[こころ]を知[し]ることにもなるのです。', 'Chân lý phổ quát dùng ものだ'],
        ['言語[げんご]とは文化[ぶんか]を映[うつ]し出[だ]す鏡[かがみ]のようなものだと思[おも]います。', 'Ví von hình ảnh tự nhiên'],
      ],
      ['文化', '反映', 'もの'],
      [
        ['反映する', 'はんえいする', 'Phản ánh bộc lộ lên', 'Dùng với văn hóa, suy nghĩ, thời đại (時代を反映する).'],
        ['〜ものだからこそ', '〜ものだからこそ', 'Chính bởi vì bản chất vốn dĩ như vậy nên mới càng...', 'Tăng cường lý lẽ thuyết phục.'],
      ],
      'Cụm nghị luận văn hóa kinh điển: 言葉は文化を映す鏡 (ngôn ngữ là tấm gương phản chiếu văn hóa).',
    ),
    i3(
      'Việc học tập suốt đời không chỉ giúp mỗi cá nhân thích nghi với công nghệ mới mà còn mang lại sự tự tin ở tuổi trung niên.',
      'Luận điểm giáo dục hiện đại',
      '〜だけでなく 〜も もたらす',
      [
        ['thích nghi', '適応する / 順応する', 'てきおうする / じゅんのうする'],
        ['mang lại', 'もたらす / 与える', 'もたらす / あたえる'],
      ],
      [
        ['生涯学習[しょうがいがくしゅう]は新[あたら]しいテクノロジーに適応[てきおう]できるだけでなく、年齢[ねんれい]を重[かさ]ねてからの自信[じしん]ももたらしてくれます。', 'Chữ đắt giá văn viết: もたらす (mang lại hệ quả tốt/xấu)!'],
        ['何歳[なんさい]になっても学[まな]び続[つづ]けることで、変化[へんか]への対応力[たいおうりょく]と揺[ゆ]るぎない自信[じしん]が育[そだ]ちます。', 'Văn phong N2 chín chắn'],
      ],
      ['テクノロジー', 'だけでなく', '自信'],
      [
        ['年齢を重ねる', 'ねんれいをかさねる', 'Càng thêm tuổi tác trải nghiệm', 'Cách nói lịch sự trang nhã hơn 年を取る!'],
        ['もたらす', 'もたらす', 'Mang đến dẫn tới (cơ hội, lợi ích, ảnh hưởng)', 'Động từ văn viết cấp cao thay cho 運ぶ / くれる.'],
      ],
      'Thay cách nói già đi thành lịch thiệp: 年齢を重ねる (tích lũy thêm năm tháng tuổi đời).',
    ),
    i3(
      'Khi đánh giá hiệu quả làm việc của nhân viên mới, nhà quản lý không nên chỉ nhìn vào tốc độ mà cần xem cả mức độ chính xác nữa.',
      'Góp ý phương pháp đánh giá',
      '〜だけではなく 〜も 評価する べきだ',
      [
        ['tốc độ', 'スピード', 'すぴーど'],
        ['mức độ chính xác', '正確さ', 'せいかくさ'],
      ],
      [
        ['新人[しんじん]の仕事[しごと]を評価[ひょうか]する際[さい]は、スピードばかりでなく正確[せいかく]さや丁寧[ていねい]さにも目[め]を向[む]けるべきではないでしょうか。', 'Khuyên công bằng toàn diện bằng ばかりでなく + べきではないでしょうか'],
        ['単[たん]に早[はや]さだけを見[み]るのではなく、ミスが少[すく]ないかという正確性[せいかくせい]もバランスよく評価[ひょうか]すべきです。', 'Cụm từ chuyên môn HR: 正確性・バランスよく'],
      ],
      ['スピード', '正確', 'べき'],
      [
        ['目を向ける', 'めをむける', 'Hướng ánh mắt quan tâm chú ý tới', 'Thành ngữ N2 cực chuẩn thay cho 見る・注意する!'],
        ['バランスよく', 'ばらんすよく', 'Một cách cân đối hài hòa', 'Dùng trong cả dinh dưỡng, học tập lẫn đánh giá công việc.'],
      ],
      'Thành ngữ với 目 (め - mắt) hay thi N2: 目を向ける (hướng sự chú ý tới), 目を通す (đọc lướt xem qua tài liệu), 目に留まる (đập vào mắt).',
    ),
    i3(
      'Dù có tranh luận sôi nổi tới mấy mà cuối cùng không chốt ra hành động cụ thể thì cuộc họp cũng trở nên vô nghĩa.',
      'Đúc kết hiệu quả hội họp',
      '〜ても、〜なければ 意味が ない',
      [
        ['tranh luận', '議論する', 'ぎろんする'],
        ['cụ thể', '具体的', 'ぐたいてき'],
      ],
      [
        ['どれほど熱心[ねっしん]に議論[ぎろん]しても、最後[さいご]に具体的[ぐたいてき]なアクションが決[き]まらなければ会議[かいぎ]の意味[いみ]がありません。', 'Kết luận thẳng thắn hiệu quả họp với アクション!'],
        ['いくら意見[いけん]を出[だ]し合[あ]っても、実行[じっこう]につながる結論[けつろん]を出[だ]さなくては時間[じかん]の無駄[むだ]になってしまいます。', 'Thực tế quản trị nhóm'],
      ],
      ['議論', '具体的', 'アクション'],
      [
        ['アクション', 'あくしょん', 'Hành động bước tiếp theo (Next action)', 'Cực kỳ phổ biến trong hội họp startup/IT tại Nhật!'],
        ['出し合う', 'だしあう', 'Cùng nhau đóng góp chia sẻ ý kiến', 'Hậu tố 〜合う biểu thị tác động tương hỗ qua lại hai chiều!'],
      ],
      'Gặp hậu tố 〜合う: 話し合う (cùng trao đổi), 助け合う (giúp đỡ lẫn nhau), 支え合う (nâng đỡ nhau).',
    ),
    i3(
      'Nếu không muốn bị bỏ lại phía sau trong thời đại thay đổi chóng mặt này, ta đành phải chủ động làm mới kỹ năng của bản thân thôi.',
      'Khẳng định tinh thần tự học',
      'アップデートして いく ほかない',
      [
        ['thời đại thay đổi', '変化の激しい時代', 'へんかのはげしいじだい'],
        ['bị bỏ lại', '取り残される', 'とりのこされる'],
      ],
      [
        ['変化[へんか]の激[はげ]しいこの時代[じだい]に取[と]り残[のこ]されないためには、自分[じぶん]からスキルをアップデートしていくほかありません。', 'Phối hợp đẹp 取り残される (bị bỏ lại phía sau) + アップデート + ほかありません!'],
        ['時代[じだい]の波[なみ]についていくには、常[つね]に自分自身[じぶんじしん]の知識[ちしき]を磨[みが]き直[なお]すしかないのです。', 'Diễn đạt mạnh mẽ giàu hình ảnh'],
      ],
      ['取り残され', 'スキル', 'アップデート'],
      [
        ['取り残される', 'とりのこされる', 'Bị bỏ rơi rớt lại phía sau', 'Bị động hay gặp khi nói về biến chuyển thời đại công nghệ!'],
        ['変化の激しい時代', 'へんかのはげしいじだい', 'Thời đại biến động nhanh chóng khốc liệt', 'Cụm mở đầu bài luận kinh điển N2-N1!'],
      ],
      'Cụm mở bài nghị luận đắt giá nhất ở JLPT N2/N1: 変化の激しい現代社会において ("Trong xã hội hiện đại biến đổi nhanh chóng ngày nay...").',
    ),
    i3(
      'Để xây dựng một môi trường làm việc an toàn và tôn trọng sự đa dạng, sự lắng nghe từ mỗi thành viên là điều không thể thiếu.',
      'Kết luận tổng thể văn hóa công sở',
      '〜には 〜が 不可欠だ / 欠かせない',
      [
        ['đa dạng', '多様性 / ダイバーシティ', 'たようせい / だいばーしてぃ'],
        ['không thể thiếu', '欠かせない', 'かかせない'],
      ],
      [
        ['多様性[たようせい]を認[みと]め合[あ]う安心[あんしん]できる職場[しょくば]をつくるには、一人[ひとり]ひとりの耳[みみ]を傾[かたむ]ける姿勢[しせい]が欠[か]かせません。', 'Dùng kết luận chuẩn mực 欠かせない (không thể thiếu được)!'],
        ['ダイバーシティを尊重[そんちょう]するよいチームを築[きず]くために、お互[たが]いの話[はなし]をしっかり聞[き]くことが不可欠[ふかけつ]です。', 'Dùng tính từ trang trọng 不可欠 (bất khả khuyết = không thể thiếu)'],
      ],
      ['多様性', '欠かせません'],
      [
        ['欠かせない', 'かかせない', 'Không thể thiếu vắng được', 'Cặp đồng nghĩa cực chuẩn để chốt kết bài luận N2: 〜が欠かせない / 〜が不可欠だ!'],
        ['ダイバーシティ', 'だいばーしてぃ', 'Tính đa dạng văn hóa/giới/thế hệ', 'Từ khóa quản trị nhân sự hiện đại tại Nhật.'],
      ],
      'Để kết đoạn hoàn hảo mang sức nặng thuyết phục: 欠かせない (văn tự nhiên sâu sắc) hoặc 不可欠だ (văn học thuật súc tích).',
    ),
  ],
};

export const EXTRA_SETS_N2: TranslationSetSeed[] = [
  {
    slug: 'luyen-dich-n2-11-dam-phan-kinh-doanh-va-hop-dong-n2',
    level: 'N2',
    orderIndex: 11,
    difficulty: 1,
    title: 'Bài 11: Thương lượng Hợp đồng, Báo giá & Chăm sóc Khách hàng B2B (N2)',
    topic: 'Thương mại & Giao dịch doanh nghiệp',
    description:
      'Làm chủ tiếng Nhật thương mại thực chiến N2: đàm phán điều kiện, báo giá (見積もり), xử lý trễ tiến độ (納期) và giữ quan hệ đối tác lâu dài.',
    targetGrammar: [
      {
        pattern: '〜につき / 〜に際して / 〜に先立ち',
        meaning: 'Ngữ pháp thủ tục hợp đồng và thông báo chính thức',
        usageNote: 'Nâng cấp sự chuẩn xác chuyên nghiệp trong email doanh nghiệp.',
      },
      {
        pattern: '〜かねます / 〜次第 / 〜うえで',
        meaning: 'Từ chối giữ thể diện, cam kết tiến độ và chốt quyết định',
        usageNote: 'Các mẫu xương sống của bài thi đọc hiểu Business N2.',
      },
    ],
    coreVocab: [
      { word: '見積もり', reading: 'みつもり', meaning: 'Báo giá dự toán' },
      { word: '納期', reading: 'のうき', meaning: 'Hạn giao hàng' },
      { word: '契約書', reading: 'けいやくしょ', meaning: 'Văn bản hợp đồng' },
      { word: 'コスト', reading: 'こすと', meaning: 'Chi phí' },
      { word: 'クライアント', reading: 'くらいあんと', meaning: 'Khách hàng B2B' },
      { word: '交渉', reading: 'こうしょう', meaning: 'Đàm phán thương lượng' },
      { word: '検討', reading: 'けんとう', meaning: 'Xem xét cân nhắc' },
      { word: '承諾', reading: 'しょうだく', meaning: 'Chấp thuận đồng ý' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Xin gửi đính kèm bảng báo giá chi tiết theo đúng yêu cầu quy mô dự án của quý công ty.',
        'Gửi email báo giá đối tác',
        '〜に 沿って / 〜を 添付いたします',
        [
          ['bảng báo giá', 'お見積書', 'おみつもりしょ'],
          ['đính kèm', '添付いたします', 'てんぷいたします'],
        ],
        [
          ['貴社[きしゃ]のご要望[ようぼう]に沿[そ]って作成[さくせい]いたしましたお見積書[みつもりしょ]をメールに添付[てんぷ]いたします。', 'Email chuẩn mực doanh nghiệp Nhật 100%'],
          ['ご提示[ていじ]いただいた条件[じょうけん]に基[もと]づく詳細[しょうさい]な見積[みつもり]データを添付[てんぷ]にてお送[おく]りいたします。', 'Dùng với 添付にて・データ'],
        ],
        ['見積書', '添付', 'に沿って'],
        [
          ['添付いたします', 'てんぷいたします', 'Em xin phép đính kèm file', 'Chữ không thể thiếu khi gửi file báo giá/CV qua mail!'],
          ['貴社', 'きしゃ', 'Quý công ty (chỉ dùng trong văn viết)', 'Khi nói miệng phải đổi sang 御社 (おんしゃ)!'],
        ],
        'Quy tắc bất di bất dịch trong giao tiếp Nhật: Email/tài liệu viết là 貴社 (きしゃ), nói chuyện/phỏng vấn là 御社 (おんしゃ)!',
      ),
      itemWithDiff(
        2,
        1,
        'Vì cần thêm thời gian rà soát lại phần chi phí vận chuyển, chúng tôi xin phép xem xét rồi trả lời vào thứ Sáu.',
        'Xin gia hạn phản hồi trong đàm phán',
        '検討の うえ、回答いたします',
        [
          ['chi phí', 'コスト', 'こすと'],
          ['xem xét', '検討します', 'けんとうします'],
        ],
        [
          ['配送[はいそう]コストを再確認[さいかくにん]いたしたく、社内[しゃない]で検討[けんとう]のうえ今週金曜日[こんしゅうきんようび]にご回答[かいとう]いたします。', 'Chuyên nghiệp với 検討のうえ'],
          ['送料[そうりょう]などの条件[じょうけん]をもう少[すこ]し精査[せいさ]したうえで、今週[こんしゅう]金曜[きんよう]までにお返事[へんじ]させていただきます。', 'Chủ động hẹn ngày phản hồi với 〜させていただきます!'],
        ],
        ['コスト', '検討', '回答'],
        [
          ['検討のうえ / 検討したうえで', 'けんとうのうえ', 'Sau khi cân nhắc xem xét kỹ', 'Cụm từ chuyên môn trả lời trì hoãn lịch sự tại công sở!'],
          ['ご回答', 'ごかいとう', 'Trả lời chính thức (câu hỏi/đề nghị)', 'Trang trọng hơn お返事 trong hợp đồng.'],
        ],
        'Cụm "để tôi xem xét lại nội bộ công ty": 社内で検討いたします.',
      ),
      itemWithDiff(
        3,
        1,
        'Để giữ đúng hạn giao hàng đã cam kết với khách hàng B2B, đội sản xuất phải đẩy nhanh tiến độ từng công đoạn.',
        'Quản lý tiến độ giao hàng',
        '納期を 守る ために',
        [
          ['hạn giao hàng', '納期', 'のうき'],
          ['khách hàng', 'クライアント', 'くらいあんと'],
        ],
        [
          ['クライアントと約束[やくそく]した納期[のうき]を守[まも]るため、各工程[かくこうてい]のスピードを早[はや]める必要[ひつよう]があります。', 'Dùng thuật ngữ chuẩn sản xuất B2B'],
          ['顧客[こきゃく]への納期[のうき]に遅[おく]れるわけにはいかないので、チーム一丸[いちがん]でスケジュールを進[すす]めています。', 'Phối hợp わけにはいかない + スケジュール'],
        ],
        ['クライアント', '納期', 'スピード'],
        [
          ['納期', 'のうき', 'Thời hạn bàn giao sản phẩm/dịch vụ (Delivery Deadline)', 'Nằm trong bộ 3 QCD cực nổi tiếng tại Nhật: Quality-Cost-Delivery (品質・コスト・納期)!'],
          ['クライアント', 'くらいあんと', 'Khách hàng doanh nghiệp / đối tác thuê ngoài', 'Rất hay gặp trong ngành IT/Design/Agency tại Nhật!'],
        ],
        'Thuộc ngay chữ 納期 (のうき): 納期を守る (giao đúng hạn), 納期を延ばす (xin giãn tiến độ).',
      ),
      itemWithDiff(
        4,
        1,
        'Sau khi xác nhận toàn bộ chữ ký điện tử trong văn bản hợp đồng, hệ thống sẽ tự động lưu trữ an toàn.',
        'Quy trình ký số hiện đại',
        '〜が 確認され 次第',
        [
          ['chữ ký điện tử', '電子サイン / 電子署名', 'でんしさいん / でんししょめい'],
          ['lưu trữ', '保存されます', 'ほぞんされます'],
        ],
        [
          ['契約書[けいやくしょ]の電子[でんし]サインがすべて確認[かくにん]され次第[しだい]、データとして安全[あんぜん]に保存[ほぞん]されます。', 'Bị động + 次第 cực mượt trong mô tả quy trình tự động'],
          ['オンラインでの署名[しょめい]が完了[かんりょう]したうえで、システム内[ない]に自動保存[じどうほぞん]される仕組[しく]みです。', 'Dùng システム + 仕組み'],
        ],
        ['契約書', 'サイン', '次第'],
        [
          ['確認され次第', 'かくにんされしだい', 'Ngay sau khi được xác nhận xong', 'Bị động 確認される chuyển gốc ます → 確認され + 次第!'],
          ['電子サイン', 'でんしさいん', 'Chữ ký số online', 'Xu hướng thay con dấu truyền thống tại Nhật hiện đại.'],
        ],
        'Cặp động từ công nghệ ký số: 署名する / サインする (ký), 保存する (lưu file).',
      ),
      itemWithDiff(
        5,
        2,
        'Tuy điều kiện ngân sách quý khách đưa ra khá khắt khe, nhưng vì muốn hợp tác lâu dài nên chúng tôi sẽ cố gắng điều chỉnh.',
        'Khéo léo nhận nhượng trong thương lượng',
        '厳しい ものの、調整いたします',
        [
          ['ngân sách', 'ご予算 / バジェット', 'ごよさん / ばじぇっと'],
          ['khắt khe / eo hẹp', '厳しい', 'きびしい'],
        ],
        [
          ['ご提示[ていじ]いただいた予算[よさん]は正直[しょうじき]なところかなり厳[きび]しいものの、長[なが]くお付[つ]き合[あ]いいただきたいため調整[ちょうせい]してみます。', 'Vừa giữ vị thế giá trị vừa mở cửa hợp tác với ものの'],
          ['コスト面[めん]では難[むずか]しい点[てん]もあるのですが、今後[こんご]のパートナーシップを見据[みす]えて前向[まえむ]きに検討[けんとう]いたします。', 'Lịch thiệp bậc cao với 前向きに検討'],
        ],
        ['予算', '厳しいものの', '調整'],
        [
          ['正直なところ', 'しょうじきなところ', 'Nói thật lòng mà nói thì...', 'Từ đệm cực hay để nói thẳng khó khăn trong đàm phán lịch sự!'],
          ['パートナーシップ', 'ぱーとなーしっぷ', 'Quan hệ hợp tác đối tác', 'Gõ pa-tona-shippu → パートナーシップ.'],
        ],
        'Cụm vàng khi hứa hẹn tích cực: 前向きに検討いたします ("Chúng tôi sẽ cân nhắc theo hướng tích cực nhất")!',
      ),
      itemWithDiff(
        6,
        2,
        'Nếu không nắm rõ hết yêu cầu cụ thể từ khách hàng ngay từ đầu thì rất dễ phát sinh sửa đổi tốn thời gian sau này.',
        'Kinh nghiệm làm việc dự án',
        '〜ない ことには、〜かねない',
        [
          ['nắm rõ', '把握します', 'はあくします'],
          ['sửa đổi nhiều lần', '修正が重なる', 'しゅうせいがかさなる'],
        ],
        [
          ['最初[さいしょ]にお客[きゃく]さんの要望[ようぼう]をしっかり把握[はあく]しないことには、あとで何度[なんど]も修正[しゅうせい]が発生[はっせい]しかねません。', 'Cảnh báo quy trình chặt chẽ với cặp đôi N2!'],
          ['要件[ようけん]を正確[せいかく]に聞[き]き取[と]っておかないと、手戻[てもど]りが起[お]きて納期[のうき]に影響[えいきょう]しかねないのです。', 'Thuật ngữ ngành phần mềm Nhật: 手戻り (phải quay lại làm lại)!'],
        ],
        ['把握', 'ないことには', 'かねません'],
        [
          ['手戻り', 'てもどり', 'Công việc bị trả ngược quay lại làm lại từ đầu', 'Từ lóng chuyên môn cực chuẩn trong mọi dự án IT/thiết kế tại Nhật!'],
          ['発生する', 'はっせいする', 'Nảy sinh phát sinh', 'Thường ghép cùng lỗi, chi phí, vấn đề (コストが発生する).'],
        ],
        'Thuộc lòng từ quản lý dự án này: 手戻り (làm đi làm lại vì thiếu rõ yêu cầu từ đầu)!',
      ),
      itemWithDiff(
        7,
        2,
        'Chúng tôi rất tiếc không thể chấp nhận yêu cầu hủy đơn hàng khi sản phẩm thiết kế riêng đã bước vào khâu in ấn.',
        'Từ chối hủy đơn đã sản xuất',
        '〜につき / 段階に つき 〜かねます',
        [
          ['in ấn', '印刷', 'いんさつ'],
          ['chấp nhận', 'お受けする', 'おうけする'],
        ],
        [
          ['オリジナルデザインの印刷段階[いんさつだんかい]に入[はい]っておりますため、キャンセルはお受[う]けしかねます。', 'Giải trình rõ lý do bất khả kháng + từ chối mềm'],
          ['すでにご注文品[ちゅうもんひん]の製造[せいぞう]を開始[かいし]しておりますにつき、返品[へんぴん]およびキャンセルはいたしかねます。', 'Chuẩn điều khoản thương mại'],
        ],
        ['デザイン', 'キャンセル', 'しかねます'],
        [
          ['オリジナル', 'おりじなる', 'Độc quyền thiết kế riêng theo yêu cầu', 'Sản phẩm đặt may đo/in riêng khó hoàn hủy.'],
          ['および', 'および', 'Và / cũng như (văn viết hợp đồng)', 'Nối 2 danh từ trang trọng thay cho と!'],
        ],
        'Trong hợp đồng và điều khoản sử dụng tiếng Nhật: thay と bằng および (và), thay か bằng もしくは / または (hoặc)!',
      ),
      itemWithDiff(
        8,
        2,
        'Bất kể quy mô của đơn hàng là lớn hay nhỏ, đội ngũ hỗ trợ của chúng tôi luôn đặt chất lượng dịch vụ lên hàng đầu.',
        'Cam kết chất lượng với khách hàng',
        '規模の 大小を 問わず',
        [
          ['quy mô', '規模', 'きぼ'],
          ['lên hàng đầu', '最優先する', 'さいゆうせんする'],
        ],
        [
          ['ご注文[ちゅうもん]の規模[きぼ]の大小[だいしょう]を問[と]わず、私[わたくし]たちのチームは常[つね]にサービスの品質[ひんしつ]を最優先[さいゆうせん]にしております。', 'Chắc nịch uy tín bằng を問わず'],
          ['プロジェクトの大小[だいしょう]にかかわらず、最高水準[さいこうすいじゅん]のサポートをご提供[ていきょう]いたします。', 'Cam kết đỉnh cao'],
        ],
        ['規模', 'を問わず', 'サービス'],
        [
          ['大小を問わず', 'だいしょうをとわず', 'Không phân biệt lớn hay nhỏ', 'Rất hay gặp trong cam kết thương hiệu Nhật Bản!'],
          ['最優先', 'さいゆうせん', 'Ưu tiên số 1 trên hết', 'Từ khóa chất lượng dịch vụ Nhật.'],
        ],
        'Từ viết gọn cặp đối lập hay dùng trước を問わず: 大小 (lớn nhỏ), 男女 (nam nữ), 国内外 (trong ngoài nước), 年齢 (tuổi tác).',
      ),
      itemWithDiff(
        9,
        3,
        'Nhân dịp kỷ niệm mười năm hợp tác chiến lược giữa hai công ty, chúng tôi dự định tổ chức tiệc tri ân vào tháng tới.',
        'Thư mời sự kiện kỷ niệm',
        '十周年に あたり / を 記念して',
        [
          ['kỷ niệm 10 năm', '十周年', 'じゅうしゅうねん'],
          ['tri ân', '感謝パーティー / 謝恩会', 'かんしゃぱーてぃー / しゃおんかい'],
        ],
        [
          ['両社[りょうしゃ]の提携十周年[ていけいじゅうしゅうねん]にあたり、来月[らいげつ]ささやかながら感謝[かんしゃ]のパーティーを開催[かいさい]する予定[よてい]です。', 'Dùng ささやかながら (khiêm tốn: tuy nhỏ bé nhưng...) cực chuẩn văn hóa mời tiệc Nhật!'],
          ['パートナー提携十周年[ていけいじゅうしゅうねん]を記念[きねん]して、来月[らいげつ]感謝会[かんしゃかい]を開[ひら]かせていただきます。', 'Kính ngữ sâu sắc trong thư mời'],
        ],
        ['十周年', 'にあたり', 'パーティー'],
        [
          ['〜にあたり', '〜にあたり', 'Nhân dấu mốc kỷ niệm lớn', 'Rất hợp cho lễ khai mạc, kỷ niệm tròn năm!'],
          ['ささやかながら', 'ささやかながら', 'Tuy đơn sơ nhỏ mọn nhưng chứa trọn tấm lòng', 'Thành ngữ mời tiệc hoặc gửi quà doanh nghiệp cực hay!'],
        ],
        'Lưu ý dùng chữ 周年 (しゅうねん) cho kỷ niệm tròn năm thành lập công ty / khai trương!',
      ),
      itemWithDiff(
        10,
        3,
        'Vì tính bảo mật thông tin đối tác có ảnh hưởng trực tiếp tới sự tồn vong của doanh nghiệp, ta không thể lơ là dù chỉ một chi tiết nhỏ.',
        'Thông điệp lãnh đạo nội bộ',
        '〜に かかわる / 〜わけには いかない',
        [
          ['sự tồn vong', '存続 / 死活', 'そんぞく / しかつ'],
          ['lơ là', '油断する / 怠る', 'ゆだんする / おこたる'],
        ],
        [
          ['顧客情報[こきゃくじょうほう]の保護[ほご]は会社[かいしゃ]の信頼[しんらい]と存続[そんぞく]にかかわる問題[もんだい]であり、小[ちい]さなことでも油断[ゆだん]するわけにはいきません。', 'Tổng hợp cặp N2 quyền lực: にかかわる + わけにはいかない!'],
          ['セキュリティ管理[かんり]は企業[きぎょう]の命運[めいうん]にかかわるため、細部[さいぶ]まで決[けっ]して気[き]を抜[ぬ]いてはなりません。', 'Cảnh báo nghiêm ngặt'],
        ],
        ['セキュリティ', 'にかかわる', 'わけにはいきません'],
        [
          ['気を抜く', 'きをぬく', 'Lơi lỏng mất cảnh giác', 'Thành ngữ quen thuộc nhắc nhở giữ tập trung: 気を抜くな!'],
          ['存続', 'そんぞく', 'Sự tồn tại duy trì lâu dài', 'Từ ghép Hán tự N2 cực hợp với にかかわる!'],
        ],
        'Cặp bảo mật quản trị: 情報を保護する (bảo vệ), 漏えいを防ぐ (ngăn rò rỉ).',
      ),
      itemWithDiff(
        11,
        3,
        'Dựa trên những phản hồi thẳng thắn từ quý khách trong kỳ đánh giá lần này, chúng tôi xin cam kết cải thiện quy trình hỗ trợ ngay lập tức.',
        'Thư phản hồi khắc phục sau sự cố',
        '〜を 踏まえ、改善して まいる 所存です',
        [
          ['thẳng thắn', '率直な', 'そっちょくな'],
          ['cải thiện', '改善する', 'かいぜんする'],
        ],
        [
          ['今回[こんかい]いただいた率直[そっちょく]なご意見[いけん]を踏[ふ]まえ、サポート体制[たいせい]を直[ただ]ちに改善[かいぜん]してまいります。', 'Đáp lại góp ý khách hàng cực chuyên nghiệp: ご意見を踏まえ + てまいります!'],
          ['貴重[きちょう]なフィードバックを真摯[しんし]に受け止[うけと]め、今後[こんご]の品質向上[ひんしつこうじょう]に努[つと]める所存[しょぞん]です。', 'Cụm cam kết cấp cao với 真摯に受け止める (nghiêm túc tiếp thu)!'],
      ],
        ['フィードバック', '踏まえ', '改善'],
        [
          ['真摯に受け止める', 'しんしにうけとめる', 'Tiếp thu một cách chân thành cầu thị', 'Câu chuẩn văn hóa xin lỗi & khắc phục của doanh nghiệp Nhật Bản!'],
          ['直ちに', 'ただちに', 'Ngay lập tức không chậm trễ', 'Văn viết cấp cao tương đương của すぐに!'],
        ],
        'Bốn chữ đắt giá trong bài phát biểu/email sửa sai: 真摯に受け止める (nghiêm túc tiếp nhận), 直ちに (ngay tức khắc), 再発防止 (ngăn tái diễn).',
      ),
      itemWithDiff(
        12,
        3,
        'Thành công bền vững của một doanh nghiệp rốt cuộc không nằm ở lợi nhuận ngắn hạn mà chính là ở niềm tin tích lũy từng ngày với khách hàng.',
        'Triết lý kinh doanh Nhật Bản',
        '〜に ほかならない',
        [
          ['lợi nhuận ngắn hạn', '目先の利益', 'めさきのりえき'],
          ['niềm tin', '信頼', 'しんらい'],
        ],
        [
          ['企業[きぎょう]の長期的[ちょうきてき]な成功[せいこう]を支[ささ]えるものは、目先[めさき]の利益[りえき]ではなく、顧客[こきゃく]との日々[ひび]の信頼[しんらい]の積[つ]み重[かさ]ねにほかなりません。', 'Tổng kết sâu sắc triết lý kinh doanh bằng にほかなりません!'],
          ['本当[ほんとう]の意味[いみ]で会社[かいしゃ]を成長[せいちょう]させるのは、お客様[きゃくさま]からの揺[ゆ]るぎない信頼[しんらい]にほかならないのです。', 'Chốt luận điểm mạnh mẽ'],
        ],
        ['利益', '信頼', 'にほかなりません'],
        [
          ['目先の利益', 'めさきのりえき', 'Lợi ích thiển cận trước mắt', 'Từ vựng kinh tế N2 cực hay để đối lập với 長期的な視野 (tầm nhìn dài hạn)!'],
          ['積み重ねにほかなりません', 'つみかさねにほかなりません', 'Chính là ở sự tích lũy bền bỉ chứ không đâu khác', 'Khẳng định bản chất cốt lõi.'],
        ],
        'Triết lý thương nhân Nhật (Sanpo-yoshi 三方よし): có lợi cho Người bán (売り手), Người mua (買い手), và Xã hội (世間)!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n2-12-ky-nang-song-do-thi-va-tai-chinh-n2',
    level: 'N2',
    orderIndex: 12,
    difficulty: 1,
    title: 'Bài 12: Tài chính cá nhân, Thẻ ngân hàng & Quản lý rủi ro tại Nhật (N2)',
    topic: 'Tài chính & Thủ tục đời sống N2',
    description:
      'Làm chủ vốn từ khóa tài chính thiết yếu tại Nhật: chuyển khoản (振り込み), thuế/khấu trừ, thẻ tín dụng, lừa đảo trực tuyến (詐欺) và tiết kiệm hưu trí.',
    targetGrammar: [
      {
        pattern: '〜かねない / 〜に ほかならない',
        meaning: 'Cảnh báo rủi ro lừa đảo, nợ thẻ và khẳng định nguyên tắc giữ tiền',
        usageNote: 'Rất thiết thực cho người Việt sống và làm việc tại Nhật.',
      },
      {
        pattern: '〜ばかりか / 〜に 限らず / 〜つつも',
        meaning: 'Phân tích thói quen tiêu dùng và cách quản lý ngân sách gia đình',
        usageNote: 'Tăng vốn từ vựng đời sống thực tế kèm Katakana.',
      },
    ],
    coreVocab: [
      { word: '振込', reading: 'ふりこみ', meaning: 'Chuyển khoản ngân hàng' },
      { word: '手数料', reading: 'てすうりょう', meaning: 'Phí giao dịch/chuyển tiền' },
      { word: '家計簿', reading: 'かけいぼ', meaning: 'Sổ ghi chép chi tiêu' },
      { word: 'クレジットカード', reading: 'くれじっとかーど', meaning: 'Thẻ tín dụng' },
      { word: '詐欺', reading: 'さぎ', meaning: 'Lừa đảo' },
      { word: '引き落とし', reading: 'ひきおとし', meaning: 'Tự động trừ tiền tài khoản' },
      { word: 'ローン', reading: 'ろーん', meaning: 'Khoản vay trả góp' },
      { word: '貯蓄', reading: 'ちょちく', meaning: 'Tiền tích lũy tiết kiệm' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Nếu sử dụng thanh toán chuyển khoản qua ứng dụng ngân hàng thì có thể tiết kiệm được đáng kể phí giao dịch.',
        'Mẹo tiết kiệm phí ngân hàng',
        '〜を 使うことで 〜が 抑えられる',
        [
          ['chuyển khoản', '振込', 'ふりこみ'],
          ['phí giao dịch', '手数料', 'てすうりょう'],
        ],
        [
          ['銀行[ぎんこう]アプリで振込[ふりこみ]を行[おこな]うことで、余計[よけい]な手数料[てすうりょう]を大[おお]きく抑[おさ]えることができます。', 'Dùng 抑える (kìm hãm giảm chi phí) cực chuẩn tài chính!'],
          ['ネットバンキングを利用[りよう]すれば、振込手数料[ふりこみてすうりょう]がかからずにすむ場合[ばあい]も多[おお]いですよ。', 'Tiện lợi với ネットバンキング'],
        ],
        ['アプリ', '振込', '手数料'],
        [
          ['手数料', 'てすうりょう', 'Phí dịch vụ ngân hàng / ATM', 'Ở Nhật rút tiền ở ATM khác giờ hành chính hay bị mất 110–220 yên 手数料!'],
          ['抑える', 'おさえる', 'Kìm giảm chi phí xuống', 'Rất hay đi với コスト・支出・感情.'],
        ],
        'Đừng tốn tiền oan vì rút ATM tối muộn ở Nhật — hãy cài ネットバンキング để được miễn phí số lượt chuyển khoản hàng tháng!',
      ),
      itemWithDiff(
        2,
        1,
        'Tuy quẹt thẻ tín dụng tiện thật đấy, nhưng nếu không để ý quản lý hóa đơn thì rất dễ chi tiêu quá tay.',
        'Cảnh báo chi tiêu qua thẻ',
        '便利である ものの、使いすぎかねない',
        [
          ['thẻ tín dụng', 'クレジットカード', 'くれじっとかーど'],
          ['chi tiêu quá tay', '使いすぎる', 'つかいすぎる'],
        ],
        [
          ['クレジットカードは手[て]軽[がる]で便利[べんり]であるものの、明細[めいさい]を管理[かんり]していないと知[し]らない間[ま]に使[つか]いすぎてしまいかねません。', 'Nhấn 2 mặt cực sắc bằng ものの + かねない'],
          ['カード払[ばら]いはキャッシュレスで楽[らく]な反面[はんめん]、予算[よさん]をオーバーしやすいので気[き]をつけるべきです。', 'Dùng với キャッシュレス (không tiền mặt) + オーバー'],
        ],
        ['クレジットカード', 'ものの', 'かねません'],
        [
          ['明細', 'めいさい', 'Sao kê chi tiết giao dịch thẻ', 'Kiểm tra mỗi tháng trên app để tránh trừ nhầm!'],
          ['オーバーする', 'おーばーする', 'Vượt lố mức quy định/ngân sách', 'Gõ o-ba- → オーバー.'],
        ],
        'Từ vựng thanh toán hiện đại Nhật: キャッシュレス (thanh toán không tiền mặt), ポイント還元 (hoàn điểm tích lũy).',
      ),
      itemWithDiff(
        3,
        1,
        'Tiền điện và tiền thuê nhà tháng này sẽ được tự động trừ vào tài khoản ngân hàng vào ngày hai mươi bảy.',
        'Kiểm tra lịch thanh toán tự động',
        '自動で 引き落とされます',
        [
          ['tự động trừ tài khoản', '自動引き落とし', 'じどうひきおとし'],
          ['ngày 27', '二十七日', 'にじゅうしちにち'],
        ],
        [
          ['今月[こんげつ]の家賃[やちん]と電気代[でんきだい]は、二十七日[にじゅうしちにち]に銀行口座[ぎんこうこうざ]から自動[じどう]で引[ひ]き落[お]とされます。', 'Giải thích chuẩn hình thức trừ tiền ngân hàng tại Nhật'],
          ['毎月二十七日[まいつきにじゅうしちにち]が口座引[こうざひ]き落[お]とし日[び]なので、前日[ぜんじつ]までにお金[かね]を入[い]れておくべきです。', 'Nhắc nhở nộp tiền vào trước ngày trừ'],
        ],
        ['家賃', '口座', '引き落とされます'],
        [
          ['引き落とされる', 'ひきおとされる', 'Bị/được tự động trích trừ tiền khỏi tài khoản', 'Khái niệm tài chính thiết yếu ở Nhật (口座振替 / 引き落とし)!'],
          ['前日までに', 'ぜんじつまでに', 'Chậm nhất vào ngày hôm trước đó', 'Nếu số dư không đủ sẽ bị lỗi trừ tiền và gửi giấy nhắc đóng bù!'],
        ],
        'Hóa đơn định kỳ Nhật Bản thường thanh toán qua 3 kênh: 口座引き落とし (trừ tự động tài khoản), クレジット払い (thẻ), コンビニ払い (cầm giấy ra Combini trả).',
      ),
      itemWithDiff(
        4,
        1,
        'Gần đây tình trạng gửi tin nhắn giả mạo ngân hàng lừa đảo chiếm đoạt tài sản đang gia tăng báo động.',
        'Cảnh báo an toàn tài chính',
        '詐欺が 増える 傾向に ある',
        [
          ['tin nhắn giả mạo', '偽のメール / フィッシング', 'にせのめーる / ふぃっしんぐ'],
          ['lừa đảo', '詐欺', 'さぎ'],
        ],
        [
          ['最近[さいきん]、銀行[ぎんこう]を装[よそお]った偽[にせ]のSMSで個人情報[こじんじょうほう]を盗[ぬす]む詐欺[さぎ]が増[ふ]える傾向[けいこう]にあります。', 'Nhận diện chiêu trò câu lừa đảo trên điện thoại'],
          ['金融機関[きんゆうきかん]の名[な]をかたるフィッシングメールが多発[たはつ]しているので、怪[あや]しいリンクは押[お]してはいけません。', 'Cụm từ chuyên môn lừa đảo フィッシング!'],
        ],
        ['詐欺', '偽', '傾向にあります'],
        [
          ['詐欺', 'さぎ', 'Hành vi lừa đảo chiếm đoạt', 'Từ khóa an ninh rất hay có trên poster nhà ga, cây ATM Nhật!'],
          ['フィッシング', 'ふぃっしんぐ', 'Lừa đảo giả mạo đường link (Phishing)', 'Tuyệt đối không bấm link lạ đòi nhập lại mật khẩu thẻ ngân hàng!'],
        ],
        'Tại Nhật cực hay cảnh giác với 特殊詐欺 / フィッシング詐欺 — ngân hàng thật KHÔNG BAO GIỜ nhắn SMS bắt nhập mã PIN qua link lạ!',
      ),
      itemWithDiff(
        5,
        2,
        'Mỗi tuần bỏ ra năm phút ghi chép sổ chi tiêu bằng app không chỉ giúp thấy rõ dòng tiền mà còn cắt được khoản mua sắm bốc đồng.',
        'Xây dựng kỷ luật tài chính',
        '〜ばかりか 〜にも 効果的だ',
        [
          ['sổ chi tiêu', '家計簿', 'かけいぼ'],
          ['mua bốc đồng', '衝動買い', 'しょうどうがい'],
        ],
        [
          ['アプリで家計簿[かけいぼ]をつけることは、お金[かね]の流[なが]れが見[み]えるばかりか、無駄[むだ]な衝動買[しょうどうが]いを防[ふせ]ぐことにもつながります。', 'Lợi ích kép dùng ばかりか mượt mà!'],
          ['毎週[まいしゅう]家計簿[かけいぼ]をつけてはじめて、自分[じぶん]が何[なに]に一番[いちばん]お金[かね]を使[つか]っていたかに気[き]づきました。', 'Kết hợp てはじめて chia sẻ kinh nghiệm thật'],
        ],
        ['アプリ', '家計簿', 'ばかりか'],
        [
          ['家計簿をつける', 'かけいぼをつける', 'Ghi chép sổ thu chi sinh hoạt', 'Văn hóa quản lý tài chính cực nổi tiếng tại Nhật (làm bằng app 家計簿アプリ)!'],
          ['衝動買い', 'しょうどうがい', 'Mua sắm bốc đồng ngẫu hứng nhất thời', 'Từ ghép rất hay gặp ở N2!'],
        ],
        'Ở Nhật, ghi sổ chi tiêu gọi là 家計簿をつける (chứ không dùng 書く chung chung!).',
      ),
      itemWithDiff(
        6,
        2,
        'Trước khi quyết định ký hợp đồng vay mua nhà trả góp kéo dài hàng chục năm, cần tính toán thật kỹ lưỡng cả lãi suất tương lai.',
        'Lời khuyên tài chính trọng đại',
        'ローンを 組む にあたって / うえで',
        [
          ['vay trả góp', 'ローンを組む', 'ろーんをくむ'],
          ['lãi suất', '金利', 'きんり'],
        ],
        [
          ['何十年[なんじゅうねん]にもわたる住宅[じゅうたく]ローンを組[く]むにあたっては、将来[しょうらい]の金利[きんり]の変動[へんどう]も十分[じゅうぶん]に計算[けいさん]しておくべきです。', 'Cân nhắc rủi ro dài hạn với にわたる + にあたっては!'],
          ['家[いえ]のローンを契約[けいやく]したうえで返済[へんさい]を続[つづ]けるには、無理[むり]のないプランが欠[か]かせません。', 'Từ vựng tài chính gia đình 返済 (trả nợ góp)'],
        ],
        ['ローン', 'にわたる', '金利'],
        [
          ['ローンを組む', 'ろーんをくむ', 'Lập gói vay trả góp dài hạn', 'Động từ kết hợp với ローン là 組む (くむ)!'],
          ['金利', 'きんり', 'Lãi suất tiền gửi/tiền vay', 'Kinh tế vĩ mô hay dùng ở N2!'],
        ],
        'Đừng dùng 借りる lẻ loi cho gói vay thế chấp mua nhà/xe; tiếng Nhật chuẩn dùng ローンを組む.',
      ),
      itemWithDiff(
        7,
        2,
        'Dù có thu nhập cao đến đâu đi nữa mà không có kế hoạch dự phòng rủi ro bệnh tật thì vẫn khó tránh khỏi bất an tài chính.',
        'Tầm quan trọng của quỹ dự phòng',
        'どれほど 〜ても、備えが なければ',
        [
          ['dự phòng', '備え', 'そなえ'],
          ['bất an', '不安', 'ふあん'],
        ],
        [
          ['どれほど収入[しゅうにゅう]が多[おお]くても、病気[びょうき]や事故[じこ]への備[そな]えがない限[かぎ]り、将来[しょうらい]の不安[ふあん]はなくなりません。', 'Cân đối góc nhìn quản trị tài chính dài lâu'],
          ['たとえ高収入[こうしゅうにゅう]であっても、万[まん]が一[いち]の時[とき]のための貯蓄[ちょちく]をしておかなければ安心[あんしん]できないものです。', 'Cụm 万が一の時 (lúc phòng khi vạn nhất bất trắc)'],
        ],
        ['収入', '備え', 'ない限り'],
        [
          ['備え', 'そなえ', 'Sự chuẩn bị dự phòng trước cho rủi ro', 'Danh từ xuất phát từ động từ 備える (trang bị/dự phòng cho động đất/bệnh tật)!'],
          ['万が一', 'まんがいち', 'Phòng trường hợp vạn nhất rủi ro xảy ra', 'Gặp rất nhiều ở hợp đồng bảo hiểm!'],
        ],
        'Ngạn ngữ Nhật về phòng bị rủi ro: 備えあれば憂いなし ("Có chuẩn bị trước thì chẳng có gì phải lo âu")!',
      ),
      itemWithDiff(
        8,
        2,
        'Hệ thống thuế và thủ tục hoàn thuế hàng năm tuy hơi rắc rối lúc đầu nhưng hiểu rõ rồi sẽ bảo vệ được quyền lợi hợp pháp của chính mình.',
        'Khuyên tìm hiểu về thuế khi làm việc ở Nhật',
        '〜ものの、〜て こそ 価値がある / 役に立つ',
        [
          ['hoàn thuế', '年末調整 / 還付', 'ねんまつちょうせい / かんぷ'],
          ['rắc rối phức tạp', '複雑', 'ふくざつ'],
        ],
        [
          ['税金[ぜいきん]の仕組[しく]みや年末調整[ねんまつちょうせい]は最初複雑[さいしょふくざつ]であるものの、きちんと理解[りかい]すれば自分[じぶん]の権利[けんり]を守[まも]ることができます。', 'Tạo cảm hứng tìm hiểu quy định minh bạch tại Nhật'],
          ['手続[てつづ]きが面倒[めんどう]に思[おも]えても、制度[せいど]を正[ただ]しく知[し]ったうえで活用[かつよう]すべきですよ。', 'Khuyên áp dụng các chính sách miễn giảm thuế hợp pháp'],
        ],
        ['複雑', 'ものの', '権利'],
        [
          ['年末調整', 'ねんまつちょうせい', 'Quyết toán điều chỉnh thuế cuối năm tại công ty Nhật', 'Nhân viên chính thức hay làm việc tháng 11-12 hàng năm! Nếu tự khai thêm gọi là 確定申告!'],
          ['権利を守る', 'けんりをまもる', 'Bảo vệ quyền lợi chính đáng', 'Từ khóa pháp lý N2!'],
        ],
        'Hai thủ tục thuế lớn cuối năm tại Nhật: 年末調整 (công ty làm hộ nhân viên) và 確定申告 (cá nhân tự khai thuế hoàn tiền/thu nhập phụ)!',
      ),
      itemWithDiff(
        9,
        3,
        'Người mới qua nước ngoài thường dễ mắc bẫy cho vay nặng lãi chỉ vì thiếu kiến thức về hợp đồng tài chính và nôn nóng xoay tiền gấp.',
        'Cảnh báo phòng tránh tín dụng đen',
        '〜ばかりに (Chỉ vì một lý do tệ đó mà dẫn tới hệ quả đáng tiếc)',
        [
          ['thiếu kiến thức', '知識不足', 'ちしきぶそく'],
          ['mắc bẫy / thiệt hại', '被害に遭う', 'ひがいにあう'],
        ],
        [
          ['知識[ちしき]が足[た]りずにすぐお金[かね]を借[か]りようと焦[あせ]ったばかりに、悪質[あくしつ]な業者[ぎょうしゃ]の罠[わな]にはまってしまう人[ひと]が絶[た]えません。', 'Dùng N2 〜ばかりに nhấn một nguyên nhân dại dột duy nhất dẫn đến kết cục xấu!'],
          ['契約[けいやく]をよく読[よ]まなかったばかりに、高[たか]い利息[りそく]を請求[せいきゅう]されるトラブルに巻き込[まきこ]まれかねません。', 'Cảnh báo hậu quả nghiêm trọng'],
      ],
        ['契約', 'ばかりに', 'トラブル'],
        [
          ['Vた / なA + ばかりに', 'ばかりに', 'Chỉ tại vì duy nhất một nguyên nhân này mà trót nhận hậu quả thê thảm...', 'Rất hay gặp trong cảnh báo tai nạn, lừa đảo ở JLPT N2!'],
          ['罠にはまる', 'わなにはまる', 'Sa vào cái bẫy giăng sẵn', 'Thành ngữ rất sống động trong phóng sự xã hội.'],
        ],
        'Phân biệt cặp: 〜ばかりに (chỉ tại trót làm sai cái đó nên bị quả đắng!) ↔ 〜おかげで (nhờ may mắn làm tốt nên được thành quả!).',
      ),
      itemWithDiff(
        10,
        3,
        'Trong xã hội thanh toán số ngày càng phổ biến, việc kiểm soát chặt chẽ chi tiêu bằng tiền ảo và ví điện tử trở nên cần thiết hơn bao giờ hết.',
        'Bình luận thói quen chi tiêu hiện đại',
        '〜につれて / 〜の なかで 〜が 求[もと]められている',
        [
          ['ví điện tử', '電子マネー', 'でんしまねー'],
          ['kiểm soát chặt', 'しっかり管理する', 'しっかりかんりする'],
        ],
        [
          ['キャッシュレス決済[けっさい]が広[ひろ]まるにつれて、電子[でんし]マネーの使[つか]い方[かた]を自律的[じりつてき]に管理[かんり]する意識[いしき]がいっそう求[もと]められています。', 'Biến đổi song hành hợp thời sự bằng につれて'],
          ['スマホで一瞬[いっしゅん]で払[はら]えるようになった反面[はんめん]、計画的[けいかくてき]にやりくりする力[ちから]が不可欠[ふかけつ]になってきました。', 'Thực tế quản lý tài chính thế hệ mới'],
        ],
        ['キャッシュレス', 'につれて', 'スマホ'],
        [
          ['やりくりする', 'やりくりする', 'Xoay xở cân đối thu chi hợp lý trong giới hạn tiền có', 'Động từ rất đặc trưng nói về quản lý tài chính gia đình Nhật!'],
          ['キャッシュレス', 'きゃっしゅれす', 'Không dùng tiền mặt', 'Thanh toán bằng QR (PayPay), thẻ IC (Suica/PASMO).'],
        ],
        'Cân đối thu chi hàng tháng trong tiếng Nhật dùng động từ rất hay là やりくりする!',
      ),
      itemWithDiff(
        11,
        3,
        'Bất kể mức lương hiện tại là bao nhiêu, thói quen trích ra tối thiểu mười phần trăm để tích lũy ngay đầu tháng sẽ tạo nên sự khác biệt lớn sau năm năm.',
        'Nguyên tắc vàng tiết kiệm cá nhân',
        '〜を 問わず / 〜た 結果',
        [
          ['trích ra', '取り分けておく / 貯金する', 'とりわけておく / ちょきんする'],
          ['tạo nên sự khác biệt', '大きな差が生まれる', 'おおきなさがうまれる'],
        ],
        [
          ['現在[げんざい]の給料[きゅうりょう]の高低[こうてい]を問[と]わず、給料日[きゅうりょうび]の最初[さいしょ]に一割[いちわり]を貯蓄[ちょちく]へ回[まわ]す習慣[しゅうかん]が、五年後[ごねんご]に大[おお]きな差[さ]を生[う]みます。', 'Tổng hợp を問わず + công thức tiết kiệm kinh điển!'],
          ['収入[しゅうにゅう]にかかわらず、先[さき]に１０％を別口座[べつこうざ]へ移[うつ]し続[つづ]ければ、数年後[すうねんご]には確[たし]かな資産[しさん]になるはずです。', 'Lời khuyên tài chính cực thực tế'],
        ],
        ['給料', 'を問わず', '貯蓄'],
        [
          ['先取り貯蓄 / 回す', 'さきどりちょちく / まわす', 'Chuyển quỹ sang tiết kiệm ngay từ đầu kỳ nhận lương', 'Kỹ thuật quản lý tài chính phổ biến ở Nhật: 先取り貯金!'],
          ['大きな差を生む', 'おおきなさをうむ', 'Tạo ra bước ngoặt chênh lệch lớn', 'Dùng với 結果・差・効果.'],
        ],
        'Cụm tài chính hay của người Nhật: 先取り貯金 (chủ động cất tiền tiết kiệm ngay lúc vừa lĩnh lương trước khi tiêu!).',
      ),
      itemWithDiff(
        12,
        3,
        'Sự an tâm bền vững về tài chính rốt cuộc không phải đến từ việc kiếm thật nhiều tiền một lúc mà đến từ sự hiểu biết và kỷ luật chi tiêu đều đặn.',
        'Đúc kết bài học tài chính',
        '〜に ほかならない',
        [
          ['sự an tâm', '安心感', 'あんしんかん'],
          ['kỷ luật chi tiêu', '計画的な管理', 'けいかくてきなかんり'],
        ],
        [
          ['経済的[けいざいてき]な安心感[あんしんかん]をもたらすのは、一度[いちど]の大金[たいきん]ではなく、正[ただ]しい知識[ちしき]と日々[ひび]の計画的[けいかくてき]な管理[かんり]にほかなりません。', 'Chốt tư duy trưởng thành bằng にほかなりません'],
          ['将来[しょうらい]へのゆとりを生[う]み出[だ]すのは、やはりお金[かね]への理解[りかい]と堅実[けんじつ]な習慣[しゅうかん]にほかならないのです。', 'Trang nhã với từ 堅実 (chắc chắn vững chãi)'],
        ],
        ['知識', '管理', 'にほかなりません'],
        [
          ['ゆとり', 'ゆとり', 'Sự thư thái dư dả thoải mái', 'Rất hay gặp trong bài đọc nói về chất lượng sống!'],
          ['堅実な', 'けんじつな', 'Chắc chắn thực tế không liều lĩnh', 'Tính từ な đánh giá phẩm chất rất cao ở Nhật.'],
        ],
        'Khái niệm sống giàu ý nghĩa ở Nhật: 心と経済のゆとり (sự thư thái cả về tâm hồn lẫn tài chính)!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n2-13-chuyen-doi-so-va-an-toan-lao-dong-n2',
    level: 'N2',
    orderIndex: 13,
    difficulty: 2,
    title: 'Bài 13: Tự động hóa, Chuẩn bị 5S & An toàn Nơi làm việc tại Nhật (N2)',
    topic: 'Sản xuất, Công xưởng & Quy trình Nhật',
    description:
      'Luyện dịch văn phong hướng dẫn quy chuẩn 5S, phòng ngừa lỗi con người (ヒューマンエラー), tự động hóa công nghiệp và họp kiểm điểm đầu ca.',
    targetGrammar: [
      {
        pattern: '〜に 沿って / 〜た うえで / 〜に 際し',
        meaning: 'Tuân thủ chuẩn an toàn, kiểm tra máy móc trước khi vận hành',
        usageNote: 'Từ vựng chuẩn tại các công ty kỹ thuật, chế tạo Nhật Bản.',
      },
      {
        pattern: '〜おそれが ある / 〜かねない',
        meaning: 'Cảnh báo tai nạn lao động và lỗi vận hành máy móc',
        usageNote: 'Mẫu cực phổ biến trong bảng nội quy an toàn nhà máy Nhật.',
      },
    ],
    coreVocab: [
      { word: 'マニュアル', reading: 'まにゅある', meaning: 'Tài liệu quy chuẩn' },
      { word: 'ヒューマンエラー', reading: 'ひゅーまんえらー', meaning: 'Lỗi do sơ suất con người' },
      { word: '点検', reading: 'てんけん', meaning: 'Kiểm tra bảo dưỡng máy' },
      { word: '安全確認', reading: 'あんぜんかくにん', meaning: 'Xác nhận an toàn' },
      { word: 'ヘルメット', reading: 'へるめっと', meaning: 'Mũ bảo hộ' },
      { word: '作業', reading: 'さぎょう', meaning: 'Thao tác làm việc' },
      { word: '効率化', reading: 'こうりつか', meaning: 'Tối ưu hiệu suất' },
      { word: '現場', reading: 'げんば', meaning: 'Hiện trường nơi làm việc' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Khi bước vào khu vực công trường hoặc dây chuyền vận hành, mọi người bắt buộc phải đội mũ bảo hộ đúng cách.',
        'Nội quy an toàn lao động',
        '着用しなければ なりません / 義務づけられている',
        [
          ['công trường / hiện trường', '現場 / 工場', 'げんば / こうじょう'],
          ['mũ bảo hộ', 'ヘルメット', 'へるめっと'],
        ],
        [
          ['作業現場[さぎょうげんば]に入[はい]る際[さい]には、全員[ぜんいん]かならずヘルメットを正[ただ]しく着用[ちゃくよう]しなければなりません。', 'Dùng động từ chuẩn bảo hộ 着用する!'],
          ['製造[せいぞう]ラインに立[た]ち入[い]るにあたっては、安全帽[あんぜんぼう]と作業靴[さぎょうぐつ]の着用[ちゃくよう]が義務[ぎむ]づけられています。', 'Văn phong thông báo quy chế an toàn nhà máy'],
        ],
        ['ヘルメット', '着用', 'しなければ'],
        [
          ['ヘルメット', 'へるめっと', 'Mũ bảo hiểm / bảo hộ', 'Gõ herumetto → ヘルメット.'],
          ['着用する', 'ちゃくようする', 'Mang mặc trang bị bảo hộ chuẩn quy định', 'Thay かぶる / 着る trang trọng cho đồng phục/đồ bảo hộ!'],
        ],
        'Tại công xưởng Nhật: đồ bảo hộ (mũ, kính, dây an toàn, găng tay) dùng động từ chuyên ngành là 着用する (ちゃくようする)!',
      ),
      itemWithDiff(
        2,
        1,
        'Chỉ một giây phút lơ là chủ quan không kiểm tra khóa an toàn cũng có thể gây ra tai nạn nghiêm trọng.',
        'Cảnh báo an toàn máy móc',
        '〜かねない / おそれが ある',
        [
          ['chủ quan', '油断 / 確認漏れ', 'ゆだん / かくにんもれ'],
          ['gây tai nạn', '大事故を引き起こす', 'だいじこをひきおこす'],
        ],
        [
          ['安全[あんぜん]ロックの確認[かくにん]をたった一瞬怠[いっしゅんおこた]っただけで、重大[じゅうだい]な事故[じこ]を引[ひ]き起[お]こしかねません。', 'Nhấn nguy cơ tức thì với ただ + かねない'],
          ['機械[きかい]の点検[てんけん]漏[も]れがあると、作業員[さぎょういん]が大[おお]けがをするおそれがあります。', 'Dùng mẫu cảnh báo khách quan おそれがある (có nguy cơ)!'],
        ],
        ['ロック', '事故', 'かねません'],
        [
          ['〜おそれがある', '〜おそれがある', 'Có nguy cơ rủi ro dẫn đến hậu quả nghiêm trọng (khách quan trên biển báo/bản tin)', 'Thường dùng Vる / Nの + おそれがある (VD: 台風上陸のおそれがある)!'],
          ['確認漏れ', 'かくにんもれ', 'Bỏ sót khâu kiểm tra', 'Hậu tố 〜漏れ (もれ = rò sót, 記入漏れ ghi sót, 連絡漏れ báo sót)!'],
        ],
        'Gặp chữ 〜漏れ (もれ): 確認漏れ (check sót), 伝達漏れ (truyền đạt sót) cực hay gặp trong báo cáo cải tiến Nhật!',
      ),
      itemWithDiff(
        3,
        1,
        'Nhờ đưa hệ thống tự động phân loại bằng cảm biến vào nhà máy, sai sót do con người đã giảm tới bảy mươi phần trăm.',
        'Báo cáo hiệu quả tự động hóa',
        '〜を 導入した ことで',
        [
          ['cảm biến', 'センサー', 'せんさー'],
          ['sai sót con người', 'ヒューマンエラー', 'ひゅーまんえらー'],
        ],
        [
          ['センサーによる自動仕分[じどうしわ]けシステムを導入[どうにゅう]したことで、ヒューマンエラーが七割[ななわり]も減少[げんしょう]しました。', 'Dùng trọn bộ thuật ngữ công nghiệp Nhật cực nét'],
          ['自動検査機[じどうけんさき]が入[はい]って以来[いらい]、人為的[じんいてき]なミスが大幅[おおはば]に減[へ]ったのです。', 'Diễn đạt Hán-Nhật tương đương 人為的ミス'],
        ],
        ['センサー', 'ヒューマンエラー', 'システム'],
        [
          ['センサー', 'せんさー', 'Bộ cảm biến (Sensor)', 'Gõ sensa- → センサー.'],
          ['ヒューマンエラー', 'ひゅーまんえらー', 'Sai sót chủ quan do con người mệt/quên', 'Ngôn ngữ quản trị chất lượng Nhật Bản!'],
        ],
        'Khái niệm "chống sai sót ngay từ thiết kế máy móc" nổi tiếng của Toyota là ポカヨケ (Poka-yoke)!',
      ),
      itemWithDiff(
        4,
        1,
        'Trước khi bấm nút khởi động máy móc vào đầu ca sáng, luôn phải thực hiện bước điểm danh kiểm tra theo danh sách.',
        'Quy trình đầu ca sáng',
        '起動する に先立ち、チェックリストに 沿って',
        [
          ['danh sách kiểm tra', 'チェックリスト', 'ちぇっくりすと'],
          ['khởi động', '稼働 / 起動する', 'かどう / きどうする'],
        ],
        [
          ['朝[あさ]の作業開始[さぎょうかいし]に先立[さきだ]ち、チェックリストに沿[そ]って機械[きかい]の点検[てんけん]を必[かなら]ず実施[じっし]します。', 'Chuẩn văn bản quy định vận hành nhà xưởng'],
          ['電源[でんげん]を入[い]れる前[まえ]に、点検表[てんけんひょう]どおりに指差[ゆびさ]し確認[かくにん]を行[おこな]うことになっています。', 'Cụm thực tế tại Nhật: 指差し確認 (chỉ tay gọi tên điểm kiểm tra)!'],
        ],
        ['チェックリスト', 'に沿って', '点検'],
        [
          ['指差し確認', 'ゆびさしかくにん', 'Chỉ tay vào vật và đọc to xác nhận ("Tín hiệu tốt!")', 'Kỹ thuật chuẩn của ngành đường sắt & nhà máy Nhật giúp giảm 80% sai sót!'],
          ['チェックリスト', 'ちぇっくりすと', 'Bảng kiểm từng mục', 'Gõ chekkurisuto → チェックリスト.'],
        ],
        'Khi đi tàu ở Nhật để ý bạn sẽ thấy bác lái tàu luôn chỉ tay về phía trước và hô to — đó chính là 指差し確認!',
      ),
      itemWithDiff(
        5,
        2,
        'Cho dù có bận rộn đuổi theo tiến độ đơn hàng gấp đến mấy cũng không được phép tắt bớt tính năng an toàn của thiết bị.',
        'Nguyên tắc đỏ về an toàn',
        '〜を 理由に 〜ては ならない / わけには いかない',
        [
          ['tiến độ gấp', '急ぎの納期', 'いそぎののうき'],
          ['không được phép', 'てはならない', 'てはならない'],
        ],
        [
          ['どれほど急[いそ]ぎの注文[ちゅうもん]に追[お]われていても、安全装置[あんぜんそうち]を切[き]って作業[さぎょう]するわけにはいきません。', 'Nhấn giới hạn đạo đức an toàn không thỏa hiệp'],
          ['時間[じかん]がないことを理由[りゆう]に、安全機能[あんぜんきのう]をオフにしてはなりません。', 'Cấm tuyệt đối trang trọng bằng てはなりません'],
        ],
        ['わけにはいきません', '安全', 'オフ'],
        [
          ['〜てはならない', '〜てはならない', 'Tuyệt đối nghiêm cấm (trang trọng mang tính luật lệ)', 'Cao cấp hơn てはいけない!'],
          ['〜に追われる', '〜におわれる', 'Bị chạy đuổi theo sau lưng bởi hạn chót/công việc', 'Cụm hay: 仕事に追われる (bị việc dí!).'],
        ],
        'Bị áp lực tiến độ dí dồn: 納期に追われる / 締め切りに追われる.',
      ),
      itemWithDiff(
        6,
        2,
        'Thực hiện tốt thói quen sắp xếp gọn gàng dụng cụ sau khi dùng không chỉ giữ xưởng sạch sẽ mà còn tìm đồ dễ dàng hơn.',
        'Ý nghĩa thực hành 5S Nhật Bản',
        '整理整頓は 〜ばかりでなく 〜にも つながる',
        [
          ['sắp xếp gọn gàng', '整理整頓', 'せいりせいとん'],
          ['dụng cụ', '道具 / ツール', 'どうぐ / つーる'],
        ],
        [
          ['使[つか]ったツールをすぐ元[もと]に戻[もど]す整理整頓[せいりせいとん]は、職場[しょくば]をきれいに保[たも]つばかりか作業効率[さぎょうこうりつ]アップにもつながります。', 'Phân tích lợi ích kép của nguyên tắc 5S Nhật!'],
          ['道具[どうぐ]の置[お]き場所[ばしょ]を決[き]めておくことで、探[さが]す時間[じかん]のロスを大幅[おおはば]に減[へ]らせます。', 'Thực tế giảm lãng phí thời gian bằng ロス'],
        ],
        ['ツール', '整理整頓', '効率'],
        [
          ['整理整頓', 'せいりせいとん', 'Sàng lọc cái thừa (整理) & Sắp xếp đúng chỗ ngăn nắp (整頓)', 'Hai chữ S đầu tiên trong phương pháp quản lý 5S nổi tiếng toàn cầu của Nhật!'],
          ['ロス', 'ろす', 'Sự lãng phí hao hụt thời gian/nguyên liệu', 'Gõ rosu → ロス.'],
        ],
        '5S nổi tiếng của công ty Nhật: 整理 (Sàng lọc) – 整頓 (Sắp xếp) – 清掃 (Sạch sẽ) – 清潔 (Săn sóc giữ chuẩn) – 躾 (Sẵn sàng tự giác)!',
      ),
      itemWithDiff(
        7,
        2,
        'Dù là lỗi nhỏ chưa gây ra hậu quả lớn, nhân viên cũng cần ghi nhận lại ngay để chia sẻ bài học rút kinh nghiệm cho cả xưởng.',
        'Văn hóa báo cáo Hiyari-Hatto Nhật Bản',
        '小さな うちから / 問題が 起きない うちに',
        [
          ['suýt xảy ra sự cố', 'ヒヤリハット / 小さなミス', 'ひやりはっと / ちいさなみす'],
          ['chia sẻ bài học', '共有する', 'きょうゆうする'],
        ],
        [
          ['たとえ大[おお]きな事故[じこ]につながらなかった小[ちい]さなミスでも、すぐ記録[きろく]して全体[ぜんたい]で教訓[きょうくん]を共有[きょうゆう]すべきです。', 'Nhấn tinh thần chia sẻ tránh lặp lỗi'],
          ['いわゆる「ヒヤリハット」を隠[かく]さず報告[ほうこく]し合[あ]うことが、重大事故[じゅうだいじこ]を防[ふせ]ぐことにつながります。', 'Khái niệm an toàn huyền thoại Nhật: ヒヤリハット!'],
        ],
        ['ミス', '共有', '防ぐ'],
        [
          ['ヒヤリハット', 'ひやりはっと', 'Những pha suýt nữa thì tai nạn ("hết hồn hú vía" ヒヤリ + ハッと)!', 'Người Nhật thu thập từng lỗi nhỏ để ngăn 1 tai nạn lớn chết người (Định luật Heinrich 1:29:300)!'],
          ['教訓', 'きょうくん', 'Bài học kinh nghiệm xương máu', 'Danh từ rất đắt giá N2-N1.'],
        ],
        'Nếu nghe quản lý Nhật nhắc chữ ヒヤリハット報告書: đừng sợ bị phạt mà hãy báo ngay những pha suýt hỏng để cả đội cùng tránh!',
      ),
      itemWithDiff(
        8,
        2,
        'Trong môi trường nhà máy đa quốc gia, việc dịch biển chỉ dẫn an toàn sang nhiều thứ tiếng có vai trò vô cùng quan trọng.',
        'Bảo đảm an toàn cho lao động nước ngoài',
        '〜に おいて / 〜に とって 不可欠だ',
        [
          ['biển chỉ dẫn', '案内表示 / マニュアル', 'あんないひょうじ / まにゅある'],
          ['đa ngôn ngữ', '多言語化', 'たげんごか'],
        ],
        [
          ['多国籍[たこくせき]のスタッフが働[はたら]く工場[こうじょう]において、安全案内[あんぜんあんない]を多言語[たげんご]で表示[ひょうじ]することは安全確保[あんぜんかくほ]に不可欠[ふかけつ]です。', 'Lập luận xã hội chuẩn doanh nghiệp quốc tế'],
          ['外国人[がいこくじん]の仲間[なかま]にもわかりやすいよう、イラストや母国語[ぼこくご]でマニュアルを整備[せいび]する企業[きぎょう]が増[ふ]えています。', 'Phối わかりやすいよう + イラスト'],
        ],
        ['スタッフ', 'イラスト', '不可欠'],
        [
          ['母国語', 'ぼこくご', 'Tiếng mẹ đẻ', 'Chế độ hỗ trợ đa ngôn ngữ tại nơi làm việc: 多言語対応.'],
          ['〜において', '〜において', 'Ở trong lĩnh vực / môi trường nào (văn viết trang trọng của で)', 'Hợp đồng/báo cáo hay dùng において / における + N!'],
        ],
        'Trợ từ văn viết thay cho で chỉ địa điểm/phạm vi/lĩnh vực: 〜において (bổ nghĩa danh từ: 〜における N).',
      ),
      itemWithDiff(
        9,
        3,
        'Nhờ kết hợp giữa kinh nghiệm lâu năm của thợ lành nghề và phân tích dữ liệu số, chất lượng sản phẩm càng ngày càng ổn định.',
        'Sự kết hợp truyền thống & công nghệ',
        '〜と 〜が 相まって / を 組み合わせる ことで',
        [
          ['thợ lành nghề', '熟練の職人 / ベテラン', 'じゅくれんのしょくにん / べてらん'],
          ['ổn định', '安定する', 'あんていする'],
        ],
        [
          ['熟練[じゅくれん]の技[わざ]とデジタルデータ分析[ぶんせき]を組[く]み合[あ]わせることで、製品[せいひん]の品質[ひんしつ]がさらに安定[あんてい]するようになりました。', 'Tôn vinh giá trị kép công nghệ và con người'],
          ['ベテラン社員[しゃいん]の経験[けいけん]とAIによるデータ活用[かつよう]が相[あい]まって、高[たか]いクオリティが保[たも]たれています。', 'Cộng hưởng xuất sắc cùng クオリティ (Quality)'],
        ],
        ['デジタル', 'データ', 'クオリティ'],
        [
          ['ベテラン / 熟練', 'べてらん / じゅくれん', 'Lão luyện tay nghề cao', 'Từ khóa đánh giá kỹ năng chuyên gia.'],
          ['クオリティ', 'くおりてぃ', 'Chất lượng chuẩn mực', 'Gõ kuoriti → クオリティ.'],
        ],
        'Chính sự kết hợp bí quyết thủ công (熟練の勘・コツ) với cảm biến số hóa là hướng đi lớn của Nhật Bản hiện đại (DX = デジタルトランスフォーメーション)!',
      ),
      itemWithDiff(
        10,
        3,
        'Nếu tiếp tục đẩy tăng khối lượng công việc mà không bổ sung nhân sự hợp lý thì chắc chắn chất lượng sản phẩm cuối cùng sẽ bị ảnh hưởng.',
        'Kiến nghị điều phối nhân sự',
        'このまま 〜ば、品質に かかわる',
        [
          ['bổ sung nhân sự', '人員を補充する / 人を増やす', 'じんいんをほじゅうする / ひとをふやす'],
          ['ảnh hưởng', '影響する / かかわる', 'えいきょうする / かかわる'],
        ],
        [
          ['適切[てきせつ]に人員[じんいん]を増[ふ]やさずに作業量[さぎょうりょう]だけを増加[ぞうか]させれば、最終製品[さいしゅうせいひん]の品質[ひんしつ]にかかわる問題[もんだい]が起[お]きかねません。', 'Cảnh báo sắc bén gửi ban lãnh đạo'],
          ['無理[むり]な負担[ふたん]をかけ続[つづ]ける限[かぎ]り、クオリティを維持[いじ]することは困難[こんなん]でしょう。', 'Dùng 維持 + 困難'],
        ],
        ['作業量', '品質', 'かねません'],
        [
          ['増加させる', 'ぞうかさせる', 'Làm tăng lên (thể sai khiến)', 'Khi muốn nói "tăng cái gì lên": 増やす hoặc 増加させる (khác với tự tăng 増える / 増加する)!'],
          ['維持する', 'いじする', 'Duy trì giữ vững mức chuẩn', 'Rất hay đi với 品質・健康・モチベーション.'],
        ],
        'Cặp điều khiển doanh nghiệp: 増やす / 増加させる (tăng lên) ↔ 削減する / 減らす (cắt giảm).',
      ),
      itemWithDiff(
        11,
        3,
        'Mọi thiết bị trong dây chuyền đều được kiểm tra định kỳ mỗi tuần một lần, cho nên tỷ lệ ngừng máy bất ngờ hầu như bằng không.',
        'Minh chứng hiệu quả bảo trì dự phòng',
        '〜だけに / 〜おかげで',
        [
          ['ngừng máy bất ngờ', '突然の停止 / 故障', 'とつぜんのていし / こしょう'],
          ['bảo trì định kỳ', '定期メンテナンス', 'ていきめんてなんす'],
        ],
        [
          ['設備[せつび]すべてに週一回[しゅういっかい]の定期[ていき]メンテナンスを行[おこな]っているおかげで、突然[とつぜん]のトラブルで止[と]まることはほとんどゼロになりました。', 'Chứng minh giá trị phòng ngừa trước bằng ゼロ'],
          ['事前点検[じぜんてんけん]を徹底[てってい]しているからこそ、ライン停止[ていし]のリスクをゼロ近[ちか]くに抑[おさ]えられているのです。', 'Nhấn mạnh tính triệt để bằng 徹底する!'],
        ],
        ['メンテナンス', 'ゼロ', 'トラブル'],
        [
          ['徹底する', 'てっていする', 'Thực hiện triệt để rốt ráo đến nơi đến chốn', 'Động từ cực hay gặp tại nhà máy và công ty Nhật!'],
          ['ゼロ', 'ぜろ', 'Con số 0', 'Gõ zero → ゼロ.'],
        ],
        'Ba chữ "trên tất cả" văn hóa làm việc Nhật: 確認徹底 (check kỹ triệt để), 安全第一 (an toàn số 1), 品質重視 (coi trọng chất lượng).',
      ),
      itemWithDiff(
        12,
        3,
        'An toàn lao động không phải chỉ là trách nhiệm riêng của tổ trưởng mà là cam kết chung mà từng thành viên đều phải tự giác giữ gìn.',
        'Chốt thông điệp an toàn chung',
        '〜に 限った ことでは なく',
        [
          ['trách nhiệm riêng', '特定の責任', 'とくていのせきにん'],
          ['tự giác', '自発的 / 意識を持って', 'じはつてき / いしきをもって'],
        ],
        [
          ['安全管理[あんぜんかんり]はリーダーだけに任[まか]せることではなく、メンバー全員[ぜんいん]が自分[じぶん]の責任[せきにん]として守[まも]り抜[ぬ]くべきものです。', 'Kết đẹp phối hợp trách nhiệm cá nhân bằng べきものです'],
          ['現場[げんば]の安全[あんぜん]は管理者[かんりしゃ]に限[かぎ]らず、一人[ひとり]ひとりの自覚[じかく]によって支[ささ]えられているのです。', 'Chốt bài bằng chữ 自覚 (ý thức tự giác nội tâm)!'],
        ],
        ['リーダー', 'に限らず', '責任'],
        [
          ['自覚', 'じかく', 'Ý thức tự giác từ bản thân', 'Rất cao cấp để nói về trách nhiệm nội tại (プロの自覚 = ý thức của người chuyên nghiệp)!'],
          ['守り抜く', 'まもりぬく', 'Bảo vệ giữ vững tới cùng', 'Ghép 守る + 抜く!'],
        ],
        'Khép lại cụm chủ đề sản xuất: Năng suất tăng nhờ công nghệ, nhưng an toàn bền vững luôn bắt đầu từ 自覚 (sự tự giác) của con người!',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n2-14-truyen-thong-bao-chi-va-moi-truong-n2',
    level: 'N2',
    orderIndex: 14,
    difficulty: 2,
    title: 'Bài 14: Môi trường xanh, Tái chế, Tin tức Thời sự & Xã hội Hiện đại (N2)',
    topic: 'Xã hội, Môi trường & Báo chí N2',
    description:
      'Luyện dịch tin thời sự và bài bình luận xã hội JLPT N2 về năng lượng tái tạo, tái chế (リサイクル), già hóa dân số và lối sống bền vững.',
    targetGrammar: [
      {
        pattern: '〜に つれて / 〜に 伴って / 〜を めぐって',
        meaning: 'Biến chuyển đồng hành và các luồng tranh luận chính sách',
        usageNote: 'Cấu trúc cốt lõi đọc hiểu văn báo chí NHK / Asahi trình độ N2.',
      },
      {
        pattern: '〜一方で / 〜ばかりか / 〜ざるを 得ない',
        meaning: 'Chỉ ra nghịch lý phát triển và biện pháp bắt buộc bảo vệ Trái Đất',
        usageNote: 'Chuẩn bị câu văn nghị luận N2 mượt mà.',
      },
    ],
    coreVocab: [
      { word: 'リサイクル', reading: 'りさいくる', meaning: 'Tái chế' },
      { word: 'エネルギー', reading: 'えねるぎー', meaning: 'Năng lượng' },
      { word: 'エコ', reading: 'えこ', meaning: 'Thân thiện môi trường' },
      { word: '地球温暖化', reading: 'ちきゅうおんだんか', meaning: 'Nóng lên toàn cầu' },
      { word: '少子高齢化', reading: 'しょうしこうれいか', meaning: 'Giảm sinh & già hóa dân số' },
      { word: '対策', reading: 'たいさく', meaning: 'Đối sách giải pháp' },
      { word: 'メディア', reading: 'めでぃあ', meaning: 'Truyền thông' },
      { word: '意識', reading: 'いしき', meaning: 'Nhận thức ý thức' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Cùng với sự nóng lên toàn cầu ngày càng nghiêm trọng, thời tiết cực đoan đang xảy ra nhiều hơn trên khắp thế giới.',
        'Bản tin biến đổi khí hậu',
        '〜に 伴って (Cùng với sự biến chuyển đó thì...)',
        [
          ['nóng lên toàn cầu', '地球温暖化', 'ちきゅうおんだんか'],
          ['thời tiết cực đoan', '異常気象', 'いじょうきしょう'],
        ],
        [
          ['地球温暖化[ちきゅうおんだんか]が進[すす]むのに伴[ともな]って、世界[せかい]の各地[かくち]で異常気象[いじょうきしょう]が増[ふ]えています。', 'Dùng chính xác động từ + のに伴って trên báo chí'],
          ['気候変動[きこうへんどう]の深刻化[しんこくか]に伴[ともな]い、記録的[きろくてき]な豪雨[ごうう]や猛暑[もうしょ]が多発[たはつ]しています。', 'Văn phong thời sự N2'],
        ],
        ['地球温暖化', '伴って', '増えています'],
        [
          ['〜に伴って', '〜にともなって', 'Kéo theo đồng hành cùng với sự kiện/biến chuyển lớn', 'Ghép với Vる + のに伴って hoặc N + に伴って!'],
          ['異常気象', 'いじょうきしょう', 'Thời tiết dị thường cực đoan', 'Cụm bản tin dự báo thời tiết quen thuộc ở Nhật!'],
        ],
        'Phân biệt sắc thái tinh tế: につれて (tăng giảm dần song hành), に従って (kéo theo quy luật có định hướng), に伴って (biến cố/quy mô lớn kéo theo hệ lụy đi kèm)!',
      ),
      itemWithDiff(
        2,
        1,
        'Để giảm thiểu rác thải nhựa ra đại dương, nhiều chuỗi cửa hàng cà phê đã chuyển sang dùng ống hút giấy thân thiện môi trường.',
        'Tin doanh nghiệp sống xanh',
        '〜を 削減する ため / エコな',
        [
          ['ống hút', 'ストロー', 'すとろー'],
          ['giảm thiểu', '削減します / 減らします', 'さくげんします / へらします'],
        ],
        [
          ['海洋[かいよう]プラスチックごみを減[へ]らすため、多[おお]くのカフェチェーンがエコな紙[かみ]ストローに切[き]り替[か]えました。', 'Diễn đạt xanh sống động với カフェ・エコ・ストロー'],
          ['環境負荷[かんきょうふか]を削減[さくげん]しようと、プラスチック製[せい]から紙製[かみせい]ストローへの変更[へんこう]が進[すす]んでいます。', 'Tường thuật báo chí chuyên sâu'],
        ],
        ['カフェ', 'エコ', 'ストロー'],
        [
          ['ストロー', 'すとろー', 'Ống hút uống nước', 'Gõ sutoro- → ストロー.'],
          ['切り替える', 'きりかえる', 'Chuyển đổi hẳn từ A sang B', 'Động từ ghép diễn tả sự thay đổi chính sách/phương án rất chuẩn!'],
        ],
        'Nhãn thân thiện môi trường hay gắn trên sản phẩm Nhật Bản: エコ (Eco) hoặc 環境に優しい (thân thiện với môi trường)!',
      ),
      itemWithDiff(
        3,
        1,
        'Tái chế không chỉ giúp bảo vệ tài nguyên thiên nhiên quý giá mà còn giảm bớt gánh nặng cho các bãi xử lý rác.',
        'Khuyến khích phân loại tái chế',
        'リサイクルは 〜だけでなく 〜にも 役立つ',
        [
          ['tái chế', 'リサイクル', 'りさいくる'],
          ['tài nguyên', '資源', 'しげん'],
        ],
        [
          ['リサイクルは貴重[きちょう]な天然資源[てんねんしげん]を守[まも]るばかりか、ゴミ処理場[しょりじょう]の負担[ふたん]を減[へ]らすことにも役立[やくだ]ちます。', 'Lợi ích kép với ばかりか + にも役立つ'],
          ['資源[しげん]の再利用[さいりよう]は、自然保護[しぜんほご]のみならず廃棄物[はいきぶつ]の削減[さくげん]にも大[おお]きく貢献[こうけん]します。', 'Nâng cấp nhẹ với のみならず (không chỉ mỗi)!'],
        ],
        ['リサイクル', '資源', 'ばかりか'],
        [
          ['リサイクル', 'りさいくる', 'Tái chế xoay vòng tài nguyên', 'Ba chữ R nổi tiếng giáo dục Nhật: リデュース (Giảm) ・ リユース (Tái sử dụng) ・ リサイクル (Tái chế)!'],
          ['のみならず', 'のみならず', 'Không chỉ giới hạn ở... mà còn (văn viết trang trọng của だけでなく)', 'Gặp rất nhiều ở đọc hiểu N2!'],
        ],
        'Trong chính sách môi trường Nhật: 3R = Reduce / Reuse / Recycle.',
      ),
      itemWithDiff(
        4,
        1,
        'Xung quanh việc xây dựng nhà máy năng lượng mới gần khu dân cư, hiện vẫn còn rất nhiều ý kiến trái chiều tranh luận.',
        'Bản tin tranh luận xã hội',
        '〜を めぐって (Xoay quanh vấn đề tranh cãi)',
        [
          ['năng lượng', 'エネルギー', 'えねるぎー'],
          ['tranh luận', '議論 / 意見が分かれる', 'ぎろん / いけんがわかれる'],
        ],
        [
          ['住宅街[じゅうたくがい]の近[ちか]くに新[あたら]しいエネルギー施設[しせつ]を建[た]てることをめぐって、住民[じゅうみん]の間[あいだ]で意見[いけん]が対立[たいりつ]しています。', 'Mẫu số 1 báo chí tranh luận nhiều bên: をめぐって!'],
          ['発電所[はつでんしょ]の建設[けんせつ]をめぐり、賛成派[さんせいは]と反対派[はんたいは]による激[はげ]しい議論[ぎろん]が続[つづ]いています。', 'Tường thuật tin nóng chính xác'],
        ],
        ['エネルギー', 'をめぐって', '意見'],
        [
          ['Nをめぐって', 'Nをめぐって', 'Xoay quanh tâm điểm tranh luận/cạnh tranh gay gắt N', 'BẮT BUỘC sau đó phải là từ chỉ tranh cãi, đối đầu, cạnh tranh (議論, 対立, 争い)!'],
          ['エネルギー', 'えねるぎー', 'Năng lượng', 'Gõ enerugi- → エネルギー.'],
        ],
        'Phân biệt nhanh N2: Nについて (thảo luận bình thường về N) ↔ Nをめぐって (tranh cãi đối lập gay gắt xoay quanh miếng bánh/vấn đề N)!',
      ),
      itemWithDiff(
        5,
        2,
        'Tốc độ giảm tỷ lệ sinh và già hóa dân số nhanh chóng ở nhiều quốc gia đang gây ra bài toán thiếu hụt lao động nghiêm trọng.',
        'Tin kinh tế xã hội N2',
        '〜が 進む 中で / 深刻な 人手不足',
        [
          ['già hóa & giảm sinh', '少子高齢化', 'しょうしこうれいか'],
          ['thiếu nhân lực', '人手不足', 'ひとでぶそく'],
        ],
        [
          ['多[おお]くの国[くに]で少子高齢化[しょうしこうれいか]が急速[きゅうそく]に進[すす]む中[なか]、深刻[しんこく]な人手不足[ひとでぶそく]が問題[もんだい]となっています。', 'Hai từ khóa xã hội lớn nhất Nhật Bản: 少子高齢化 + 人手不足!'],
          ['若[わか]い人口[じんこう]の減少[げんしょう]に伴[ともな]い、働[はたら]く人[ひと]が足[た]りない状況[じょうきょう]が全国的[ぜんこくてき]に広[ひろ]がっています。', 'Rõ ràng mạch lạc'],
        ],
        ['少子高齢化', '人手不足'],
        [
          ['少子高齢化', 'しょうしこうれいか', 'Tình trạng ít trẻ em + nhiều người cao tuổi', 'Chủ đề số 1 xuất hiện gần như MỌI kỳ thi JLPT N2-N1!'],
          ['人手不足', 'ひとでぶそく', 'Thiếu hụt nhân công lao động', 'Chú ý đọc ひとで (không đọc にんて)!'],
        ],
        'Ghi nhớ cách đọc từ quen thuộc: 人手不足 (ひとでぶそく = thiếu người làm việc).',
      ),
      itemWithDiff(
        6,
        2,
        'Truyền thông đại chúng có sức ảnh hưởng lớn tới nhận thức xã hội, nên các nhà báo không thể đưa tin một cách thiếu kiểm chứng được.',
        'Trách nhiệm đạo đức báo chí',
        'メディアは 〜わけには いかない',
        [
          ['truyền thông', 'メディア', 'めでぃあ'],
          ['đưa tin', '報道する / 伝える', 'ほうどうする / つたえる'],
        ],
        [
          ['メディアは社会[しゃかい]の意識[いしき]に大[おお]きな影響[えいきょう]を与[あた]える以上[いじょう]、裏付[うらづ]けのない情報[じょうほう]を軽々[かるがる]しく報道[ほうどう]するわけにはいきません。', 'Nhấn trách nhiệm truyền thông bằng 以上 + わけにはいかない!'],
          ['マスメディアには、不確[ふたし]かな情報[じょうほう]をそのまま流[なが]すことは許[ゆる]されない重[おも]い責任[せきにん]があります。', 'Sắc thái chính luận nghiêm túc'],
        ],
        ['メディア', '意識', 'わけにはいきません'],
        [
          ['裏付け', 'うらづけ', 'Chứng cứ xác thực hậu thuẫn phía sau tin tức', 'Từ vựng báo chí pháp lý rất hay gặp!'],
          ['メディア', 'めでぃあ', 'Truyền thông đại chúng', 'Gõ media → メディア.'],
        ],
        'Động từ đưa tin tức thời sự phát sóng là 報道する (ほうどうする) hoặc 流す (ながす).',
      ),
      itemWithDiff(
        7,
        2,
        'Dù các chính sách bảo vệ rừng đã được ban hành trên giấy tờ rồi, nhưng nếu người dân không tự thay đổi thói quen tiêu dùng thì hiệu quả khó lòng đạt được.',
        'Phân tích tính thực thi',
        '〜た ところで (Dù có làm thế đi nữa cũng khó...)',
        [
          ['ban hành', '作られる / 打ち出される', 'つくられる / うちだされる'],
          ['hiệu quả', '効果 / 成果', 'こうか / せいか'],
        ],
        [
          ['どれほど立派[りっぱ]な環境[かんきょう]ルールが作[つく]られたところで、一人[ひとり]ひとりの生活習慣[せいかつしゅうかん]が変[か]わらなければ大[おお]きな効果[こうか]は期待[きたい]できません。', 'Dùng giả định nhượng bộ mạnh mẽ: 〜たところで!'],
          ['法律[ほうりつ]だけを整[ととの]えたものの、消費者[しょうひしゃ]の意識[いしき]が変[か]わらないことには実効性[じっこうせい]は生[う]まれません。', 'Nối sắc bén với ものの + ないことには'],
        ],
        ['ルール', 'たところで', '効果'],
        [
          ['〜たところで', '〜たところで', 'Cho dù có thử làm A thật đi chăng nữa thì kết quả cũng chẳng ăn thua / không như ý đâu!', 'Vế sau LUÔN mang nghĩa phủ định/tiêu cực hoặc vô ích!'],
          ['効果が期待できる', 'こうかがきたいできる', 'Có thể trông đợi hiệu quả', 'Ngược lại: 期待できない.'],
        ],
        'Phân biệt N2: 〜ても (dù A nhưng có thể vẫn thành công/làm được B!) ↔ 〜たところで (dù có cố A thì kết quả B vẫn VÔ ÍCH / KHÔNG ĐẠT!).',
      ),
      itemWithDiff(
        8,
        2,
        'Chuyển đổi sang sử dụng năng lượng mặt trời và gió tuy chi phí ban đầu còn cao nhưng xét về lâu dài lại mang lợi ích kinh tế và sinh thái bền vững.',
        'Đánh giá năng lượng tái tạo',
        '長期的に 見れば / 持続可能な',
        [
          ['năng lượng mặt trời', '太陽光発電 / ソーラー', 'たいようこうはつでん / そーらー'],
          ['bền vững', '持続可能', 'じぞくかのう'],
        ],
        [
          ['太陽光[たいようこう]や風力[ふうりょく]などの自然[しぜん]エネルギーは初期[しょき]コストが高[たか]いものの、長期的[ちょうきてき]に見[み]れば経済[けいざい]にも環境[かんきょう]にも持続可能[じぞくかのう]なメリットがあります。', 'Chuẩn từ vựng xanh SDG Nhật Bản'],
          ['ソーラーエネルギーへの切[き]り替[か]えは最初[さいしょ]はお金[かね]がかかる反面[はんめん]、将来[しょうらい]にわたって大[おお]きな恩恵[おんけい]をもたらします。', 'Cân bằng 2 mặt + ソーラー'],
        ],
        ['エネルギー', 'コスト', '持続可能'],
        [
          ['持続可能', 'じぞくかのう', 'Phát triển bền vững (Sustainable)', 'Từ khóa SDGs xuất hiện ở khắp truyền thông & công ty Nhật Bản!'],
          ['ソーラー', 'そーらー', 'Năng lượng mặt trời (Solar)', 'Viết đơn giản hơn 太陽光 hoặc ghép ソーラーパネル (tấm pin mặt trời).'],
        ],
        'Mục tiêu phát triển bền vững tại Nhật gọi phổ biến là SDGs (エスディージーズ) và 持続可能な社会!',
      ),
      itemWithDiff(
        9,
        3,
        'Không chỉ riêng giới trẻ mà ngay cả người cao tuổi cũng ngày càng quan tâm đến việc mua sắm đồ cũ tái sử dụng trên các ứng dụng điện thoại.',
        'Xu hướng kinh tế chia sẻ',
        '若者に 限らず 〜でも',
        [
          ['đồ cũ tái sử dụng', 'リユース品 / フリマ', 'りゆーすひん / ふりま'],
          ['quan tâm', '関心を寄せる', 'かんしんをよせる'],
        ],
        [
          ['最近[さいきん]では若[わか]い世代[せだい]に限[かぎ]らず、シニア層[そう]の間[あいだ]でもフリマアプリでリユース品[ひん]を売買[ばいばい]することに関心[かんしん]が高[たか]まっています。', 'Phản ánh xu hướng đồ 2nd tại Nhật (Mercari)!'],
          ['年齢[ねんれい]を問[と]わず、使[つか]わなくなった物[もの]をアプリで売[う]って次[つぎ]の人[ひと]へ譲[ゆず]るリユース文化[ぶんか]が浸透[しんとう]しつつあります。', 'Cụm từ chuyên sâu 浸透しつつある (đang dần thấm vào đời sống)'],
        ],
        ['に限らず', 'アプリ', 'リユース'],
        [
          ['フリマアプリ', 'ふりまあぷり', 'App chợ đồ cũ cá nhân (Flea market app)', 'Rất phổ biến tại Nhật (Mercari, Yahoo Flea Market) giúp giảm lãng phí đồ dùng!'],
          ['浸透する', 'しんとうする', 'Lan tỏa thấm sâu vào nhận thức cộng đồng', 'Từ vựng xịn chuẩn báo chí N2-N1!'],
        ],
        'Khi nói trào lưu mới đang ngấm dần thành nếp sống xã hội: 文化が浸透しつつある!',
      ),
      itemWithDiff(
        10,
        3,
        'Một khi nguồn nước sạch và bầu không khí trong lành bị ô nhiễm nặng thì muốn phục hồi lại như cũ sẽ tốn hàng chục năm trời.',
        'Cảnh báo bảo vệ sinh thái',
        '一度 〜たら、回復させる には 〜かかる',
        [
          ['bị ô nhiễm', '汚染される', 'おせんされる'],
          ['phục hồi', '回復させる', 'かいふくさせる'],
        ],
        [
          ['一度[いちど]きれいだった水[みず]や空気[くうき]がひどく汚染[おせん]されてしまうと、元[もと]の状態[じょうたい]に戻[もど]すには何十年[なんじゅうねん]もかかります。', 'Cảnh báo hậu quả bất khả nghịch lâu dài'],
          ['自然環境[しぜんかんきょう]は壊[こわ]れてしまってからでは回復[かいふく]させるのに莫大[ばくだい]な時間[じかん]とコストを要[よう]します。', 'Trang trọng với 要する (cần tới...)'],
        ],
        ['汚染', '元', '回復'],
        [
          ['汚染される', 'おせんされる', 'Bị ô nhiễm (khí thải, rác thải)', 'Từ vựng môi trường N2: 大気汚染 (ô nhiễm khí), 水質汚染 (ô nhiễm nguồn nước).'],
          ['〜てからでは遅い', '〜てからではおそい', 'Đợi tới lúc sự việc đã lỡ xảy ra rồi thì đã quá muộn!', 'Thành ngữ khuyên phòng ngừa trước cực kỳ hay!'],
        ],
        'Cặp bảo vệ tự nhiên: 汚染を防ぐ (ngăn ô nhiễm) ↔ 自然を取り戻す (khôi phục lại thiên nhiên).',
      ),
      itemWithDiff(
        11,
        3,
        'Vì ý thức phân loại rác đã thấm sâu vào thói quen từ bậc tiểu học nên đường phố nhiều khu dân cư Nhật giữ được vẻ sạch sẽ hiếm thấy.',
        'Lý giải lý do đường phố Nhật sạch đẹp',
        '〜だけに / 〜からこそ',
        [
          ['bậc tiểu học', '小学校時代', 'しょうがっこうじだい'],
          ['sạch sẽ', '清潔 / 美しい', 'せいけつ / うつくしい'],
        ],
        [
          ['小学生[しょうがくせい]のころからゴミ分別[ぶんべつ]と清掃[せいそう]の習慣[しゅうかん]が徹底[てってい]されているからこそ、日本[にほん]の街並[まちな]みは清潔[せいけつ]に保[たも]たれているのです。', 'Chính vì gốc giáo dục nên mới được thế: 〜からこそ!'],
          ['幼[おさな]いころより環境教育[かんきょうきょういく]が定着[ていちゃく]しているだけに、街[まち]の美[うつく]しさが自然[しぜん]と維持[いじ]されています。', 'Dùng N2 だけに (đúng như lẽ đương nhiên xứng đáng với điều kiện ấy)!'],
        ],
        ['ゴミ', 'からこそ', '清潔'],
        [
          ['〜だけに', '〜だけに', 'Chính vì có nền tảng/đặc điểm A ấy nên quả đúng như kỳ vọng dẫn tới B!', 'Đứng sau động/danh từ không cần の (学生だけに, 安いだけに)!'],
          ['定着する', 'ていちゃくする', 'Bám rễ thành thói quen ổn định lâu dài', 'Từ N2 dùng nhiều cho văn hóa & giáo dục!'],
        ],
        'Lưu ý dùng だけに mang tính "đúng như kỳ vọng tương xứng với điều kiện vốn có": 期待していただけに, 安いだけに!',
      ),
      itemWithDiff(
        12,
        3,
        'Thay đổi thói quen tiêu dùng hằng ngày từ những việc nhỏ nhất chính là trách nhiệm không thể né tránh của thế hệ hiện tại đối với tương lai.',
        'Kết luận về trách nhiệm với thế hệ sau',
        '〜に ほかならない / 〜ては ならない',
        [
          ['né tránh', '避ける / 逃げる', 'さける / にげる'],
          ['thế hệ tương lai', '将来の世代', 'しょうらいのせだい'],
        ],
        [
          ['日々[ひび]の小[ちい]さな行動[こうどう]を見直[みなお]すことは、未来[みらい]の世代[せだい]に対[たい]する私[わたし]たちの避[さ]けられない責任[せきにん]にほかなりません。', 'Tổng kết trọn vẹn ngữ pháp xã luận N2'],
          ['一人[ひとり]ひとりがエコな選択[せんたく]を続[つづ]けることこそ、次[つぎ]の世代[せだい]へ綺麗[きれい]な地球[ちきゅう]を引き継[ひきつ]ぐ唯一[ゆいいつ]の道[みち]なのです。', 'Chạm cảm xúc trách nhiệm với 引き継ぐ (kế thừa/trao truyền lại)'],
        ],
        ['エコ', '世代', '責任'],
        [
          ['引き継ぐ', 'ひきつぐ', 'Tiếp nhận bàn giao hoặc trao truyền lại cho thế hệ sau', 'Dùng trong cả bàn giao công việc lẫn di sản môi trường!'],
          ['見直す', 'みなおす', 'Xem xét điều chỉnh lại theo hướng tốt hơn', 'Chốt hành động thực tế ngay hôm nay.'],
        ],
        'Cụm kết bài luận xã hội đẳng cấp N2-N1: 未来の世代へ引き継ぐ (trao truyền lại cho thế hệ mai sau).',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n2-15-cong-nghe-ai-bao-mat-va-tu-duy-nghe-nghiep-n2',
    level: 'N2',
    orderIndex: 15,
    difficulty: 2,
    title: 'Bài 15: Phát triển Phần mềm, Trải nghiệm Người dùng & Nghề nghiệp IT (Tổng hợp N2)',
    topic: 'Công nghệ & Nghề nghiệp chuyên sâu N2',
    description:
      'Tổng hợp các mẫu N2 (にあたって・かねない・を踏まえ・ほかない・をめぐって) vào kịch bản thiết kế sản phẩm phần mềm, bảo mật API và định hướng sự nghiệp kỹ sư.',
    targetGrammar: [
      {
        pattern: '〜に あたって / 〜を もとに / 〜を 踏まえて',
        meaning: 'Xây dựng tính năng mới dựa trên phản hồi và nghiên cứu người dùng',
        usageNote: 'Văn phong chuẩn team Product & Engineering tại Nhật.',
      },
      {
        pattern: '〜かねない / 〜ざるを 得ない / 〜に ほかならない',
        meaning: 'Phân tích sự cố hệ thống, xử lý giới hạn tải và bản chất giá trị phần mềm',
        usageNote: 'Vận dụng 100% ngữ pháp trọng tâm JLPT N2.',
      },
    ],
    coreVocab: [
      { word: 'ユーザー体験', reading: 'ゆーざーたいけん', meaning: 'Trải nghiệm người dùng UX' },
      { word: 'リリース', reading: 'りりーす', meaning: 'Phát hành phiên bản mới' },
      { word: 'バグ', reading: 'ばぐ', meaning: 'Lỗi phần mềm' },
      { word: 'パフォーマンス', reading: 'ぱふぉーまんす', meaning: 'Hiệu năng xử lý' },
      { word: 'エンジニア', reading: 'えんじにあ', meaning: 'Kỹ sư' },
      { word: 'フィードバック', reading: 'ふぃーどばっく', meaning: 'Phản hồi cải tiến' },
      { word: 'セキュリティ', reading: 'せきゅりてぃ', meaning: 'An ninh bảo mật' },
      { word: 'クラウド', reading: 'くらうど', meaning: 'Điện toán đám mây' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Trước thềm phát hành phiên bản ứng dụng mới cho điện thoại, cả đội kỹ thuật đã kiểm tra kỹ lưỡng trên cả iOS và Android.',
        'Chuẩn bị phát hành app mobile',
        'リリースに 先立って / にあたって',
        [
          ['phát hành', 'リリース', 'りりーす'],
          ['kiểm tra kỹ', 'テストを実施する', 'てすとをじっしする'],
        ],
        [
          ['モバイルアプリの新[あたら]しいバージョンをリリースするにあたり、iOSとAndroidの両方[りょうほう]で十分[じゅうぶん]なテストを実施[じっし]しました。', 'Chuẩn tiếng Nhật công nghệ Mobile'],
          ['新機能[しんきのう]の公開[こうかい]に先立[さきだ]ち、エンジニアチームはあらゆる端末[たんまつ]で動作[どうさ]チェックを完了[かんりょう]させました。', 'Độ bao phủ thực tế 端末 (thiết bị)'],
        ],
        ['アプリ', 'リリース', 'にあたり'],
        [
          ['リリースする', 'りりーすする', 'Ra mắt phát hành app/sản phẩm', 'Gõ riri-su → リリース.'],
          ['端末', 'たんまつ', 'Thiết bị đầu cuối (điện thoại, tablet)', 'Rất hay gặp khi nói test chéo nhiều máy thực tế!'],
        ],
        'Từ khóa release app ở công ty công nghệ Nhật: テストを実施する (chạy kiểm thử), バージョンアップ (nâng cấp phiên bản), リリース (ra mắt).',
      ),
      itemWithDiff(
        2,
        1,
        'Nếu bỏ qua khâu kiểm tra bảo mật API chỉ để kịp ngày ra mắt thì hệ thống rất dễ bị tấn công mất dữ liệu.',
        'Cảnh báo an ninh phần mềm',
        '〜かねない / ばかりに',
        [
          ['bảo mật', 'セキュリティ', 'せきゅりてぃ'],
          ['tấn công mạng', '攻撃を受ける', 'こうげきをうける'],
        ],
        [
          ['公開日[こうかいび]に間[ま]に合[あ]わせたいばかりにセキュリティチェックを省[はぶ]くと、システムが攻撃[こうげき]を受[う]けかねません。', 'Kết hợp 2 mẫu cảnh báo thép: ばかりに + かねません!'],
          ['納期優先[のうきゆうせん]で安全性[あんぜんせい]のテストを怠[おこた]れば、重大[じゅうだい]なデータ漏[も]れを招[まね]くおそれがあります。', 'Sắc thái quản trị rủi ro công nghệ'],
        ],
        ['セキュリティ', 'チェック', 'かねません'],
        [
          ['省く', 'はぶく', 'Lược bỏ cắt bớt một công đoạn', 'Nhớ từ này: 手間を省く (giảm bớt công đoạn rườm rà) ↔ チェックを省く (bỏ sót khâu kiểm tra nguy hiểm)!'],
          ['招く', 'まねく', 'Chuốc lấy, gây kéo theo (hậu quả/sự cố)', 'Cũng mang nghĩa mời khách khi đi với người!'],
        ],
        'Hai mặt của từ 省く (はぶく): ムダを省く (cắt giảm lãng phí = tốt!) vs 確認を省く (bỏ bớt check = nguy hiểm!).',
      ),
      itemWithDiff(
        3,
        1,
        'Dựa vào nhật ký lỗi thu thập được sau bản thử nghiệm đầu tiên, các kỹ sư đã tối ưu lại tốc độ phản hồi của máy chủ.',
        'Tối ưu hiệu năng backend',
        'ログを もとに 最適化する',
        [
          ['tốc độ phản hồi', 'レスポンス速度', 'れすぽんすそくど'],
          ['tối ưu hóa', '最適化する', 'さいてきかする'],
        ],
        [
          ['ベータ版[ばん]テストで集[あつ]めたエラーログをもとに、エンジニアたちがサーバーのレスポンス速度[そくど]を最適化[さいてきか]しました。', 'Chuẩn 100% ngữ cảnh lập trình Nhật'],
          ['実測[じっそく]データを踏[ふ]まえてバックエンドのパフォーマンスをチューニングしたことで、遅延[ちえん]が大幅[おおはば]に減[へ]りました。', 'Từ vựng sâu với パフォーマンス・チューニング'],
        ],
        ['テスト', 'サーバー', 'をもとに'],
        [
          ['エラーログ', 'えらーろぐ', 'Nhật ký ghi nhận lỗi hệ thống', 'Gõ era-rogu → エラーログ.'],
          ['パフォーマンス', 'ぱふぉーまんす', 'Hiệu suất tốc độ hệ thống', 'Đo chịu tải tối ưu dùng チューニング / 最適化!'],
        ],
        'Từ vựng kỹ thuật quen thuộc của dân IT tại Nhật: ベータ版 (bản beta thử nghiệm), バグ修正 (sửa lỗi), 最適化 (tối ưu).',
      ),
      itemWithDiff(
        4,
        1,
        'Hiện nay số lượng ứng dụng lưu trữ dữ liệu đồng bộ trên điện toán đám mây ngày càng tăng giúp làm việc mượt mà trên nhiều thiết bị.',
        'Xu hướng phần mềm đám mây',
        '〜を 通じて / 同期する ように なった',
        [
          ['điện toán đám mây', 'クラウド', 'くらうど'],
          ['đồng bộ', '同期する', 'どうきする'],
        ],
        [
          ['現在[げんざい]はクラウドを通[つう]じてデータを自動同期[じどうどうき]するアプリが増[ふ]えており、どの端末[たんまつ]からでもシームレスに作業[さぎょう]できます。', 'Sáng rõ hiện đại hóa dữ liệu đám mây'],
          ['クラウド上[じょう]にデータがあるおかげで、パソコンとスマホを切[き]り替[か]えてもスムーズに学習[がくしゅう]を続[つづ]けられます。', 'Chính xác trải nghiệm đa thiết bị'],
        ],
        ['クラウド', 'アプリ', 'スマホ'],
        [
          ['クラウド', 'くらうど', 'Đám mây lưu trữ (Cloud)', 'Gõ kuraudo → クラウド.'],
          ['同期する', 'どうきする', 'Đồng bộ dữ liệu thời gian thực', 'Khái niệm cốt lõi app học tập đa nền tảng!'],
        ],
        'Các tính năng app hay mô tả bằng tiếng Nhật: オフライン対応 (chạy ngoại tuyến) và クラウド同期 (đồng bộ đám mây).',
      ),
      itemWithDiff(
        5,
        2,
        'Tuy các công cụ hỗ trợ sinh mã nguồn bằng AI giúp viết code nhanh hơn nhiều, nhưng kỹ sư vẫn không thể thiếu tư duy kiểm chứng kiến trúc.',
        'Vai trò của kỹ sư trong kỷ nguyên AI',
        '〜ものの、〜が 不可欠だ',
        [
          ['mã nguồn', 'コード / ソースコード', 'こーど / そーすこーど'],
          ['kiểm chứng', '検証する', 'けんしょうする'],
        ],
        [
          ['AIによるコード生成[せいせい]ツールで開発[かいはつ]スピードは速[はや]くなったものの、エンジニアには設計[せっけい]を検証[けんしょう]する力[ちから]が依然[いぜん]として不可欠[ふかけつ]です。', 'Cân xứng giữa tốc độ AI và vai trò thiết kế của con người'],
          ['生成[せいせい]AIがコードを書[か]いてくれる反面[はんめん]、それが安全[あんぜん]で正[ただ]しいかを判断[はんだん]する人間[にんげん]のスキルがより問[と]われます。', 'Sâu sắc thực tế nghề lập trình'],
        ],
        ['コード', 'ツール', 'エンジニア'],
        [
          ['依然として', 'いぜんとして', 'Vẫn y nguyên như trước không thay đổi', 'Phó từ rất hay đứng kèm 必要・不可欠・厳しい ở N2-N1!'],
          ['検証する', 'けんしょうする', 'Kiểm nghiệm xác thực lại tính đúng đắn', 'Từ kỹ thuật quan trọng bậc nhất khi review code AI.'],
        ],
        'Trong phỏng vấn kỹ sư công nghệ ở Nhật, cụm 設計力 (năng lực thiết kế kiến trúc) và 検証力 (khả năng kiểm chứng rà lỗi) rất được trọng dụng!',
      ),
      itemWithDiff(
        6,
        2,
        'Mặc dù đã cố gắng nâng cấp giao diện đẹp mắt đến đâu đi nữa, nếu ứng dụng hay bị văng đột ngột thì người dùng cũng rời bỏ thôi.',
        'Chân lý trải nghiệm người dùng UX',
        'いくら 〜たところで 〜てしまう',
        [
          ['văng / crash app', '強制終了する / 落ちる', 'きょうせいしゅうりょうする / おちる'],
          ['rời bỏ', '離れてしまう', 'はなれてしまう'],
        ],
        [
          ['どれほどデザインをきれいにしても、アプリがすぐ落[お]ちるようではユーザーは離[はな]れてしまいます。', 'Nêu sự thật UX thực tế bằng ようでは (nếu tình trạng tệ vậy thì...)!'],
          ['見た目[みため]を派手[はで]に飾[かざ]ったところで、動作[どうさ]が不安定[ふあんてい]であれば使[つか]い続[つづ]けてはもらえません。', 'Khẳng định độ ổn định quan trọng hơn hào nhoáng bằng たところで'],
        ],
        ['デザイン', 'アプリ', 'ユーザー'],
        [
          ['アプリが落ちる', 'あぷりがおちる', 'App bị crash văng thoát bất ngờ', 'Từ lóng IT hàng ngày tại Nhật (cả サーバーが落ちる = sập server)!'],
          ['〜ようでは', '〜ようでは', 'Nếu cứ để tình trạng tiêu cực thế này tiếp diễn thì...', 'Rất hợp nhắc lỗi chất lượng tệ.'],
        ],
        'Khi test phần mềm bằng tiếng Nhật thấy văng app hoặc sập mạng: chỉ cần nói アプリが落ちた / サーバーが落ちた là ai cũng hiểu ngay!',
      ),
      itemWithDiff(
        7,
        2,
        'Quanh việc có nên tự động chặn hoàn toàn các tài khoản nghi ngờ spam hay cần con người duyệt thủ công vẫn đang có nhiều ý kiến tranh cãi.',
        'Bài toán kiểm duyệt nội dung UGC',
        '〜を めぐって 議論が 続いている',
        [
          ['chặn tài khoản', 'ブロックする', 'ぶろっくする'],
          ['thủ công', '手動で / 人の目で', 'しゅどうで / ひとのめで'],
        ],
        [
          ['スパムと思[おも]われるアカウントを自動[じどう]でブロックすべきか人[ひと]の目[め]で確認[かくにん]すべきかをめぐって、活発[かっぱつ]な議論[ぎろん]が続[つづ]いています。', 'Ứng dụng chuẩn をめぐって vào đề tài kiểm duyệt sản phẩm'],
          ['AIによる自動制限[じどうせいげん]と手動審査[しゅどうしんさ]のバランスをめぐり、チーム内[ない]で意見[いけん]が交[か]わされています。', 'Văn phong quản trị sản phẩm'],
        ],
        ['アカウント', 'ブロック', 'をめぐって'],
        [
          ['スパム / ブロック', 'すぱむ / ぶろっく', 'Tin rác Spam / Chặn người dùng Block', 'Hai khái niệm tiêu chuẩn cho quy định an toàn App Store / Google Play!'],
          ['手動 vs 自動', 'しゅどう vs じどう', 'Làm thủ công bằng tay vs Tự động hóa', 'Cặp danh từ kỹ thuật thiết yếu.'],
        ],
        'Nhớ cặp đối lập khi thiết kế phần mềm: 自動 (tự động) ↔ 手動 (thủ công tay).',
      ),
      itemWithDiff(
        8,
        2,
        'Vì tính năng lưu ngoại tuyến mới được bổ sung vào bản cập nhật này nên người học trên tàu điện ngầm không còn lo rớt mạng nữa.',
        'Thông báo tính năng Offline-First',
        '追加された ことにより 〜なく なりました',
        [
          ['ngoại tuyến', 'オフライン', 'おふらいん'],
          ['rớt mạng', '通信が切れる / 電波が悪い', 'つうしんがきれる / でんぱがわるい'],
        ],
        [
          ['今回[こんかい]のアップデートでオフライン機能[きのう]が追加[ついか]されたことにより、地下鉄[ちかてつ]の中[なか]でも通信[つうしん]を気[き]にせず学[まな]べるようになりました。', 'Nêu tính năng mới + tác động tích cực lên học viên'],
          ['ネットにつながらなくても使[つか]えるモードが搭載[とうさい]されたおかげで、移動中[いどうちゅう]の学習[がくしゅう]がいっそう快適[かいてき]になりました。', 'Dùng 搭載 (tích hợp tính năng lên sản phẩm)'],
        ],
        ['アップデート', 'オフライン', '地下鉄'],
        [
          ['オフライン', 'おふらいん', 'Không cần kết nối mạng (Offline)', 'Ngược lại là オンライン.'],
          ['搭載する', 'とうさいする', 'Trang bị tích hợp tính năng/công nghệ vào máy/app', 'Động từ rất hay gặp trong giới thiệu iPhone/xe hơi/ứng dụng!'],
        ],
        'Từ thông báo release feature siêu xịn: 新機能が追加・搭載されました!',
      ),
      itemWithDiff(
        9,
        3,
        'Nếu đội ngũ thiết kế không tự mình trực tiếp sử dụng sản phẩm trên màn hình điện thoại nhỏ thì khó mà phát hiện ra hết các chỗ gây bất tiện cho người dùng.',
        'Tư duy kiểm thử thực chiến',
        '〜て みない ことには 気づけない',
        [
          ['màn hình nhỏ', '小さな画面', 'ちいさながめん'],
          ['bất tiện', '不便さ / 使いにくさ', 'ふべんさ / つかいにくさ'],
        ],
        [
          ['設計者自身[せっけいしゃじしん]が実際[じっさい]にスマホの小[ちい]さい画面[がめん]で触[さわ]ってみないことには、ユーザーにとっての使[つか]いにくさには気[き]づけません。', 'Nhấn mạnh thực nghiệm trước khi phê duyệt UI bằng ないことには!'],
          ['自分[じぶん]で実機[じっき]を操作[そうさ]してみてはじめて、ボタンの位置[いち]が押[お]しにくいといった課題[かだい]が見[み]えてくるのです。', 'Thực tế test máy thật (実機テスト) bằng てはじめて'],
        ],
        ['スマホ', 'ことには', 'ユーザー'],
        [
          ['実機テスト', 'じっきてすと', 'Kiểm thử trực tiếp trên máy điện thoại vật lý thật', 'Khác với chạy trên máy ảo simulator!'],
          ['使いにくさ', 'つかいにくさ', 'Sự khó dùng / bất tiện (danh từ hóa tính từ い bằng さ!)', 'Cách biến tính từ thành danh từ đo lường cực phổ biến (使いやすさ ↔ 使いにくさ).'],
        ],
        'Biến mọi tính từ ~にくい / ~やすい thành danh từ chỉ tiêu chí UX: 使いやすさ (độ thân thiện), 見やすさ (độ rõ ràng)!',
      ),
      itemWithDiff(
        10,
        3,
        'Trước khi phát hành chính thức bản cập nhật lớn ra cửa hàng ứng dụng, chúng tôi nhất định phải rà soát lại mọi lỗ hổng để không bỏ sót sai sót nào.',
        'Quy trình phát hành ứng dụng (Release)',
        '〜に あたって / 〜ない よう に 徹底する',
        [
          ['phát hành chính thức', '正式リリース / 公開', 'せいしきりりーす / こうかい'],
          ['lỗ hổng / sai sót', 'バグ / 不具合', 'ばぐ / ふぐあい'],
        ],
        [
          ['大型[おおがた]アップデートの正式[せいしき]リリースにあたって、深刻[しんこく]なバグを見落[みお]とさないよう徹底的[てっていてき]に点検[てんけん]しました。', 'Dùng 〜にあたって cho cột mốc phát hành quan trọng!'],
          ['アプリストアでの公開[こうかい]に際[さい]し、セキュリティ上[じょう]の不具合[ふぐあい]が残[のこ]っていないか最終[さいしゅう]チェックを行[おこな]います。', 'Chuẩn quy trình release mobile app (N2)!'],
        ],
        ['リリース', 'にあたり', 'バグ'],
        [
          ['正式リリース', 'せいしきりりーす', 'Phát hành bản chính thức ra công chúng', 'Trong IT Nhật: ベータ版 (bản beta) → 正式リリース!'],
          ['チェック', 'ちぇっく', 'Kiểm tra rà soát (Katakana)', 'Chú ý ruby nên viết ở phần Hán tự kề cạnh hoặc tách rõ: 最終[さいしゅう]チェック!'],
        ],
        'Cặp văn phong IT chuẩn N2: バグを見落とさない (không bỏ sót lỗi), 不具合を修正する (sửa sự cố)!',
      ),
      itemWithDiff(
        11,
        3,
        'Cho dù nhận được phản hồi khắt khe từ người dùng đi nữa, thái độ biết lắng nghe để cải thiện sản phẩm mới giúp dịch vụ phát triển bền vững.',
        'Văn hóa đón nhận Feedback sản phẩm',
        'たとえ 〜て も / 改善[かいぜん]へ つなげる',
        [
          ['phản hồi khắt khe', '厳しいフィードバック', 'きびしいふぃーどばっく'],
          ['lắng nghe', '耳を傾ける', 'みみをかたむける'],
        ],
        [
          ['たとえユーザーから厳[きび]しいフィードバックが届[とど]いたとしても、真摯[しんし]に耳[みみ]を傾[かたむ]けて改善[かいぜん]につなげることがサービス成長[せいちょう]の鍵[かぎ]です。', 'Dùng thành ngữ 耳を傾ける (lắng tai nghe) kết hợp 真摯に (chân thành)!'],
          ['利用者[りようしゃ]の率直[そっちょく]な意見[いけん]を前向[まえむ]きに受[う]け止[と]める姿勢[しせい]こそ、長期[ちょうき]的[てき]な信頼[しんらい]を築[きず]く土台[どだい]となります。', 'Phong cách product manager chuyên nghiệp'],
        ],
        ['フィードバック', '耳を傾ける', 'サービス'],
        [
          ['フィードバック', 'ふぃーどばっく', 'Ý kiến phản hồi đánh giá từ người dùng', 'Từ khóa cốt lõi của mọi đội ngũ phát triển sản phẩm.'],
          ['耳を傾ける', 'みみをかたむける', 'Chăm chú lắng nghe trân trọng ý kiến người khác', 'Thành ngữ N2 cực hay thay cho ちゃんと聞く!'],
        ],
        'Nhớ cụm 改善につなげる (chuyển hóa thành cải tiến thực tế) dùng trong mọi buổi họp review chất lượng!',
      ),
      itemWithDiff(
        12,
        3,
        'Không chỉ dựa vào năng lực cá nhân, việc chia sẻ kiến thức trong cả nhóm mới là yếu tố tạo nên một đội ngũ kỹ thuật thực sự vững mạnh.',
        'Kết bài về tinh thần đồng đội kỹ sư',
        '〜のみならず / 〜こそ が 〜を 生み出す',
        [
          ['chia sẻ kiến thức', 'ナレッジを共有する', 'なれっじをきょうゆうする'],
          ['năng lực cá nhân', '個人のスキル', 'こじんのすきる'],
        ],
        [
          ['個人[こじん]のスキルのみならず、チーム全体[ぜんたい]でナレッジを共有[きょうゆう]し合[あ]う文化[ぶんか]こそが、強[つよ]いエンジニア組織[そしき]を作[つく]り上[あ]げます。', 'Hoàn hảo với 〜のみならず + こそが (N2)!'],
          ['一人[ひとり]の技術力[ぎじゅつりょく]にとどまらず、仲間[なかま]と知恵[ちえ]を出し合[だしあ]える環境[かんきょう]が最高[さいこう]のプロダクトを生[う]み出[だ]すのです。', 'Chốt bộ N2 truyền cảm hứng nghề nghiệp!'],
        ],
        ['スキル', 'ナレッジ', 'エンジニア'],
        [
          ['ナレッジ共有', 'なれっじきょうゆう', 'Chia sẻ tri thức kinh nghiệm nội bộ (Knowledge sharing)', 'Từ rất phổ biến trong văn hóa tech team Nhật Bản!'],
          ['〜のみならず', '〜のみならず', 'Không chỉ giới hạn ở... mà còn mở rộng ra...', 'Cấu trúc văn viết trang trọng tương đương だけでなく!'],
        ],
        'Chúc mừng bạn đã hoàn thành trọn vẹn 15 bộ luyện dịch JLPT N2 (~210 câu từ đời sống đến công nghệ & quản trị Nhật Bản)!',
      ),
    ],
  },
];
