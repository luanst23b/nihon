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

export const EXTRA_ITEMS_N5_BY_SLUG: Record<string, CompactTransItemInput[]> = {
  'luyen-dich-n5-01-tu-gioi-thieu-va-nghe-nghiep': [
    i3(
      'Chị Anna là người Mỹ và là giáo viên tiếng Anh tại trường đại học này.',
      'Giới thiệu đồng nghiệp mới',
      'A は B です + N1 の N2',
      [
        ['người Mỹ', 'アメリカ人', 'あめりかじん'],
        ['tiếng Anh', '英語', 'えいご'],
      ],
      [
        ['アンナさんはアメリカ人[じん]です。この大学[だいがく]の英語[えいご]の先生[せんせい]です。', 'Tách 2 câu ngắn gọn chuẩn N5'],
        ['アンナさんはこの大学[だいがく]の英語[えいご]の教師[きょうし]で、アメリカ人[じん]です。', 'Nối câu tự nhiên bằng で'],
      ],
      ['アンナさん', 'アメリカ人', '英語', '先生'],
      [
        ['アメリカ人', 'あめりかじん', 'Quốc tịch', 'Tên nước viết Katakana + 人.'],
        ['英語の先生', 'えいごのせんせい', 'Cụm danh từ nối の', 'Giáo viên môn tiếng Anh.'],
      ],
      'Dùng の nối tiếp nơi công tác → môn dạy → chức danh từ lớn đến nhỏ.',
    ),
    i3(
      'Tôi tên là Lan. Tôi không phải là kỹ sư, tôi là nhân viên ngân hàng.',
      'Làm quen tại hội thảo',
      'N じゃありません',
      [
        ['kỹ sư', 'エンジニア', 'えんじにあ'],
        ['nhân viên ngân hàng', '銀行員', 'ぎんこういん'],
      ],
      [
        ['わたしはランです。エンジニアじゃありません。銀行員[ぎんこういん]です。', 'Câu khẳng định + phủ định lịch sự'],
        ['わたしはランと申[もう]します。エンジニアではなく、銀行員[ぎんこういん]です。', 'Trang trọng nhẹ với 申します'],
      ],
      ['ラン', 'エンジニア', 'じゃありません', '銀行員'],
      [
        ['エンジニアじゃありません', 'えんじにあじゃありません', 'Phủ định danh từ', 'Đổi sang phủ định lịch sự để đính chính.'],
        ['銀行員です', 'ぎんこういんです', 'Bổ sung nghề nghiệp đúng', 'Bỏ chủ ngữ đã nhắc trước đó.'],
      ],
      'Từ mượn nghề nghiệp kỹ sư luôn viết bằng Katakana là エンジニア.',
    ),
    i3(
      'Bạn Nam cũng là thực tập sinh của công ty Fuji phải không?',
      'Hỏi xác nhận đồng nghiệp',
      'N1 も N2 の N3 ですか',
      [
        ['thực tập sinh', '実習生', 'じっしゅうせい'],
        ['công ty Fuji', '富士会社', 'ふじがいしゃ'],
      ],
      [
        ['ナムさんも富士会社[ふじがいしゃ]の実習生[じっしゅうせい]ですか。', 'Dùng も thay cho は khi mang nghĩa "cũng"'],
        ['ナムさんもふじの実習生[じっしゅうせい]ですか。', 'Cách gọi rút gọn tên công ty'],
      ],
      ['ナムさん', 'も', '実習生'],
      [
        ['ナムさんも', 'なむさんも', 'Chủ đề tương đồng', 'Cũng là... dùng も thay hoàn toàn は.'],
        ['富士会社の実習生', 'ふじがいしゃのじっしゅうせい', 'Cụm sở hữu の', 'Tổ chức đứng trước の.'],
      ],
      'Tên riêng nước ngoài viết Katakana: ナムさん.',
    ),
    i3(
      'Người kia là anh Miller đến từ Brazil hay anh Yamada người Nhật vậy?',
      'Câu hỏi lựa chọn hai khả năng',
      'N1 ですか、N2 ですか',
      [
        ['người kia', 'あの方', 'あのかた'],
        ['Brazil', 'ブラジル', 'ぶらじる'],
      ],
      [
        ['あの方[かた]はブラジル人[じん]のミラーさんですか、日本人[にほんじん]の山田[やまだ]さんですか。', 'Câu hỏi lựa chọn lịch sự'],
        ['あの人[ひと]はブラジルのミラーさんですか、日本[にほん]の山田[やまだ]さんですか。', 'Dạng rút gọn quốc gia của người'],
      ],
      ['ブラジル', 'ミラーさん', 'ですか'],
      [
        ['Aですか、Bですか', 'AですかBですか', 'Câu hỏi lựa chọn "hay là"', 'Ghép hai mệnh đề câu hỏi cạnh nhau.'],
        ['ブラジル人', 'ぶらじるじん', 'Quốc tịch', 'Nước ngoài viết Katakana + 人.'],
      ],
      'Câu hỏi lựa chọn trong tiếng Nhật không cần từ "hay là" mà chỉ nối 2 vế 〜ですか、〜ですか.',
    ),
    i3(
      'Thầy Watanabe là giảng viên người Nhật, năm nay thầy bốn mươi lăm tuổi.',
      'Giới thiệu thông tin thầy giáo',
      'N1 は N2 で、〜歳です',
      [
        ['giảng viên', '教師', 'きょうし'],
        ['45 tuổi', '四十五歳', 'よんじゅうごさい'],
      ],
      [
        ['渡辺先生[わたなべせんせい]は日本人[にほんじん]の教師[きょうし]です。今年[ことし]四十五歳[よんじゅうごさい]です。', 'Chia câu rõ ràng mượt mà'],
        ['渡辺[わたなべ]さんは日本人[にほんじん]の先生[せんせい]で、四十五歳[よんじゅうごさい]です。', 'Nối vế ngắn gọn'],
      ],
      ['渡辺', '日本人', '四十五歳'],
      [
        ['四十五歳', 'よんじゅうごさい', 'Tuổi tác', 'Số đếm + 歳 (sai).'],
        ['日本人の教師', 'にほんじんのきょうし', 'Danh từ ghép', 'Bổ nghĩa nghề nghiệp bằng の.'],
      ],
      'Không tự gọi mình là 先生 mà dùng 教師; gọi thầy giáo thì dùng 先生.',
    ),
    i3(
      'Xin lỗi, anh là nhân viên mới của phòng IT phải không? Vâng, rất mong được giúp đỡ.',
      'Chào hỏi ngày đầu đi làm',
      'しつれいですが + どうぞよろしく',
      [
        ['nhân viên mới', '新入社員', 'しんにゅうしゃいん'],
        ['xin giúp đỡ', 'よろしくお願いします', 'よろしくおねがいします'],
      ],
      [
        ['すみません、IT部[ぶ]の新入社員[しんにゅうしゃいん]ですか。はい、どうぞよろしくお願[ねが]いします。', 'Hội thoại công sở lịch sự'],
        ['失礼[しつれい]ですが、ITの社員[しゃいん]ですか。はい、これからよろしくお願[ねが]いします。', 'Thêm 失礼ですが trang trọng'],
      ],
      ['新入社員', 'よろしく'],
      [
        ['失礼ですが', 'しつれいですが', 'Mở đầu lịch sự', 'Dùng khi hỏi thông tin người chưa quen.'],
        ['よろしくお願いします', 'よろしくおねがいします', 'Câu cửa miệng kết màn chào', 'Luôn dùng khi làm quen môi trường mới.'],
      ],
      'Khi chào hỏi đồng nghiệp mới, kết hợp 初めまして và どうぞよろしくお願いします.',
    ),
    i3(
      'Bạn của tôi là du học sinh Thái Lan ở trường Nhật ngữ Tokyo.',
      'Kể về bạn bè quốc tế',
      'N1 の N2 の N3',
      [
        ['Thái Lan', 'タイ', 'たい'],
        ['du học sinh', '留学生', 'りゅうがくせい'],
      ],
      [
        ['わたしの友達[ともだち]は東京日本語学校[とうきょうにほんごがっこう]のタイの留学生[りゅうがくせい]です。', 'Dùng chuỗi sở hữu の rõ nghĩa'],
        ['わたしの友達[ともだち]はタイ人[じん]で、東京[とうきょう]の日本語学校[にほんごがっこう]の留学生[りゅうがくせい]です。', 'Tách bằng で tránh quá 3 chữ の liên tiếp'],
      ],
      ['友達', 'タイ', '留学生'],
      [
        ['タイの留学生', 'たいのりゅうがくせい', 'Du học sinh đến từ Thái', 'Tên nước Katakana タイ + の + 留学生.'],
        ['友達', 'ともだち', 'Bạn bè', 'Danh từ chỉ bạn chung.'],
      ],
      'Tránh lặp quá 3 trợ từ の liên tiếp bằng cách tách thành vế で.',
    ),
    i3(
      'Mẹ tôi không phải là bác sĩ, mẹ là y tá ở bệnh viện Sakura.',
      'Nói về nghề nghiệp gia đình',
      'は〜じゃありません。〜です',
      [
        ['mẹ tôi', '母', 'はは'],
        ['y tá', '看護師', 'かんごし'],
      ],
      [
        ['母[はは]は医者[いしゃ]じゃありません。さくら病院[びょういん]の看護師[かんごし]です。', 'Phủ định lịch sự rồi nêu thông tin chính xác'],
        ['わたしのお母[かあ]さんは医者[いしゃ]ではなく、さくら病院[びょういん]の看護師[かんごし]です。', 'Dạng ではなく gọn câu'],
      ],
      ['母', '医者', '看護師'],
      [
        ['母は', 'ははは', 'Khiêm xưng gia đình', 'Nói về mẹ mình với người ngoài dùng 母 (không dùng お母さん).'],
        ['さくら病院の看護師', 'さくらびょういんのかんごし', 'Nơi làm việc + nghề nghiệp', 'Địa điểm đứng trước の.'],
      ],
      'Mẹ của mình khi nói với người ngoài luôn dùng 母 (はは).',
    ),
  ],

  'luyen-dich-n5-02-mua-sam-va-gia-ca': [
    i3(
      'Cái laptop kia của anh Tanaka giá bao nhiêu tiền vậy? Khoảng chín mươi nghìn yên.',
      'Hỏi giá đồ công nghệ',
      'どの / あの + いくらですか',
      [
        ['laptop', 'パソコン', 'ぱそこん'],
        ['chín mươi nghìn yên', '九万円', 'きゅうまんえん'],
      ],
      [
        ['あの田中[たなか]さんのパソコンはいくらですか。九万円[きゅうまんえん]ぐらいです。', 'Chuẩn mẫu Minna Bài 2–3'],
        ['田中[たなか]さんのそのノートパソコンはいくらですか。だいたい九万円[きゅうまんえん]です。', 'Dùng ノートパソコン + だいたい'],
      ],
      ['パソコン', 'いくら', '九万円'],
      [
        ['パソコン', 'ぱそこん', 'Máy tính xách tay', 'Từ ghép viết Katakana: パソコン.'],
        ['九万円ぐらい', 'きゅうまんえんぐらい', 'Khoảng 90.000 yên', 'Số đếm Nhật tính theo vạn (万 = 10.000).'],
      ],
      'Chín mươi nghìn yên trong tiếng Nhật là 9 vạn = 九万円 (きゅうまんえん).',
    ),
    i3(
      'Quyển sổ tay này là của tôi, còn cây bút bi màu đen đó là của bạn Mai.',
      'Phân biệt đồ dùng học tập',
      'この N は わたしのです',
      [
        ['sổ tay', 'ノート', 'のーと'],
        ['bút bi', 'ボールペン', 'ぼーるぺん'],
      ],
      [
        ['このノートはわたしのです。その黒[くろ]いボールペンはマイさんのです。', 'Lược danh từ lặp sau の'],
        ['この手帳[てちょう]はわたしのもので、その黒[くろ]のボールペンはマイさんのものです。', 'Dùng もの rõ ràng'],
      ],
      ['ノート', 'ボールペン', 'わたしのです'],
      [
        ['このノート', 'こののーと', 'Từ chỉ định gần người nói', 'この luôn đi kèm danh từ ngay sau.'],
        ['マイさんのです', 'まいさんのです', 'Lược bỏ danh từ lặp', 'Thay cho マイさんのボールペンです.'],
      ],
      'Đồ vật văn phòng như ノート, ペン, ボールペン đều viết Katakana.',
    ),
    i3(
      'Cho tôi hai ly cà phê nóng và một chiếc bánh ngọt sô-cô-la nhé.',
      'Gọi món ở quán cà phê',
      'A と B を ください',
      [
        ['cà phê nóng', 'ホットコーヒー', 'ほっとこーひー'],
        ['bánh sô-cô-la', 'チョコレートケーキ', 'ちょこれーとけーき'],
      ],
      [
        ['ホットコーヒーを二[ふた]つと、チョコレートケーキを一[ひと]つお願[ねが]いします。', 'Đếm món ăn theo つ chuẩn bản xứ'],
        ['ホットコーヒー二杯[にはい]とチョコレートケーキを一個[いっこ]ください。', 'Đếm cốc bằng 杯 và cái bằng 個'],
      ],
      ['ホットコーヒー', 'チョコレートケーキ', 'ください'],
      [
        ['ひとつ・ふたつ', 'ひとつ・ふたつ', 'Từ đếm đồ vật nói chung', 'Rất tiện dụng khi gọi món ở quán Nhật.'],
        ['〜をお願いします', '〜をおねがいします', 'Yêu cầu gọi món lịch sự', 'Tự nhiên hơn trong quán cà phê.'],
      ],
      'Chuỗi món đồ ăn/uống hiện đại đa số dùng Katakana: コーヒー, ケーキ, チョコレート.',
    ),
    i3(
      'Cái ô tô trắng đằng kia là xe của Nhật Bản hay của Đức vậy?',
      'Hỏi xuất xứ hàng hóa',
      'どこの N ですか',
      [
        ['ô tô', '車', 'くるま'],
        ['Đức', 'ドイツ', 'どいつ'],
      ],
      [
        ['あそこの白[しろ]い車[くるま]は日本[にほん]の車[くるま]ですか、ドイツの車[くるま]ですか。', 'Hỏi so sánh xuất xứ'],
        ['あの白[しろ]い車[くるま]はどこの車[くるま]ですか。日本[にほん]のですか、ドイツのですか。', 'Nhấn mạnh câu hỏi nguồn gốc bằng どこ'],
      ],
      ['車', '日本', 'ドイツ'],
      [
        ['どこの車', 'どこのくるま', 'Hãng/nước sản xuất nào', 'どこ đứng trước の hỏi xuất xứ, hãng.'],
        ['ドイツ', 'どいつ', 'Nước Đức', 'Tên nước viết Katakana.'],
      ],
      'どこの + Danh từ dùng để hỏi xuất xứ hoặc tên công ty/trường học.',
    ),
    i3(
      'Ở cửa hàng tiện lợi gần ga có bán bánh mì và nước ép hoa quả tươi.',
      'Kể về mua sắm hàng ngày',
      'N1 で N2 と N3 を 買います',
      [
        ['cửa hàng tiện lợi', 'コンビニ', 'こんびに'],
        ['bánh mì', 'パン', 'ぱん'],
        ['nước ép', 'ジュース', 'じゅーす'],
      ],
      [
        ['駅[えき]の近[ちか]くのコンビニでパンとフレッシュジュースを買[か]えます。', 'Dùng động từ khả năng nhẹ hoặc khẳng định'],
        ['駅[えき]の前[まえ]のコンビニでパンやジュースを売[う]っています。', 'Đặt câu với 売っています (có bán)'],
      ],
      ['コンビニ', 'パン', 'ジュース'],
      [
        ['コンビニで', 'こんびにで', 'Nơi diễn ra mua bán', 'Địa điểm thực hiện hành động dùng で.'],
        ['パンとジュース', 'ぱんとじゅーす', 'Liệt kê hoàn chỉnh', 'Nối 2 danh từ bằng と.'],
      ],
      'コンビニ, パン, ジュース đều là từ Katakana quen thuộc hằng ngày.',
    ),
    i3(
      'Xin lỗi, cho tôi xem chiếc áo sơ mi trắng cỡ M bên kia được không ạ?',
      'Mua quần áo tại trung tâm thương mại',
      '〜を 見せてください',
      [
        ['áo sơ mi', 'シャツ', 'しゃつ'],
        ['cho xem', '見せてください', 'みせてください'],
      ],
      [
        ['すみません、あそこにあるMサイズの白[しろ]いシャツを見[み]せてください。', 'Lời nhờ lịch sự khi mua sắm'],
        ['すみませんが、その白[しろ]いシャツを見[み]せていただけますか。', 'Lịch sự cao với nhân viên'],
      ],
      ['シャツ', '見せて'],
      [
        ['見せてください', 'みせてください', 'Xin phép xem hàng', '見せます chia thể て + ください.'],
        ['白いシャツ', 'しろいしゃつ', 'Tính từ い + danh từ', 'Giữ nguyên い trước danh từ.'],
      ],
      'Khi muốn nhân viên lấy giúp món đồ trưng bày, nói 見せてください.',
    ),
    i3(
      'Chiếc thẻ tín dụng này dùng ở siêu thị này được chứ ạ? Vâng, dùng được ạ.',
      'Thanh toán ở quầy thu ngân',
      '〜は 使えますか',
      [
        ['thẻ tín dụng', 'クレジットカード', 'くれじっとかーど'],
        ['siêu thị', 'スーパー', 'すーぱー'],
      ],
      [
        ['このスーパーでクレジットカードは使[つか]えますか。はい、使[つか]えますよ。', 'Hỏi khả năng thanh toán bằng thẻ'],
        ['ここでカードは大丈夫[だいじょうぶ]ですか。はい、ご利用[りよう]いただけます。', 'Hội thoại thực tế ở Nhật'],
      ],
      ['クレジットカード', 'スーパー', '使えますか'],
      [
        ['スーパーで', 'すーぱーで', 'Địa điểm dùng', 'Dùng trợ từ で cho nơi chốn thực hiện.'],
        ['使えますか', 'つかえますか', 'Có thể dùng không?', 'Thể khả năng của 使います.'],
      ],
      'Trong giao tiếp ngắn, người Nhật hay gọi gọn クレジットカード là カード.',
    ),
    i3(
      'Hôm nay tôi mua một chiếc túi xách mới với giá năm nghìn yên ở bách hóa Sakura.',
      'Kể lại buổi mua sắm cuối tuần',
      '〜で 〜を 買いました',
      [
        ['bách hóa', 'デパート', 'でぱーと'],
        ['năm nghìn yên', '五千円', 'ごせんえん'],
      ],
      [
        ['今日[きょう]、さくらデパートで新[あたら]しいかばんを五千円[ごせんえん]で買[か]いました。', 'Trợ từ で đứng sau số tiền mua'],
        ['きょう、さくらデパートへ五千円[ごせんえん]の新[あたら]しいバッグを買[か]いに行[い]きました。', 'Cách diễn đạt ghép với バッグ'],
      ],
      ['デパート', '五千円', '買いました'],
      [
        ['五千円で買いました', 'ごせんえんでかいました', 'Mua với mức giá', 'Số tiền/phương thức thanh toán đi với trợ từ で.'],
        ['さくらデパートで', 'さくらでぱーとで', 'Nơi mua sắm', 'Địa điểm hành động dùng で.'],
      ],
      'Mua thứ gì với giá bao nhiêu tiền: [Số tiền] + で + 買います.',
    ),
  ],

  'luyen-dich-n5-03-thoi-gian-va-lich-sinh-hoat': [
    i3(
      'Ngân hàng mở cửa từ chín giờ sáng đến ba giờ chiều thứ Hai đến thứ Sáu.',
      'Hỏi giờ làm việc cơ quan',
      '〜から 〜まで',
      [
        ['mở cửa / làm việc', '開きます / 営業します', 'あきます / えいぎょうします'],
        ['từ thứ Hai đến thứ Sáu', '月曜日から金曜日まで', 'げつようびからきんようびまで'],
      ],
      [
        ['銀行[ぎんこう]は月曜日[げつようび]から金曜日[きんようび]まで、午前九時[ごぜんくじ]から午後三時[ごごさんじ]までです。', 'Đơn giản súc tích chuẩn N5'],
        ['銀行[ぎんこう]は平日[へいじつ]の朝九時[あさくじ]から夕方三時[ゆうがたさんじ]まで開[あ]いています。', 'Tự nhiên với 開いています'],
      ],
      ['銀行', 'から', 'まで'],
      [
        ['九時から三時まで', 'くじからさんじまで', 'Mốc bắt đầu đến kết thúc', 'Chú ý cách đọc 9時 là くじ (không đọc きゅうじ).'],
        ['月曜日から金曜日まで', 'げつようびからきんようびまで', 'Khung thứ trong tuần', 'Thứ Hai..Thứ Sáu: 月・火・水・木・金.'],
      ],
      'Luôn nhớ 4時 (よじ), 7時 (しちじ), 9時 (くじ) là 3 giờ đọc đặc biệt.',
    ),
    i3(
      'Tối hôm qua tôi đã học tiếng Nhật từ tám giờ rưỡi đến mười giờ kém mười lăm.',
      'Kể thời gian học tập tối qua',
      'Vました + Thời gian quá khứ',
      [
        ['tối hôm qua', 'きのうの夜', 'きのうのよる'],
        ['tám giờ rưỡi', '八時半', 'はちじはん'],
      ],
      [
        ['きのうの夜[よる]、八時半[はちじはん]から九時四十五分[くじよんじゅうごふん]まで日本語[にほんご]を勉強[べんきょう]しました。', 'Dịch 9h45 cho "10h kém 15"'],
        ['昨夜[ゆうべ]、八時半[はちじはん]から十時十五分前[じゅうじじゅうごふんまえ]まで日本語[にほんご]を勉強[べんきょう]しました。', 'Cách nói "kém" bằng 〜分前'],
      ],
      ['きのうの夜', '八時半', '勉強しました'],
      [
        ['十時十五分前', 'じゅうじじゅうごふんまえ', 'Giờ kém', 'Số giờ + Số phút + 前 = mấy giờ kém mấy phút.'],
        ['勉強しました', 'べんきょうしました', 'Quá khứ lịch sự', 'Thời gian hôm qua luôn chia Vました.'],
      ],
      'Tiếng Nhật có 2 cách nói giờ kém: nói thẳng 9時45分 hoặc 10時15分前.',
    ),
    i3(
      'Mỗi sáng tôi thức dậy lúc sáu giờ, ăn bánh mì và uống một tách cà phê.',
      'Kể lịch sinh hoạt sáng',
      '〜時に起きます。〜を食べて〜',
      [
        ['sáu giờ', '六時', 'ろくじ'],
        ['uống cà phê', 'コーヒーを飲みます', 'こーひーをのみます'],
      ],
      [
        ['毎朝[まいあさ]六時[ろくじ]に起[お]きて、パンを食[た]べて、コーヒーを飲[の]みます。', 'Chuỗi hành động sáng dùng thể て'],
        ['毎朝[まいあさ]六時[ろくじ]に起[お]きます。それからパンとコーヒーをいただきます。', 'Chia 2 câu rõ ràng cho N5 đầu'],
      ],
      ['毎朝', '六時に', 'パン', 'コーヒー'],
      [
        ['六時に起きて', 'ろくじにおきて', 'Mốc giờ + trợ từ に', 'Các chữ từ lặp lại hằng ngày như 毎朝 không cần gắn に.'],
        ['パンとコーヒー', 'ぱんとこーひー', 'Từ mượn Katakana', 'Dùng bộ gõ tự động: pan → パン, koohii → コーヒー.'],
      ],
      'Không gắn trợ từ に sau 毎日, 毎朝, 毎晩, 今日, 明日.',
    ),
    i3(
      'Sinh nhật của anh Minh là ngày hai mươi tháng năm phải không?',
      'Hỏi ngày tháng đặc biệt',
      '〜月〜日ですか',
      [
        ['sinh nhật', '誕生日', 'たんじょうび'],
        ['ngày 20 tháng 5', '五月二十日', 'ごがつはつか'],
      ],
      [
        ['ミンさんの誕生日[たんじょうび]は五月二十日[ごがつはつか]ですか。', 'Chú ý ngày 20 đọc đặc biệt là はつか!'],
        ['ミンさんの誕生日[たんじょうび]はいつですか。五月二十日[ごがつはつか]ですね。', 'Câu xác nhận lại thông tin'],
      ],
      ['誕生日', '五月二十日'],
      [
        ['二十日', 'はつか', 'Ngày đặc biệt trong tháng', 'Ngày 1..10, 14, 20, 24 đọc âm thuần Nhật (20 = はつか).'],
        ['ミンさんの誕生日', 'みんさんのたんじょうび', 'Tên riêng Katakana', 'ミンさん + の + 誕生日.'],
      ],
      'Luôn thuộc lòng ngày 20 = はつか, ngày 14 = じゅうよっか, ngày 24 = にじゅうよっか.',
    ),
    i3(
      'Cuối tuần này bạn định làm gì? Thứ Bảy tôi chơi tennis, Chủ Nhật tôi nghỉ ngơi ở nhà.',
      'Lên lịch cuối tuần',
      '週末は何をしますか',
      [
        ['cuối tuần', '週末', 'しゅうまつ'],
        ['chơi tennis', 'テニスをします', 'てにすをします'],
      ],
      [
        ['今週末[こんしゅうまつ]は何[なに]をしますか。土曜日[どようび]にテニスをして、日曜日[にちようび]はうちで休[やす]みます。', 'Hội thoại 2 lượt cân đối'],
        ['今週[こんしゅう]の週末[しゅうまつ]は何[なに]をする予定[よてい]ですか。土曜日[どようび]はテニス、日曜日[にちようび]は家[いえ]でゆっくりします。', 'Nói ngắn tự nhiên'],
      ],
      ['週末', '土曜日', 'テニス', '日曜日'],
      [
        ['テニスをします', 'てにすをします', 'Chơi thể thao', 'Môn thể thao Katakana + をします.'],
        ['うちで休みます', 'うちでやすみます', 'Nghỉ ngơi tại nhà', 'Địa điểm thực hiện hành động dùng で.'],
      ],
      'Tên các môn thể thao (テニス, サッカー, ピアノ) đều nối với します.',
    ),
    i3(
      'Hôm kia lớp chúng tôi có bài kiểm tra tiếng Nhật lúc mười giờ sáng.',
      'Nhắc lại lịch kiểm tra',
      '一昨日 + テストがありました',
      [
        ['hôm kia', '一昨日', 'おととい'],
        ['bài kiểm tra', 'テスト', 'てすと'],
      ],
      [
        ['一昨日[おととい]、午前十時[ごぜんじゅうじ]に日本語[にほんご]のテストがありました。', 'Sự kiện diễn ra dùng ありました'],
        ['おとといの朝十時[あさじゅうじ]から、クラスで日本語[にほんご]のテストをしました。', 'Nói rõ ở lớp học với しました'],
      ],
      ['一昨日', '十時', 'テスト'],
      [
        ['一昨日', 'おととい', 'Hôm kia (2 ngày trước)', 'Từ chỉ thời gian quá khứ không gắn に.'],
        ['テストがありました', 'てすとがありました', 'Có sự kiện/kỳ thi', 'Sự kiện diễn ra dùng あります (không dùng います).'],
      ],
      'Hỏi sự kiện diễn ra ở đâu luôn dùng で (nhưng thời điểm cụ thể như 十時 luôn dùng に).',
    ),
    i3(
      'Hằng đêm tôi đọc báo khoảng ba mươi phút rồi mới đi ngủ lúc mười một giờ.',
      'Thói quen trước khi ngủ',
      '〜分間 + てから寝ます',
      [
        ['hằng đêm', '毎晩', 'まいばん'],
        ['ba mươi phút', '三十分', 'さんじゅっぷん'],
      ],
      [
        ['毎晩[まいばん]、新聞[しんぶん]を三十分[さんじゅっぷん]ぐらい読[よ]んでから、十一時[じゅういちじ]に寝[ね]ます。', 'Diễn tả thứ tự hành động sau khi...'],
        ['毎晩[まいばん]、三十分間[さんじゅっぷんかん]新聞[しんぶん]を読[よ]みます。それから十一時[じゅういちじ]に寝[ね]ます。', 'Chia 2 câu Minna đầu'],
      ],
      ['毎晩', '新聞', '寝ます'],
      [
        ['読んでから', 'よんでから', 'Sau khi làm xong V1 mới làm V2', '読む → 読んで + から.'],
        ['三十分ぐらい', 'さんじゅっぷんぐらい', 'Khoảng thời lượng 30 phút', 'Khoảng thời lượng không dùng trợ từ に.'],
      ],
      'Khoảng thời gian kéo dài (三十分, 二時間) KHÔNG gắn に.',
    ),
    i3(
      'Kỳ nghỉ hè năm nay kéo dài từ tháng Bảy đến cuối tháng Tám phải không?',
      'Hỏi lịch nghỉ năm học',
      '夏休みは 〜から 〜まで',
      [
        ['kỳ nghỉ hè', '夏休み', 'なつやすみ'],
        ['tháng Bảy', '七月', 'しちがつ'],
      ],
      [
        ['今年[ことし]の夏休[なつやす]みは七月[しちがつ]から八月[はちがつ]の終[お]わりまでですか。', 'Chính xác và đầy đủ nghĩa'],
        ['今年[ことし]の夏休[なつやす]みは七月[しちがつ]から八月末[はちがつまつ]までですよね。', 'Ngắn gọn với 月末'],
      ],
      ['夏休み', '七月', '八月'],
      [
        ['七月・八月', 'しちがつ・はちがつ', 'Tên tháng đặc biệt', 'Tháng 4 (しがつ), 7 (しちがつ), 9 (くがつ) đọc đặc biệt.'],
        ['〜から〜まで', '〜から〜まで', 'Từ lúc nào tới lúc nào', 'Đoạn thời gian nối liền hai mốc.'],
      ],
      'Tháng 7 đọc là しちがつ (không đọc なながつ).',
    ),
  ],

  'luyen-dich-n5-04-di-chuyen-va-phuong-tien': [
    i3(
      'Ngày mai tôi sẽ đi Kyoto cùng với đồng nghiệp bằng tàu siêu tốc Shinkansen.',
      'Kế hoạch du lịch / công tác',
      'Người と Phương tiện で Địa điểm へ 行きます',
      [
        ['đồng nghiệp', '同僚', 'どうりょう'],
        ['tàu siêu tốc', '新幹線', 'しんかんせん'],
      ],
      [
        ['あした、同僚[どうりょう]と新幹線[しんかんせん]で京都[きょうと]へ行[い]きます。', 'Chuẩn đủ 3 trợ từ と・で・へ'],
        ['明日[あした]、会社[かいしゃ]の人[ひと]と新幹線[しんかんせん]に乗[の]って京都[きょうと]へ出[で]かけます。', 'Diễn đạt mượt hơn với 乗って'],
      ],
      ['同僚', '新幹線', 'で', '京都'],
      [
        ['同僚と', 'どうりょうと', 'Đi cùng ai', 'Trợ từ と đi cùng người.'],
        ['新幹線で', 'しんかんせんで', 'Phương tiện di chuyển', 'Trợ từ で đứng sau phương tiện.'],
      ],
      'Nhớ rõ công thức vàng: Ai + と + Xe gì + で + Đâu + へ 行きます.',
    ),
    i3(
      'Từ sân bay đến khách sạn mất khoảng một tiếng rưỡi bằng xe buýt.',
      'Hỏi thời gian di chuyển sân bay',
      '〜から 〜まで Phương tiện で 時間 かかります',
      [
        ['sân bay', '空港', 'くうこう'],
        ['khách sạn', 'ホテル', 'ほてる'],
        ['xe buýt', 'バス', 'ばす'],
      ],
      [
        ['空港[くうこう]からホテルまでバスで一時間半[いちじかんはん]ぐらいかかります。', 'Chuẩn từ đầu đến cuối cho khách du lịch'],
        ['空港[くうこう]からホテルまではバスに乗[の]ると一時[いちじ]間半[かんはん]ほどかかります。', 'Văn phong chỉ dẫn thêm nhẹ nhàng'],
      ],
      ['空港', 'ホテル', 'バス', 'かかります'],
      [
        ['ホテル・バス', 'ほてる・ばす', 'Từ vựng Katakana', 'Dùng bộ gõ Romaji hoteru → ホテル, basu → バス.'],
        ['一時間半かかります', 'いちじかんはんかかります', 'Tốn khoảng 1,5 giờ', 'Khoảng thời gian + かかります (không thêm に/を).'],
      ],
      'Đi mất bao lâu dùng động từ かかります.',
    ),
    i3(
      'Tháng trước tôi đã từ Việt Nam sang Nhật Bản một mình.',
      'Kể lại chuyến đi sang Nhật',
      '一人で 来ました',
      [
        ['tháng trước', '先月', 'せんげつ'],
        ['một mình', '一人で', 'ひとりで'],
      ],
      [
        ['先月[せんげつ]、一人[ひとり]でベトナムから日本[にほん]へ来[き]ました。', 'Chuẩn mẫu đi một mình không dùng と'],
        ['先月[せんげつ]、ベトナムから一人[ひとり]で日本[にほん]にやって来[き]ました。', 'Cụm từ nhấn mạnh hành trình'],
      ],
      ['先月', '一人で', 'ベトナム', '来ました'],
      [
        ['一人で', 'ひとりで', 'Làm một mình', 'BẮT BUỘC dùng trợ từ で (TUYỆT ĐỐI không nói 一人と!).'],
        ['ベトナムから日本へ', 'べとなむからにほんへ', 'Xuất phát → Đích đến', 'Từ nước này đến nước kia.'],
      ],
      'Bẫy kinh điển JLPT N5: 一人で (dùng で), KHÔNG BAO GIỜ dùng 一人と.',
    ),
    i3(
      'Hôm nay vì trời mưa nên tôi đi làm bằng taxi chứ không đi xe đạp.',
      'Giải thích cách đi lại hôm nay',
      'Phương tiện で (thay vì)',
      [
        ['taxi', 'タクシー', 'たくしー'],
        ['xe đạp', '自転車', 'じてんしゃ'],
      ],
      [
        ['今日[きょう]は雨[あめ]ですから、自転車[じてんしゃ]じゃなくてタクシーで会社[かいしゃ]へ行[い]きます。', 'Nêu rõ sự lựa chọn thay thế'],
        ['きょうは雨[あめ]なので、自転車[じてんしゃ]に乗[の]らないでタクシーで行[い]きました。', 'Kết hợp ないで mượt mà'],
      ],
      ['雨', 'タクシー', '自転車'],
      [
        ['タクシーで', 'たくしーで', 'Phương tiện Katakana', 'takushii → タクシー.'],
        ['自転車じゃなくて', 'じてんしゃじゃなくて', 'Không phải bằng xe đạp mà...', 'Dạng rút ngắn phủ định nối câu.'],
      ],
      'Phương tiện ngoại nhập như タクシー, バス, バイク đều viết bằng Katakana.',
    ),
    i3(
      'Chủ Nhật tuần sau bạn đi siêu thị cùng ai vậy? Tôi đi với mẹ và em gái.',
      'Hỏi kế hoạch đi cùng ai',
      'だれと 行きますか',
      [
        ['tuần sau', '来週', 'らいしゅう'],
        ['em gái', '妹', 'いもうと'],
      ],
      [
        ['来週[らいしゅう]の日曜日[にちようび]、だれとスーパーへ行[い]きますか。母[はは]と妹[いもうと]と行[い]きます。', 'Chú ý hai chữ と: danh từ と danh từ, rồi と đi cùng'],
        ['来週[らいしゅう]の日曜[にちよう]、誰[だれ]とスーパーに行[い]きますか。母[はは]や妹[いもうと]と行[い]きます。', 'Tự nhiên với người thân'],
      ],
      ['だれと', 'スーパー', '母', '妹'],
      [
        ['母と妹と', 'ははといもうとと', 'Lặp trợ từ と chuẩn xác', 'と thứ nhất nghĩa là "và", と thứ hai nghĩa là "cùng với".'],
        ['スーパー', 'すーぱー', 'Siêu thị', 'suupaa / su-pa- → スーパー.'],
      ],
      'Cấu trúc "đi cùng A và B": A と B と 行きます.',
    ),
    i3(
      'Từ ký túc xá đến trường đại học tôi đi bộ mất mười phút mỗi ngày.',
      'Mô tả đường đi học',
      '歩いて 行きます',
      [
        ['ký túc xá', '寮', 'りょう'],
        ['đi bộ', '歩いて', 'あるいて'],
      ],
      [
        ['毎日[まいにち]、寮[りょう]から大学[だいがく]まで歩[ある]いて十分[じゅっぷん]かかります。', 'Đi bộ + số phút cực tự nhiên'],
        ['寮[りょう]から大学[だいがく]までいつも歩[ある]いて行[い]きます。十分[じゅっぷん]ぐらいです。', 'Chia đôi 2 câu rõ ý'],
      ],
      ['寮', '歩いて', '十分'],
      [
        ['歩いて', 'あるいて', 'Đi bộ', 'KHÔNG dùng で sau 歩いて! Tự thân là động từ chia て.'],
        ['十分かかります', 'じゅっぷんかかります', 'Mất 10 phút', 'Đọc 10 phút là じゅっぷん.'],
      ],
      'Nhớ rõ: đi bộ nói là 歩いて (không bao giờ nói 歩いてで).',
    ),
    i3(
      'Tối nay mấy giờ anh trai bạn từ công ty về đến nhà?',
      'Hỏi giờ về nhà',
      '何時に 帰りますか',
      [
        ['tối nay', '今晩', 'こんばん'],
        ['anh trai bạn', 'お兄さん', 'おにいさん'],
      ],
      [
        ['今晩[こんばん]、お兄[にい]さんは何時[なんじ]に会社[かいしゃ]からうちへ帰[かえ]りますか。', 'Tôn xưng anh trai của bạn = お兄さん'],
        ['きょうの夜[よる]、お兄[にい]さんは何時[なんじ]ごろ家[いえ]に帰[かえ]ってきますか。', 'Mềm mại hơn với ごろ và 帰ってきます'],
      ],
      ['お兄さん', '何時に', '帰りますか'],
      [
        ['お兄さん', 'おにいさん', 'Anh trai người khác', 'Nói về anh của mình dùng 兄 (あに), của bạn dùng お兄さん.'],
        ['会社からうちへ', 'かいしゃからうちへ', 'Điểm đi và điểm về', 'Về nhà dùng 帰ります (かえります).'],
      ],
      'Không nhầm giữa 買います (mua) và 帰ります (về).',
    ),
    i3(
      'Tuần trước gia đình tôi đã đi du lịch Đà Nẵng bằng máy bay và ở khách sạn gần biển.',
      'Kể chuyến du lịch gia đình',
      '飛行機で 行って、ホテルに 泊まりました',
      [
        ['máy bay', '飛行機', 'ひこうき'],
        ['ở trọ khách sạn', 'ホテルに泊まります', 'ほてるにとまります'],
      ],
      [
        ['先週[せんしゅう]、家族[かぞく]と飛行機[ひこうき]でダナンへ旅行[りょこう]に行[い]って、海[うみ]の近[ちか]くのホテルに泊[と]まりました。', 'Tổng hợp bài 4-5 quá khứ liên tiếp'],
        ['先週[せんしゅう]、家族[かぞく]みんなで飛行機[ひこうき]でダナンに行[い]き、海辺[うみべ]のホテルに泊[と]まりました。', 'Tự nhiên giàu hình ảnh'],
      ],
      ['飛行機', 'ダナン', 'ホテル', '泊まりました'],
      [
        ['ダナン', 'だなん', 'Tên địa danh VN', 'Viết Katakana chuẩn: ダナン.'],
        ['ホテルに泊まりました', 'ほてるにとまりました', 'Lưu trú tại khách sạn', 'Động từ 泊まります cố định dùng trợ từ に chỉ nơi nghỉ!'],
      ],
      'Động từ 泊まります (ở trọ/nghỉ qua đêm) đi với trợ từ に (ホテルに泊まります).',
    ),
  ],

  'luyen-dich-n5-05-hanh-dong-hang-ngay-va-ru-re': [
    i3(
      'Chiều nay chúng ta cùng uống cà phê và nói chuyện ở quán trước nhà ga nhé?',
      'Rủ bạn bè đi quán',
      'いっしょに Vませんか',
      [
        ['trước nhà ga', '駅の前', 'えきのまえ'],
        ['nói chuyện', '話します', 'はなします'],
      ],
      [
        ['今日[きょう]の午後[ごご]、駅[えき]の前[まえ]のカフェでコーヒーを飲[の]みながら話[はな]しませんか。', 'Dùng カフェ và コーヒー tự nhiên'],
        ['きょうの午後[ごご]、いっしょに駅[えき]の前[まえ]の喫茶店[きっさてん]へコーヒーを飲[の]みに行[い]きませんか。', 'Rủ rê lịch sự ませんか'],
      ],
      ['カフェ', 'コーヒー', '話しませんか'],
      [
        ['カフェ・コーヒー', 'かふぇ・こーひー', 'Từ vựng quán xá Katakana', 'Quán cà phê hiện đại dùng カフェ.'],
        ['Vませんか', 'Vませんか', 'Lời mời lịch sự', 'Tôn trọng sự lựa chọn của bạn nghe.'],
      ],
      'Trong tiếng Nhật hiện đại, quán cà phê trẻ trung rất hay gọi là カフェ.',
    ),
    i3(
      'Ở thư viện trường học có thể mượn sách, đĩa CD và đọc báo hằng ngày.',
      'Giới thiệu tiện ích thư viện',
      '場所で Vたり Vたり できます',
      [
        ['thư viện', '図書館', 'としょかん'],
        ['mượn', '借ります', 'かります'],
      ],
      [
        ['学校[がっこう]の図書館[としょかん]では、本[ほん]やCDを借[か]りたり、毎日[まいにち]新聞[しんぶん]を読[よ]んだりできます。', 'Dùng たり〜たりできます mượt mà'],
        ['大学[だいがく]の図書館[としょかん]で本[ほん]を借[か]りることができますし、新聞[しんぶん]も読[よ]めます。', 'Nối câu bằng し rất tự nhiên'],
      ],
      ['図書館', '借りたり', '新聞'],
      [
        ['借ります', 'かります', 'Mượn đồ từ ai/đâu', 'Phân biệt với 貸します (cho mượn).'],
        ['CD', 'CD', 'Đĩa CD giữ nguyên chữ Latin', 'Khi nộp bài hoặc xem ví dụ đều chấp nhận gọn.'],
      ],
      'Mượn là 借ります, còn cho mượn là 貸します.',
    ),
    i3(
      'Hãy chụp ảnh kỷ niệm ở công viên này nhé! Vâng, nào chúng ta cùng chụp!',
      'Đề nghị cùng chụp ảnh',
      '〜ましょうか / 〜ましょう',
      [
        ['chụp ảnh', '写真を撮ります', 'しゃしんをとります'],
        ['công viên', '公園', 'こうえん'],
      ],
      [
        ['この公園[こうえん]で写真[しゃしん]を撮[と]りませんか。ええ、いっしょに撮[と]りましょう。', 'Đáp lời rủ bằng ましょう'],
        ['この公園[こうえん]で記念[きねん]写真[しゃしん]を撮[と]りましょう！ はい、撮[と]りましょう！', 'Hào hứng rủ cùng thực hiện'],
      ],
      ['公園', '写真', '撮りましょう'],
      [
        ['写真を撮ります', 'しゃしんをとります', 'Chụp ảnh', 'Chú ý Kanji 撮 (khác với 取 lấy).'],
        ['撮りましょう', 'とりましょう', 'Cùng làm nhé!', 'Vます đổi sang Vましょう.'],
      ],
      'Khi đồng ý lời rủ Vませんか, thường đáp lại: ええ、いいですね / ええ、Vましょう.',
    ),
    i3(
      'Mỗi tối tôi kiểm tra email trên điện thoại thông minh rồi viết nhật ký bằng tiếng Nhật.',
      'Thói quen buổi tối hiện đại',
      '〜で 〜を チェックして、〜を 書きます',
      [
        ['điện thoại thông minh', 'スマホ', 'すまほ'],
        ['email', 'メール', 'めーる'],
      ],
      [
        ['毎晩[まいばん]、スマホでメールをチェックしてから、日本語[にほんご]で日記[にっき]を書[か]きます。', 'Kết hợp tự nhiên スマホ・メール・チェック'],
        ['毎晩[まいばん]、スマートフォンでメールを見[み]て、日本語[にほんご]でメモを書[か]きます。', 'Gọn dễ nhớ cho N5'],
      ],
      ['スマホ', 'メール', '日本語で', '書きます'],
      [
        ['スマホで', 'すまほで', 'Bằng thiết bị/công cụ', 'Dùng trợ từ で cho công cụ thực hiện.'],
        ['日本語で', 'にほんごで', 'Bằng ngôn ngữ nào', 'Ngôn ngữ viết/nói luôn đi với で.'],
      ],
      'Cả công cụ (スマホで) lẫn ngôn ngữ (日本語で) đều dùng trợ từ で.',
    ),
    i3(
      'Trưa nay chúng ta ăn cơm hộp hay đi ăn mỳ ramen ở tiệm mới mở kia?',
      'Hỏi ý kiến bữa trưa',
      'A ですか、B ですか / 〜ましょうか',
      [
        ['cơm hộp', 'お弁当', 'おべんとう'],
        ['mỳ ramen', 'ラーメン', 'らーめん'],
      ],
      [
        ['今日[きょう]のお昼[ひる]は、お弁当[べんとう]を食[た]べますか、あの新[あたら]しいお店[みせ]でラーメンを食[た]べますか。', 'Câu hỏi lựa chọn 2 phương án'],
        ['昼[ひる]ごはんはお弁当[べんとう]にしますか、新[あたら]しいラーメン屋[や]へ行[い]きますか。', 'Khẩu ngữ hay dùng với ラーメン屋'],
      ],
      ['お弁当', 'ラーメン', '食べますか'],
      [
        ['ラーメン', 'らーめん', 'Món mỳ ramen', 'Viết Katakana chuẩn: ラーメン.'],
        ['お弁当', 'おべんとう', 'Cơm hộp trưa', 'Gắn tiền tố lịch sự お trước 弁当.'],
      ],
      'Từ dùng khi gõ Romaji: raamen hoặc ra-men đều tự thành ラーメン.',
    ),
    i3(
      'Tôi thường mua rau củ ở siêu thị và mua bánh ngọt ở tiệm bánh góc phố.',
      'Thói quen mua sắm khu dân cư',
      '〜たり 〜たり します',
      [
        ['rau củ', '野菜', 'やさい'],
        ['bánh ngọt', 'ケーキ', 'けーき'],
      ],
      [
        ['わたしはよくスーパーで野菜[やさい]を買[か]ったり、パン屋[や]でケーキを買[か]ったりします。', 'Liệt kê thói quen mua sắm'],
        ['よくスーパーで野菜[やさい]を買[か]います。それからケーキ屋[や]でケーキも買[か]います。', 'Tách 2 vế rõ ràng'],
      ],
      ['スーパー', '野菜', 'ケーキ'],
      [
        ['〜屋', '〜や', 'Cửa hàng bán gì', 'パン屋 (tiệm bánh mì), ケーキ屋 (tiệm bánh kem).'],
        ['よく', 'よく', 'Thường xuyên', 'Phó từ tần suất đặt trước động từ.'],
      ],
      'Trong tiếng Nhật, tiệm bánh mì gần như luôn gọi là パン屋 (ぱんや).',
    ),
    i3(
      'Sáng Chủ Nhật bạn làm gì? Tôi thường nghe nhạc jazz và dọn dẹp phòng bằng máy hút bụi.',
      'Chia sẻ cuối tuần',
      '〜を 聴いたり、〜で 掃除したり します',
      [
        ['nhạc jazz', 'ジャズ', 'じゃず'],
        ['dọn dẹp', '掃除します', 'そうじします'],
      ],
      [
        ['日曜日[にちようび]の朝[あさ]は、よく音楽[おんがく]を聴[き]いたり部屋[へや]を掃除[そうじ]したりします。', 'Cân bằng hai động tác thường ngày'],
        ['日曜[にちよう]の朝[あさ]はジャズを聴[き]きながら、部屋[へや]の掃除[そうじ]をします。', 'Dùng ながら kết hợp hành động'],
      ],
      ['音楽', '掃除'],
      [
        ['聴きます', 'ききます', 'Nghe nhạc', 'Dùng Hán tự 聴 khi nghe nhạc thưởng thức (cùng âm きく).'],
        ['〜たり〜たりします', '〜たり〜たりします', 'Làm lúc này lúc kia', 'Chia thể た cộng り vào mỗi động từ rồi chốt します.'],
      ],
      'Nhớ luôn kết thúc chuỗi 〜たり〜たり bằng します (hoặc quá khứ しました).',
    ),
    i3(
      'Tôi đã tặng cho bạn gái một bó hoa hồng và một chiếc đồng hồ nhân dịp sinh nhật.',
      'Kể chuyện tặng quà',
      '人 に 物 を あげます',
      [
        ['tặng cho', 'あげます', 'あげます'],
        ['đồng hồ', '時計', 'とけい'],
      ],
      [
        ['誕生日[たんじょうび]に彼女[かのじょ]にきれいな花[はな]と時計[とけい]をあげました。', 'Mối quan hệ cho-nhận ở N5'],
        ['彼女[かのじょ]の誕生日[たんじょうび]に、バラの花[はな]とプレゼントの時計[とけい]をあげました。', 'Thêm sắc thái quà tặng'],
      ],
      ['彼女', '時計', 'あげました'],
      [
        ['彼女に〜あげました', 'かのじょに〜あげました', 'Tặng cho ai đó', 'Người nhận đánh dấu bằng trợ từ に.'],
        ['花と時計', 'はなととけい', 'Quà tặng', 'Danh từ nối trực tiếp với と trước を.'],
      ],
      'Mình tặng cho ai dùng あげます; người ngoài tặng cho mình dùng くれます.',
    ),
  ],

  'luyen-dich-n5-06-tinh-tu-i-va-na': [
    i3(
      'Cửa hàng mới mở ở gần nhà rất nổi tiếng, nhưng hôm nay hơi đông đúc.',
      'Nhận xét cửa hàng',
      'なA な / いA ですが、〜',
      [
        ['nổi tiếng', '有名', 'ゆうめい'],
        ['đông đúc / nhộn nhịp', 'にぎやか', 'にぎやか'],
      ],
      [
        ['家[いえ]の近[ちか]くの新[あたら]しいお店[みせ]はとても有名[ゆうめい]ですが、今日[きょう]はちょっとにぎやかですね。', 'Cặp đối lập với が'],
        ['うちの前[まえ]にできた店[みせ]は有名[ゆうめい]ですが、きょうは人[ひと]が多[おお]くて混[こ]んでいます。', 'Tự nhiên theo ngữ cảnh'],
      ],
      ['有名', 'ですが', 'にぎやか'],
      [
        ['有名です', 'ゆうめいです', 'Tính từ đuôi な dù kết bằng い!', 'Rất hay nhầm: 有名・きれい・嫌い đều là tính từ な!'],
        ['ですが', 'ですが', 'Nhưng (mềm mại)', 'Nối hai đánh giá trái chiều.'],
      ],
      'Nhớ nhóm tính từ な giả đuôi い cực dễ nhầm ở N5: 有名 (ゆうめい), きれい, 嫌い (きらい).',
    ),
    i3(
      'Mùa xuân ở Nhật Bản ấm áp và hoa anh đào vô cùng đẹp.',
      'Miêu tả mùa xuân Nhật Bản',
      'いA て、なA です',
      [
        ['mùa xuân', '春', 'はる'],
        ['ấm áp', '暖かい', 'あたたかい'],
        ['hoa anh đào', '桜', 'さくら'],
      ],
      [
        ['日本[にほん]の春[はる]は暖[あたた]かくて、桜[さくら]がとてもきれいです。', 'Nối tính từ い → くて'],
        ['日本[にほん]の春[はる]は気持[きも]ちがよくて、桜[さくら]の花[はな]が本当[ほんとう]に綺麗[きれい]です。', 'Giàu cảm xúc hơn'],
      ],
      ['春', '暖かくて', '桜', 'きれい'],
      [
        ['暖かくて', 'あたたかくて', 'Nối hai tính từ cùng chiều', 'Tính từ い bỏ い cộng くて.'],
        ['きれいです', 'きれいです', 'Đẹp (tính từ な)', 'Giữ nguyên きれい trước です.'],
      ],
      'Nối tính từ い: bỏ い + くて; nối tính từ な / danh từ: thêm で.',
    ),
    i3(
      'Món cà ri ở nhà hàng này không cay lắm nhưng rất ngon và rẻ.',
      'Đánh giá món ăn',
      'あまり〜ない + 安くておいしい',
      [
        ['cà ri', 'カレー', 'かれー'],
        ['cay', '辛い', 'からい'],
        ['ngon', 'おいしい', 'おいしい'],
      ],
      [
        ['このレストランのカレーはあまり辛[から]くないですが、安[やす]くてとてもおいしいです。', 'Tổng hợp phủ định + nối くて'],
        ['ここのカレーはそんなに辛[から]くありません。そして安[やす]くておいしいです。', 'Rõ từng vế câu'],
      ],
      ['レストラン', 'カレー', '辛くない', 'おいしい'],
      [
        ['辛くない', 'からくない', 'Phủ định tính từ い', '辛い bỏ い + くない (không bao giờ viết 辛じゃありません).'],
        ['あまり〜ない', 'あまり〜ない', 'Không ... lắm', 'Phó từ あまり bắt buộc kéo theo câu phủ định.'],
      ],
      'Phủ định tính từ い là bỏ い + くないです / くありません.',
    ),
    i3(
      'Phòng của tôi ở tầng ba tuy hơi nhỏ nhưng sạch sẽ và rất yên tĩnh.',
      'Giới thiệu phòng trọ',
      'なA で、いA です',
      [
        ['nhỏ/hẹp', '狭い', 'せまい'],
        ['sạch sẽ', 'きれい', 'きれい'],
        ['yên tĩnh', '静か', 'しずか'],
      ],
      [
        ['三階[さんがい]にあるわたしの部屋[へや]は少[すこ]し狭[せま]いですが、きれいでとても静[しず]かです。', 'Nhấn mạnh ưu-nhược cân bằng'],
        ['三階[さんがい]の部屋[へや]は小[ちい]さいですが、清潔[せいけつ]で静[しず]かですから住[す]みやすいです。', 'Nhận xét thêm dễ ở'],
      ],
      ['三階', '狭い', '静か'],
      [
        ['きれいで静か', 'きれいでしずか', 'Nối 2 tính từ な', 'なA bỏ な thêm で.'],
        ['三階', 'さんがい', 'Tầng 3', 'Đọc là さんがい (biến âm đặc biệt của 階).'],
      ],
      'Luôn lưu ý cách đọc số tầng: 1階 いっかい, 3階 さんがい.',
    ),
    i3(
      'Thành phố quê hương bạn là nơi như thế nào? Là thành phố tiện lợi và thân thiện.',
      'Hỏi miêu tả quê hương',
      'どんな N ですか',
      [
        ['như thế nào', 'どんな', 'どんな'],
        ['tiện lợi', '便利', 'べんり'],
        ['thân thiện / tốt bụng', '親切', 'しんせつ'],
      ],
      [
        ['ふるさとはどんな町[まち]ですか。便利[べんり]で、人[ひと]も親切[しんせつ]な町[まち]です。', 'Cấu trúc chuẩn giới thiệu quê hương thân thiện'],
        ['あなたの国[くに]はどんな町[まち]ですか。とても便利[べんり]で、人[ひと]が優[やさ]しいところですよ。', 'Câu hỏi trả lời mượt'],
      ],
      ['どんな', '便利', '親切な'],
      [
        ['どんな + Danh từ', 'どんな', 'Hỏi tính chất như thế nào', 'Trả lời phải dùng tính từ bổ nghĩa danh từ đó.'],
        ['親切な町', 'しんせつなまち', 'Tính từ な đứng trước danh từ', 'Phải gắn な: 便利な・親切な + 町.'],
      ],
      'Tính từ な đứng trước danh từ PHẢI giữ chữ な (便利な本, 親切な人).',
    ),
    i3(
      'Chiếc áo khoác này đắt quá nên hôm qua tôi đã không mua nó.',
      'Lý giải lý do không mua',
      'から (Vì... nên)',
      [
        ['áo khoác', 'ジャケット / コート', 'じゃけっと / こーと'],
        ['đắt', '高い', 'たかい'],
      ],
      [
        ['このジャケットはとても高[たか]かったから、きのう買[か]いませんでした。', 'Quá khứ tính từ い + lý do'],
        ['このコートは高[たか]すぎたので、買[か]わずに帰[かえ]りました。', 'Cụm đánh giá quá mức'],
      ],
      ['ジャケット', '高かった', '買いませんでした'],
      [
        ['高かった', 'たかかった', 'Quá khứ tính từ い', '高い bỏ い cộng かった.'],
        ['ジャケット', 'じゃけっと', 'Áo khoác Katakana', 'Dùng bộ gõ Romaji jaketto → ジャケット.'],
      ],
      'Quá khứ tính từ い lúc kể chuyện hôm qua cũng phải chia かった!',
    ),
    i3(
      'Hôm nay không lạnh mấy, nhưng hôm qua thì gió thổi mạnh và lạnh cóng.',
      'So sánh thời tiết hai ngày',
      '〜は〜、〜は〜かった',
      [
        ['lạnh', '寒い', 'さむい'],
        ['hôm qua', '昨日', 'きのう'],
      ],
      [
        ['今日[きょう]はあまり寒[さむ]くないですが、きのうは風[かぜ]が強[つよ]くてとても寒[さむ]かったです。', 'Đối chiếu hiện tại và quá khứ'],
        ['きょうは寒[さむ]くありませんが、昨日[きのう]は本当[ほんとう]に寒[さむ]かったですね。', 'Gọn tự nhiên'],
      ],
      ['寒くない', '寒かった', '風'],
      [
        ['寒かったです', 'さむかったです', 'Quá khứ tính từ い', '寒い → 寒かった + です.'],
        ['風が強くて', 'かぜがつよくて', 'Nối nguyên nhân bằng くて', '強い → 強くて.'],
      ],
      'Tính từ đối chiếu hai đối tượng nhớ đặt trợ từ は ở cả hai vế: 今日は〜、昨日は〜.',
    ),
    i3(
      'Tôi không thích đồ uống có ga lắm, tôi thích trà xanh Nhật Bản và nước cam hơn.',
      'Nêu sở thích đồ uống',
      '〜が好き・嫌い',
      [
        ['trà xanh', '緑茶 / お茶', 'りょくちゃ / おちゃ'],
        ['nước cam', 'オレンジジュース', 'おれんじじゅーす'],
      ],
      [
        ['コーラなどはあまり好[す]きじゃありません。日本[にほん]のお茶[ちゃ]やオレンジジュースのほうが好[す]きです。', 'Dùng 好きじゃありません nhẹ hơn 嫌い'],
        ['炭酸[たんさん]はあまり好[す]きではないですが、日本[にほん]の緑茶[りょくちゃ]とオレンジジュースが好[す]きです。', 'Từ vựng phong phú tự nhiên'],
      ],
      ['好きじゃありません', 'お茶', 'オレンジジュース'],
      [
        ['好きです / 好きじゃありません', 'すきです', 'Thích / không thích', '好き là tính từ な nên phủ định là 好きじゃありません.'],
        ['オレンジジュース', 'おれんじじゅーす', 'Nước cam Katakana', 'Dùng trợ từ が (hoặc は nhấn đối lập) trước 好き.'],
      ],
      'Trong giao tiếp lịch sự Nhật, hạn chế nói thẳng 嫌い (ghét), thay bằng あまり好きじゃありません.',
    ),
  ],

  'luyen-dich-n5-07-so-thich-nang-luc-va-nguyen-nhan': [
    i3(
      'Bạn Nam hát rất hay, lại còn biết đánh đàn ghi-ta nữa!',
      'Khen tài lẻ bạn bè',
      '〜が 上手です / 〜ができます',
      [
        ['hát', '歌', 'うた'],
        ['giỏi/hay', '上手', 'じょうず'],
        ['đàn ghi-ta', 'ギター', 'ぎたー'],
      ],
      [
        ['ナムさんは歌[うた]がとても上手[じょうず]です。そしてギターも弾[ひ]けます。', 'Kết hợp 上手 và động từ khả năng'],
        ['ナムさんは歌[うた]が上手[じょうず]だし、ギターを弾[ひ]くこともできますよ。', 'Nhấn mạnh bằng Vること'],
      ],
      ['歌', '上手', 'ギター'],
      [
        ['ギターを弾けます / 弾くことができます', 'ぎたーをひけます', 'Chơi đàn dây', 'Nhạc cụ gảy dây dùng động từ 弾きます (ひきます).'],
        ['歌が上手です', 'うたがじょうずです', 'Giỏi hát', 'Dùng trợ từ が trước 上手.'],
      ],
      'Tuyệt đối không tự khen mình là 上手; tự nhận xét bản thân thì dùng 得意 hoặc 下手.',
    ),
    i3(
      'Sở thích của bạn là gì? Sở thích của tôi là chụp ảnh phong cảnh và xem phim anime.',
      'Hỏi sở thích cá nhân',
      '趣味は 〜ことです',
      [
        ['sở thích', '趣味', 'しゅみ'],
        ['phim anime', 'アニメ', 'あにめ'],
      ],
      [
        ['趣味[しゅみ]は何[なん]ですか。わたしは景色[けしき]の写真[しゃしん]を撮[と]ることとアニメを見[み]ることです。', 'Danh từ hóa động từ bằng Vること'],
        ['ご趣味[しゅみ]は何[なん]ですか。写真[しゃしん]とアニメ鑑賞[かんしょう]が趣味[しゅみ]です。', 'Ngắn gọn danh từ'],
      ],
      ['趣味', '撮ること', 'アニメ'],
      [
        ['写真を撮ること', 'しゃしんをとること', 'Việc chụp ảnh', 'Động từ thể từ điển + こと tạo thành cụm danh từ làm vị ngữ sau 趣味は.'],
        ['アニメを見ること', 'あにめをみること', 'Xem anime', 'アニメ là từ Katakana quen thuộc.'],
      ],
      'Khi nói sở thích là làm một việc gì đó: 趣味は [Vる] + ことです.',
    ),
    i3(
      'Vì tối nay có cuộc hẹn với bạn nên tôi xin phép về sớm một chút được không ạ?',
      'Xin phép đồng nghiệp/sếp',
      '〜から (Vì có việc nên...)',
      [
        ['cuộc hẹn', '約束', 'やくそく'],
        ['hơi sớm / về sớm', '早く帰ります', 'はやくかえります'],
      ],
      [
        ['今晩[こんばん]、友達[ともだち]と約束[やくそく]がありますから、今日[きょう]は少[すこ]し早[はや]く帰[かえ]ってもいいですか。', 'Lý do dùng から + Xin phép てもいいですか'],
        ['すみません、夜[よる]用事[ようじ]があるので、早[はや]めに出[で]てもよろしいでしょうか。', 'Cách xin phép lịch sự chốn công sở'],
      ],
      ['約束', 'から', '早く帰っても'],
      [
        ['約束がありますから', 'やくそくがありますから', 'Vì có hẹn rồi', 'Nêu lý do trước rồi xin phép phía sau.'],
        ['帰ってもいいですか', 'かえってもいいですか', 'Có được về không ạ?', 'Động từ thể て + もいいですか.'],
      ],
      'Dùng từ 用事 (ようじ - việc bận) khi không tiện kể chi tiết lý do riêng.',
    ),
    i3(
      'Tôi hiểu rõ chữ Hiragana và Katakana nhưng vẫn chưa nhớ hết được chữ Hán.',
      'Tâm sự việc học tiếng Nhật',
      '〜はわかりますが、まだ〜ません',
      [
        ['hiểu', 'わかります', 'わかります'],
        ['vẫn chưa', 'まだ〜ません', 'まだ〜ません'],
      ],
      [
        ['ひらがなとカタカナはよくわかりますが、漢字[かんじ]はまだ全部[ぜんぶ]覚[おぼ]えていません。', 'Nối câu đối lập với が'],
        ['ひらがなやカタカナは読[よ]めますが、漢字[かんじ]はまだあまりわかりません。', 'Ngắn gọn dễ học ở N5'],
      ],
      ['ひらがな', 'カタカナ', 'わかりますが', '漢字'],
      [
        ['まだ〜ていません', 'まだ〜ていません', 'Chưa hoàn thành trạng thái', 'Nhấn mạnh hiện tại vẫn chưa nhớ hết.'],
        ['ひらがなとカタカナ', 'ひらがなとかたかな', 'Hai bảng chữ cái', 'カタカナ viết bằng Katakana!'],
      ],
      'Động từ わかります (hiểu) đi với trợ từ が chứ không đi với を.',
    ),
    i3(
      'Anh Tanaka rất giỏi nấu các món Nhật Bản nhưng lại không biết bơi.',
      'Nhận xét sở trường sở đoản',
      '〜は得意ですが、〜は下手です',
      [
        ['món Nhật', '日本料理', 'にほんりょうり'],
        ['bơi', '泳ぎます / 水泳', 'およぎます / すいえい'],
      ],
      [
        ['田中[たなか]さんは日本料理[にほんりょうり]を作[つく]るのが上手[じょうず]ですが、泳[およ]ぐことはできません。', 'Dùng Vるのが上手 và Vることができません'],
        ['田中[たなか]さんは和食[わしょく]が得意[とくい]ですが、水泳[すいえい]は苦手[にがて]だそうです。', 'Dùng 得意 (sở trường) - 苦手 (kém)'],
      ],
      ['日本料理', '上手', '泳ぐこと'],
      [
        ['作るのが上手', 'つくるのがじょうず', 'Giỏi việc làm gì', 'Thể từ điển + の gắn trực tiếp vào が上手です.'],
        ['泳ぐことはできません', 'およぐことはできません', 'Không thể bơi', 'Vる + こと + できません.'],
      ],
      'Cặp từ rất hay gặp: 得意 (sở trường) ↔ 苦手 (sở đoản).',
    ),
    i3(
      'Tại sao bạn lại học tiếng Nhật vậy? Vì tôi thích văn hóa Nhật và muốn làm việc ở Tokyo.',
      'Trả lời phỏng vấn',
      'どうして〜んですか。〜からです',
      [
        ['tại sao', 'どうして', 'どうして'],
        ['văn hóa', '文化', 'ぶんか'],
      ],
      [
        ['どうして日本語[にほんご]を勉強[べんきょう]しているんですか。日本[にほん]の文化[ぶんか]が好[す]きで、東京[とうきょう]で働[はたら]きたいからです。', 'Mẫu trả lời câu hỏi tại sao: 〜からです'],
        ['なぜ日本語[にほんご]を学[まな]んでいますか。日本[にほん]の文化[ぶんか]に興味[きょうみ]があって、東京[とうきょう]で仕事[しごと]がしたいからです。', 'Cụm hay dùng khi phỏng vấn'],
      ],
      ['どうして', '文化', '働きたい', 'からです'],
      [
        ['どうして〜んですか', 'どうして〜んですか', 'Hỏi nguyên nhân sâu sắc', 'Câu trả lời kết bằng 〜からです.'],
        ['働きたい', 'はたらきたい', 'Muốn làm việc', '働きます bỏ ます + たい.'],
      ],
      'Hỏi bằng どうして / なぜ → kết câu trả lời bằng 〜からです.',
    ),
    i3(
      'Cuốn sách này viết bằng tiếng Anh nên tôi không hiểu mấy, cho tôi mượn từ điển được không?',
      'Nhờ bạn cho mượn từ điển',
      '〜で書いてありますから〜',
      [
        ['tiếng Anh', '英語', 'えいご'],
        ['từ điển', '辞書', 'じしょ'],
      ],
      [
        ['この本[ほん]は英語[えいご]で書[か]いてありますから、あまりわかりません。辞書[じしょ]を貸[か]していただけませんか。', 'Kết hợp lý do và nhờ lịch sự'],
        ['英語[えいご]の本[ほん]なのでよく読[よ]めません。辞書[じしょ]を借[か]りてもいいですか。', 'Diễn đạt nhẹ nhàng thân thiện'],
      ],
      ['英語', '辞書', '貸して'],
      [
        ['英語で', 'えいごで', 'Bằng thứ tiếng nào', 'Ngôn ngữ luôn dùng trợ từ で.'],
        ['貸してください / 借りてもいい', 'かしてください', 'Cho mượn vs mượn', 'Người khác đưa cho mình là 貸します; mình xin cầm là 借ります.'],
      ],
      'Đừng nhầm chiều động tác giữa 貸します (cho mượn) và 借ります (mượn).',
    ),
    i3(
      'Tôi có thể lái xe ô tô nhưng ở Tokyo tàu điện rất tiện nên tôi không hay lái.',
      'Trò chuyện phương tiện tại Nhật',
      '運転することができますが、〜',
      [
        ['lái xe', '運転します', 'うんてんします'],
        ['tàu điện', '電車', 'でんしゃ'],
      ],
      [
        ['車[くるま]を運転[うんてん]することができますが、東京[とうきょう]は電車[でんしゃ]が便利[べんり]ですから、あまり運転[うんてん]しません。', 'Cấu trúc N5 mạch lạc rõ ràng'],
        ['運転[うんてん]はできますが、東京[とうきょう]は電車[でんしゃ]がとても便利[べんり]なので、あまり車[くるま]を使[つか]いません。', 'Ngắn gọn thực tế'],
      ],
      ['運転', 'できます', '電車', '便利'],
      [
        ['運転することができます', 'うんてんすることができます', 'Có thể lái xe', 'Vる + ことができます.'],
        ['電車が便利', 'でんしゃがべんり', 'Nhận xét phương tiện', 'Chủ thể cần mô tả đặt trước が/は.'],
      ],
      'Mẫu ことができます diễn tả khả năng làm hành động V.',
    ),
  ],

  'luyen-dich-n5-08-ton-tai-va-vi-tri': [
    i3(
      'Trên bàn của phòng họp có ba chiếc laptop và rất nhiều tài liệu tiếng Nhật.',
      'Miêu tả phòng họp',
      '場所 に 物 が あります',
      [
        ['phòng họp', '会議室', 'かいぎしつ'],
        ['bàn', 'テーブル / 机', 'てーぶる / つくえ'],
      ],
      [
        ['会議室[かいぎしつ]のテーブルの上[うえ]に、パソコンが三台[さんだい]と日本語[にほんご]の資料[しりょう]がたくさんあります。', 'Dùng trợ từ に + lượng từ sau danh từ'],
        ['会議室[かいぎしつ]の机[つくえ]の上[うえ]にノートパソコン三台[さんだい]と資料[しりょう]が置[お]いてあります。', 'Mô tả trạng thái đã đặt sẵn'],
      ],
      ['会議室', '上に', 'パソコン', 'あります'],
      [
        ['三台', 'さんだい', 'Đếm máy móc, xe cộ', 'Máy tính, ô tô, TV đếm bằng 台 (だい).'],
        ['上に〜があります', 'うえに〜があります', 'Trên bề mặt có đồ vật', 'Đồ vật bất động bắt buộc dùng あります.'],
      ],
      'Trợ từ chỉ vị trí tồn tại của đồ vật/người là に (không phải で!).',
    ),
    i3(
      'Trong phòng chờ ở tầng một có hai vị khách đang đợi giám đốc.',
      'Báo cáo khách đến văn phòng',
      '場所 に 人 が います',
      [
        ['khách', 'お客さん', 'おきゃくさん'],
        ['giám đốc', '社長', 'しゃちょう'],
      ],
      [
        ['一階[いっかい]のロビーに、社長[しゃちょう]を待[ま]っているお客[きゃく]さんが二人[ふたり]います。', 'Thể tiếp diễn bổ nghĩa cho người + います'],
        ['一階[いっかい]の部屋[へや]にお客[きゃく]さんが二人[ふたり]います。社長[しゃちょう]を待[ま]っています。', 'Chia đôi thành 2 câu N5 đơn giản'],
      ],
      ['一階', 'お客さん', '二人', 'います'],
      [
        ['二人います', 'ふたりいます', 'Hai người đang ở đó', 'Đếm người: 1人 ひとり, 2人 ふたり, 3人 さんにん; người sống dùng います.'],
        ['ロビーに', 'ろびーに', 'Trong sảnh chờ', 'Vị trí tồn tại cố định dùng に.'],
      ],
      '1 người = ひとり, 2 người = ふたり (tuyệt đối không đọc いちにん / ににん).',
    ),
    i3(
      'Trước cửa hàng tiện lợi không có thùng rác, bạn mang về nhà nhé.',
      'Nhắc nhở quy tắc ở Nhật',
      '前に 〜が ありません',
      [
        ['thùng rác', 'ゴミ箱', 'ごみばこ'],
        ['mang về', '持って帰ります', 'もってかえります'],
      ],
      [
        ['コンビニの前[まえ]にゴミ箱[ばこ]がありませんから、うちへ持[も]って帰[かえ]ってくださいね。', 'Thói quen phân loại rác tại Nhật'],
        ['コンビニの前[まえ]にはゴミ箱[ばこ]がないんです。家[いえ]まで持[も]って帰[かえ]りましょう。', 'Khẩu ngữ mềm mỏng'],
      ],
      ['コンビニ', 'ゴミ箱', 'ありません'],
      [
        ['ありません', 'ありません', 'Không có đồ vật', 'Phủ định của あります là ありません.'],
        ['持って帰ってください', 'もってかえってください', 'Mang (cầm) về giúp nhé', '持ちます → 持って + 帰ります.'],
      ],
      'Ở Nhật ngoài phố ít thùng rác, cụm "cầm đồ về nhà" là 持って帰ります.',
    ),
    i3(
      'Bên cạnh tiệm cà phê có một cây cầu nhỏ và phía sau cầu là bưu điện.',
      'Chỉ đường phố bằng vị trí',
      '〜の 隣に / 〜の 後ろに',
      [
        ['bên cạnh', '隣', 'となり'],
        ['bưu điện', '郵便局', 'ゆうびんきょく'],
      ],
      [
        ['カフェの隣[となり]に小[ちい]さい橋[はし]があって、橋[はし]の向[む]こうに郵便局[ゆうびんきょく]があります。', 'Mô tả bản đồ cực tự nhiên'],
        ['喫茶店[きっさてん]の隣[となり]に小[ちい]さな橋[はし]があります。橋[はし]の後[うし]ろに郵便局[ゆうびんきょく]があります。', 'Chia đôi rõ ràng cho N5'],
      ],
      ['隣に', '橋', '郵便局'],
      [
        ['カフェの隣に', 'かふぇのとなりに', 'Ở ngay cạnh', 'Đối tượng cùng loại sát vách dùng 隣 (となり).'],
        ['郵便局', 'ゆうびんきょく', 'Bưu điện', 'Địa danh công cộng quen thuộc ở Nhật.'],
      ],
      'Phân biệt: sát cạnh nhau dùng 隣 (となり), xung quanh/cách đoạn gần dùng 近く (ちかく).',
    ),
    i3(
      'Trong tủ lạnh chỉ còn hai chai bia và một ít cà chua thôi.',
      'Kiểm tra đồ trong bếp',
      '〜の中に 〜しか ありません / だけ',
      [
        ['tủ lạnh', '冷蔵庫', 'れいぞうこ'],
        ['bia', 'ビール', 'びーる'],
      ],
      [
        ['冷蔵庫[れいぞうこ]の中[なか]にビールが二本[にほん]とトマトが少[すこ]ししかありません。', 'Dùng しか + phủ định "chỉ còn..."'],
        ['冷蔵庫[れいぞうこ]にはビール二本[にほん]とトマトが少[すこ]しだけあります。', 'Dùng だけ + khẳng định dễ dùng'],
      ],
      ['冷蔵庫', 'ビール', '二本', 'トマト'],
      [
        ['ビールが二本', 'びーるがにほん', 'Đếm vật thon dài (chai)', 'Chai/lọ/bút/ô đếm bằng 本 (1本 いっぽん, 2本 にほん, 3本 さんぼん).'],
        ['しかありません', 'しかありません', 'Chỉ có bấy nhiêu', 'Nhấn mạnh ít hơn mong đợi; しか đi với thể phủ định.'],
      ],
      'Chú ý cấu trúc: 〜だけあります (chỉ có) = 〜しかありません.',
    ),
    i3(
      'Giữa cửa hàng hoa và hiệu sách có một máy rút tiền tự động ATM.',
      'Chỉ vị trí cây ATM',
      'A と B の 間に 〜が あります',
      [
        ['hiệu sách', '本屋', 'ほんや'],
        ['ở giữa', '間', 'あいだ'],
      ],
      [
        ['花屋[はなや]と本屋[ほんや]の間[あいだ]にATMがありますよ。', 'Chuẩn công thức chỉ vị trí giữa hai vật'],
        ['お花屋[はなや]さんと本屋[ほんや]の間[あいだ]に銀行[ぎんこう]のATMがあります。', 'Tự nhiên với người Nhật hay gọi お花屋さん'],
      ],
      ['花屋', '本屋', '間に', 'あります'],
      [
        ['AとBの間に', 'AとBのあいだに', 'Ở giữa A và B', 'Giữ cố định cấu trúc danh từ と danh từ の間に.'],
        ['ATM', 'ATM', 'Máy rút tiền ATM', 'Để nguyên chữ ATM hoa chuẩn quốc tế.'],
      ],
      'Khi có hai điểm mốc trái-phải dùng A と B の間に.',
    ),
    i3(
      'Dưới gầm giường không có con mèo nào cả, nó đang ngủ trên ghế sô-pha kìa.',
      'Tìm thú cưng trong nhà',
      '〜の下に いません。上に います',
      [
        ['giường', 'ベッド', 'べっど'],
        ['ghế sô-pha', 'ソファー', 'そふぁー'],
      ],
      [
        ['ベッドの下[した]に猫[ねこ]はいません。あ、ソファーの上[うえ]で寝[ね]ていますよ。', 'Phân biệt động vật dùng います vs ngủ tại chỗ で'],
        ['ベッドの下[した]に猫[ねこ]がいませんね。ソファーの上[うえ]にいますよ！', 'Ngắn gọn rõ ràng'],
      ],
      ['ベッド', '猫', 'いません', 'ソファー'],
      [
        ['ベッド・ソファー', 'べっど・そふぁー', 'Nội thất Katakana', 'Dùng với 下に・上に chỉ hướng.'],
        ['上で寝ています', 'うえでねています', 'Đang làm gì ở đâu dùng で', 'Nếu chỉ nói "có mặt trên sofa" dùng に (ソファーの上にいます); nói "đang ngủ trên sofa" dùng で (寝ています)!'],
      ],
      'Phân biệt sống động: います (tồn tại) lấy trợ từ に; 寝ています (đang thực hiện động tác ngủ) lấy trợ từ で!',
    ),
    i3(
      'Xin hỏi cây dù của tôi để ở đâu vậy? Nó ở trong giá để ô ở lối vào tầng một đấy.',
      'Hỏi tìm đồ thất lạc',
      '〜は どこに ありますか',
      [
        ['cây dù / ô', '傘', 'かさ'],
        ['lối vào', '入り口', 'いりぐち'],
      ],
      [
        ['すみません、わたしの傘[かさ]はどこにありますか。一階[いっかい]の入[い]り口[ぐち]にありますよ。', 'Hỏi ngắn tự nhiên mọi nơi'],
        ['わたしの傘[かさ]が見[み]つかりません。一階[いっかい]の玄関[げんかん]の傘立[かさた]ての中[なか]にありますよ。', 'Chi tiết với chữ 玄関・傘立て'],
      ],
      ['傘', 'どこに', '入り口'],
      [
        ['どこにありますか', 'どこにありますか', 'Ở đâu vậy?', 'Đồ vật nằm ở đâu dùng どこにありますか.'],
        ['傘', 'かさ', 'Cái ô/dù', 'Từ đơn giản thiết thực trong mùa mưa Nhật.'],
      ],
      'Hỏi người đang ở đâu: どこにいますか; hỏi đồ vật ở đâu: どこにありますか.',
    ),
  ],

  'luyen-dich-n5-09-xin-phep-va-yeu-cau-lich-su': [
    i3(
      'Xin lỗi, hãy bật điều hòa lên một chút được không? Trong phòng nóng quá.',
      'Yêu cầu trong lớp học / văn phòng',
      '〜を つけてください / てもいいですか',
      [
        ['điều hòa', 'エアコン', 'えあこん'],
        ['bật lên', 'つけます', 'つけます'],
      ],
      [
        ['すみません、部屋[へや]が暑[あつ]いので、エアコンをつけていただけませんか。', 'Nhờ bật thiết bị lịch sự'],
        ['あのう、エアコンをつけてもいいですか。ちょっと暑[あつ]いですね。', 'Xin phép tự bật dùng てもいいですか'],
      ],
      ['エアコン', 'つけて', '暑い'],
      [
        ['エアコンをつけて', 'えあこんをつけて', 'Bật thiết bị điện', 'Dùng động từ つけます (bật) ↔ 消します (tắt).'],
        ['つけていただけませんか', 'つけていただけませんか', 'Nhờ lịch sự hơn ください', 'Rất tự nhiên với người không thân thiết.'],
      ],
      'Bật đèn/điều hòa dùng つけます; tắt dùng 消します (けします).',
    ),
    i3(
      'Ở trong bảo tàng không được phép chụp ảnh có đèn flash.',
      'Đọc nội quy tham quan',
      '〜ては いけません',
      [
        ['bảo tàng', '美術館 / 博物館', 'びじゅつかん / はくぶつかん'],
        ['chụp ảnh', '写真を撮ります', 'しゃしんをとります'],
      ],
      [
        ['美術館[びじゅつかん]の中[なか]でフラッシュを使[つか]って写真[しゃしん]を撮[と]ってはいけません。', 'Cấm đoán quy định công cộng'],
        ['博物館[はくぶつかん]では写真[しゃしん]を撮[と]らないでください。', 'Biển nhắc nhở lịch sự ないでください'],
      ],
      ['写真', '撮ってはいけません'],
      [
        ['撮ってはいけません', 'とってはいけません', 'Cấm không được phép làm', 'Thể て + はいけません là cấu trúc cấm chuẩn N5.'],
        ['フラッシュ', 'ふらっしゅ', 'Đèn flash', 'Từ mượn máy ảnh Katakana.'],
      ],
      'Cấm ở nơi công cộng: Vて + はいけません.',
    ),
    i3(
      'Hãy viết tên, địa chỉ và số điện thoại vào tờ giấy này bằng bút mực đen nhé.',
      'Hướng dẫn điền đơn',
      '〜に 〜を 書いてください',
      [
        ['tờ giấy', '紙', 'かみ'],
        ['địa chỉ', '住所', 'じゅうしょ'],
      ],
      [
        ['この紙[かみ]に黒[くろ]いペンで名前[なまえ]と住所[じゅうしょ]、電話番号[でんわばんごう]を書[か]いてください。', 'Đầy đủ các danh mục biểu mẫu'],
        ['この用紙[ようし]に名前[なまえ]・住所[じゅうしょ]・電話番号[でんわばんごう]をご記入[きにゅう]ください。', 'Cách ghi biển hướng dẫn thực tế'],
      ],
      ['紙に', 'ペンで', '書いてください'],
      [
        ['紙に書きます', 'かみにかきます', 'Viết lên giấy', 'Bề mặt ghi chữ lên dùng trợ từ に!'],
        ['ペンで書きます', 'ぺんでかきます', 'Bằng cây bút', 'Dụng cụ dùng để viết đi với で.'],
      ],
      'Nhớ cặp trợ từ khi viết: [Dụng cụ] で + [Giấy/bảng] に + [Nội dung] を 書きます.',
    ),
    i3(
      'Cho phép tôi thử mặc chiếc áo sơ mi này ở phòng thay đồ được không ạ?',
      'Xin thử đồ ở shop quần áo',
      '〜て みてもいいですか',
      [
        ['mặc thử', '着てみます', 'きてみます'],
        ['phòng thay đồ', '試着室', 'しちゃくしつ'],
      ],
      [
        ['すみません、このシャツを着[き]てみてもいいですか。', 'Xin mặc thử nhẹ nhàng tự nhiên'],
        ['試着室[しちゃくしつ]でこのシャツを試[ため]しに着[き]てもよろしいですか。', 'Đầy đủ hơn tại cửa hàng'],
      ],
      ['シャツ', '着て', 'いいですか'],
      [
        ['着てみます', 'きてみます', 'Mặc thử', 'Thể て + みます nghĩa là "làm thử xem sao".'],
        ['着てもいいですか', 'きてもいいですか', 'Tôi mặc có được không?', 'Áo thân trên dùng 着ます (きます).'],
      ],
      'Động từ mặc ở Nhật chia theo vị trí: áo trên = 着ます, quần/giày = はきます, mũ = かぶります, kính = かけます!',
    ),
    i3(
      'Trời sắp mưa rồi đấy, bạn hãy đóng tất cả cửa sổ lại giúp tôi nhé.',
      'Nhờ người nhà đóng cửa',
      '〜を 閉めてください',
      [
        ['sắp mưa', '雨が降りそうです', 'あめがふりそうです'],
        ['cửa sổ', '窓', 'まど'],
      ],
      [
        ['もうすぐ雨[あめ]が降[ふ]りそうですから、窓[まど]を全部[ぜんぶ]閉[し]めてください。', 'Ngữ cảnh mưa gió thực tế'],
        ['雨[あめ]が降[ふ]ってきますから、窓[まど]を閉[し]めておいてくださいね。', 'Khẩu ngữ nhắc nhẹ ておいて'],
      ],
      ['雨', '窓', '閉めてください'],
      [
        ['窓を閉めます', 'まどをしめます', 'Đóng cửa sổ', 'Phân biệt với 開けます (mở).'],
        ['全部', 'ぜんぶ', 'Tất cả', 'Trạng từ đứng trước động từ.'],
      ],
      'Mở = 開けます (あけます), Đóng = 閉めます (しめます).',
    ),
    i3(
      'Xin đừng đỗ xe ô tô ở trước cửa bệnh viện này nhé.',
      'Biển nhắc nhở trước bệnh viện',
      '〜を 止めてはいけません / ないでください',
      [
        ['đỗ xe', '車を止めます', 'くるまをとめます'],
        ['trước cửa', '玄関の前', 'げんかんのまえ'],
      ],
      [
        ['この病院[びょういん]の前[まえ]に車[くるま]を止[と]めてはいけません。', 'Quy tắc cấm đỗ xe'],
        ['病院[びょういん]の入[い]り口[ぐち]に車[くるま]を止[と]めないでください。', 'Lời nhắc nhở biển báo lịch sự'],
      ],
      ['病院', '車', '止めてはいけません'],
      [
        ['止めます', 'とめます', 'Làm xe dừng/đỗ lại', 'Phân biệt 止めます (tác động dừng) vs 止まります (tự dừng).'],
        ['前に〜', 'まえに〜', 'Địa điểm đỗ xe cố định', 'Vị trí dừng xe đặt dùng trợ từ に.'],
      ],
      'Khi dừng/đỗ xe lại một chỗ cố định: ここに車を止めます.',
    ),
    i3(
      'Tôi xin mượn máy photocopy một chút nhé? Xin lỗi, bây giờ anh Yamada đang dùng ạ.',
      'Hỏi dùng máy ở văn phòng',
      '使ってもいいですか。すみません、使っています',
      [
        ['máy photocopy', 'コピー機', 'こぴーき'],
        ['đang dùng', '使っています', 'つかっています'],
      ],
      [
        ['ちょっとコピー機[き]を使[つか]ってもいいですか。すみません、いま山田[やまだ]さんが使[つか]っています。', 'Đối đáp công sở cực phổ biến'],
        ['コピー機[き]をお借[か]りしてもいいですか。申し訳[もうしわけ]ありません、ただいま使用中[しようちゅう]です。', 'Cụm thực tế công ty Nhật'],
      ],
      ['コピー', '使っても', '使っています'],
      [
        ['コピー機', 'こぴーき', 'Máy photo', 'コピー viết Katakana + 機 (máy).'],
        ['使っています', 'つかっています', 'Hiện tại đang sử dụng', 'Dùng thể ている diễn tả việc đang diễn ra ngay lúc nói.'],
      ],
      'Từ chối khéo khi ai đó xin dùng đồ đang bận: すみません、いま〜さんが使っています.',
    ),
    i3(
      'Vì ngày mai có cuộc họp quan trọng nên hôm nay xin đừng về muộn quá nhé.',
      'Nhắc nhở buổi tối',
      'Vないで ください',
      [
        ['quan trọng', '大切 / 重要', 'たいせつ / じゅうよう'],
        ['muộn', '遅く', 'おそく'],
      ],
      [
        ['あした大切[たいせつ]な会議[かいぎ]がありますから、今日[きょう]はあまり遅[おそ]く帰[かえ]らないでください。', 'Lời dặn dùng Vないでください'],
        ['明日[あした]は大事[だいじ]なミーティングがあるので、今日[きょう]は夜遅[よるおそ]くまで残[のこ]らないでくださいね。', 'Khẩu ngữ trẻ trung với ミーティング'],
      ],
      ['会議', '遅く', '帰らないでください'],
      [
        ['帰らないでください', 'かえらないでください', 'Xin đừng làm gì', 'Thể ない (帰らない) + でください.'],
        ['大切な会議', 'たいせつなかいぎ', 'Cuộc họp quan trọng', '大切 là tính từ な.'],
      ],
      'Khuyên nhẹ đừng làm gì dùng Vないでください.',
    ),
  ],

  'luyen-dich-n5-10-suc-khoe-va-loi-khuyen': [
    i3(
      'Trước khi uống thuốc, bạn phải ăn cơm đầy đủ đã nhé.',
      'Dặn dò uống thuốc',
      '〜まえに、〜なければなりません',
      [
        ['thuốc', '薬', 'くすり'],
        ['trước khi', '前に', 'まえに'],
      ],
      [
        ['薬[くすり]を飲[の]む前[まえ]に、ちゃんとご飯[はん]を食[た]べなければなりませんよ。', 'Thể từ điển + 前に + nghĩa vụ phải làm'],
        ['薬[くすり]を飲[の]む前[まえ]に、かならず食事[しょくじ]をしたほうがいいですよ。', 'Khuyên bằng ほうがいい'],
      ],
      ['薬', '飲む前に', '食べなければ'],
      [
        ['飲む前に', 'のむまえに', 'Trước khi uống', 'Động từ trước 前に LUÔN chia thể từ điển 飲む (cho dù quá khứ hay hiện tại).'],
        ['食べなければなりません', 'たべなければなりません', 'Phải ăn', '食べます → 食べない → 食べなければなりません.'],
      ],
      'Cấu trúc thời gian "trước khi": [Vる] + 前に (luôn là thể từ điển Vる).',
    ),
    i3(
      'Vì bị đau họng và hơi sốt nên hôm nay tôi phải nghỉ làm để đi khám bác sĩ.',
      'Xin nghỉ ốm',
      '〜から、〜なければなりません',
      [
        ['đau họng', '喉が痛い', 'のどがいたい'],
        ['sốt', '熱があります', 'ねつがあります'],
      ],
      [
        ['喉[のど]が痛[いた]くて熱[ねつ]も少[すこ]しありますから、今日[きょう]は仕事[しごと]を休[やす]んで病院[びょういん]へ行[い]かなければなりません。', 'Mô tả triệu chứng bệnh chuẩn Minna'],
        ['のどが痛[いた]いのと微熱[びねつ]があるので、きょうは会社[かいしゃ]を休[やす]んでお医者[いしゃ]さんに診[み]てもらいます。', 'Cách diễn đạt thân mật hơn'],
      ],
      ['痛い', '熱', '休んで', '行かなければ'],
      [
        ['熱があります', 'ねつがあります', 'Bị sốt', 'Biểu thị triệu chứng có sẵn trong người dùng あります.'],
        ['痛くて', 'いたくて', 'Đau nên...', 'Tính từ い nối nguyên nhân dùng くて.'],
      ],
      'Bị sốt: 熱があります; Bị đau chỗ nào: [Bộ phận] + が 痛いです.',
    ),
    i3(
      'Sau khi chạy bộ buổi sáng, bạn nên uống một cốc nước ấm chứ không nên uống bia lạnh ngay.',
      'Lời khuyên tập thể dục',
      'Vた ほうがいい + Vない ほうがいい',
      [
        ['chạy bộ', 'ジョギング', 'じょぎんぐ'],
        ['nước ấm', 'お湯 / 温かい水', 'おゆ / あたたかいみず'],
      ],
      [
        ['朝[あさ]ジョギングした後[あと]で、すぐ冷[つめ]たいビールを飲[の]まないで、温[あたた]かいお湯[ゆ]を飲[の]んだほうがいいですよ。', 'Ghép lời khuyên tương phản cực chất'],
        ['ジョギングの後[あと]は、冷[つめ]たいビールより温[あたた]かいお水[みず]を飲[の]んだほうがいいです。', 'Gọn tự nhiên'],
      ],
      ['ジョギング', '飲まないで', '飲んだほうがいい'],
      [
        ['ジョギング', 'じょぎんぐ', 'Chạy bộ Katakana', 'Chú ý Katakana + します / した後で.'],
        ['飲んだほうがいい', 'のんだほうがいい', 'Nên uống', 'Vた + ほうがいい (chỉ dùng khuyên trong tình huống cụ thể).'],
      ],
      'Cấu trúc sau khi: [Vた] + 後で (khác với trước khi là [Vる] + 前に!).',
    ),
    i3(
      'Ngày mai là ngày nghỉ lễ nên tôi không phải dậy lúc sáu giờ như mọi khi.',
      'Tận hưởng ngày nghỉ',
      '〜なくてもいいです',
      [
        ['ngày nghỉ lễ', '祝日 / 休み', 'しゅくじつ / やすみ'],
        ['dậy', '起きます', 'おきます'],
      ],
      [
        ['あしたは祝日[しゅくじつ]ですから、いつものように六時[ろくじ]に起[お]きなくてもいいです。', 'Dùng なくてもいいです "không cần thiết phải..."'],
        ['明日[あした]はお休[やす]みなので、毎朝[まいあさ]みたいに六時[ろくじ]に起[お]きなくていいですよ。', 'Khẩu ngữ gọn hơn'],
      ],
      ['祝日', '六時に', '起きなくてもいい'],
      [
        ['起きなくてもいい', 'おきなくてもいい', 'Không phải dậy sớm', '起きます → 起きない → 起きなくて + もいい.'],
        ['祝日', 'しゅくじつ', 'Ngày lễ quốc gia', 'Phân biệt với 休日 (ngày nghỉ thường).'],
      ],
      'Nói "không bắt buộc phải làm gì" luôn dùng Vなくてもいいです.',
    ),
    i3(
      'Bạn đã từng uống trà đạo Nhật Bản bao giờ chưa? Rồi, tôi đã trải nghiệm một lần ở Kyoto.',
      'Chia sẻ trải nghiệm văn hóa',
      'Vた ことがありますか',
      [
        ['trà đạo', 'お茶 / 茶道', 'おちゃ / さどう'],
        ['một lần', '一度', 'いちど'],
      ],
      [
        ['日本[にほん]の茶道[さどう]を体験[たいけん]したことがありますか。はい、京都[きょうと]で一度[いちど]体験[たいけん]したことがあります。', 'Hỏi đáp trải nghiệm chuẩn chỉnh'],
        ['京都[きょうと]でお茶[ちゃ]を飲[の]んだことがありますか。はい、一回[いっかい]経験[けいけん]があります。', 'Ngắn gọn tự nhiên'],
      ],
      ['体験したことがあります', '京都', '一度'],
      [
        ['〜たことがありますか', '〜たことがありますか', 'Từng trải nghiệm chưa?', 'Nhấn mạnh trải nghiệm tích lũy suốt đời, không cần thời gian cụ thể.'],
        ['一度', 'いちど', 'Một lần', 'Thường gặp ở câu trả lời đã từng thử 1 lần.'],
      ],
      'Kể trải nghiệm từng làm bao giờ chưa dùng Vたことがあります; kể chuyện vừa làm hôm qua dùng Vました.',
    ),
    i3(
      'Mùa đông năm nay ở Hokkaido rất lạnh, bạn nhất định phải mang theo áo khoác dày nhé.',
      'Nhắc nhở chuẩn bị du lịch',
      '〜を 持って行かなければなりません',
      [
        ['áo khoác dày', '厚いコート', 'あついこーと'],
        ['mang theo', '持って行きます', 'もっていきます'],
      ],
      [
        ['今年[ことし]の冬[ふゆ]の北海道[ほっかいどう]はとても寒[さむ]いですから、厚[あつ]いコートを持[も]って行[い]かなければなりませんよ。', 'Nhắc nhở chuẩn bị đồ đi xa'],
        ['北海道[ほっかいどう]はすごく寒[さむ]いので、ぜひ厚[あつ]いコートを持[も]って行[い]ったほうがいいです。', 'Dùng ぜひ + たほうがいい khuyên chân thành'],
      ],
      ['北海道', 'コート', '持って行かなければ'],
      [
        ['持って行きます', 'もっていきます', 'Mang theo đi tới chỗ khác', 'Phân biệt với 持って来ます (mang tới đây).'],
        ['厚いコート', 'あついこーと', 'Áo dày', 'Tính từ 厚い (dày đồ vật) đồng âm nhưng khác Kanji với 暑い (trời nóng)!'],
      ],
      'Phân biệt chữ Hán cùng âm あつい: 暑い (trời nóng), 熱い (đồ vật nóng), 厚い (đồ vật dày).',
    ),
    i3(
      'Dù công việc bận đến đâu bạn cũng nên dành ba mươi phút tập yoga buổi tối cho đỡ mệt.',
      'Lời khuyên cân bằng cuộc sống',
      '忙しくても 〜たほうがいい',
      [
        ['bận rộn', '忙しい', 'いそがしい'],
        ['tập yoga', 'ヨガをします', 'よがをします'],
      ],
      [
        ['仕事[しごと]がどんなに忙[いそが]しくても、夜[よる]三十分[さんじゅっぷん]ヨガをしたほうがいいですよ。', 'Nhượng bộ + Lời khuyên sức khỏe'],
        ['仕事[しごと]が忙[いそが]しくても、夜[よる]三十分[さんじゅっぷん]ぐらいヨガをすると元気[げんき]になりますよ。', 'Nêu thêm hiệu quả thực tế'],
      ],
      ['忙しくても', 'ヨガ', 'したほうがいい'],
      [
        ['忙しくても', 'いそがしくても', 'Dù có bận đến mấy', 'Tính từ い bỏ い + くても.'],
        ['ヨガをします', 'よがをします', 'Tập yoga', 'Từ mượn hoạt động sức khỏe Katakana.'],
      ],
      'Gõ Romaji: yoga → ヨガ tự động!',
    ),
    i3(
      'Từ tuần sau trở đi, tất cả nhân viên không cần đeo cà vạt vào ngày thứ Sáu nữa.',
      'Thông báo quy định mới công ty',
      'もう 〜なくてもいいです',
      [
        ['tuần sau trở đi', '来週から', 'らいしゅうから'],
        ['cà vạt', 'ネクタイ', 'ねくたい'],
      ],
      [
        ['来週[らいしゅう]から、金曜日[きんようび]はみんなネクタイをしなくてもいいですよ。', 'Thong thả thân thiện theo văn hóa Cool Biz'],
        ['来週[らいしゅう]からは毎週金曜日[まいしゅうきんようび]、ネクタイをつけなくて大丈夫[だいじょうぶ]です。', 'Dùng với 大丈夫'],
      ],
      ['来週から', 'ネクタイ', 'しなくてもいい'],
      [
        ['ネクタイをします', 'ねくたいをします', 'Đeo cà vạt', 'Động từ gắn phụ kiện cà vạt trong Minna dùng します.'],
        ['しなくてもいい', 'しなくてもいい', 'Không phải thắt nữa', 'する → しない → しなくてもいい.'],
      ],
      'Cà vạt ở Nhật có thể kết hợp với します (ネクタイをします).',
    ),
  ],
};

export const EXTRA_SETS_N5: TranslationSetSeed[] = [
  {
    slug: 'luyen-dich-n5-11-dat-mon-quan-ca-phe-va-nha-hang',
    level: 'N5',
    orderIndex: 11,
    difficulty: 1,
    title: 'Bài 11: Gọi món tại Quán Cà phê & Nhà hàng (Katakana Thực chiến)',
    topic: 'Ẩm thực & Từ vựng Katakana',
    description:
      'Luyện đặt món ăn, đồ uống, thanh toán và phản xạ gõ nhanh các từ vựng Katakana phổ biến như コーヒー, ケーキ, ハンバーガー, メニュー, サラダ.',
    targetGrammar: [
      {
        pattern: 'N を 〜つ お願いします / ください',
        meaning: 'Cho tôi mấy phần N',
        usageNote: 'Dùng dãy số đếm ひとつ・ふたつ・みっつ cực tiện khi đi ăn uống tại Nhật.',
      },
      {
        pattern: '〜にします',
        meaning: 'Tôi chọn / quyết định gọi món ~',
        usageNote: 'Mẫu câu gọi món chuẩn bản xứ khi nhìn thực đơn (メニュー).',
      },
    ],
    coreVocab: [
      { word: 'コーヒー', reading: 'こーひー', meaning: 'Cà phê' },
      { word: 'メニュー', reading: 'めにゅー', meaning: 'Thực đơn' },
      { word: 'ケーキ', reading: 'けーき', meaning: 'Bánh ngọt' },
      { word: 'ハンバーガー', reading: 'はんばーがー', meaning: 'Bánh hamburger' },
      { word: 'サラダ', reading: 'さらだ', meaning: 'Salad' },
      { word: 'オレンジジュース', reading: 'おれんじじゅーす', meaning: 'Nước ép cam' },
      { word: 'パスタ', reading: 'ぱすた', meaning: 'Mì Ý pasta' },
      { word: 'クーポン', reading: 'くーぽん', meaning: 'Phiếu giảm giá' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Cho tôi xem thực đơn một chút được không ạ?',
        'Vừa ngồi vào bàn nhà hàng',
        '〜を 見せてください',
        [['thực đơn', 'メニュー', 'めにゅー']],
        [
          ['すみません、メニューを見[み]せてください。', 'Đơn giản lịch sự nhất'],
          ['あのう、メニューをお願[ねが]いします。', 'Ngắn gọn theo phản xạ phục vụ'],
        ],
        ['メニュー', '見せて'],
        [
          ['メニュー', 'めにゅー', 'Thực đơn', 'Viết Katakana, gõ Romaji menyu- / menyuu.'],
          ['見せてください', 'みせてください', 'Cho tôi xem nhé', '見せます chia thể て + ください.'],
        ],
        'Đừng nhầm 見ます (nhìn/xem) với 見せます (cho người khác xem).',
      ),
      itemWithDiff(
        2,
        1,
        'Tôi chọn một ly cà phê đá và một miếng bánh phô mai.',
        'Đặt món tráng miệng',
        '〜と 〜に します',
        [
          ['cà phê đá', 'アイスコーヒー', 'あいすこーひー'],
          ['bánh phô mai', 'チーズケーキ', 'ちーずけーき'],
        ],
        [
          ['アイスコーヒーとチーズケーキにします。', 'Tự nhiên như người Nhật'],
          ['アイスコーヒーを一[ひと]つとチーズケーキを一[ひと]つください。', 'Đủ số lượng từng món'],
        ],
        ['アイスコーヒー', 'チーズケーキ'],
        [
          ['アイスコーヒー', 'あいすこーひー', 'Cà phê đá', 'Đồ uống lạnh dùng từ アイス (đá), nóng dùng ホット.'],
          ['にします', 'にします', 'Tôi chọn món này', 'Động từ lựa chọn trong nhà hàng.'],
        ],
        'Khi chốt gọi món: [Tên món] + にします.',
      ),
      itemWithDiff(
        3,
        1,
        'Xin lỗi, cho tôi hai phần hamburger và một phần salad rau.',
        'Gọi đồ ăn nhanh',
        'N を Số lượng ください',
        [
          ['hamburger', 'ハンバーガー', 'はんばーがー'],
          ['salad', 'サラダ', 'さらだ'],
        ],
        [
          ['すみません、ハンバーガーを二[ふた]つとサラダを一[ひと]つください。', 'Dùng bộ đếm ひとつ・ふたつ chính xác'],
          ['ハンバーガー二個[にこ]とサラダをお願[ねが]いします。', 'Đếm nhanh theo cái 個'],
        ],
        ['ハンバーガー', 'サラダ', 'ください'],
        [
          ['ハンバーガー', 'はんばーがー', 'Hamburger', 'Chuỗi Katakana phổ thông.'],
          ['を二つ', 'をふたつ', 'Hai phần', 'Số lượng đặt ngay sau trợ từ を.'],
        ],
        'Từ chỉ số lượng (ひとつ, ふたつ, 三個) đứng SAU trợ từ を và TRƯỚC động từ.',
      ),
      itemWithDiff(
        4,
        1,
        'Tôi muốn uống một cốc nước cam hoặc nước táo ép.',
        'Chọn đồ uống',
        'A か B を 飲みたいです',
        [
          ['nước cam', 'オレンジジュース', 'おれんじじゅーす'],
          ['nước táo', 'アップルジュース', 'あっぷるじゅーす'],
        ],
        [
          ['オレンジジュースかアップルジュースを飲[の]みたいです。', 'Thể muốn uống たい'],
          ['オレンジかリンゴのジュースが飲[の]みたいですね。', 'Có thể dùng が thay を trước たい'],
        ],
        ['オレンジジュース', '飲みたい'],
        [
          ['〜か〜', '〜か〜', 'Hoặc A hoặc B', 'Nối 2 danh từ lựa chọn bằng trợ từ か.'],
          ['飲みたいです', 'のみたいです', 'Muốn uống', 'Thể ます bỏ ます cộng たい.'],
        ],
        'Trước thể mong muốn Vたい có thể dùng trợ từ を hoặc が đều đúng.',
      ),
      itemWithDiff(
        5,
        2,
        'Món mì Ý hôm nay có cay không? Không, không cay chút nào đâu ạ.',
        'Hỏi vị món ăn với nhân viên',
        'いA ですか。いいえ、ぜんぜん〜ないです',
        [
          ['mì Ý', 'パスタ', 'ぱすた'],
          ['không hề', 'ぜんぜん〜ない', 'ぜんぜん〜ない'],
        ],
        [
          ['今日[きょう]のパスタは辛[から]いですか。いいえ、ぜんぜん辛[から]くないですよ。', 'Phủ định hoàn toàn bằng ぜんぜん〜ない'],
          ['このパスタは辛[から]いですか。いいえ、まったく辛[から]くありません。', 'Văn phong nhân viên trả lời khách'],
        ],
        ['パスタ', '辛くない'],
        [
          ['ぜんぜん〜ない', 'ぜんぜん〜ない', 'Hoàn toàn không', 'Phải đi với đuôi phủ định くない / ません.'],
          ['パスタ', 'ぱすた', 'Mì Ý', 'Gõ Romaji pasuta → パスタ.'],
        ],
        'Ghi nhớ cặp phó từ phủ định: あまり〜ない (không lắm) ↔ ぜんぜん〜ない (hoàn toàn không).',
      ),
      itemWithDiff(
        6,
        2,
        'Ở nhà hàng Ý gần công ty tôi có pizza rất ngon mà giá lại rẻ nữa.',
        'Giới thiệu quán ngon cho bạn',
        '安くて おいしい',
        [
          ['pizza', 'ピザ', 'ぴざ'],
          ['rẻ', '安い', 'やすい'],
        ],
        [
          ['会社[かいしゃ]の近[ちか]くのイタリアレストランはピザが安[やす]くてとてもおいしいです。', 'Nối hai tính từ bằng くて'],
          ['あそこのイタリアンはピザが本当[ほんとう]においしくて安[やす]いんですよ。', 'Khẩu ngữ giới thiệu quán quen'],
        ],
        ['レストラン', 'ピザ', 'おいしい'],
        [
          ['安くておいしい', 'やすくておいしい', 'Vừa rẻ vừa ngon', '安い bỏ い + くて.'],
          ['ピザが〜', 'ぴざが〜', 'Chủ thể của vị giác', 'Món pizza có tính chất gì dùng が trước tính từ.'],
        ],
        'Ở Nhật rất nhiều tiệm đồ ăn Ý được gọi ngắn gọn là イタリアン.',
      ),
      itemWithDiff(
        7,
        2,
        'Cho tôi xin thêm một cái thìa và hai cái dĩa được không ạ?',
        'Xin thêm dụng cụ ăn',
        'スプーン と フォーク を お願いします',
        [
          ['thìa', 'スプーン', 'すぷーん'],
          ['dĩa / nĩa', 'フォーク', 'ふぉーく'],
        ],
        [
          ['すみません、スプーンを一[ひと]つとフォークを二[ふた]つお願[ねが]いします。', 'Gọn lịch sự cho phục vụ'],
          ['あのう、スプーン一[いっ]本[ぽん]とフォーク二本[にほん]をいただけますか。', 'Đếm bằng đơn vị vật thon dài 本'],
        ],
        ['スプーン', 'フォーク'],
        [
          ['スプーン・フォーク', 'すぷーん・ふぉーく', 'Dụng cụ bàn ăn Katakana', 'Chú ý trường âm ー trong cả hai từ.'],
          ['もうひとつ', 'もうひとつ', 'Thêm một cái', 'Thường ghép khi xin thêm đồ.'],
        ],
        'Dụng cụ ăn phương Tây đa số là Katakana: スプーン, フォーク, ナイフ.',
      ),
      itemWithDiff(
        8,
        2,
        'Tôi thích ăn súp rau và bánh mì nướng vào mỗi sáng thứ Bảy.',
        'Sở thích ăn sáng cuối tuần',
        '〜を 食べるのが 好きです',
        [
          ['súp', 'スープ', 'すーぷ'],
          ['bánh mì', 'パン', 'ぱん'],
        ],
        [
          ['毎週土曜日[まいしゅうどようび]の朝[あさ]、野菜[やさい]スープとパンを食[た]べるのが好[す]きです。', 'Danh từ hóa Vる + のが好き'],
          ['土曜日[どようび]の朝[あさ]はよく野菜[やさい]スープとトーストを食[た]べます。', 'Diễn đạt tự nhiên với bánh mì nướng'],
        ],
        ['スープ', 'パン', '好き'],
        [
          ['食べるのが好き', 'たべるのがすき', 'Thích việc ăn...', 'Thể từ điển + の đứng trước が好きです.'],
          ['野菜スープ', 'やさいすーぷ', 'Súp rau', 'Ghép trực tiếp danh từ + スープ.'],
        ],
        'Bánh mì lát nướng giòn buổi sáng hay gọi là トースト.',
      ),
      itemWithDiff(
        9,
        3,
        'Vì hôm nay có phiếu giảm giá nên món bít tết ở cửa hàng đó giảm giá hai mươi phần trăm.',
        'Săn ưu đãi quán ăn',
        'クーポン が ありますから',
        [
          ['phiếu giảm giá', 'クーポン', 'くーぽん'],
          ['bít tết', 'ステーキ', 'すてーき'],
        ],
        [
          ['今日[きょう]はクーポンがありますから、その店[みせ]のステーキが二割引[にわりびき]になりますよ。', 'Cách đọc giảm 20% chuẩn Nhật = 二割引'],
          ['クーポンを持[も]っているので、あのレストランのステーキが２０％安[やす]くなります。', 'Dễ hiểu cho người mới'],
        ],
        ['クーポン', 'ステーキ'],
        [
          ['二割引', 'にわりびき', 'Giảm 20% kiểu Nhật', '1 割 (わり) = 10%, 2 割 (にわり) = 20%.'],
          ['〜になります', '〜になります', 'Trở nên / được giảm thành', 'Diễn tả thay đổi mức giá tự nhiên.'],
        ],
        'Ở siêu thị Nhật rất hay dán tem giảm giá theo đơn vị 割 (わり = 10%) hoặc %.',
      ),
      itemWithDiff(
        10,
        3,
        'Chiều tối thứ Sáu đồng nghiệp chúng tôi định đi uống bia ở quán gần văn phòng.',
        'Rủ nhau đi liên hoan cuối tuần',
        'N と V つもりです / 予定です',
        [
          ['bia', 'ビール', 'びーる'],
          ['văn phòng', 'オフィス', 'おふぃす'],
        ],
        [
          ['金曜日[きんようび]の夕方[ゆうがた]、同僚[どうりょう]とオフィスの近[ちか]くの店[みせ]でビールを飲[の]みに行[い]く予定[よてい]です。', 'Cụm từ văn phòng + dự định'],
          ['今週[こんしゅう]の金曜[きんよう]の夜[よる]、みんなで会社[かいしゃ]の近[ちか]くにビールを飲[の]みに行[い]きます。', 'Ngắn gọn mượt mà'],
        ],
        ['金曜日', 'オフィス', 'ビール'],
        [
          ['飲みに行く', 'のみにいく', 'Đi để uống', 'Vます bỏ ます + に + 行く chỉ mục đích di chuyển.'],
          ['ビール', 'びーる', 'Bia Katakana', 'Dùng bộ gõ Romaji biiru → ビール.'],
        ],
        'Mục đích đi đâu làm gì: [Địa điểm] へ + [Vます bỏ ます] に 行きます.',
      ),
      itemWithDiff(
        11,
        3,
        'Xin lỗi, chiếc bánh kem dâu tây này còn không ạ? Xin lỗi quý khách, món đó đã bán hết mất rồi ạ.',
        'Hỏi món ở tiệm bánh',
        'まだ ありますか / 売り切れました',
        [
          ['bánh kem', 'ケーキ', 'けーき'],
          ['dâu tây', 'いちご', 'いちご'],
        ],
        [
          ['すみません、このいちごケーキはまだありますか。すみません、それはもう売[う]り切[き]れました。', 'Hội thoại quầy bánh chuẩn Nhật'],
          ['あのう、いちごのケーキはまだ残[のこ]っていますか。申し訳[もうしわけ]ございません、先[さき]ほど売[う]り切[き]れになりました。', 'Giọng nhân viên cửa hàng'],
        ],
        ['ケーキ', 'ありますか'],
        [
          ['売り切れました', 'うりきれました', 'Đã bán hết rồi', 'Cụm hay nghe tại mọi quán Nhật vào cuối ngày.'],
          ['まだありますか', 'まだありますか', 'Vẫn còn hàng không?', 'Đặt まだ trước あります.'],
        ],
        'Khi đi quán nghe chữ 売り切れ (うりきれ) là biết món đó đã bán hết sạch.',
      ),
      itemWithDiff(
        12,
        3,
        'Ăn kem sô-cô-la và uống cà phê nóng trong ngày mưa thật sự rất tuyệt!',
        'Cảm nhận tận hưởng ngày mưa',
        '〜を Vながら 〜のは 本当に 最高です',
        [
          ['kem', 'アイスクリーム', 'あいすくりーむ'],
          ['cà phê nóng', 'ホットコーヒー', 'ほっとこーひー'],
        ],
        [
          ['雨[あめ]の日[ひ]にホットコーヒーを飲[の]みながらチョコレートアイスクリームを食[た]べるのは本当[ほんとう]にいいですね。', 'Kết hợp ながら + danh từ hóa のは'],
          ['雨[あめ]の日[ひ]に温[あたた]かいコーヒーとチョコアイスを食[た]べる時間[じかん]は最高[さいこう]です。', 'Khẩu ngữ ngắn gọn チョコアイス'],
        ],
        ['ホットコーヒー', 'アイスクリーム', '雨'],
        [
          ['飲みながら', 'のみながら', 'Vừa uống vừa ăn', 'Động từ thể ます bỏ ます cộng ながら.'],
          ['ホットコーヒー', 'ほっとこーひー', 'Cà phê nóng', 'Phân biệt với アイスコーヒー (cà phê đá).'],
        ],
        'Nói làm hai việc song song cùng lúc: [V1ます bỏ ます] + ながら + [V2].',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n5-12-cong-nghe-dien-thoai-va-may-tinh',
    level: 'N5',
    orderIndex: 12,
    difficulty: 1,
    title: 'Bài 12: Máy tính, Điện thoại & Internet (Katakana Hiện đại)',
    topic: 'Công nghệ & Làm việc',
    description:
      'Làm chủ loạt câu thực tế về gõ văn bản, gửi email, dùng wifi, chụp ảnh và tra cứu trên smartphone/laptop.',
    targetGrammar: [
      {
        pattern: 'Công cụ で Vます',
        meaning: 'Làm gì bằng công cụ/thiết bị nào',
        usageNote: 'Luôn gắn trợ từ で sau パソコン, スマホ, カメラ, メール.',
      },
      {
        pattern: '〜て あります / 〜て おきます',
        meaning: 'Đã làm sẵn / chuẩn bị sẵn từ trước',
        usageNote: 'Rất hay dùng với lưu dữ liệu, gửi email hay cài đặt sẵn.',
      },
    ],
    coreVocab: [
      { word: 'パソコン', reading: 'ぱそこん', meaning: 'Máy tính cá nhân' },
      { word: 'スマホ', reading: 'すまほ', meaning: 'Điện thoại thông minh' },
      { word: 'メール', reading: 'めーる', meaning: 'Thư điện tử email' },
      { word: 'インターネット', reading: 'いんたーねっと', meaning: 'Mạng Internet' },
      { word: 'データ', reading: 'でーた', meaning: 'Dữ liệu' },
      { word: 'サイト', reading: 'さいと', meaning: 'Trang web' },
      { word: 'カメラ', reading: 'かめら', meaning: 'Máy ảnh' },
      { word: 'チェック', reading: 'ちぇっく', meaning: 'Kiểm tra' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Tôi sử dụng máy tính cá nhân mỗi ngày để học tiếng Nhật.',
        'Kể thói quen học qua app/máy tính',
        '〜を 使って 〜ます',
        [
          ['máy tính', 'パソコン', 'ぱそこん'],
          ['mỗi ngày', '毎日', 'まいにち'],
        ],
        [
          ['毎日[まいにち]、パソコンを使[つか]って日本語[にほんご]を勉強[べんきょう]しています。', 'Câu hoàn chỉnh mạch lạc'],
          ['いつもパソコンで日本語[にほんご]を勉強[べんきょう]します。', 'Đơn giản với で'],
        ],
        ['パソコン', '日本語', '勉強'],
        [
          ['パソコンで', 'ぱそこんで', 'Bằng máy tính', 'Công cụ hỗ trợ đi với trợ từ で.'],
          ['使って', 'つかっています', 'Đang sử dụng hàng ngày', 'Thể て nối hành động mục đích.'],
        ],
        'Đa số từ vựng công nghệ đều viết Katakana.',
      ),
      itemWithDiff(
        2,
        1,
        'Tôi gửi email công việc cho thầy Yamada trên điện thoại thông minh.',
        'Liên lạc với giảng viên',
        '人に メールを 送ります',
        [
          ['gửi', '送ります', 'おくります'],
          ['điện thoại', 'スマホ', 'すまほ'],
        ],
        [
          ['スマホで山田先生[やまだせんせい]に仕事[しごと]のメールを送[おく]ります。', 'Người nhận email dùng に'],
          ['スマートフォンで山田[やまだ]先生[せんせい]へメールを送[おく]りました。', 'Cũng có thể dùng trợ từ へ chỉ hướng gửi'],
        ],
        ['スマホ', 'メール', '送ります'],
        [
          ['先生に送ります', 'せんせいにおくります', 'Gửi cho ai đó', 'Người nhận hành động đi với trợ từ に.'],
          ['スマホで', 'すまほで', 'Bằng smartphone', 'Gõ sumaho → スマホ.'],
        ],
        'Gửi thư/quà/email cho ai: [Người nhận] に + [Vật/メール] を 送ります.',
      ),
      itemWithDiff(
        3,
        1,
        'Có thể tra nghĩa từ vựng tiếng Nhật qua mạng Internet.',
        'Tìm kiếm trực tuyến',
        'インターネットで 調べます',
        [
          ['Internet', 'インターネット', 'いんたーねっと'],
          ['tra cứu', '調べます', 'しらべます'],
        ],
        [
          ['インターネットで日本語[にほんご]の意味[いみ]を調[しら]べることができます。', 'Mẫu Vることができます'],
          ['ネットを使[つか]えば、すぐに言葉[ことば]の意味[いみ]が調[しら]べられます。', 'Cách gọi tắt ネット hay dùng ở Nhật'],
        ],
        ['インターネット', '調べ'],
        [
          ['インターネット', 'いんたーねっと', 'Mạng Internet', 'Còn gọi tắt ngắn là ネット.'],
          ['調べます', 'しらべます', 'Tìm hiểu/tra cứu', 'Động từ nhóm II rất hay gặp.'],
        ],
        'Tra trên từ điển hay trên mạng đều dùng động từ 調べます (しらべます).',
      ),
      itemWithDiff(
        4,
        1,
        'Chiếc máy ảnh của bạn chụp rất nét và đẹp nhỉ!',
        'Khen đồ công nghệ của bạn',
        '〜の N は きれいですね',
        [
          ['máy ảnh', 'カメラ', 'かめら'],
          ['rất nét/đẹp', 'きれい', 'きれい'],
        ],
        [
          ['あなたのカメラで撮[と]った写真[しゃしん]はとてもきれいですね。', 'Mệnh đề bổ nghĩa trước danh từ 写真'],
          ['そのカメラ、すごくいい写真[しゃしん]が撮[と]れますね。', 'Khẩu ngữ khen trực tiếp'],
        ],
        ['カメラ', 'きれい'],
        [
          ['カメラ', 'かめら', 'Máy ảnh', 'Gõ Romaji kamera → カメラ.'],
          ['撮った写真', 'とったしゃしん', 'Ảnh đã chụp', 'Động từ quá khứ đứng ngay trước danh từ 写真.'],
        ],
        'Vế trước tính từ な きれい dùng trợ từ が hoặc は.',
      ),
      itemWithDiff(
        5,
        2,
        'Xin lỗi, hãy gửi lại dữ liệu báo cáo vào địa chỉ email của tôi giúp với ạ.',
        'Nhờ gửi lại file bị thất lạc',
        '〜を 送っていただけませんか',
        [
          ['dữ liệu', 'データ', 'でーた'],
          ['báo cáo', 'レポート / 報告書', 'れぽーと / ほうこくしょ'],
        ],
        [
          ['すみませんが、レポートのデータをわたしのメールに送[おく]っていただけませんか。', 'Yêu cầu văn phòng lịch sự'],
          ['もう一[いち]度[ど]レポートのデータをメールで送[おく]ってくださいませんか。', 'Thêm もう一度 rõ nghĩa "lại"'],
        ],
        ['レポート', 'データ', 'メール'],
        [
          ['レポートのデータ', 'れぽーとのでーた', 'File dữ liệu báo cáo', 'Nối danh từ qua の.'],
          ['〜ていただけませんか', '〜ていただけませんか', 'Xin vui lòng làm giúp', 'Lịch sự cao hơn Vてください.'],
        ],
        'Đóng góp/gửi lại tài liệu đính kèm rất hay dùng cặp từ レポート + データ.',
      ),
      itemWithDiff(
        6,
        2,
        'Bởi vì mật khẩu rất quan trọng nên bạn đừng viết ghi chú vào điện thoại người khác nhé.',
        'Cảnh báo bảo mật cơ bản',
        'メモを 書いてはいけません',
        [
          ['ghi chú', 'メモ', 'めも'],
          ['người khác', '他の人', 'ほかのひと'],
        ],
        [
          ['パスワードはとても大切[たいせつ]ですから、他[ほか]の人[ひと]のスマホにメモを書[か]いてはいけません。', 'Cảnh báo chuẩn cấu trúc bài 9-10'],
          ['パスワードは大事[だいじ]なものなので、誰[だれ]かの携帯[けいたい]にメモしないでください。', 'Khẩu ngữ nhắc nhở'],
        ],
        ['パスワード', 'メモ', 'いけません'],
        [
          ['メモ', 'めも', 'Ghi chú', 'Từ 2 chữ Katakana ngắn và phổ biến.'],
          ['パスワード', 'ぱすわーど', 'Mật khẩu', 'Luôn viết Katakana trong tiếng Nhật.'],
        ],
        'Mật khẩu trên ứng dụng/web Nhật dùng chữ パスワード.',
      ),
      itemWithDiff(
        7,
        2,
        'Ứng dụng học tiếng Nhật này có thể luyện nghe và xem video hội thoại miễn phí.',
        'Giới thiệu ứng dụng học tập',
        'アプリで 〜ことができます',
        [
          ['ứng dụng', 'アプリ', 'あぷり'],
          ['video', 'ビデオ / 動画', 'びでお / どうが'],
        ],
        [
          ['この日本語[にほんご]アプリでは、無料[むりょう]で聴解[ちょうかい]の練習[れんしゅう]や会話[かいわ]ビデオを見[み]ることができます。', 'Tự nhiên với N5 nâng cao'],
          ['このアプリを使[つか]うと、タダで日本語[にほんご]のビデオとリスニングが練習[れんしゅう]できます。', 'Gọn nhẹ với アプリ'],
        ],
        ['アプリ', 'ビデオ', '練習'],
        [
          ['このアプリでは', 'このあぷりでは', 'Trong ứng dụng này', 'Nhấn phạm vi dùng では.'],
          ['無料で', 'むりょうで', 'Miễn phí', 'Có trạng thái miễn phí dùng で.'],
        ],
        'Từ vựng smartphone hiện đại: アプリ (app), サイト (website), データ (data).',
      ),
      itemWithDiff(
        8,
        2,
        'Vì màn hình TV quá chói nên hãy giảm độ sáng hoặc tắt bớt đèn phòng đi.',
        'Điều chỉnh phòng xem phim',
        'テレビ / 電気を 消します',
        [
          ['tivi', 'テレビ', 'てれび'],
          ['tắt đèn', '電気を消します', 'でんきをけします'],
        ],
        [
          ['テレビの画面[がめん]がまぶしいですから、部屋[へや]の電気[でんき]を消[け]したほうがいいですよ。', 'Câu khuyên tự nhiên'],
          ['テレビが明[あか]るすぎるので、電気[でんき]を消[け]してください。', 'Thể lịch sự khi nhờ'],
        ],
        ['テレビ', '電気', '消して'],
        [
          ['テレビ', 'てれび', 'Vô tuyến TV', 'Gõ terebi → テレビ.'],
          ['電気を消します', 'でんきをけします', 'Tắt đèn điện', '消す (けす) cũng dùng khi tẩy bút chì hay xóa lỗi.'],
        ],
        'Dùng 消します (tắt/xóa), つけます (bật).',
      ),
      itemWithDiff(
        9,
        3,
        'Trước khi đi họp vào buổi chiều, tôi đã kiểm tra kỹ hết các trang web tin tức rồi.',
        'Chuẩn bị trước giờ họp',
        '会議の 前に、サイトを チェックしました',
        [
          ['trang web', 'サイト', 'さいと'],
          ['tin tức', 'ニュース', 'にゅーす'],
        ],
        [
          ['午後[ごご]の会議[かいぎ]の前[まえ]に、ニュースサイトをよくチェックしておきました。', 'Hành động chuẩn bị sẵn ておきました'],
          ['会議[かいぎ]の前[まえ]に、インターネットでニュースのサイトを全部[ぜんぶ]確認[かくにん]しました。', 'Dùng 確認しました trang trọng hơn'],
        ],
        ['会議', 'ニュース', 'サイト', 'チェック'],
        [
          ['チェックしておきました', 'ちぇっくしておきました', 'Đã kiểm tra chuẩn bị sẵn', 'チェック + しておきます (chuẩn bị trước cho sự việc tới).'],
          ['ニュースサイト', 'にゅーすさいと', 'Trang tin tức', 'Ghép 2 từ Katakana thành danh từ ghép.'],
        ],
        'Danh từ tiếng Anh đi với します rất nhiều ở Nhật: チェックします, コピーします, メモします.',
      ),
      itemWithDiff(
        10,
        3,
        'Trong phòng IT không có máy in nào hoạt động được cả, anh hãy gọi bộ phận hỗ trợ nhé.',
        'Báo sự cố văn phòng',
        'プリンターが 動きません',
        [
          ['máy in', 'プリンター', 'ぷりんたー'],
          ['hoạt động / chạy', '動きます', 'うごきます'],
        ],
        [
          ['ITの部屋[へや]にあるプリンターがどれもうまく動[うご]きません。サポートを呼[よ]んでください。', 'Thực tế văn phòng Nhật'],
          ['IT室[しつ]のプリンターが使[つか]えないので、スタッフに聞[き]いてみてください。', 'Gợi ý thay thế mượt mà'],
        ],
        ['プリンター', '動きません'],
        [
          ['動きません', 'うごきません', 'Máy không chạy / hỏng', 'Máy móc trục trặc dùng 動かない / 調子が悪い.'],
          ['プリンター', 'ぷりんたー', 'Máy in', 'Viết Katakana có 2 chữ ー.'],
        ],
        'Khi máy tính/máy in hỏng nói: パソコンの調子が悪いです / 動きません.',
      ),
      itemWithDiff(
        11,
        3,
        'Hằng ngày tôi chụp ảnh đồ ăn Nhật Bản và gửi cho bố mẹ xem qua tin nhắn.',
        'Chia sẻ cuộc sống du học',
        '写真を撮って、送ります',
        [
          ['bố mẹ', '両親', 'りょうしん'],
          ['đồ ăn Nhật', '日本料理', 'にほんりょうり'],
        ],
        [
          ['毎日[まいにち]、日本料理[にほんりょうり]の写真[しゃしん]を撮[と]って、両親[りょうしん]にメッセージで送[おく]っています。', 'Đoạn kể thói quen du học'],
          ['いつもおいしそうな和食[わしょく]をカメラで撮[と]って、父[ちち]と母[はは]に送[おく]ります。', 'Khẩu ngữ ấm áp'],
        ],
        ['写真', '両親', '送って'],
        [
          ['両親に送ります', 'りょうしんにおくります', 'Gửi về cho bố mẹ', 'Gồm cả bố và mẹ dùng 両親 (りょうしん).'],
          ['メッセージで', 'めっせーじで', 'Qua tin nhắn', 'Phương thức liên lạc đi với で.'],
        ],
        'Tất cả kênh liên lạc: メールで, メッセージで, 電話で đều dùng trợ từ で.',
      ),
      itemWithDiff(
        12,
        3,
        'Máy tính của tôi bị chậm lắm rồi, có lẽ tháng sau tôi sẽ phải mua chiếc máy mới.',
        'Tính chuyện nâng cấp máy',
        '〜から、買わなければなりません',
        [
          ['chậm', '遅い', 'おそい'],
          ['mới', '新しい', 'あたらしい'],
        ],
        [
          ['わたしのパソコンはもうとても遅[おそ]いですから、来月[らいげつ]新[あたら]しいのを買[か]わなければなりません。', 'Dùng わたしの để sở hữu danh từ tự nhiên'],
          ['古[ふる]いパソコンが重[おも]くなったので、来月[らいげつ]新[あたら]しいパソコンを買[か]うつもりです。', 'Dự định mua sắm rõ ràng'],
        ],
        ['パソコン', '遅い', '新しい'],
        [
          ['新しいのを', 'あたらしいのを', 'Cái mới (đại từ の)', 'Thay cho danh từ パソコン tránh lặp từ!'],
          ['買わなければなりません', 'かわなければなりません', 'Phải mua rồi', '買います → 買わない (bất quy tắc thành わ trước ない!).'],
        ],
        'Rất chú ý động từ nhóm I đuôi う/います (買います・会います) chia phủ định thành 買わない・会わない.',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n5-13-du-lich-khach-san-va-hoi-duong',
    level: 'N5',
    orderIndex: 13,
    difficulty: 2,
    title: 'Bài 13: Du lịch, Check-in Khách sạn & Hỏi đường (Katakana Giao tiếp)',
    topic: 'Du lịch & Lưu trú tại Nhật',
    description:
      'Luyện mẫu câu sân bay, hộ chiếu (パスポート), nhận phòng khách sạn (ホテル・チェックイン), tìm thang máy (エレベーター) và bắt tàu/xe.',
    targetGrammar: [
      {
        pattern: '〜はどこですか / どうやって行きますか',
        meaning: 'Hỏi vị trí và cách đi lại',
        usageNote: 'Kết hợp bộ chỉ phương tiện để đi du lịch tự túc tại Nhật.',
      },
      {
        pattern: '〜を お願いします / 〜て ください',
        meaning: 'Thủ tục khách sạn và nhờ nhân viên',
        usageNote: 'Tập trung mẫu câu nhận chìa khóa, gửi hành lý, hỏi giờ trả phòng.',
      },
    ],
    coreVocab: [
      { word: 'パスポート', reading: 'ぱすぽーと', meaning: 'Hộ chiếu' },
      { word: 'ホテル', reading: 'ほてる', meaning: 'Khách sạn' },
      { word: 'チェックイン', reading: 'ちぇっくいん', meaning: 'Nhận phòng' },
      { word: 'エレベーター', reading: 'えれべーたー', meaning: 'Thang máy' },
      { word: 'トイレ', reading: 'といれ', meaning: 'Nhà vệ sinh' },
      { word: 'タクシー', reading: 'たくしー', meaning: 'Xe taxi' },
      { word: 'チケット', reading: 'ちけっと', meaning: 'Vé tàu/vé vào cổng' },
      { word: 'フロント', reading: 'ふろんと', meaning: 'Quầy lễ tân' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Xin lỗi, cho tôi làm thủ tục nhận phòng ạ. Tên tôi là Nam.',
        'Đứng tại quầy lễ tân khách sạn',
        'チェックインを お願いします',
        [
          ['nhận phòng', 'チェックイン', 'ちぇっくいん'],
          ['tên tôi', '名前', 'なまえ'],
        ],
        [
          ['すみません、チェックインをお願[ねが]いします。ナムと申[もう]します。', 'Chuẩn mẫu ở khách sạn Nhật'],
          ['こんにちは、チェックインしたいです。名前[なまえ]はナムです。', 'Dễ nói cho người mới'],
        ],
        ['チェックイン', 'ナム'],
        [
          ['チェックイン', 'ちぇっくいん', 'Check-in nhận phòng', 'Ngược lại là チェックアウト (trả phòng).'],
          ['と申します', 'ともうします', 'Tên tôi là... (lịch sự)', 'Cực hay dùng khi làm thủ tục.'],
        ],
        'Cặp chữ thiết yếu tại khách sạn Nhật: チェックイン / チェックアウト.',
      ),
      itemWithDiff(
        2,
        1,
        'Quý khách vui lòng xuất trình hộ chiếu tại quầy lễ tân ạ.',
        'Nhân viên lễ tân yêu cầu giấy tờ',
        'フロントで 〜を 見せてください',
        [
          ['hộ chiếu', 'パスポート', 'ぱすぽーと'],
          ['lễ tân', 'フロント', 'ふろんと'],
        ],
        [
          ['フロントでパスポートを見[み]せてください。', 'Đơn giản súc tích'],
          ['すみませんが、こちらにパスポートをお見[み]せいただけますか。', 'Kính ngữ phục vụ'],
        ],
        ['フロント', 'パスポート', '見せて'],
        [
          ['パスポート', 'ぱすぽーと', 'Hộ chiếu', 'Khách nước ngoài bắt buộc xuất trình khi check-in ở Nhật.'],
          ['フロントで', 'ふろんとで', 'Tại quầy tiếp tân', 'Gõ Romaji furonto → フロント.'],
        ],
        'Quầy lễ tân khách sạn trong tiếng Nhật gọi là フロント.',
      ),
      itemWithDiff(
        3,
        1,
        'Xin hỏi nhà vệ sinh và thang máy ở chỗ nào vậy ạ?',
        'Hỏi tiện ích trong sảnh',
        '〜と 〜は どこですか',
        [
          ['nhà vệ sinh', 'トイレ', 'といれ'],
          ['thang máy', 'エレベーター', 'えれべーたー'],
        ],
        [
          ['すみません、トイレとエレベーターはどこですか。', 'Câu hỏi cực thiết yếu ở mọi trung tâm/ga'],
          ['あのう、お手洗[てあら]いとエレベーターはどこにありますか。', 'Dùng お手洗い trang nhã tương đương トイレ'],
        ],
        ['トイレ', 'エレベーター', 'どこ'],
        [
          ['トイレ', 'といれ', 'Nhà vệ sinh', 'Nữ lịch sự hơn thường nói お手洗い (おてあらい).'],
          ['エレベーター', 'えれべーたー', 'Thang máy', 'Thang cuốn là エスカレーター.'],
        ],
        'Nhớ phân biệt: エレベーター (thang máy buồng) ↔ エスカレーター (thang cuốn bậc).',
      ),
      itemWithDiff(
        4,
        1,
        'Làm thế nào để mua vé tàu Shinkansen đến Osaka vậy?',
        'Hỏi mua vé ở nhà ga',
        'どうやって 買いますか',
        [
          ['vé', 'チケット / 切符', 'ちけっと / きっぷ'],
          ['làm thế nào', 'どうやって', 'どうやって'],
        ],
        [
          ['大阪[おおさか]までの新幹線[しんかんせん]のチケットはどうやって買[か]いますか。', 'Hỏi cách thao tác mua vé'],
          ['大阪[おおさか]行[い]きの新幹線[しんかんせん]の切符[きっぷ]はどこで買[か]えますか。', 'Hỏi chỗ mua vé'],
        ],
        ['新幹線', 'チケット', 'どうやって'],
        [
          ['どうやって', 'どうやって', 'Bằng cách nào', 'Từ để hỏi cách làm một việc gì đó.'],
          ['チケット / 切符', 'ちけっと / きっぷ', 'Vé tàu/vé xem', 'Vé máy bay/concert dùng チケット; vé tàu thường dùng 切符.'],
        ],
        'Trong nhà ga Nhật, máy bán vé gọi là 券売機 (けんばいき).',
      ),
      itemWithDiff(
        5,
        2,
        'Tôi muốn gửi hành lý ở quầy lễ tân đến ba giờ chiều có được không ạ?',
        'Xin gửi vali trước giờ nhận phòng',
        '荷物を 預けてもいいですか',
        [
          ['hành lý', '荷物', 'にもつ'],
          ['gửi lại', '預けます', 'あずけます'],
        ],
        [
          ['午後三時[ごごさんじ]までフロントに荷物[にもつ]を預[あず]けてもいいですか。', 'Xin gửi đồ lịch sự ở khách sạn'],
          ['三時[さんじ]までスーツケースを預[あず]かっていただけますか。', 'Nói tự nhiên với từ vali スーツケース'],
        ],
        ['荷物', '預けてもいい', 'フロント'],
        [
          ['フロントに預けます', 'ふろんとにあずけます', 'Gửi đồ giữ hộ tại quầy', 'Cơ sở giữ giúp nhận trợ từ に.'],
          ['〜てもいいですか', '〜てもいいですか', 'Xin phép có được không?', 'Dùng mọi lúc cần xác nhận sự cho phép.'],
        ],
        'Vali du lịch tiếng Nhật là スーツケース hoặc キャリーケース.',
      ),
      itemWithDiff(
        6,
        2,
        'Từ trạm xe buýt này đi bộ thẳng khoảng hai trăm mét rồi rẽ phải ở đèn tín hiệu.',
        'Nghe chỉ đường ngoài phố',
        'まっすぐ 行って、右へ 曲がります',
        [
          ['đi thẳng', 'まっすぐ行きます', 'まっすぐいきます'],
          ['rẽ phải', '右へ曲がります', 'みぎへまがります'],
        ],
        [
          ['このバス停[てい]からまっすぐ二百[にひゃく]メートルぐらい歩[ある]いて、信号[しんごう]を右[みぎ]へ曲[ま]がってください。', 'Hướng dẫn đi lại rất thực tế'],
          ['バス停[てい]からまっすぐ進[すす]んで、次[つぎ]の信号[しんごう]で右[みぎ]に曲[ま]がります。', 'Tự nhiên với 進んで'],
        ],
        ['まっすぐ', '信号', '右', '曲が'],
        [
          ['信号を右へ曲がります', 'しんごうをみぎへまがります', 'Rẽ ở điểm giao thông', 'Nơi chuyển hướng (góc phố/đèn đỏ) thường đi với を!'],
          ['二百メートル', 'にひゃくめーとる', '200 mét', 'Đơn vị chiều dài viết Katakana メートル.'],
        ],
        'Chú ý trợ từ を trong chỉ đường: 橋を渡ります (qua cầu), 角を曲がります (rẽ ở góc).',
      ),
      itemWithDiff(
        7,
        2,
        'Bởi vì hành lý nặng quá, chúng ta bắt taxi về khách sạn đi.',
        'Đề xuất gọi taxi',
        '重いから、タクシーで 帰りましょう',
        [
          ['nặng', '重い', 'おもい'],
          ['taxi', 'タクシー', 'たくしー'],
        ],
        [
          ['荷物[にもつ]がとても重[おも]いですから、タクシーでホテルへ帰[かえ]りましょう。', 'Rủ đi về bằng taxi'],
          ['スーツケースが重[おも]いので、タクシーに乗[の]って帰[かえ]りましょうよ。', 'Thân mật hơn giữa bạn đồng hành'],
        ],
        ['重い', 'タクシー', 'ホテル'],
        [
          ['タクシーで', 'たくしーで', 'Bằng taxi', 'Từ quen thuộc dễ gõ Romaji: takushii → タクシー.'],
          ['帰りましょう', 'かえりましょう', 'Cùng về thôi', 'Rủ đối phương cùng làm ngay.'],
        ],
        'Nói bắt/lên xe nói 乗ります (タクシーに乗ります); đi bằng xe gì nói タクシーで行きます.',
      ),
      itemWithDiff(
        8,
        2,
        'Nếu thời tiết đẹp vào ngày mai, tôi muốn đi chụp ảnh núi Phú Sĩ.',
        'Kế hoạch đi chơi phụ thuộc thời tiết',
        '天気が よかったら、〜たいです',
        [
          ['thời tiết tốt', '天気がいい', 'てんきがいい'],
          ['núi Phú Sĩ', '富士山', 'ふじさん'],
        ],
        [
          ['あした天気[てんき]がよかったら、富士山[ふじさん]の写真[しゃしん]を撮[と]りに行[い]きたいです。', 'Chia bất quy tắc いい → よかった'],
          ['明日[あした]晴[は]れたら、ぜひ富士山[ふじさん]をカメラで撮[と]りたいです。', 'Thay thế với 晴れたら (nếu nắng)'],
        ],
        ['天気がよかったら', '富士山', '写真'],
        [
          ['よかったら', 'よかったら', 'Nếu tốt (bất quy tắc từ いい)', 'KHÔNG chia いかったら; luôn biến từ stem よ → よかった!'],
          ['撮りに行きたい', 'とりにいきたい', 'Muốn đi chụp', 'Ghép 撮りに行きます + たい.'],
        ],
        'Mọi biến đổi quá khứ/điều kiện của いい đều phải đổi sang stem よ (よかった・よかったら).',
      ),
      itemWithDiff(
        9,
        3,
        'Ở khách sạn này bạn có thể sử dụng phòng tắm suối nước nóng đến mười hai giờ đêm.',
        'Thông tin giờ sử dụng dịch vụ',
        '〜時まで 〜を 使えます',
        [
          ['suối nước nóng', '温泉', 'おんせん'],
          ['mười hai giờ đêm', '夜十二時', 'よるじゅうにじ'],
        ],
        [
          ['このホテルでは、夜[よる]の十二時[じゅうにじ]まで温泉[おんせん]を使[つか]うことができます。', 'Chuẩn chỉ văn phong thông báo'],
          ['こちらのホテルは深夜零時[しんやれいじ]まで温泉[おんせん]に入[はい]れますよ。', 'Tự nhiên với 入れます (vào tắm được)'],
        ],
        ['ホテル', '温泉', '十二時まで'],
        [
          ['温泉に入ります', 'おんせんにはいります', 'Tắm suối nước nóng', 'Động từ vào tắm bồn/onsen trong tiếng Nhật dùng 入ります + に.'],
          ['〜まで', '〜まで', 'Đến tận mấy giờ', 'Khoảng thời hạn cuối cùng được phép.'],
        ],
        'Đi tắm bồn kiểu Nhật / tắm onsen dùng cụm お風呂に入る / 温泉に入る.',
      ),
      itemWithDiff(
        10,
        3,
        'Đừng quên hộ chiếu và vé máy bay ở trong phòng khách sạn trước khi ra sân bay nhé.',
        'Dặn kỹ trước khi check-out',
        '〜を 忘れないでください',
        [
          ['đừng quên', '忘れないでください', 'わすれないでください'],
          ['sân bay', '空港', 'くうこう'],
        ],
        [
          ['空港[くうこう]へ行[い]く前[まえ]に、ホテルの部屋[へや]にパスポートやチケットを忘[わす]れないでくださいね。', 'Nhắc kỹ toàn diện chuẩn N5'],
          ['部屋[へや]を出[で]る前[まえ]に、パスポートと飛行機[ひこうき]のチケットを忘[わす]れないように確認[かくにん]しましょう。', 'Chuẩn bị kỹ trước khi đi'],
        ],
        ['パスポート', 'チケット', '忘れないで'],
        [
          ['部屋に忘れます', 'へやにわすれます', 'Bỏ quên ở đâu', 'Địa điểm bị bỏ quên đồ lại cố định dùng trợ từ に!'],
          ['忘れないでください', 'わすれないでください', 'Đừng để quên nhé', 'Chú ý động từ 忘れます thuộc nhóm II → 忘れない.'],
        ],
        'Để quên thứ gì ở đâu đó luôn dùng trợ từ に: 電車に傘を忘れました.',
      ),
      itemWithDiff(
        11,
        3,
        'Bữa sáng tại nhà hàng tầng hai sẽ bắt đầu từ sáu giờ rưỡi và bạn cần mang phiếu ăn theo.',
        'Hướng dẫn ăn sáng khách sạn',
        '朝食は 六時半からです',
        [
          ['bữa sáng', '朝ごはん / 朝食', 'あさごはん / ちょうしょく'],
          ['phiếu ăn', 'チケット', 'ちけっと'],
        ],
        [
          ['二階[にかい]のレストランの朝[あさ]ごはんは六時半[ろくじはん]からです。朝食[ちょうしょく]のチケットを持[も]って行[い]ってください。', 'Thông báo lễ tân rõ ràng'],
          ['朝食[ちょうしょく]は二階[にかい]で六時半[ろくじはん]に始[はじ]まります。チケットをお忘[わす]れなく。', 'Lịch sự trang nhã'],
        ],
        ['レストラン', '六時半', 'チケット'],
        [
          ['二階', 'にかい', 'Tầng 2', 'Đọc bình thường là にかい (chú ý 1階 いっかい, 3階 さんがい).'],
          ['持って行って', 'もっていって', 'Mang theo đi tới', 'Cầm vé từ phòng mình xuống nhà hàng dùng 持って行きます.'],
        ],
        'Phiếu ăn sáng khách sạn ở Nhật gọi là 朝食券 hoặc 朝食チケット.',
      ),
      itemWithDiff(
        12,
        3,
        'Mặc dù có thể đi bằng tàu điện nhưng cuối cùng chúng tôi đã chọn đi xe buýt để ngắm phố phường.',
        'Lựa chọn trải nghiệm du lịch',
        '〜ことができますが、〜にしました',
        [
          ['ngắm cảnh phố', '町を見ます', 'まちをみます'],
          ['xe buýt', 'バス', 'ばす'],
        ],
        [
          ['電車[でんしゃ]で行[い]くこともできますが、町[まち]を見[み]たかったので、バスに乗[の]ることにしました。', 'Lựa chọn giàu lý do'],
          ['電車[でんしゃ]のほうが速[はや]いですが、ゆっくり町[まち]を見[み]ながら行[い]きたくてバスにしました。', 'Tự nhiên giàu cảm xúc'],
        ],
        ['電車', '町', 'バス'],
        [
          ['乗ることにしました', 'のることにしました', 'Quyết định đi xe buýt', 'Ý chí chọn lựa riêng ことにしました.'],
          ['見たかったので', 'みたかったので', 'Vì đã muốn ngắm', 'Thể Vたい chia quá khứ thành Vたかった (見たい → 見たかった)!'],
        ],
        'Thể mong muốn Vたい biến đổi giống hệt tính từ đuôi い: 見たかった (đã muốn xem).',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n5-14-the-thao-am-nhac-va-giai-tri',
    level: 'N5',
    orderIndex: 14,
    difficulty: 2,
    title: 'Bài 14: Thể thao, Âm nhạc & Thư giãn Cuối tuần (N5 Nâng cao)',
    topic: 'Giải trí & Hoạt động sở thích',
    description:
      'Mở rộng vốn diễn đạt N5 về đá bóng (サッカー), tennis (テニス), đàn piano/guitar, chơi game (ゲーム), xem phim và tụ tập bạn bè.',
    targetGrammar: [
      {
        pattern: '〜の が 好きです / 得意です / 下手です',
        meaning: 'Thích / giỏi / kém việc làm V',
        usageNote: 'Luôn gắn の vào sau động từ thể từ điển Vる trước danh tính từ sở thích.',
      },
      {
        pattern: '〜たり 〜たり します',
        meaning: 'Làm lúc V1 lúc V2 vào thời gian rảnh',
        usageNote: 'Đóng cuối bằng します hoặc quá khứ しました.',
      },
    ],
    coreVocab: [
      { word: 'サッカー', reading: 'さっかー', meaning: 'Bóng đá' },
      { word: 'テニス', reading: 'てにす', meaning: 'Quần vợt tennis' },
      { word: 'ピアノ', reading: 'ぴあの', meaning: 'Đàn piano' },
      { word: 'ギター', reading: 'ぎたー', meaning: 'Đàn guitar' },
      { word: 'スポーツ', reading: 'すぽーつ', meaning: 'Thể thao' },
      { word: 'ゲーム', reading: 'げーむ', meaning: 'Trò chơi game' },
      { word: 'コンサート', reading: 'こんさーと', meaning: 'Buổi hòa nhạc' },
      { word: 'プール', reading: 'ぷーる', meaning: 'Hồ bơi' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Bạn có thích thể thao không? Có, tôi rất thích bóng đá.',
        'Hỏi sở thích đơn giản',
        'スポーツは 好きですか',
        [
          ['thể thao', 'スポーツ', 'すぽーつ'],
          ['bóng đá', 'サッカー', 'さっかー'],
        ],
        [
          ['スポーツが好[す]きですか。はい、サッカーがとても好[す]きです。', 'Gọn chuẩn câu hỏi-đáp N5'],
          ['どんなスポーツが好[す]きですか。はい、サッカーが一番[いちばん]好[す]きですよ。', 'Nhấn thích nhất'],
        ],
        ['スポーツ', 'サッカー', '好き'],
        [
          ['スポーツ', 'すぽーつ', 'Thể thao chung', 'Gõ Romaji supo-tsu hoặc supootsu → スポーツ.'],
          ['サッカー', 'さっかー', 'Bóng đá', 'Gấp đôi âm っ bằng cách gõ 2 phụ âm: sakkaa → サッカー.'],
        ],
        'Ghi nhớ mẹo gõ âm ngắt っ/ッ bằng Romaji: lặp đôi phụ âm đứng sau (sakkaa → サッカー, kippu → きっぷ).',
      ),
      itemWithDiff(
        2,
        1,
        'Chị Maria biết chơi đàn piano rất hay từ khi còn nhỏ.',
        'Kể về tài năng bạn bè',
        'ピアノを 弾くことができます',
        [
          ['đàn piano', 'ピアノ', 'ぴあの'],
          ['khi còn nhỏ', '小さいとき', 'ちいさいとき'],
        ],
        [
          ['マリアさんは小[ちい]さいときからピアノがとても上手[じょうず]に弾[ひ]けます。', 'Tự nhiên với thể khả năng'],
          ['マリアさんは子供[こども]のころからピアノを弾[ひ]くのが上手[じょうず]です。', 'Chuẩn N5 dùng のが上手'],
        ],
        ['マリアさん', 'ピアノ', '上手'],
        [
          ['小さいとき', 'ちいさいとき', 'Hồi nhỏ', 'Tính từ い giữ nguyên い trước とき!'],
          ['ピアノを弾きます', 'ぴあのをひきます', 'Đánh đàn piano', 'Dùng động từ 弾きます cho các loại đàn phím & dây.'],
        ],
        'Trước danh từ thời điểm とき: Vる/Vた, いA, なAな, Nの.',
      ),
      itemWithDiff(
        3,
        1,
        'Mùa hè trời nóng nên mỗi tuần tôi đi bơi ở bể bơi hai lần.',
        'Kế hoạch rèn luyện mùa hè',
        '一週間に 二回 〜ます',
        [
          ['hồ bơi', 'プール', 'ぷーる'],
          ['hai lần 1 tuần', '一週間に二回', 'いっしゅうかんににかい'],
        ],
        [
          ['夏[なつ]は暑[あつ]いので、一週間[いっしゅうかん]に二回[にかい]プールで泳[およ]ぎます。', 'Tần suất trong khoảng thời gian dùng に'],
          ['夏[なつ]は一週間[いっしゅうかん]に二回[にかい]ぐらいプールへ泳[およ]ぎに行[い]きます。', 'Lịch đi bơi đều đặn'],
        ],
        ['プール', '二回', '泳ぎます'],
        [
          ['一週間に二回', 'いっしゅうかんににかい', 'Bao nhiêu lần trong 1 tuần', 'Khoảng thời gian + に + Số lần (一回・二回).'],
          ['プール', 'ぷーる', 'Bể bơi', 'Gõ puuru / pu-ru → プール.'],
        ],
        'Mẫu tần suất chuẩn: [Thời gian] に [Số lần] + Động từ.',
      ),
      itemWithDiff(
        4,
        1,
        'Tôi thích chơi game cùng em trai nhưng không thích chơi một mình.',
        'Sở thích chơi giải trí',
        'ゲームをするのが 好きです',
        [
          ['chơi game', 'ゲームをします', 'げーむをします'],
          ['em trai', '弟', 'おとうと'],
        ],
        [
          ['弟[おとうと]といっしょにゲームをするのが好[す]きですが、一人[ひとり]ではあまり好[す]きじゃありません。', 'Đối chiếu ý 2 vế rõ ràng'],
          ['わたしは弟[おとうと]とゲームで遊[あそ]ぶのが好[す]きです。一人[ひとり]だとさびしいです。', 'Cảm xúc tự nhiên'],
        ],
        ['弟', 'ゲーム', '好き'],
        [
          ['一人で', 'ひとりで', 'Một mình', 'Dùng trợ từ で (cùng ai đó mới dùng と).'],
          ['ゲーム', 'げーむ', 'Trò chơi điện tử', 'Động từ chơi đi kèm luôn là します.'],
        ],
        'Em trai của mình nói với người ngoài là 弟 (おとうと).',
      ),
      itemWithDiff(
        5,
        2,
        'Tháng sau ban nhạc nổi tiếng đó sẽ tổ chức buổi hòa nhạc ở Tokyo.',
        'Chia sẻ sự kiện âm nhạc',
        'バンドの コンサートが あります',
        [
          ['buổi hòa nhạc', 'コンサート', 'こんさーと'],
          ['nổi tiếng', '有名', 'ゆうめい'],
        ],
        [
          ['来月[らいげつ]、東京[とうきょう]でその有名[ゆうめい]なバンドのコンサートがあります。', 'Sự kiện diễn ra dùng あります'],
          ['来月[らいげつ]の東京[とうきょう]で、人気[にんき]のバンドがコンサートを開[ひら]きます。', 'Nâng cao nhẹ với 開きます (tổ chức)'],
        ],
        ['東京', 'コンサート', 'あります'],
        [
          ['東京で〜があります', 'とうきょうで〜があります', 'Sự kiện diễn ra tại đâu', 'CỰC KỲ LƯU Ý: Đồ vật cố định ở đâu dùng に (hộp ở trên bànに), nhưng SỰ KIỆN diễn ra ở đâu bắt buộc dùng で (コンサート ở Tokyoで)!'],
          ['コンサート', 'こんさーと', 'Buổi hòa nhạc', 'Gõ Romaji konsaato → コンサート.'],
        ],
        'Bẫy lớn nhất JLPT N5: Địa điểm xảy ra SỰ KIỆN (パーティ・テスト・コンサート・お祭り) đi với trợ từ で!',
      ),
      itemWithDiff(
        6,
        2,
        'Vào những ngày nghỉ có gió mát, tôi hay mang đàn ghi-ta ra công viên tập.',
        'Sở thích cuối tuần ngoài trời',
        '〜を持って行って 練習します',
        [
          ['công viên', '公園', 'こうえん'],
          ['tập luyện', '練習します', 'れんしゅうします'],
        ],
        [
          ['涼[すず]しい休[やす]みの日[ひ]には、公園[こうえん]へギターを持[も]って行[い]って練習[れんしゅう]します。', 'Chuẩn 持って行って'],
          ['風[かぜ]が涼[すず]しい休日[きゅうじつ]は、よく公園[こうえん]でギターを弾[ひ]いて過[す]ごします。', 'Tự nhiên giàu văn cảnh'],
        ],
        ['公園', 'ギター', '練習'],
        [
          ['持って行って', 'もっていって', 'Mang theo đi tới', 'Đứng trước địa điểm nơi mình tới.'],
          ['涼しい', 'すずしい', 'Mát mẻ', 'Tính từ thời tiết gió thu, gió mát dễ chịu.'],
        ],
        'Khi kết hợp hai hành động tuần tự (mang đàn đi → rồi tập), nối mượt bằng thể て.',
      ),
      itemWithDiff(
        7,
        2,
        'Bạn có thích xem phim nước ngoài hay đọc truyện tranh Manga hơn?',
        'Hỏi so sánh 2 sở thích',
        'A と B と どちらが 好きですか',
        [
          ['phim nước ngoài', '外国の映画', 'がいこくのえいが'],
          ['truyện Manga', 'マンガ', 'まんが'],
        ],
        [
          ['外国[がいこく]の映画[えいが]を見[み]るのと、マンガを読[よ]むのと、どちらが好[す]きですか。', 'Câu hỏi so sánh chọn lựa 2 hành động'],
          ['洋画[ようが]を見[み]ることとマンガ、どちらのほうがよく見[み]ますか。', 'Ngắn gọn bản xứ với 洋画 (phim Âu Mỹ)'],
        ],
        ['映画', 'マンガ', 'どちらが'],
        [
          ['AとBとどちらが', 'AとBとどちらが', 'Giữa A và B thích cái nào hơn?', 'Công thức hỏi so sánh hai đối tượng.'],
          ['マンガ', 'まんが', 'Truyện tranh Nhật', 'Thường viết bằng Katakana hoặc Hiragana まんが.'],
        ],
        'Khi hỏi so sánh giữa 2 thứ bất kỳ: A と B と どちらが + Tính từ ですか.',
      ),
      itemWithDiff(
        8,
        2,
        'Vì hôm qua xem bóng đá muộn quá nên sáng nay tôi hơi buồn ngủ.',
        'Tâm sự thiếu ngủ sáng sớm',
        '遅くまで 〜たので、眠いです',
        [
          ['buồn ngủ', '眠い', 'ねむい'],
          ['xem bóng đá', 'サッカーを見ます', 'さっかーをみます'],
        ],
        [
          ['きのう遅[おそ]くまでサッカーを見[み]たから、今朝[けさ]はちょっと眠[ねむ]いです。', 'Giải thích nguyên nhân từ tối qua'],
          ['昨夜[さくや]サッカーの試合[しあい]を遅[おそ]くまで見[み]ていたので、今朝[けさ]は眠[ねむ]くてたまりません。', 'Nhấn mạnh rất buồn ngủ'],
        ],
        ['サッカー', '見たから', '眠い'],
        [
          ['遅くまで', 'おそくまで', 'Cho tới tận khuya', 'Trợ từ まで ấn định điểm dừng thời gian.'],
          ['眠い', 'ねむい', 'Buồn ngủ', 'Tính từ い (khác với động từ 寝ます là đi ngủ).'],
        ],
        'Đừng nhầm: 寝ます (động từ: đi ngủ) vs 眠い (tính từ い: cảm thấy buồn ngủ).',
      ),
      itemWithDiff(
        9,
        3,
        'Khi đi dã ngoại hay cắm trại trên núi, bạn không nên để rác lại ở rừng nhé.',
        'Quy tắc bảo vệ môi trường',
        'キャンプの時、〜ないでください',
        [
          ['cắm trại', 'キャンプ', 'きゃんぷ'],
          ['rác', 'ゴミ', 'ごみ'],
        ],
        [
          ['山[やま]でキャンプをするとき、森[もり]の中[なか]にゴミを残[のこ]さないでくださいね。', 'Thời điểm lúc đi cắm trại + lời khuyên'],
          ['ハイキングやキャンプのとき、自然[しぜん]の中[なか]にゴミを捨[す]ててはいけません。', 'Nhắc nhở rõ quy tắc cấm xả rác'],
        ],
        ['キャンプ', 'ゴミ', 'ないで'],
        [
          ['キャンプをするとき', 'きゃんぷをするとき', 'Khi đi cắm trại', 'Từ chỉ hoạt động ngoại trời Katakana + とき.'],
          ['ゴミを捨ててはいけません', 'ごみをすててはいけません', 'Cấm vứt rác bừa bãi', 'Rác thường viết Katakana là ゴミ.'],
        ],
        'Tên hoạt động ngoại trời như キャンプ, ハイキング, ドライブ đều là Katakana.',
      ),
      itemWithDiff(
        10,
        3,
        'Mùa thu ở Kyoto lá đỏ đẹp tuyệt vời nên cuối tuần lúc nào cũng đông khách du lịch.',
        'Miêu tả mùa thu du lịch',
        '紅葉が きれいなので、いつも にぎやかです',
        [
          ['lá đỏ', '紅葉', 'もみじ / こうよう'],
          ['khách du lịch', '観光客', 'かんこうきゃく'],
        ],
        [
          ['秋[あき]の京都[きょうと]は紅葉[もみじ]がとてもきれいなので、週末[しゅうまつ]はいつも観光客[かんこうきゃく]でにぎやかです。', 'Câu tổng hợp từ vựng và tính từ'],
          ['京都[きょうと]の秋[あき]は紅葉[こうよう]が美[うつく]しくて、土日[どにち]には人[ひと]がたくさん集[あつ]まります。', 'Lịch sự trôi chảy'],
        ],
        ['京都', '紅葉', 'きれい', '週末'],
        [
          ['紅葉', 'もみじ', 'Lá phong đỏ mùa thu', 'Tháng 11 ở Kyoto cực nổi tiếng ngắm 紅葉.'],
          ['観光客でにぎやか', 'かんこうきゃくでにぎやか', 'Nhộn nhịp nhờ khách du lịch', 'Lượng người làm chật kín/đông vui dùng で.'],
        ],
        'Khái niệm tương tự mùa hoa anh đào (お花見) vào mùa thu Nhật là 紅葉狩り.',
      ),
      itemWithDiff(
        11,
        3,
        'Vì sắp có trận đấu tennis quan trọng, tôi phải luyện tập hai tiếng mỗi chiều.',
        'Chuẩn bị thi đấu',
        '〜がありますから、練習しなければなりません',
        [
          ['trận đấu', '試合', 'しあい'],
          ['hai tiếng', '二時間', 'にじかん'],
        ],
        [
          ['もうすぐ大切[たいせつ]なテニスの試合[しあい]がありますから、毎日午後[まいにちごご]二時間[にじかん]練習[れんしゅう]しなければなりません。', 'Cụm hoàn chỉnh mục tiêu N5'],
          ['大切[たいせつ]なテニス大会[たいかい]が近[ちか]いので、毎日夕方[まいにちゆうがた]二時間[にじかん]ずつ練習[れんしゅう]しています。', 'Tự nhiên sát thực tế'],
        ],
        ['テニス', '試合', '二時間', '練習しなければ'],
        [
          ['テニスの試合', 'てにすのしあい', 'Trận đấu tennis', 'Sở thuộc môn gì nối bằng の.'],
          ['二時間練習する', 'にじかんれんしゅうする', 'Tập kéo dài 2 tiếng', 'Khoảng thời lượng đứng trước động từ không dùng trợ từ に.'],
        ],
        'Danh từ ghép trận đấu thể thao: [Tên môn] + の 試合 (しあい).',
      ),
      itemWithDiff(
        12,
        3,
        'Sau giờ tan làm buổi tối, đi bộ một lát hoặc nghe nhạc là cách giải tỏa mệt mỏi tốt nhất.',
        'Cách thư giãn sau làm việc',
        'Vた 後で 〜のが いいです',
        [
          ['giờ tan làm', '仕事の後', 'しごとのあと'],
          ['mệt mỏi', '疲れ', 'つかれ'],
        ],
        [
          ['仕事[しごと]が終[お]わった後[あと]で、少[すこ]し歩[ある]いたり音楽[おんがく]を聴[き]いたりするのが一番[いちばん]いいですよ。', 'Ghép 2 mẫu đã học: 終わってから・たり〜たりのが'],
          ['夕方仕事[ゆうがたしごと]を終[お]えてから、散歩[さんぽ]をしたり音楽[おんがく]を聴[き]いたりすると疲[つか]れが取[と]れます。', 'Diễn đạt tự nhiên "hết mệt" = 疲れが取れます'],
        ],
        ['仕事', '歩いたり', '音楽'],
        [
          ['終わった後で', 'おわったあとで', 'Sau khi xong việc', 'Động từ thể た + 後で.'],
          ['一番いい', 'いちばんいい', 'Tốt nhất', 'Dùng với のが làm chủ ngữ.'],
        ],
        'Cụm cực hay dùng hằng ngày: 疲れが取れます ("hết mỏi mệt").',
      ),
    ],
  },
  {
    slug: 'luyen-dich-n5-15-cong-viec-lam-them-va-cuoc-song-o-nhat',
    level: 'N5',
    orderIndex: 15,
    difficulty: 2,
    title: 'Bài 15: Cuộc sống Du học, Làm thêm (アルバイト) & Lời hứa',
    topic: 'Đời sống du học & Việc làm thêm',
    description:
      'Tổng hợp các mẫu ngữ pháp N5 qua chủ đề làm thêm (アルバイト), thuê căn hộ (アパート), chuyển nhà, bạn cùng lớp (クラスメート) và giao tiếp hàng ngày.',
    targetGrammar: [
      {
        pattern: '〜で アルバイトを しています',
        meaning: 'Đang làm thêm ở đâu đó',
        usageNote: 'Diễn tả trạng thái công việc kéo dài ở hiện tại bằng しています.',
      },
      {
        pattern: '〜たり、〜たり + Vたいです',
        meaning: 'Tổng hợp kỳ vọng & kể chuyện',
        usageNote: 'Rèn tốc độ gõ Romaji pha trộn từ vựng Hán tự, Hiragana và Katakana.',
      },
    ],
    coreVocab: [
      { word: 'アルバイト', reading: 'あるばいと', meaning: 'Việc làm thêm' },
      { word: 'アパート', reading: 'あぱーと', meaning: 'Căn hộ chung cư nhỏ' },
      { word: 'クラス', reading: 'くらす', meaning: 'Lớp học' },
      { word: 'スタッフ', reading: 'すたっふ', meaning: 'Nhân viên' },
      { word: 'シフト', reading: 'しふと', meaning: 'Ca làm việc' },
      { word: 'ルール', reading: 'るーる', meaning: 'Quy tắc' },
      { word: 'プレゼント', reading: 'ぷれぜんと', meaning: 'Quà tặng' },
      { word: 'スケジュール', reading: 'すけじゅーる', meaning: 'Lịch trình' },
    ],
    items: [
      itemWithDiff(
        1,
        1,
        'Tôi đang làm thêm ở một cửa hàng tiện lợi gần ga Tokyo.',
        'Giới thiệu việc làm thêm',
        '〜で アルバイトを しています',
        [
          ['làm thêm', 'アルバイト', 'あるばいと'],
          ['cửa hàng tiện lợi', 'コンビニ', 'こんびに'],
        ],
        [
          ['東京駅[とうきょうえき]の近[ちか]くのコンビニでアルバイトをしています。', 'Dùng thể しています chỉ việc đang làm'],
          ['今[いま]、東京[とうきょう]の駅[えき]のそばのコンビニでバイトをしています。', 'Khẩu ngữ hay gọi tắt バイト'],
        ],
        ['コンビニ', 'アルバイト', 'しています'],
        [
          ['アルバイト', 'あるばいと', 'Làm thêm bán thời gian', 'Sinh viên hay gọi tắt là バイト.'],
          ['しています', 'しています', 'Đang duy trì công việc', 'Ngành nghề hiện tại luôn chia しています chứ không dùng します!'],
        ],
        'Nghề nghiệp/công việc đang làm hiện tại ở Nhật chia bằng Vています (住んでいます・働いています・アルバイトをしています).',
      ),
      itemWithDiff(
        2,
        1,
        'Căn hộ mới của tôi tuy nhỏ một chút nhưng rất gần nhà ga.',
        'Kể về chỗ ở mới',
        'アパートは 小さいですが、近いです',
        [
          ['căn hộ', 'アパート', 'あぱーと'],
          ['nhà ga', '駅', 'えき'],
        ],
        [
          ['わたしの新[あたら]しいアパートは少[すこ]し小[ちい]さいですが、駅[えき]からとても近[ちか]いです。', 'Dùng から chỉ khoảng cách từ ga'],
          ['今度[こんど]のアパートは狭[せま]いけど、駅[えき]に近[ちか]くて便利[べんり]です。', 'Nhận xét gọn tự nhiên'],
        ],
        ['アパート', '小さい', '駅'],
        [
          ['アパート', 'あぱーと', 'Chung cư gỗ 2 tầng Nhật', 'Chung cư bê tông cao cấp hơn gọi là マンション.'],
          ['駅から近い', 'えきからちかい', 'Gần tính từ nhà ga', 'Trong câu khoảng cách, から / に đều tự nhiên.'],
        ],
        'Phân biệt nhà ở Nhật: 一戸建て (nhà riêng), アパート (chung cư nhỏ 2-3 tầng), マンション (chung cư cao tầng).',
      ),
      itemWithDiff(
        3,
        1,
        'Lớp tiếng Nhật của tôi có mười lăm học viên đến từ bốn quốc gia khác nhau.',
        'Giới thiệu lớp học đa văn hóa',
        'クラスに 〜人 います',
        [
          ['lớp học', 'クラス', 'くらす'],
          ['mười lăm người', '十五人', 'じゅうごにん'],
        ],
        [
          ['わたしの日本語[にほんご]のクラスには、四[よっ]つの国[くに]から来[き]た学生[がくせい]が十五人[じゅうごにん]います。', 'Dùng には nhấn phạm vi lớp'],
          ['わたしのクラスは、いろいろな国[くに]の友達[ともだち]が十五人[じゅうごにん]います。', 'Đơn giản cho N5'],
        ],
        ['クラス', '十五人', 'います'],
        [
          ['四つの国', 'よっつのくに', 'Bốn quốc gia', 'Dùng bộ đếm つ: 一つ・二つ・三つ・四つ.'],
          ['クラス', 'くらす', 'Lớp học', 'Gõ Romaji kurasu → クラス.'],
        ],
        'Đừng nhầm: 4 người = よにん, 4 nước/cái = よっつ.',
      ),
      itemWithDiff(
        4,
        1,
        'Ở chỗ làm thêm, nhân viên nào cũng hiền và giúp đỡ tôi rất nhiệt tình.',
        'Kể về đồng nghiệp làm thêm',
        'スタッフは みんな 親切です',
        [
          ['nhân viên', 'スタッフ', 'すたっふ'],
          ['tốt bụng / giúp đỡ', '親切', 'しんせつ'],
        ],
        [
          ['アルバイト先[さき]のスタッフはみんな優[やさ]しくて、いつも親切[しんせつ]に教[おし]えてくれます。', 'Dùng てくれます (người khác làm giúp mình)'],
          ['バイトのスタッフはみんなとてもいい人[ひと]で、いつも手伝[てつだ]ってくれます。', 'Thân thiện tự nhiên'],
        ],
        ['スタッフ', 'みんな', 'てくれます'],
        [
          ['教えてくれます', 'おしえてくれます', 'Chỉ dạy giúp mình', 'Hành động người ngoài làm cho mình dùng てくれます.'],
          ['スタッフ', 'すたっふ', 'Nhân viên/đồng nghiệp quán', 'Gõ sutaffu → スタッフ.'],
        ],
        'Nhận được sự giúp đỡ từ bạn/đồng nghiệp: [Người ta] + は/が + Vてくれます.',
      ),
      itemWithDiff(
        5,
        2,
        'Vì quy tắc của công ty nên bạn không được đi làm trễ và phải báo trước khi nghỉ.',
        'Học nội quy làm thêm',
        'ルールですから、〜なければなりません',
        [
          ['quy tắc', 'ルール', 'るーる'],
          ['đi trễ', '遅刻します', 'ちこくします'],
        ],
        [
          ['会社[かいしゃ]のルールですから、遅刻[ちこく]してはいけません。休[やす]む前[まえ]にかならず連絡[れんらく]しなければなりません。', 'Cặp chuẩn quy tắc công ty'],
          ['バイトのルールなので、遅[おく]れないようにして、休[やす]むときは前[まえ]もって伝[つた]えましょう。', 'Diễn đạt mềm nhẹ'],
        ],
        ['ルール', '遅刻', '連絡'],
        [
          ['遅刻してはいけません', 'ちこくしてはいけません', 'Cấm đi muộn', 'ルール đi kèm câu giải thích trước から.'],
          ['連絡しなければなりません', 'れんらくしなければなりません', 'Phải liên lạc báo trước', 'Trong văn hóa Nhật, việc báo nghỉ là tối quan trọng!'],
        ],
        'Cụm làm thêm cần thuộc lòng: 遅刻します (đi muộn) và 連絡します (liên lạc báo).',
      ),
      itemWithDiff(
        6,
        2,
        'Tôi muốn tiết kiệm tiền làm thêm để mua quà tặng mẹ nhân ngày Tết năm sau.',
        'Dự định mục tiêu tiết kiệm',
        '〜を 買うために、アルバイトをします',
        [
          ['tiết kiệm tiền', 'お金を貯めます', 'おかねをためます'],
          ['quà tặng', 'プレゼント', 'ぷれぜんと'],
        ],
        [
          ['来年[らいねん]のお正月[しょうがつ]に母[はは]へプレゼントを買[か]いたいので、アルバイトをしてお金[かね]を貯[た]めています。', 'Nêu mong muốn dùng ので + đang làm ている'],
          ['お母[かあ]さんにお土産[みやげ]を買[か]うため、一生懸命[いっしょうけんめい]バイトで貯金[ちょきん]しています。', 'Tự nhiên giàu tình cảm'],
        ],
        ['プレゼント', '母', 'お金'],
        [
          ['プレゼント', 'ぷれぜんと', 'Quà tặng', 'Quà du lịch đặc sản gọi là お土産 (おみやげ); quà sinh nhật/lễ gọi là プレゼント.'],
          ['お金を貯めます', 'おかねをためます', 'Tích cóp tiền', 'Nhớ từ ghép danh từ 貯金 (ちょきん).'],
        ],
        'Phân biệt giữa お土産 (quà quê/đặc sản du lịch) và プレゼント (quà tặng dịp lễ/sinh nhật).',
      ),
      itemWithDiff(
        7,
        2,
        'Tuần tới lịch trình của tôi hơi bận một chút, tôi vừa phải học thi vừa làm bốn ca làm.',
        'Trao đổi về lịch tuần tới',
        'スケジュールが 〜て、大変です',
        [
          ['lịch trình', 'スケジュール', 'すけじゅーる'],
          ['ca làm', 'シフト', 'しふと'],
        ],
        [
          ['来週[らいしゅう]はテストの勉強[べんきょう]もバイトのシフトも四回[よんかい]あって、スケジュールがとても忙[いそが]しいです。', 'Kể lịch chi tiết dễ hiểu'],
          ['来週[らいしゅう]のスケジュールはちょっと大変[たいへん]です。試験[しけん]もあるし、シフトも四日[よっか]入[はい]っています。', 'Khẩu ngữ cực chuẩn môi trường làm thêm Nhật'],
        ],
        ['スケジュール', 'シフト', '忙しい'],
        [
          ['シフトが入っています', 'しふとがはいっています', 'Có lịch ca làm việc', 'Ở chỗ làm thêm Nhật, ca làm việc gọi là シフト.'],
          ['スケジュール', 'すけじゅーる', 'Lịch trình làm việc', 'Gõ sukejuuru → スケジュール.'],
        ],
        'Khi làm thêm ở Nhật, bạn sẽ xuyên suốt dùng hai từ này: シフト (ca làm) và 時給 (lương theo giờ).',
      ),
      itemWithDiff(
        8,
        2,
        'Cuối tháng này lớp tôi tổ chức tiệc liên hoan chia tay một bạn sắp về nước.',
        'Thông báo tiệc lớp',
        '〜パーティーを します',
        [
          ['tiệc', 'パーティー', 'ぱーてぃー'],
          ['về nước', '国へ帰ります', 'くにへかえります'],
        ],
        [
          ['今月[こんげつ]の終[お]わりに、国[くに]へ帰[かえ]る友達[ともだち]のために、クラスでお別[わか]れパーティーをします。', 'Câu chúc chia tay ấm áp'],
          ['月末[げつまつ]に、帰国[きこく]するクラスメートを送[おく]るパーティーを開[ひら]きます。', 'Nâng cao nhẹ với クラスメート'],
        ],
        ['クラス', 'パーティー', '帰る友達'],
        [
          ['国へ帰る友達', 'くにへかえるともだち', 'Bạn sắp về nước', 'Mệnh đề Vる đứng trước bổ nghĩa danh từ 友達!'],
          ['パーティー', 'ぱーてぃー', 'Bữa tiệc', 'Dùng với します hoặc 開きます.'],
        ],
        'Cách nối bổ ngữ cực hữu ích: [Cụm động từ] + [Danh từ] (VD: 国へ帰る友達 = người bạn sẽ về nước).',
      ),
      itemWithDiff(
        9,
        3,
        'Khi đi tàu điện giờ cao điểm sáng ở Tokyo, bạn đừng nói chuyện điện thoại nhé.',
        'Tìm hiểu văn hóa giao thông Nhật',
        '電車の中で 電話してはいけません',
        [
          ['trong tàu điện', '電車の中', 'でんしゃのなか'],
          ['gọi điện', '電話します', 'でんわします'],
        ],
        [
          ['朝[あさ]の東京[とうきょう]の電車[でんしゃ]の中[なか]では、携帯[けいたい]で電話[でんわ]をしてはいけませんよ。', 'Văn hóa đi tàu ở Nhật'],
          ['混雑[こんざつ]する電車[でんしゃ]の中[なか]で通話[つうわ]するのはマナー違反[いはん]ですから気[き]をつけましょう。', 'Cảnh báo lịch sự với từ マナー'],
        ],
        ['電車の中', '電話', 'いけません'],
        [
          ['電話をしてはいけません', 'でんわをしてはいけません', 'Không được gọi điện', 'Trên tàu Nhật yêu cầu bật chế độ im lặng (マナーモード).'],
          ['朝の電車の中で', 'あさのでんしゃのなかで', 'Không gian trong tàu', 'Chỉ rõ nơi cấm dùng では hoặc で.'],
        ],
        'Chế độ im lặng rung trên điện thoại tiếng Nhật là マナーモード.',
      ),
      itemWithDiff(
        10,
        3,
        'Mặc dù mới sống ở Nhật ba tháng nhưng tôi đã quen với đồ ăn và quy tắc phân loại rác rồi.',
        'Chia sẻ sự thích nghi cuộc sống',
        'もう 〜に 慣れました',
        [
          ['quen với', '慣れます', 'なれます'],
          ['ba tháng', '三か月', 'さんかげつ'],
        ],
        [
          ['日本[にほん]に来[き]てまだ三[さん]か月[げつ]ですが、日本[にほん]の食[た]べ物[もの]やゴミのルールにもう慣[な]れました。', 'Diễn đạt quen thuộc hoàn cảnh mới'],
          ['日本[にほん]の生活[せいかつ]はまだ三[さん]か月[げつ]なのに、料理[りょうり]もゴミ出[だ]しもすっかり慣[な]れました。', 'Tự nhiên giàu cảm xúc'],
        ],
        ['三か月', 'ゴミ', '慣れました'],
        [
          ['〜に慣れました', '〜になれました', 'Đã quen với...', 'Động từ 慣れます (quen) luôn dùng trợ từ に!'],
          ['ゴミのルール', 'ごみのるーる', 'Quy định đổ rác', 'Văn hóa phân loại rác cháy/không cháy/chai nhựa ở Nhật.'],
        ],
        'Nhớ trợ từ cố định: [Việc/môi trường] に 慣れます (quen với cái gì).',
      ),
      itemWithDiff(
        11,
        3,
        'Trước khi ký hợp đồng thuê nhà, hãy đọc kỹ tất cả các trang điều khoản bằng tiếng Nhật nhé.',
        'Lời khuyên cho người mới sang',
        'サインする 前に、よく 読んでください',
        [
          ['ký tên', 'サインします', 'さいんします'],
          ['hợp đồng', '契約', 'けいやく'],
        ],
        [
          ['家[いえ]の契約[けいやく]にサインする前[まえ]に、すべてのページをよく読[よ]んでくださいね。', 'Khuyên đọc kỹ văn bản'],
          ['部屋[へや]を借[か]りてサインをする前[まえ]に、大事[だいじ]なルールをしっかり確認[かくにん]したほうがいいですよ。', 'Lịch sự rõ ràng'],
        ],
        ['サイン', '前に', '読んで'],
        [
          ['サインする', 'さいんする', 'Ký tên xác nhận', 'Gõ Romaji sain → サイン.'],
          ['ページ', 'ぺーじ', 'Trang giấy/tài liệu', 'Cũng viết bằng Katakana chuẩn.'],
        ],
        'Trong giao dịch Nhật ngoài サイン (ký tên) còn hay dùng 印鑑/ハンコ (đóng dấu con triện).',
      ),
      itemWithDiff(
        12,
        3,
        'Nếu tôi cố gắng học tiếng Nhật giỏi lên, năm sau tôi muốn đi du lịch khắp Hokkaido cùng bố mẹ.',
        'Ước mơ du học sinh',
        '〜たら、〜を 旅行したいです',
        [
          ['giỏi lên', '上手になります', 'じょうずになります'],
          ['khắp nơi', 'いろいろな所', 'いろいろなところ'],
        ],
        [
          ['日本語[にほんご]がもっと上手[じょうず]になったら、来年[らいねん]両親[りょうしん]と北海道[ほっかいどう]のいろいろな所[ところ]を旅行[りょこう]したいです。', 'Tổng hợp になったら + たい'],
          ['もっと日本語[にほんご]が話[はな]せるようになったら、父[ちち]と母[はは]を北海道[ほっかいどう]へ案内[あんない]したいです。', 'Đầy cảm hứng'],
        ],
        ['上手になったら', '両親', '旅行したい'],
        [
          ['上手になったら', 'じょうずになったら', 'Nếu trở nên giỏi hơn', 'なA + に + なります chia thể たら → なったら.'],
          ['旅行したいです', 'りょこうしたいです', 'Muốn đi du lịch', 'Các vùng hay địa điểm đi qua trong du lịch dùng trợ từ を.'],
        ],
        'Hoàn thiện lộ trình N5 bằng ước mơ cụ thể: Vて → たら → たいです.',
      ),
    ],
  },
];
