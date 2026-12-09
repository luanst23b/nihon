import type { GrammarSeedItem } from './types';

interface ExamplePair {
  jp: string;
  vi: string;
}

interface DeepTopicTemplate {
  /** Match exact lesson order(s) or undefined for any lesson */
  lessons?: number[];
  /** RegExp matched against `${g.pattern} ${g.meaningVi}` */
  match: RegExp;
  essence: string;
  formulaSteps: string[];
  /** Concrete mistake vs correction pairs */
  pitfalls: string[];
  /** Optional extra note about sentence structure for example dissection */
  patternHint?: string;
}

const DEEP_TOPICS: DeepTopicTemplate[] = [
  // ======================== BÀI 1 ========================
  {
    lessons: [1],
    match: /N1 は N2 ですか/,
    essence:
      'Tiếng Nhật không đảo ngữ như tiếng Anh để đặt câu hỏi. Bạn chỉ cần giữ nguyên câu trần thuật và gắn thêm chữ か (ka) ở cuối câu — bản thân chữ か đã thay cho dấu chấm hỏi (?) trong tiếng Nhật.',
    formulaSteps: [
      'Bước 1: Giữ nguyên trật tự câu khẳng định [N1 は N2 です].',
      'Bước 2: Thêm trợ từ nghi vấn か vào cuối câu và lên giọng nhẹ ở âm cuối.',
      'Bước 3: Trả lời xác nhận bắt đầu bằng はい (Vâng/Đúng) hoặc いいえ (Không).',
    ],
    pitfalls: [
      '❌ Sai: Bạn có phải bác sĩ? → 医者ですか わたしは？ (Đảo ngữ như tiếng Việt/Anh)',
      '✅ Đúng: あなたは 医者ですか。(Luôn đưa động từ / です + か về cuối câu)',
      '💡 Lưu ý giao tiếp: Trong tiếng Nhật thực tế, hạn chế gọi đối phương là あなた nếu đã biết tên — hãy gọi [Tên] + さん (ví dụ: ミラーさんは 会社員ですか).',
    ],
  },
  {
    lessons: [1],
    match: /N1 は N2 です/,
    essence:
      'Đây là câu khẳng định & phủ định cơ bản nhất trong tiếng Nhật, tương đương cấu trúc "A là B / A không phải là B". Chữ は viết là ha nhưng khi làm trợ từ luôn đọc là "wa" — nhiệm vụ của nó không phải dịch là "thì/là" mà là đánh dấu CHỦ ĐỀ bạn đang muốn nói tới, còn chữ です (lịch sự) ở cuối câu mới đóng vai trò khẳng định "là...".',
    formulaSteps: [
      'Bước 1: Đặt chủ đề câu (tên riêng, tôi わたし, người đó あの人) rồi gắn trợ từ は (đọc là wa).',
      'Bước 2: Đặt danh từ thông tin (nghề nghiệp, quốc tịch, tên) ở phía sau.',
      'Bước 3: Chốt cuối câu bằng です (là) hoặc じゃありません / ではありません (không phải là).',
    ],
    pitfalls: [
      '❌ Sai: わたし わ エンジニア です。(Viết nhầm trợ từ は thành わ)',
      '✅ Đúng: わたしは エンジニア です。(Viết là は, đọc là wa)',
      '💡 Phân biệt: じゃありません dùng phổ biến trong hội thoại lịch sự hàng ngày; ではありません trang trọng hơn (văn viết, phát biểu).',
    ],
  },
  {
    lessons: [1],
    match: /N1 も N2 です/,
    essence:
      'Trợ từ も có nghĩa là "cũng", dùng để tránh lặp lại thông tin giống câu trước. Khi dùng も, nó sẽ THAY THẾ hoàn toàn trợ từ は (tuyệt đối không viết chung là はも). Còn trợ từ の nối 2 danh từ: trong [N1 の N2], N1 luôn là phạm vi lớn hơn / chủ sở hữu bổ nghĩa cho danh từ chính N2 đứng sau (ngược với trật tự tiếng Việt).',
    formulaSteps: [
      'Bước 1 (も): Thay thẳng は bằng も khi chủ thể mới có cùng đặc điểm với chủ thể trước: [N1] も [N2] です.',
      'Bước 2 (の): Xác định danh từ CHÍNH (N2) đặt ở cuối, danh từ BỔ NGHĨA (công ty, trường, chủ sở hữu - N1) đặt trước の.',
      'Bước 3 (Ghép): Ví dụ "Nhân viên công ty IMC" → Công ty IMC (N1) + の + Nhân viên (N2).',
    ],
    pitfalls: [
      '❌ Sai: わたしはも 学生です。(Dùng thừa cả は và も)',
      '✅ Đúng: わたしも 学生です。(も thay thế hoàn toàn vị trí của は)',
      '❌ Sai: 社員 の IMC (Dịch ngược theo thứ tự tiếng Việt "nhân viên của IMC")',
      '✅ Đúng: IMC の 社員 (Trong tiếng Nhật, cái chính luôn đứng SAU chữ の)',
    ],
  },
  {
    lessons: [1],
    match: /だれ|どなた|歳|何歳|おいくつ/,
    essence:
      'Trong tiếng Nhật, mức độ lịch sự thể hiện trực tiếp qua lựa chọn từ để hỏi: だれ / 何歳 dùng với bạn bè hoặc ngang hàng; どなた / おいくつ dùng khi hỏi khách hàng, cấp trên, người lớn tuổi. Ngoài ra khi hỏi tên/tuổi, câu hỏi chỉ cần đặt từ để hỏi đúng vào vị trí của danh từ câu trả lời.',
    formulaSteps: [
      'Bước 1 (Hỏi người): [Chủ thể] は だれですか (bình thường) / どなたですか (kính trọng).',
      'Bước 2 (Hỏi tuổi): [Số đếm] + 歳（さい）+ です. Nhớ các âm biến âm: 1歳 (いっさい), 8歳 (はっさい), 10歳 (じゅっさい), 20歳 (はたち).',
      'Bước 3 (Hỏi tuổi lịch sự): 何歳ですか (thông thường) → おいくつですか (lịch sự cao).',
    ],
    pitfalls: [
      '❌ Sai: ミラーさんは にじゅうさい です。(Đọc máy móc 20 tuổi)',
      '✅ Đúng: ミラーさんは はたち です。(20 tuổi đọc đặc biệt là はたち)',
      '💡 Mẹo nhớ: Chữ いっさい (1 tuổi), はっさい (8 tuổi), じゅっさい (10 tuổi) đều có âm ngắt っ trước さい.',
    ],
  },

  // ======================== BÀI 2 ========================
  {
    lessons: [2],
    match: /これ|それ|あれ|この|その|あの|どれ|どの/,
    essence:
      'Bộ ba chỉ định こ-そ-あ chia theo khoảng cách không gian giữa Người nói và Người nghe: こ (gần người nói), そ (gần người nghe), あ (xa cả hai). Cặp これ/それ/あれ là ĐẠI TỪ (đứng một mình được ngay trước は), còn cặp この/その/あの bắt buộc phải có DANH TỪ đi ngay sau nó.',
    formulaSteps: [
      'Bước 1: Chọn hệ gần-vừa-xa: こ (tay mình) / そ (tay bạn) / あ (đằng kia) / ど (cái nào?).',
      'Bước 2: Không kèm danh từ → dùng これ / それ / あれ / どれ (Ví dụ: これは 辞書です).',
      'Bước 3: Có kèm danh từ → dùng この / その / あの / どの + [Danh từ] (Ví dụ: この 辞書は わたしのです).',
    ],
    pitfalls: [
      '❌ Sai: このは 本です。(Thiếu danh từ sau この)',
      '✅ Đúng: これは 本です。hoặc この 本は わたしのです。',
      '❌ Sai: あの本は どれですか。(Dùng どれ để hỏi trước một loại chung có danh từ)',
      '✅ Đúng: あなたのかばんは どれですか。(どれ đứng độc lập) / どの かばんですか。(どの + N)',
    ],
  },
  {
    lessons: [2],
    match: /そうです|そうじゃありません|N1 の N2/,
    essence:
      'Khi xác nhận lại một câu danh từ ("Đây có phải quyển từ điển không?"), thay vì lặp lại cả danh từ dài, người Nhật dùng đại từ そう (như vậy). Còn mẫu [N1 の N2] ở Bài 2 mở rộng thêm nghĩa "nội dung về N1" (sách về tiếng Nhật) và "quyền sở hữu" (đứng cuối câu được phép lược N2 thành わたしのです — cái của tôi).',
    formulaSteps: [
      'Bước 1 (Xác nhận): Đúng → はい、そうです。 Sai → いいえ、そうじゃありません / ちがいます。',
      'Bước 2 (Nội dung sách/báo/CD): [Chủ đề N1] + の + [Sách/Tạp chí N2] → 日本語の 本 (sách tiếng Nhật).',
      'Bước 3 (Sở hữu lược danh từ): これは [わたしの] です (Đây là cái của tôi).',
    ],
    pitfalls: [
      '❌ Sai: いいえ、ちがいます です。(Thêm thừa です sau ちがいます)',
      '✅ Đúng: いいえ、ちがいます。(ちがいます đã tự là động từ chia lịch sự ます rồi, không kèm です)',
      '💡 Lưu ý: Không nói そうですか？ để hỏi "Đúng không?", câu đó nghĩa là "Ồ, vậy à?" (xuống giọng).',
    ],
  },

  // ======================== BÀI 3 ========================
  {
    lessons: [3],
    match: /ここ|そこ|あそこ|どこ|どちら|こちら|そちら|こちら|いくら|N1 は N2/,
    essence:
      'Hệ chỉ nơi chốn ここ/そこ/あそこ hoạt động cùng nguyên tắc こ-そ-あ của Bài 2. Đặc biệt, nhóm こちら/そちら/あちら/どちら vừa chỉ hướng lịch sự ("phía này/đó"), vừa dùng để hỏi tên CÔNG TY, TRƯỜNG HỌC hoặc QUỐC GIA một cách sang trọng hơn hẳn どこ.',
    formulaSteps: [
      'Bước 1 (Địa điểm): ここ (chỗ tôi) / そこ (chỗ bạn) / あそこ (chỗ kia) + は + [Nơi chốn] + です.',
      'Bước 2 (Hỏi chỗ lịch sự & hỏi công ty/nước): [Tổ chức/Người] + は + どちら + ですか.',
      'Bước 3 (Hỏi giá & xuất xứ): [Đồ vật] + は + いくらですか | [Vật] + は + [Nước/Hãng] + の + [Loại vật] + です.',
    ],
    pitfalls: [
      '❌ Sai: あなたの 国は だれ ですか。(Nhầm từ để hỏi)',
      '✅ Đúng: お国は どちら ですか。(Hỏi quê hương/đất nước lịch sự luôn dùng どちら)',
      '❌ Sai: この靴は 日本のです の 靴です。(Lặp danh từ dư thừa)',
      '✅ Đúng: これは 日本の 靴です。(Xuất xứ 日本 đứng trước の + 靴)',
    ],
  },

  // ======================== BÀI 4 ========================
  {
    lessons: [4],
    match: /Vます|Vません|Vました|Vませんでした/,
    essence:
      'Trong tiếng Nhật, động từ đứng ở CUỐI CÂU và mang toàn bộ thông tin về THÌ (hiện tại/tương lai hay quá khứ) và THỂ (khẳng định hay phủ định). Một điểm rất dễ với người mới: "hiện tại" và "tương lai/thói quen" dùng chung một dạng Vます — ngữ cảnh thời gian (hôm nay, ngày mai, mỗi ngày) sẽ quyết định nghĩa.',
    formulaSteps: [
      'Bước 1 (Hiện tại / Tương lai / Thói quen): Gốc + ます (khẳng định) / Gốc + ません (phủ định).',
      'Bước 2 (Quá khứ - đã xong): Gốc + ました (đã làm) / Gốc + ませんでした (đã không làm).',
      'Bước 3 (Đặt câu hỏi quá khứ): Thêm か vào cuối → Vましたか (Đã làm chưa?).',
    ],
    pitfalls: [
      '❌ Sai: きのう 勉強します。(Dùng thì hiện tại với trạng từ quá khứ "hôm qua")',
      '✅ Đúng: きのう 勉強しました。(Hôm qua → bắt buộc dùng Vました)',
      '💡 Phân biệt nhanh: ません (không làm) khác hoàn toàn ませんでした (đã không làm).',
    ],
  },
  {
    lessons: [4],
    match: /\[Mốc thời gian\] に|N1 から N2 まで|今 ～時|N1 と N2|～ね/,
    essence:
      'Trợ từ に gắn vào MỐC THỜI GIAN CỤ THỂ có con số hoặc tên thứ (6 giờ, thứ Hai, ngày 15) để đánh dấu thời điểm xảy ra hành động — nhưng những từ thời gian TƯƠNG ĐỐI (hôm nay, ngày mai, mỗi ngày) lại KHÔNG dùng に. Còn から (từ điểm bắt đầu) và まで (đến điểm kết thúc) đóng khung khoảng thời gian hoặc quãng đường.',
    formulaSteps: [
      'Bước 1 (Thời điểm có số): [Số giờ / Thứ / Ngày tháng] + に + Vます (Ví dụ: 6時に 起きます).',
      'Bước 2 (Thời gian tương đối - BỎ に): 毎日・あした・きのう・今 + Vます.',
      'Bước 3 (Khoảng thời gian): [Mốc đầu] + から + [Mốc cuối] + まで + です / Vます.',
      'Bước 4 (Nối 2 danh từ & đuôi ね): N1 と N2 (chỉ nối DANH TỪ, không nối 2 câu); đuôi ね để tìm sự đồng cảm.',
    ],
    pitfalls: [
      '❌ Sai: あしたに 東京へ 行きます。(Gắn nhầm に sau "ngày mai")',
      '✅ Đúng: あした 東京へ 行きます。(Không dùng に sau きょう / あした / きのう / 毎日 / いつ)',
      '❌ Sai: わたしは 6時に 起きます と ご飯を 食べます。(Dùng と nối 2 câu/động từ)',
      '✅ Đúng: Trợ từ と chỉ nối DANH TỪ với DANH TỪ (ví dụ: 土曜日と 日曜日).',
    ],
  },

  // ======================== BÀI 5 ========================
  {
    lessons: [5],
    match: /行きます|来ます|帰ります|\[Phương tiện\] で|\[Người\] と|いつ|歩いて|何で/,
    essence:
      'Nhóm động từ di chuyển luôn gắn chặt với đích đến bằng trợ từ へ (viết là he nhưng đọc là "e" khi làm trợ từ) — biểu thị hướng tiến tới. Phương tiện di chuyển dùng で ("bằng cái gì"), trừ trường hợp đi bộ là 歩いて (KHÔNG dùng で). Đi cùng ai dùng と.',
    formulaSteps: [
      'Bước 1 (Hướng di chuyển): [Địa điểm] + へ (đọc e) + 行きます / 来ます / 帰ります.',
      'Bước 2 (Phương tiện): [Xe buýt / Tàu điện / Máy bay] + で + 行きます. Hỏi bằng 何（なん）で.',
      'Bước 3 (Người đồng hành & Thời gian): [Tên người] + と + 行きます. Hỏi thời điểm dùng いつ (KHÔNG thêm に).',
    ],
    pitfalls: [
      '❌ Sai: 歩いてで 学校へ 行きます。(Thêm thừa で sau "đi bộ")',
      '✅ Đúng: 歩いて 学校へ 行きます。(歩いて tự nó đã là phó từ chỉ cách thức đi bộ)',
      '❌ Sai: いつに 日本へ 来ましたか。(Thêm nhầm に sau いつ)',
      '✅ Đúng: いつ 日本へ 来ましたか。(Từ hỏi いつ không bao giờ đi với に)',
    ],
  },

  // ======================== BÀI 6 ========================
  {
    lessons: [6],
    match: /N を Vます|\[Địa điểm\] で Vます|Vませんか|Vましょう|何を|なんですか/,
    essence:
      'Trợ từ を (đọc là "o") đánh dấu đối tượng chịu tác động trực tiếp của hành động (ăn CƠM, uống NƯỚC). Trợ từ で gắn sau địa điểm để chỉ NƠI DIỄN RA HÀNH ĐỘNG (mua ở siêu thị, học ở thư viện) — đừng nhầm với へ (hướng đi tới) hay に (nơi tồn tại ở Bài 10). Còn Vませんか là lời rủ rê tinh tế tôn trọng ý kiến người nghe, trong khi Vましょう là đề xuất cùng làm.',
    formulaSteps: [
      'Bước 1 (Tân ngữ + Hành động): [Danh từ] + を + [Ngoại động từ].',
      'Bước 2 (Nơi thực hiện hành động): [Địa điểm] + で + [Động từ hành động].',
      'Bước 3 (Rủ rê lịch sự): Bỏ ます thêm ませんか (Cùng ~ không?) / thêm ましょう (Cùng ~ nhé!).',
      'Bước 4 (Hỏi cái gì): 何 + を đọc là なにを; còn đứng trước ですか/từ số đọc là なん (何ですか).',
    ],
    pitfalls: [
      '❌ Sai: レストランに 昼ごはんを 食べます。(Nhầm に với で tại nơi diễn ra hành động)',
      '✅ Đúng: レストランで 昼ごはんを 食べます。(Hành động xảy ra tại đâu → dùng で)',
      '❌ Sai: なんを 飲みますか。(Đọc nhầm なに thành なん trước を)',
      '✅ Đúng: なにを 飲みますか。(Trước trợ từ を luôn đọc là なに)',
    ],
  },

  // ======================== BÀI 7 ========================
  {
    lessons: [7],
    match: /\[Công cụ|あげます|もらいます|もう Vましたか|は \[Ngôn ngữ\] で|から もらいます/,
    essence:
      'Bài 7 mở rộng trợ từ で sang nghĩa CÔNG CỤ và NGÔN NGỮ ("ăn bằng đũa", "viết bằng tiếng Nhật"). Đồng thời xuất hiện cặp cho-nhận cơ bản: あげます (mình hoặc A TẶNG cho B) và もらいます (mình hoặc A NHẬN từ B). Điểm mấu chốt là xác định ĐÚNG ai làm chủ ngữ (は) và ai nhận/cho (に / から).',
    formulaSteps: [
      'Bước 1 (Công cụ / Ngôn ngữ): [Đũa / Tiếng Nhật] + で + Vます. Hỏi tên gọi: 「X」は 日本語で 何ですか.',
      'Bước 2 (Cho ai): [Người cho] は + [Người nhận] に + [Vật] を + あげます.',
      'Bước 3 (Nhận từ ai): [Người nhận] は + [Người cho / Công ty] に (hoặc から) + [Vật] を + もらいます.',
      'Bước 4 (Hỏi đã xong chưa): もう Vましたか → Rồi: はい、もう Vました / Chưa: いいえ、まだです.',
    ],
    pitfalls: [
      '❌ Sai: いいえ、まだ 食べません。(Trả lời phủ định sai khi người ta hỏi もう～ましたか)',
      '✅ Đúng: いいえ、まだです。(Trả lời chuẩn và tự nhiên nhất cho "Chưa" là まだです)',
      '❌ Sai: わたしは ミラーさんに あげます khi muốn nói "Anh Miller tặng tôi" (Ngược hướng cho-nhận)',
      '✅ Đúng: わたしは ミラーさんに もらいます。(Nếu bản thân là người nhận → chủ ngữ わたし + もらいます)',
    ],
  },

  // ======================== BÀI 8 ========================
  {
    lessons: [8],
    match: /A-い|A-な|とても|あまり|S1 が、S2|どうですか/,
    essence:
      'Tiếng Nhật chia tính từ làm 2 nhóm hoàn toàn khác nhau về cách nối đuôi: Tính từ đuôi い (tận cùng là い, trừ ngoại lệ きれい・きらい・ゆうめい là đuôi な!) và Tính từ đuôi な. Tính từ い tự biến đổi đuôi い → くないです khi phủ định và giữ nguyên い khi đứng trước danh từ; còn Tính từ な dùng じゃありません khi phủ định và BẮT BUỘC thêm chữ な khi đứng trước danh từ.',
    formulaSteps: [
      'Bước 1 (Phủ định hiện tại): A-い → bỏ い + くないです (riêng いい → よくないです); A-な → + じゃありません.',
      'Bước 2 (Bổ nghĩa danh từ): [A-い] + [N] (không thêm gì)  |  [A-な] + な + [N].',
      'Bước 3 (Phó từ mức độ): とても (rất + khẳng định)  |  あまり (không...lắm + BẮT BUỘC đi với phủ định).',
      'Bước 4 (Hai vế đối lập): [Vế 1] + が、[Vế 2] ("Nhưng mà..."). Hỏi cảm nhận: [N] は どうですか.',
    ],
    pitfalls: [
      '❌ Sai: ここは とても 静かだ 町です hoặc 静か 町です。(Quên な sau tính từ な)',
      '✅ Đúng: ここは とても 静かな 町です。(Tính từ な đứng trước danh từ phải có な)',
      '❌ Sai: きれいくないです。(Chia nhầm きれい là tính từ đuôi い)',
      '✅ Đúng: きれいじゃありません。(きれい, ゆうめい, きらい đều là tính từ đuôi な)',
      '❌ Sai: 日本語は あまり むずかしいです。(Dùng あまり với câu khẳng định)',
      '✅ Đúng: 日本語は あまり むずかしくないです。(あまり luôn khóa cặp với phủ định)',
    ],
  },

  // ======================== BÀI 9 ========================
  {
    lessons: [9],
    match: /好きです|上手です|わかります|あります|よく|だいたい|少し|ぜんぜん|から、|どうして|どんな N が/,
    essence:
      'Khi nói về SỞ THÍCH (好き), NĂNG LỰC (上手/下手), NHẬN THỨC (わかります) hay SỞ HỮU (あります), đối tượng không đi với を mà BẮT BUỘC đi với trợ từ が! Vì bản chất trong tư duy Nhật, những từ này diễn tả trạng thái/tính chất phát sinh từ chính đối tượng đó. Phần thứ hai của Bài 9 đưa vào cấu trúc nối nguyên nhân [Lý do] から、[Kết quả].',
    formulaSteps: [
      'Bước 1 (Trợ từ が): [Chủ thể] は + [Đối tượng] + が + 好きです / 嫌いです / 上手です / わかります / あります.',
      'Bước 2 (Mức độ): よく (rõ/nhiều) / だいたい (đại khái) / 少し (một chút) → Khẳng định | あまり / ぜんぜん → Phủ định.',
      'Bước 3 (Nguyên nhân): [Mệnh đề nguyên nhân] + から、[Kết quả].',
      'Bước 4 (Hỏi tại sao): どうしてですか → Trả lời: ～からです.',
    ],
    pitfalls: [
      '❌ Sai: わたしは 音楽を 好きです / 英語を わかります。(Dùng nhầm を trước tính từ/năng lực)',
      '✅ Đúng: わたしは 音楽が 好きです / 英語が わかります。(Luôn dùng が)',
      '❌ Sai: ぜんぜん わかります。(Dùng ぜんぜん với khẳng định)',
      '✅ Đúng: ぜんぜん わかりません。(ぜんぜん = hoàn toàn không → đi với phủ định)',
    ],
  },

  // ======================== BÀI 10 ========================
  {
    lessons: [10],
    match: /あります|います|や N2|位置|だれも|なにも/,
    essence:
      'Tiếng Nhật phân biệt cực kỳ rạch ròi 2 động từ "có/ở": あります cho VẬT VÔ TRI (bàn, ghế, tiền, nhà cửa, cây cối) và います cho NGƯỜI / ĐỘNG VẬT tự di chuyển được. Vị trí của trợ từ に và は/が đổi chỗ tùy bạn muốn nhấn mạnh "Ở đâu có cái gì" hay "Cái đó đang ở đâu".',
    formulaSteps: [
      'Bước 1 ("Ở [nơi] có [gì]"): [Địa điểm] に + [Vật/Người] が + あります / います.',
      'Bước 2 ("[Cái gì] ở [đâu]"): [Vật/Người] は + [Địa điểm] に + あります / います.',
      'Bước 3 (Vị trí chi tiết): [Vật mốc] の [上・下・前・後ろ・中・隣・近く・間] に + [N2] が + あります / います.',
      'Bước 4 (Liệt kê không hết & phủ định hoàn toàn): N1 や N2 (など)  |  だれも いません / なにも ありません.',
    ],
    pitfalls: [
      '❌ Sai: 部屋に 猫が あります。(Dùng あります cho động vật)',
      '✅ Đúng: 部屋に 猫が います。(Động vật & con người dùng います)',
      '❌ Sai: テーブルの 下は 傘が あります。(Nhầm は thay cho に sau từ vị trí)',
      '✅ Đúng: テーブルの 下に 傘が あります。(Chỉ vị trí tồn tại luôn gắn に)',
    ],
  },

  // ======================== BÀI 11 ========================
  {
    lessons: [11],
    match: /Lượng từ|Số lần|かかります|Đếm người|Khoảng thời gian|だけ/,
    essence:
      'Trong tiếng Nhật, số lượng (lượng từ) đặt trực tiếp TRƯỚC ĐỘNG TỪ và KHÔNG CẦN trợ từ nào chen giữa lượng từ và động từ! Ví dụ: りんごを 3つ 買います ("táo thì mua 3 quả"). Đặc biệt phân biệt khoảng thời gian (3 tiếng → KHÔNG dùng に) với mốc thời điểm (lúc 3 giờ → CÓ に).',
    formulaSteps: [
      'Bước 1 (Số lượng vật): [Danh từ] を + [Số đếm + đơn vị] + Vます (không thêm に/で/の sau lượng từ).',
      'Bước 2 (Tần suất): [Khoảng thời gian: 1週間 / 1か月] に + [Số lần] 回 + Vます (CÓ に sau chu kỳ!).',
      'Bước 3 (Tiêu tốn): [Khoảng thời gian / Số tiền] + (が) + かかります.',
      'Bước 4 (Giới hạn chỉ): [Danh từ / Lượng từ] + だけ + Khẳng định (khác しか đi với phủ định ở N4).',
    ],
    pitfalls: [
      '❌ Sai: わたしは 1時間 に 日本語を 勉強します。(Thêm nhầm に sau khoảng thời gian kéo dài)',
      '✅ Đúng: わたしは 1時間 日本語を 勉強します。(Khoảng thời gian liên tục KHÔNG dùng に)',
      '❌ Sai: 3人の 友達が います khi muốn nói số lượng tự nhiên.',
      '✅ Đúng: 友達が 3人 います。(Đặt lượng từ đứng ngay trước động từ không cần の)',
    ],
  },

  // ======================== BÀI 12 ========================
  {
    lessons: [12],
    match: /Quá khứ danh từ|N1 は N2 より|一番|phủ định quá khứ|どれ \/ だれ/,
    essence:
      'Bài 12 hoàn tất bảng chia quá khứ cho Danh từ & Tính từ (rất hay nhầm đuôi かったです của Tính từ い!) và giới thiệu 3 cấu trúc so sánh chuẩn: so sánh hơn (より), so sánh lựa chọn 2 đối tượng (A と B と どちらが...), và so sánh nhất từ 3 đối tượng trở lên (～の中で ～が 一番...).',
    formulaSteps: [
      'Bước 1 (Quá khứ A-い): Bỏ い + かったです (đã...)  |  Bỏ い + くなかったです (đã không...). Riêng いい → よかったです / よくなかったです.',
      'Bước 2 (Quá khứ N / A-な): + でした (đã là)  |  + じゃありませんでした (đã không là).',
      'Bước 3 (So sánh hơn): N1 は N2 より [Tính từ] です (N1 hơn N2). Chọn 1 trong 2: A と B と どちらが Aですか → A のほうが Aです.',
      'Bước 4 (So sánh nhất): [Phạm vi] の中で [N / Từ để hỏi] が 一番 [Tính từ] です.',
    ],
    pitfalls: [
      '❌ Sai: きのう 暑いです / 暑かったです (hoặc 暑いで した — sai ghép đuôi)',
      '✅ Đúng: きのう 暑かったです。(Tính từ い bỏ い thành かったです, KHÔNG dùng でした!)',
      '❌ Sai: いい → いいかったです。(Quên biến âm đặc biệt của いい)',
      '✅ Đúng: いい → よかったです / よくなかったです.',
      '❌ Sai: 東京と大阪と どれが 暑いですか。(Dùng どれ để chọn giữa 2 lựa chọn)',
      '✅ Đúng: 東京と大阪と どちらが 暑いですか。(2 vật/nơi luôn hỏi bằng どちら)',
    ],
  },

  // ======================== BÀI 13 ========================
  {
    lessons: [13],
    match: /ほしい|たいです|へ.*に 行きます|どこか|なにか/,
    essence:
      'Mong muốn trong tiếng Nhật chia rõ 2 mẫu: muốn ĐỒ VẬT dùng [N が ほしいです], muốn LÀM HÀNH ĐỘNG dùng [V bỏ ます + たいです]. Lưu ý cực quan trọng: cả ほしい và Vたい chỉ dùng để nói về mong muốn của BẢN THÂN (hoặc hỏi đối phương trong câu hỏi), không dùng khẳng định cho người thứ 3 ở ngôi kể thông thường.',
    formulaSteps: [
      'Bước 1 (Muốn đồ vật): [Danh từ] + が + ほしいです (Phủ định: ほしくないです).',
      'Bước 2 (Muốn làm hành động): [V bỏ ます] + たいです (Chia giống tính từ đuôi い: たくない / たかった).',
      'Bước 3 (Mục đích di chuyển): [Địa điểm] へ + [V bỏ ます / Danh động từ] + に + 行きます / 来ます / 帰ります.',
      'Bước 4 (Bất định): どこか (nơi nào đó) / なにか (cái gì đó) — không kèm trợ từ へ hay を trong văn nói ngắn.',
    ],
    pitfalls: [
      '❌ Sai: わたしは 車が 買いたいです vs 車を 買いたいです? → Cả を và が đều đúng với Vたい, nhưng với ほしい thì BẮT BUỘC dùng が!',
      '✅ Đúng: 新しい 車が ほしいです。(Trước ほしい chỉ dùng が, tuyệt đối không dùng を)',
      '❌ Sai: デパートへ 買う に 行きます。(Quên bỏ ます + る trước に)',
      '✅ Đúng: デパートへ 買い に 行きます。(Phải lấy gốc V bỏ ます + に)',
    ],
  },

  // ======================== BÀI 14 ========================
  {
    lessons: [14],
    match: /thể て|Vて ください|Vて います|Vましょうか|すみませんが/,
    essence:
      'Thể て (Te-form) là chìa khóa vàng mở ra 70% ngữ pháp N5–N4! Nhóm 1 chia theo âm cuối trước ます (bài hát chia thể て), Nhóm 2 chỉ việc bỏ ます thêm て, Nhóm 3 します→して・来ます→きて. Chỉ có 1 ngoại lệ huyền thoại duy nhất ở Nhóm 1: 行きます → 行って (không phải 行いて).',
    formulaSteps: [
      'Bước 1 (Nhóm 1 theo âm trước ます): い・ち・り → って | み・び・に → んで | き → いて (ngoại lệ 行きます→行って) | ぎ → いで | し → して.',
      'Bước 2 (Nhóm 2 & 3): Nhóm 2 bỏ ます + て (食べます→食べて, みます→みて) | します→して, 来ます→きて.',
      'Bước 3 (Ghép mẫu): Vて + ください (Xin hãy làm...) | Vて + います (Đang diễn ra ngay lúc này).',
      'Bước 4 (Đề nghị giúp): [V bỏ ます] + ましょうか ("Để tôi làm giúp bạn nhé?").',
    ],
    pitfalls: [
      '❌ Sai: 行きます → 行いて ください。(Quên ngoại lệ của động từ đi 行きます)',
      '✅ Đúng: 行きます → 行って ください。(Ngoại lệ duy nhất đuôi き nhưng thành って)',
      '❌ Sai: 飲みます → 飲いて / 飲みて。(Nhầm quy tắc Nhóm 1 với Nhóm 2)',
      '✅ Đúng: 飲みます → 飲んで (Âm み luôn biến âm thành んで)',
    ],
  },

  // ======================== BÀI 15 ========================
  {
    lessons: [15],
    match: /もいいですか|はいけません|Trạng thái|住みます|働きます|知りません|Cấm đoán/,
    essence:
      'Bài 15 giúp bạn sử dụng thể て để XIN PHÉP (Vてもいいですか) và CẤM ĐOÁN (Vてはいけません), đồng thời mở rộng nghĩa thứ hai của [Vて います]: diễn tả TRẠNG THÁI KÉO DÀI (đang sống ở đâu, đã kết hôn, có việc làm). Đặc biệt cẩn thận động từ "biết": 知っています khẳng định lại đi với phủ định là 知りません (KHÔNG nói 知っていません).',
    formulaSteps: [
      'Bước 1 (Xin phép & Cấm): Vて + も いいですか (Được không?)  |  Vて + は いけません (Không được phép).',
      'Bước 2 (Từ chối lịch sự): Thay vì nói thẳng いけません với khách/cấp trên, hãy dùng すみません、ちょっと…',
      'Bước 3 (Trạng thái lâu dài): [Nơi] に 住んでいます (đang sống), 結婚しています (đã kết hôn), 持っています (có/mang theo).',
      'Bước 4 (Cặp 知る): Biết → 知っています  ↔  Không biết → 知りません.',
    ],
    pitfalls: [
      '❌ Sai: いいえ、知っていません。(Dịch máy móc phủ định của 知っています)',
      '✅ Đúng: いいえ、知りません。(Quy tắc bất biến trong tiếng Nhật: phủ định "không biết" luôn là 知りません)',
      '❌ Sai: 先生、ここに 座っては いけません。(Dùng mẫu cấm đoán cứng nhắc với cấp trên/giáo viên)',
      '✅ Đúng: Đây là mẫu quy định/nội quy hoặc người trên nhắc người dưới; với khách dùng khéo ～ないでください / ～ご遠慮ください.',
    ],
  },

  // ======================== BÀI 16 ========================
  {
    lessons: [16],
    match: /V1て、V2|A-い \(くて\)|A-な \(で\)|N1 は N2 が|どうやって|nối các tính từ/,
    essence:
      'Chữ て/で không chỉ nối các hành động nối tiếp theo trình tự thời gian (Làm V1 rồi làm V2 rồi V3), mà còn là cầu nối cho Tính từ và Danh từ trong một câu ("vừa trẻ vừa thông minh"). Một điểm mới nữa là mẫu [N1 は N2 が Aです] để tả ĐẶC ĐIỂM BỘ PHẬN (Hà Nội thì đồ ăn ngon, bạn An thì tóc dài).',
    formulaSteps: [
      'Bước 1 (Nối hành động): V1て、V2て、V3ます (liệt kê theo thứ tự). Nhấn mạnh làm xong hẳn V1 mới V2: V1てから、V2.',
      'Bước 2 (Nối tính từ/danh từ): A-い bỏ い + くて (riêng いい → よくて)  |  A-な / N + で.',
      'Bước 3 (Tả bộ phận): [Chủ thể N1] は + [Bộ phận/Thuộc tính N2] が + [Tính từ] です.',
      'Bước 4 (Hỏi cách thức): どうやって + Vますか (Làm bằng cách nào? / Đi tới đó bằng cách nào?).',
    ],
    pitfalls: [
      '❌ Sai: 田中さんは 親切くて、ハンサムです。(Chia nhầm tính từ な sang くて)',
      '✅ Đúng: 田中さんは 親切で、ハンサムです。(Tính từ な và Danh từ nối bằng で)',
      '❌ Sai: 部屋は 広くて、暗いですが... (Nối 2 tính từ trái nghĩa tích cực + tiêu cực bằng くて)',
      '✅ Đúng: Nối 2 ý trái chiều phải dùng が (ví dụ: 部屋は 広いですが、ちょっと 暗いです).',
    ],
  },

  // ======================== BÀI 17 ========================
  {
    lessons: [17],
    match: /thể ない|ないでください|なければなりません|なくてもいいです|Nhấn mạnh chủ đề|まで vs/,
    essence:
      'Thể ない (Nai-form — phủ định ngắn) là nền tảng của "xin đừng" (Vないでください), "bắt buộc phải" (Vなければなりません), và "không cần làm cũng được" (Vなくてもいいです). Hãy nhớ rõ bảng chuyển Nhóm 1 từ âm い → âm あ (riêng đuôi い → わ, ví dụ 買います→買わない, và あります→ない!).',
    formulaSteps: [
      'Bước 1 (Chia thể ない): Nhóm 1 âm cột い → cột あ + ない (い→わ: 吸います→吸わない; ngoại lệ あります→ない). Nhóm 2 bỏ ます + ない. Nhóm 3: します→しない, 来ます→こない.',
      'Bước 2 (Xin đừng): Vない + で ください.',
      'Bước 3 (Phải làm): [Vない bỏ い] + ければなりません.',
      'Bước 4 (Không cần làm): [Vない bỏ い] + くてもいいです.',
      'Bước 5 (Thời hạn): まで (làm liên tục đến lúc đó)  ≠  までに (hạn chót phải nộp/xong trước lúc đó).',
    ],
    pitfalls: [
      '❌ Sai: 買います → 買あない (Quên đổi い thành わ khi chuyển sang cột あ)',
      '✅ Đúng: 買います → 買わない (Chữ い luôn biến thành わ, KHÔNG thành あ)',
      '❌ Sai: 金曜日まで レポートを 出してください。(Nhầm giữa hành động kéo dài với hạn chót nộp bài)',
      '✅ Đúng: 金曜日までに レポートを 出してください。(Nộp bài 1 lần trước deadline → bắt buộc dùng までに)',
    ],
  },

  // ======================== BÀI 18 ========================
  {
    lessons: [18],
    match: /Thể từ điển|趣味は|まえに|なかなか|ぜひ/,
    essence:
      'Thể từ điển (Vる — nguyên thể tra từ điển) cho phép biến một cụm động từ thành một "cụm danh từ hành động" bằng cách gắn chữ こと phía sau ("việc bơi", "việc đọc sách"). Nhờ vậy bạn có thể nói "có thể làm V" (Vることが できます), "sở thích là V" (Vること です), hay "trước khi làm V" (Vる まえに).',
    formulaSteps: [
      'Bước 1 (Chia Vる): Nhóm 1 âm cột い → cột う (書きます→書く) | Nhóm 2 bỏ ます + る | Nhóm 3: します→する, 来ます→くる.',
      'Bước 2 (Khả năng): [Danh từ] が できます  hoặc  [Vる + こと] が できます.',
      'Bước 3 (Sở thích): 趣味は [Danh từ / Vること] です.',
      'Bước 4 (Trước khi): [Vる / Danh từ の / Khoảng thời gian] + まえに、V2 (Kể cả câu nói chuyện quá khứ thì động từ trước まえに vẫn LUÔN để Vる!).',
    ],
    pitfalls: [
      '❌ Sai: きのう 寝た まえに、本を 読みました。(Chia quá khứ Vた trước まえに)',
      '✅ Đúng: きのう 寝る まえに、本を 読みました。(Trước まえに LUÔN là thể từ điển Vる)',
      '❌ Sai: 趣味は 写真を 撮ります です。(Dùng thẳng Vます làm danh từ)',
      '✅ Đúng: 趣味は 写真を 撮ること です。(Phải danh từ hóa bằng Vる + こと)',
    ],
  },

  // ======================== BÀI 19 ========================
  {
    lessons: [19],
    match: /た ことがあります|たり、|なります|Thể た|そうだ/,
    essence:
      'Thể た chia y hệt quy tắc thể て (chỉ đổi て→た, で→だ). Ở Bài 19, Vた mở ra mẫu kinh nghiệm sống "đã từng làm" (Vた ことがあります) và mẫu liệt kê đại diện nhiều hành động không theo thứ tự (V1たり、V2たり します). Còn động từ なります diễn tả sự BIẾN ĐỔI TRẠNG THÁI tự nhiên ("trở nên khỏe hơn", "thành giáo viên").',
    formulaSteps: [
      'Bước 1 (Chia Vた): Đổi て→た, で→だ từ thể て (行って→行った, 読んで→読んだ, して→した, 来て→きた).',
      'Bước 2 (Kinh nghiệm): [Vた] + ことがあります (đã từng) / ありません (chưa từng). Không dùng cho việc vừa làm hôm qua!',
      'Bước 3 (Liệt kê): [V1た]り、[V2た]り します (Chú ý vẫn giữ します ở cuối để chia thì!).',
      'Bước 4 (Trở nên): [A-い bỏ い] + く なります  |  [A-な / Danh từ] + に なります.',
    ],
    pitfalls: [
      '❌ Sai: きのう 映画を 見た ことがあります。(Dùng ～たことがあります cho sự việc mới hôm qua)',
      '✅ Đúng: きのう 映画を 見ました。(～たことがあります chỉ dùng hỏi/kể TRẢI NGHIỆM trong đời nói chung)',
      '❌ Sai: 日曜日に 買い物したり、洗濯した。(Quên động từ chốt します sau たり…たり)',
      '✅ Đúng: 日曜日に 買い物したり、洗濯したり します (hoặc しました).',
    ],
  },

  // ======================== BÀI 20 ========================
  {
    lessons: [20],
    match: /Thể thông thường|Câu hỏi thân mật|Lược bỏ trợ từ/,
    essence:
      'Đây là bài bản lề cực kỳ quan trọng của toàn bộ tiếng Nhật! Từ Bài 20 trở đi, bạn sẽ cần "Thể thông thường" (普通形 - cách nói rút gọn với bạn bè/gia đình) không chỉ để giao tiếp thân mật, mà còn để LỒNG CÂU vào các mẫu ngữ pháp lớn từ Bài 21 trở lên (Tôi nghĩ rằng..., Người mà..., Vì... nên...).',
    formulaSteps: [
      'Bước 1 (Động từ 4 dạng ngắn): Vます → Vる | Vません → Vない | Vました → Vた | Vませんでした → Vなかった.',
      'Bước 2 (Tính từ い): Chỉ việc BỎ です ở cả 4 dạng (暑い / 暑くない / 暑かった / 暑くなかった).',
      'Bước 3 (Tính từ な & Danh từ): Bỏ です → thay bằng だ (hiện tại) / じゃない / だった / じゃなかった.',
      'Bước 4 (Hỏi thân mật): Bỏ か, bỏ luôn だ ở N/Aな rồi lên giọng cuối câu (例: あした 暇？ / ご飯 食べる？).',
    ],
    pitfalls: [
      '❌ Sai: 今日は 暑いだ。(Gắn thêm だ vào sau tính từ đuôi い)',
      '✅ Đúng: 今日は 暑い。(Tính từ đuôi い tuyệt đối không đi với だ)',
      '❌ Sai: 田中さんは 学生だ か？ (Giữ cả だ và か trong câu hỏi thân mật)',
      '✅ Đúng: 田中さんは 学生？ (Lên giọng, bỏ hoàn toàn だ và か)',
    ],
  },

  // ======================== BÀI 21 ========================
  {
    lessons: [21],
    match: /と思います|と言いました|でしょう|について/,
    essence:
      'Để diễn đạt "Tôi nghĩ rằng..." hay "Anh A nói rằng...", toàn bộ nội dung suy nghĩ/lời nói đứng trước と 思います / と 言いました bắt buộc phải rút gọn về THỂ THÔNG THƯỜNG (kết nối với câu chính bằng trợ từ trích dẫn と). Riêng khi nói "tôi nghĩ là KHÔNG...", người Nhật có xu hướng đưa phủ định vào BÊN TRONG mệnh đề trước と (～ないと思います) thay vì nói と 思いません.',
    formulaSteps: [
      'Bước 1 (Suy nghĩ cá nhân): [Mệnh đề thể thông thường] + と 思います (Ví dụ: あした 雨が 降る と 思います).',
      'Bước 2 (Suy nghĩ phủ định tự nhiên): Dùng [Vない / じゃない / くない] + と 思います.',
      'Bước 3 (Tường thuật lời nói): 「Câu gốc nguyên văn」 hoặc [Thể thông thường] + と 言いました.',
      'Bước 4 (Hỏi đồng thuận nhẹ nhàng): [V / A-い / A-な(bỏ だ) / N(bỏ だ)] + でしょう？ (lên giọng cuối câu).',
    ],
    pitfalls: [
      '❌ Sai: 彼は 来ます と 思います。(Để nguyên thể lịch sự ます trước と 思います)',
      '✅ Đúng: 彼は 来る と 思います。(Trước と 思います luôn dùng Thể thông thường)',
      '❌ Sai: 今日は 寒いだ でしょう？ (Giữ lại だ hoặc gắn vào A-い trước でしょう)',
      '✅ Đúng: 今日は 寒い でしょう？ / 田中さんは 学生 でしょう？ (Bỏ だ trước でしょう)',
    ],
  },

  // ======================== BÀI 22 ========================
  {
    lessons: [22],
    match: /名詞|時間 \/ 用事|着ます|はきます|Mệnh đề bổ nghĩa|どんな人が/,
    essence:
      'Tiếng Nhật không dùng đại từ quan hệ ("cái mà", "người mà") như tiếng Anh/Việt! Muốn miêu tả một danh từ bằng cả một câu/mệnh đề ("quyển sách TÔI ĐỌC HÔM QUA"), bạn chỉ cần đưa toàn bộ mệnh đề đó (chia THỂ THÔNG THƯỜNG) đặt NGAY TRƯỚC danh từ đó, và đổi trợ từ chủ ngữ trong mệnh đề phụ từ は thành が.',
    formulaSteps: [
      'Bước 1 (Đặt mệnh đề đứng trước danh từ): [Mệnh đề thể thông thường] + [Danh từ].',
      'Bước 2 (Kiểm tra chủ ngữ phụ): Nếu trong mệnh đề bổ nghĩa có chủ ngữ riêng → đổi は thành が (わたしが 撮った 写真).',
      'Bước 3 (Kiểm tra Tính từ な / Danh từ): Nhớ thêm な hoặc の trước danh từ cuối (きれいな 人, 日本の 本).',
      'Bước 4 (Động từ trang phục): Áo/váy trên thân → 着ます | Quần/giày/tất chân → はきます | Mũ → かぶります | Kính → かけます (Trạng thái đang mặc luôn dùng Vています).',
    ],
    pitfalls: [
      '❌ Sai: 本 [わたしは きのう 買いました]。(Đặt mệnh đề miêu tả ra sau danh từ như tiếng Việt)',
      '✅ Đúng: わたしが きのう 買った 本 (Mệnh đề thể thông thường luôn đứng TRƯỚC danh từ, và は đổi thành が)',
      '❌ Sai: 靴を 着ています。(Dùng nhầm 着ます cho giày/quần)',
      '✅ Đúng: 靴を はいています。(Đồ từ thắt lưng trở xuống phải dùng はきます)',
    ],
  },

  // ======================== BÀI 23 ========================
  {
    lessons: [23],
    match: /とき|と、|渡ります|曲がります/,
    essence:
      'Bài 23 dạy 2 mối quan hệ thời gian - kết quả rất dễ nhầm: (1) [Mệnh đề + とき] ("Khi / Lúc..."), nơi việc chia Vる hay Vた quyết định hành động chính xảy ra TRƯỚC hay SAU khi hành động phụ diễn ra; và (2) [Vる + と] ("Hễ mà... thì tất yếu..."), chỉ dùng cho quy luật tự nhiên, cơ chế máy móc hoặc chỉ đường — KHÔNG dùng cho dự định cá nhân hay nhờ vả ở vế sau.',
    formulaSteps: [
      'Bước 1 (Khi/Lúc): [Vる / Vない / A-い / A-な + な / N + の] + とき、...',
      'Bước 2 (Phân biệt Vる とき vs Vた とき): Vる とき = TRƯỚC lúc làm V (lúc sắp làm)  |  Vた とき = SAU KHI đã làm V.',
      'Bước 3 (Tất yếu Vる と): [V1る / V1ない] + と、[Kết quả tự động / Hiển nhiên xảy ra].',
      'Bước 4 (Chỉ đường): Dùng trợ từ を cho địa điểm đi qua/rẽ: 橋を 渡ります / 右へ 曲がります / まっすぐ 行きます.',
    ],
    pitfalls: [
      '❌ Sai: 国へ 帰った とき、かばんを 買います。(Nói muốn mua quà tại Nhật trước khi về nước nhưng lại dùng Vた)',
      '✅ Đúng: 国へ 帰る とき、お土産を 買います。(Mua lúc SẮP về → Vる とき)',
      '❌ Sai: 春に なると、旅行したいです / 行ってください。(Dùng mong muốn/nhờ vả sau Vると)',
      '✅ Đúng: 春に なると、桜が 咲きます。(Vế sau của と chỉ nêu kết quả tất yếu khách quan)',
    ],
  },

  // ======================== BÀI 24 ========================
  {
    lessons: [24],
    match: /くれます|あげます|もらいます|誰に|誰が|lịch sự/,
    essence:
      'Người Nhật phân biệt hướng trao tặng theo "vòng tròn người thân" (内 - nhà mình vs 外 - người ngoài): nếu người khác tặng ĐỒ hoặc LÀM GIÚP việc gì cho MÌNH (hoặc người thân của mình), tuyệt đối KHÔNG dùng あげます mà phải dùng くれます! Còn bản thân nhận được sự giúp đỡ thì dùng Vてもらいます.',
    formulaSteps: [
      'Bước 1 (Tặng đồ về phía mình): [Người ngoài] が (わたしに) [Vật] を くれます.',
      'Bước 2 (Mình làm giúp ai): [Mình] は [Người khác] に [Vて] あげます (Tránh dùng trực tiếp với cấp trên → đổi sang Vましょうか).',
      'Bước 3 (Mình nhờ/được ai làm giúp): [Mình] は [Người làm] に [Vて] もらいます.',
      'Bước 4 (Ai đó chủ động làm giúp mình): [Người làm] が (わたしに) [Vて] くれます.',
    ],
    pitfalls: [
      '❌ Sai: 山田さんは わたしに 本を あげました。(Dùng あげます khi người khác tặng cho mình)',
      '✅ Đúng: 山田さんは わたしに 本を くれました。(Hướng cho đi về phía bản thân mình luôn dùng くれます)',
      '❌ Sai: 部長、荷物を持ってあげましょうか。(Nói câu này mang hàm ý bề trên ban ơn với sếp!)',
      '✅ Đúng: 部長、お荷物を 持ちましょうか。(Đề nghị giúp cấp trên luôn dùng Vましょうか)',
    ],
  },

  // ======================== BÀI 25 ========================
  {
    lessons: [25],
    match: /たら|ても|もし|いくら/,
    essence:
      'Bài kết thúc N5 giới thiệu cặp câu điều kiện thực dụng nhất: ～たら ("Nếu... / Khi nào...") và ～ても ("Cho dù... vẫn..."). Đây là bộ đôi rất dễ nhớ vì chỉ cần chia động từ/tính từ/danh từ sang THỂ QUÁ KHỨ NGẮN rồi cộng ら (được たら), hoặc lấy THỂ て cộng も (được ても). Điểm khác biệt thú vị: Vたら còn dùng cho hành động CHẮC CHẮN SẼ ĐẾN trong tương lai ("Khi nào tan làm thì uống bia nhé").',
    formulaSteps: [
      'Bước 1 (Cách ghép ～たら): Vた + ら | Vなかった + ら | A-かった + ら | A-な/N + だった + ら.',
      'Bước 2 (Cách ghép ～ても): Vて + も | Vなく + ても | A-い bỏ い + くても | A-な/N + でも.',
      'Bước 3 (Nhấn mạnh): もし + [Điều kiện] + たら (Nếu giả sử...)  |  いくら + [Vても/Aくても] + ... (Cho dù bao nhiêu đi nữa...).',
      'Bước 4 (Mốc tương lai): 駅に 着いたら、電話してください ("Khi nào tới ga thì gọi cho tôi nhé").',
    ],
    pitfalls: [
      '❌ Sai: あした 雨 だったら? đúng, nhưng hay sai thành あした 雨 たら (Quên mất だった trước ら!)',
      '✅ Đúng: Danh từ & Tính từ な phải thành [N / A-な] + だったら, hoặc với ても là [N / A-な] + でも.',
      '❌ Sai: 高くても ても 買います。(Giữ thừa い trước くても)',
      '✅ Đúng: 高くても 買います。(Tính từ い bỏ い thành くても)',
    ],
  },

  // ======================== BÀI 26 (BẮT ĐẦU N4) ========================
  {
    lessons: [26],
    match: /んです|いただけませんか|たら いいですか/,
    essence:
      'Mở đầu N4 bằng mẫu câu giao tiếp cực kỳ tự nhiên của người bản xứ: ～んです (văn viết là のです). Chữ んです không dịch là "là", mà thể hiện sắc thái GIẢI THÍCH LÝ DO, XÁC NHẬN điều mình vừa trông thấy ("Sao mặt cậu đỏ thế — bị ốm à?"), hoặc MỞ ĐẦU TÌNH HUỐNG (～んですが) trước khi nhờ vả bằng mẫu rất lịch sự Vていただけませんか.',
    formulaSteps: [
      'Bước 1 (Nối vào んです): [V / A-い thể thông thường] + んです  |  [A-な / Danh từ] + な + んです (BẮT BUỘC có な!).',
      'Bước 2 (Nhờ vả trang trọng): [Tình huống] んですが、[Vて] + いただけませんか ("Anh/chị có thể làm giúp tôi... được không ạ?").',
      'Bước 3 (Xin lời khuyên): [Từ để hỏi: どこで / 何を / どう] + [Vた] + ら いいですか ("Nên làm gì / ở đâu thì tốt ạ?").',
    ],
    pitfalls: [
      '❌ Sai: 頭が 痛い な んです hoặc 明日 暇 んです。(Gắn nhầm な vào A-い hoặc quên な ở A-な/N)',
      '✅ Đúng: 頭が 痛いんです。(A-い cộng thẳng んです)  |  明日 暇なんです。(A-な & N phải có な trước んです)',
      '❌ Sai: Bắt đầu nhờ sếp trực tiếp: コピー機を 教えて いただけませんか。(Hơi đột ngột trong văn hóa Nhật)',
      '✅ Đúng: Mở đầu bằng ～んですが: 使い方が わからないんですが、教えていただけませんか。',
    ],
  },

  // ======================== BÀI 27 ========================
  {
    lessons: [27],
    match: /Thể khả năng|見えます|聞こえます|しか|Trợ từ が|Tương phản/,
    essence:
      'Bài 27 giới thiệu THỂ KHẢ NĂNG để nói ngắn gọn thay cho ～ことができます. Chú ý 2 điểm: (1) Tân ngữ đi với thể khả năng thường đổi từ を sang が; (2) Phân biệt năng lực chủ động (見られます = có thể xem/chiếu phim) với giác quan tự nhiên đập vào mắt/tai (見えます = tự nhiên nhìn thấy, 聞こえます = tự nhiên nghe thấy). Ngoài ra, しか ("chỉ có...") LUÔN BẮT BUỘC đi với ĐỘNG TỪ PHỦ ĐỊNH.',
    formulaSteps: [
      'Bước 1 (Chia Thể khả năng): Nhóm 1 cột い → cột え + ます (書きます→書けます) | Nhóm 2 bỏ ます + られます (食べられます) | Nhóm 3: します→できます, 来ます→来られます.',
      'Bước 2 (Chú ý trợ từ): [Danh từ] + が + [Động từ khả năng] (ví dụ: 日本語が 話せます).',
      'Bước 3 (Tự nhiên vs Chủ động): Đứng từ cửa sổ thấy núi Phú Sĩ → 見えます (không phải 見られます).',
      'Bước 4 (しか): [Số ít] + しか + [Động từ PHỦ ĐỊNH] ("Chỉ có ngần này thôi, ít quá!").',
    ],
    pitfalls: [
      '❌ Sai: ローマ字しか 書けます。(Dùng しか với động từ khẳng định)',
      '✅ Đúng: ローマ字しか 書けません。(しか 100% đi với phủ định — khác hoàn toàn だけ đi với khẳng định!)',
      '❌ Sai: 部屋から 海が 見られます。(Nói cảnh vật tự nhiên lọt vào tầm mắt lại chia thể khả năng của 見る)',
      '✅ Đúng: 部屋から 海が 見えます。(Tầm nhìn/âm thanh tự nhiên luôn dùng 見えます / 聞こえます)',
    ],
  },

  // ======================== BÀI 28 ========================
  {
    lessons: [28],
    match: /ながら|し、|Thói quen|それに|それで|よく/,
    essence:
      'Mẫu V1ながら V2 ghép 2 hành động xảy ra SONG SONG CÙNG LÚC bởi CÙNG MỘT CHỦ THỂ — hành động V2 đứng sau mới là hành động CHÍNH ("vừa nghe nhạc vừa học bài"). Còn mẫu ～し、～し dùng để liệt kê từ 2 lý do/ưu điểm cùng chiều trở lên ("vừa rẻ, lại vừa ngon, thêm nữa phục vụ tốt"), thường kết bằng それに (hơn nữa) hoặc それで (vì vậy).',
    formulaSteps: [
      'Bước 1 (Cùng lúc ながら): [V1 bỏ ます] + ながら + V2 (Ví dụ: 音楽を 聞きながら、勉強します).',
      'Bước 2 (Liệt kê tính chất/lý do し): [Thể thông thường] + し、[Thể thông thường] + し (cũng giữ nguyên cả だ nếu là N/Aな: 親切だし).',
      'Bước 3 (Thói quen hiện tại): [Từ chỉ tần suất] + Vて います (kể việc mình duy trì đều đặn dạo gần đây).',
    ],
    pitfalls: [
      '❌ Sai: 聞きながら + 音楽を... hoặc để V1 ở thể từ điển 聞くながら。(Chia nhầm gốc của ながら)',
      '✅ Đúng: Phải lấy gốc [V bỏ ます] + ながら, và hành động QUAN TRỌNG HƠN luôn đặt ở V2 cuối câu.',
      '💡 Lưu ý văn phong し: Với Danh từ & Tính từ な trước し vẫn giữ だ (ví dụ: 駅からも 近いし、便利だし).',
    ],
  },

  // ======================== BÀI 29 ========================
  {
    lessons: [29],
    match: /Tự động từ|しまいます|見つけます|どこかに/,
    essence:
      'Bài 29 cực kỳ quan trọng vì phân biệt Tự động từ (cửa tự đóng/đèn đang bật — chủ ngữ đi với が + ている, không nhắc ai làm) và Ngoại động từ (tôi mở cửa — dùng を). Đồng thời học mẫu Vてしまいます với 2 sắc thái rõ rệt: hoàn tất xong xuôi toàn bộ ("làm xong hết rồi") hoặc hối tiếc lỡ mất rồi ("lỡ đánh rơi mất ví rồi").',
    formulaSteps: [
      'Bước 1 (Trạng thái đang thấy): [Vật] + が + [Tự động từ thể て] + います (ví dụ: ドアが 閉まっています, 電気が ついています).',
      'Bước 2 (Hoàn tất / Tiếc nuối): Vて + しまいます / しまいました (tiếng nói rút gọn thành ～ちゃう / ～じゃう).',
      'Bước 3 (Cặp tự/ngoại động từ): [Người] は [Vật] を 見つけます (tìm ra) ↔ [Vật] が 見つかります (được tìm thấy).',
    ],
    pitfalls: [
      '❌ Sai: 窓を 開いています。(Dùng sai trợ từ を với tự động từ 開く)',
      '✅ Đúng: 窓が 開いています。(Trạng thái tự nhiên của đồ vật luôn đi với が + tự động từ ている)',
      '❌ Sai: わたしは 財布が なくしました。(Nhầm tự động từ なくなる với ngoại động từ なくす)',
      '✅ Đúng: (わたしは) 財布を なくして しまいました。(Lỡ làm mất ví → ngoại động từ + を + てしまいました)',
    ],
  },

  // ======================== BÀI 30 ========================
  {
    lessons: [30],
    match: /て あります|て おきます|まだ Vて いません/,
    essence:
      'Đây là cặp đối lập kinh điển hay thi JLPT N4: Vてあります vs Vています (Bài 29)! Cả hai đều mô tả trạng thái đang hiện hữu trước mắt kèm trợ từ が, nhưng Vてあります nhấn mạnh "AI ĐÓ ĐÃ CHỦ ĐÍCH LÀM SẴN ĐỂ ĐÓ" (tivi đặt sẵn trên bàn, tên đã được ghi sẵn trên bảng → dùng NGOẠI động từ). Còn Vておきます là hành động "làm trước để chuẩn bị sẵn" cho một việc sắp tới.',
    formulaSteps: [
      'Bước 1 (Trạng thái có chủ đích): [Địa điểm] に + [Vật] が + [Ngoại động từ thể て] + あります.',
      'Bước 2 (Chuẩn bị trước 3 tình huống): [Vて] + おきます — (1) Chuẩn bị trước sự kiện, (2) Thu dọn sau khi dùng xong, (3) Cứ giữ nguyên trạng thái như vậy.',
      'Bước 3 (Chưa làm): まだ + [Vて] + いません ("Vẫn chưa xong...", không dùng まだ Vません!).',
    ],
    pitfalls: [
      '❌ Sai: カレンダーに 予定が 書かれています / 書かれます khi muốn nói có ghi sẵn lịch trên đó → Tự nhiên nhất trong Bài 30 là 書いて あります.',
      '✅ Đúng: カレンダーに 今月の 予定が 書いて あります。(Ngoại động từ 書く + て + あります)',
      '❌ Sai: まだ 昼ごはんを 食べません。(Trả lời chưa ăn bằng Vません)',
      '✅ Đúng: まだ 昼ごはんを 食べて いません。(Diễn tả việc đến hiện tại vẫn chưa xảy ra luôn dùng まだ Vていません)',
    ],
  },

  // ======================== BÀI 31 ========================
  {
    lessons: [31],
    match: /Thể ý định|つもりです|予定です|まだ Vて いません/,
    essence:
      'Bài 31 phân tầng 3 mức độ dự định tương lai rất logic: (1) Thể ý định Vよう + と思っています (dự định đang ấp ủ có thể còn thay đổi); (2) Vる/Vない + つもりです (quyết tâm cá nhân khá chắc chắn); (3) Vる/Nの + 予定です (lịch trình khách quan đã lên lịch rõ ràng như lịch bay, lịch họp công ty).',
    formulaSteps: [
      'Bước 1 (Chia Thể ý định Vよう): Nhóm 1 âm cột い → cột お + う (書きます→書こう) | Nhóm 2 bỏ ます + よう (食べよう) | Nhóm 3: しよう / こよう.',
      'Bước 2 (Dự định ấp ủ): Vよう + と 思っています (Thường dùng と思っています cho cả kế hoạch kéo dài).',
      'Bước 3 (Ý định dứt khoát): [Vる / Vない] + つもりです (Dự định làm / Dự định KHÔNG làm).',
      'Bước 4 (Lịch trình chính thức): [Vる / Danh từ + の] + 予定です.',
    ],
    pitfalls: [
      '❌ Sai: 来週 飛行機が 出る つもりです。(Dùng ý chí cá nhân つもり cho máy bay / công ty)',
      '✅ Đúng: 来週 飛行機が 出発する 予定です。(Lịch trình khách quan dùng 予定です)',
      '❌ Sai: 行くよう と 思っています。(Chia sai Nhóm 1 theo quy tắc Nhóm 2)',
      '✅ Đúng: 行こう と 思っています。(Nhóm 1 âm き đổi thẳng sang こう)',
    ],
  },

  // ======================== BÀI 32 ========================
  {
    lessons: [32],
    match: /ほうがいい|でしょう \/ かもしれません|数量詞|もしかしたら|きっと/,
    essence:
      'Khuyên nhủ và Suy đoán ở Bài 32 có 2 quy tắc vàng dễ mất điểm trong đề thi: (1) Khuyên NÊN làm gì phải dùng quá khứ [Vた + ほうがいい] (chứ không dùng Vる!), khuyên KHÔNG NÊN làm thì mới dùng [Vない + ほうがいい]; (2) Suy đoán mức độ cao 70–80% dùng [でしょう], mức độ phân vân 40–50% dùng [かもしれません] — cả hai đều BỎ chữ だ sau N / A-な.',
    formulaSteps: [
      'Bước 1 (Lời khuyên): Nên làm → [Vた] + ほうがいいです  |  Không nên làm → [Vない] + ほうがいいです.',
      'Bước 2 (Suy đoán): [V / A-い / A-な(bỏ だ) / N(bỏ だ)] + でしょう (chắc là) / かもしれません (có lẽ).',
      'Bước 3 (Cặp phó từ): きっと ... でしょう (Chắc chắn là)  |  もしかしたら ... かもしれません (Biết đâu có khi lại...).',
      'Bước 4 (Giới hạn tiền/thời gian): [Số lượng thời gian/tiền] + で ("Chỉ trong vòng / Chỉ với giá...").',
    ],
    pitfalls: [
      '❌ Sai: 毎日 運動する ほうがいいです。(Dùng Vる khi khuyên một lời khuyên cụ thể trong tình huống)',
      '✅ Đúng: 毎日 運動した ほうがいいです。(Khuyên nên làm trong Minna no Nihongo chuẩn luôn dùng Vた ほうがいい)',
      '❌ Sai: あしたは 雨だ かもしれません。(Giữ chữ だ trước かもしれません)',
      '✅ Đúng: あしたは 雨 かもしれません。(A-な & N luôn BỎ だ trước でしょう / かもしれません)',
    ],
  },

  // ======================== BÀI 33 ========================
  {
    lessons: [33],
    match: /命令形|書いてあります|読みます|意味です|なさい|言って いました/,
    essence:
      'Thể mệnh lệnh (Vろ/cột え) và Cấm chỉ (Vるな) rất hiếm dùng trong hội thoại thường vì cực kỳ gắt — chủ yếu xuất hiện trên biển báo giao thông, khẩu hiệu khẩn cấp ("Cấm vào!", "Chạy mau!"), cổ vũ thể thao, hoặc trong câu tường thuật lại lời người khác. Còn thầy cô hoặc cha mẹ dặn dò nhẹ nhàng dùng [V bỏ ます + なさい].',
    formulaSteps: [
      'Bước 1 (Mệnh lệnh): Nhóm 1 cột い → cột え (書け, 急げ) | Nhóm 2 bỏ ます + ろ (見ろ, 止めろ) | Nhóm 3: しろ / こい.',
      'Bước 2 (Cấm chỉ): [V thể từ điển Vる] + な (Ví dụ: 入るな = Cấm vào!).',
      'Bước 3 (Dặn dò nhẹ): [V bỏ ます] + なさい (勉強しなさい).',
      'Bước 4 (Biển báo & Nghĩa từ): 「...」と 書いてあります | [Từ] は [...] と いう 意味です.',
    ],
    pitfalls: [
      '❌ Sai: Bạn bè/đồng nghiệp bảo nhau: 早く 行け！(Nghe rất thô lỗ hoặc gây gổ)',
      '✅ Đúng: Mệnh lệnh chỉ dùng trong tình huống khẩn cấp, biển báo, cổ vũ, hoặc kể lại 「早く行けと言いました」.',
      '❌ Sai: 入らない な！(Ghép nhầm thể ない với chữ な của cấm chỉ)',
      '✅ Đúng: 入る な！(Cấm chỉ luôn ghép từ THỂ TỪ ĐIỂN Vる + な)',
    ],
  },

  // ======================== BÀI 34 ========================
  {
    lessons: [34],
    match: /とおりに|あとで|ないで/,
    essence:
      'Bài 34 đưa vào cặp mẫu ghép nối hành động chính xác hơn Bài 16: (1) V1てから V2 (làm xong cái 1 rồi làm cái 2) nay nâng cấp thành [Vた / N の + あとで]; (2) làm V2 đúng y hệt mẫu V1 hoặc hướng dẫn N dùng [Vた/Vる/Nの + とおりに]; và (3) làm V2 mà KHÔNG kèm theo V1 dùng [V1ないで、V2] ("uống cà phê mà không bỏ đường").',
    formulaSteps: [
      'Bước 1 (Làm y theo mẫu): [Vた (đã làm mẫu) / Vる / Danh từ の] + とおりに、V2.',
      'Bước 2 (Sau khi): [V1た / Danh từ の] + あとで、V2.',
      'Bước 3 (Không làm V1 mà làm V2): [V1 thể ない] + で、V2 (Khác なくて vì nguyên nhân ở Bài 39!).',
    ],
    pitfalls: [
      '❌ Sai: 辞書を 引かなくて、本を 読みます。(Nhầm ～ないで với ～なくて)',
      '✅ Đúng: 辞書を 引かないで、本を 読みます。(Hành động A không làm để làm B → luôn dùng ～ないで)',
      '❌ Sai: 説明書 とおりに 組み立てます。(Thiếu trợ từ の nối danh từ trước とおりに)',
      '✅ Đúng: 説明書の とおりに 組み立てます。(Danh từ trước とおりに và あとで bắt buộc có の)',
    ],
  },

  // ======================== BÀI 35 ========================
  {
    lessons: [35],
    match: /条件形|ば|なら|ほど|Vば いいですか/,
    essence:
      'Bài 35 hoàn thiện 2 dạng điều kiện cuối cùng của hệ thống điều kiện tiếng Nhật: (1) Vば (điều kiện "Nếu A thì tất yếu/nhìn chung sẽ dẫn đến B", và cặp "càng... càng..." Vば Vほど); (2) ～なら ("Nếu là chuyện anh vừa nhắc tới thì... / Nếu nói về N thì..."). Chú ý tính từ đuôi い chia sang ければ (安ければ = nếu rẻ).',
    formulaSteps: [
      'Bước 1 (Chia Vば): Nhóm 1 cột い → cột え + ば (行けば) | Nhóm 2 bỏ ます + れば (食べれば) | すれば / くれば | Vない → なければ.',
      'Bước 2 (Tính từ ば & なら): A-い bỏ い + ければ (いい → よければ) | A-な / Danh từ + なら (Ví dụ: 日本へ 行くなら).',
      'Bước 3 (Càng... càng...): [V thể ば] + [V thể từ điển] + ほど  |  [A-ければ] + [A-い] + ほど.',
      'Bước 4 (Xin lời khuyên lịch sự): [Từ hỏi] + Vば いいですか (Lịch sự hơn Vたらいいですか).',
    ],
    pitfalls: [
      '❌ Sai: 明日 雨が 降れば、うちで 休みましょう。(Dùng ý chí/rủ rê cá nhân vế sau Vば với cùng chủ ngữ hành động)',
      '✅ Đúng: 明日 雨が 降ったら、うちで 休みましょう。(Vế sau là rủ rê/mệnh lệnh/mong muốn cụ thể → ưu tiên ～たら)',
      '❌ Sai: 高ければ 高いです ほど いいです。(Giữ thừa です trước ほど)',
      '✅ Đúng: 高ければ 高い ほど いいです。(Trước ほど là thể từ điển / A-い nguyên gốc)',
    ],
  },

  // ======================== BÀI 36 ========================
  {
    lessons: [36],
    match: /ように|ようになります|ようにしています|できるようになります/,
    essence:
      'Bài 36 xoay quanh từ khóa ように ("đạt tới trạng thái/mục tiêu đó") đi với các động từ KHÔNG mang ý chí trực tiếp như thể khả năng hoặc Vない. Cụ thể: (1) làm A "để mà" đạt được trạng thái B ([V khả năng / Vない] + ように); (2) trạng thái năng lực đã biến đổi sang có thể ([V khả năng] + ようになります); và (3) nỗ lực hình thành thói quen hàng ngày ([Vる / Vない] + ようにしています).',
    formulaSteps: [
      'Bước 1 (Mục đích trạng thái): [V khả năng / Tự động từ / Vない] + ように、...',
      'Bước 2 (Biến đổi năng lực): [V khả năng / Vる / Vない / Nができる] + ようになります ("Đã trở nên có thể / không còn... nữa").',
      'Bước 3 (Cố gắng duy trì thói quen): [Vる / Vない] + ように しています ("Đang cố gắng duy trì việc...").',
      'Bước 4 (Nhắc nhở cố gắng): [Vる / Vない] + ように してください.',
    ],
    pitfalls: [
      '❌ Sai: 日本語が 話す ように 勉強します。(Dùng động từ thường thay vì thể khả năng trước ように)',
      '✅ Đúng: 日本語が 話せる ように 勉強します。(Mục đích ように phải dùng động từ khả năng hoặc phủ định Vない)',
      '❌ Sai: 遅れない ために、早く 起きます。(Nhầm ために với ように trước Vない)',
      '✅ Đúng: 遅れない ように、早く 起きます。(Sau Vない "để không bị..." luôn dùng ように)',
    ],
  },

  // ======================== BÀI 37 ========================
  {
    lessons: [37],
    match: /bị động|によって|造られます|迷惑/,
    essence:
      'Thể bị động (受身形) trong tiếng Nhật có điểm RẤT KHÁC tiếng Anh/Việt: ngoài câu bị động trung lập về sự kiện, phát minh (dùng によって khi nêu tác giả/người phát minh), tiếng Nhật dùng rất nhiều "BỊ ĐỘNG GÂY PHIỀN TOÁI" (迷惑の受身) khi ai đó làm việc gì tác động xấu tới mình hoặc đồ vật của mình ("Tôi bị mưa làm ướt", "Tôi bị giẫm lên chân").',
    formulaSteps: [
      'Bước 1 (Chia Bị động): Nhóm 1 cột い → cột あ + れます (い→わ: 叱られます) | Nhóm 2 bỏ ます + られます | Nhóm 3: されます / 来られます.',
      'Bước 2 (Nạn nhân bị động): [Người chịu tác động] は + [Người gây ra] に + ([Đồ vật] を) + [V bị động].',
      'Bước 3 (Tác giả / Sáng chế): [Tác phẩm] は + [Tác giả] によって + [V bị động].',
      'Bước 4 (Nguyên liệu): Biến đổi hóa học/tổng thể (rượu từ gạo, bơ từ sữa) → から 造られます | Giữ nguyên chất liệu (bàn từ gỗ) → で 造られます.',
    ],
    pitfalls: [
      '❌ Sai: わたしの 足が 隣の人に 踏まれました。(Dịch kiểu thụ động giữ "chân tôi" làm chủ ngữ)',
      '✅ Đúng: わたしは 隣の人に 足を 踏まれました。(Người chịu phiền toái là chủ ngữ は, bộ phận/vật giữ nguyên trợ từ を!)',
      '❌ Sai: チーズは 牛乳で 造られます。(Nhầm で với から khi chất liệu biến đổi hoàn toàn)',
      '✅ Đúng: チーズは 牛乳から 造られます。(Biến đổi tính chất → dùng から)',
    ],
  },

  // ======================== BÀI 38 ========================
  {
    lessons: [38],
    match: /の は|の を 忘れ|の を 知って|Câu chẻ/,
    essence:
      'Ở Bài 18 bạn dùng こと để biến động từ thành danh từ; sang Bài 38, chữ の làm nhiệm vụ DANH TỪ HÓA tương tự nhưng gần gũi hơn và ĐẶC BIỆT BẮT BUỘC dùng khi đi với nhóm cảm nhận/đánh giá hành động trực tiếp (thích/ghét/giỏi/kém/nhanh/chậm) hoặc nhớ/quên/biết ngay tại khoảnh khắc đó (Vるのを忘れました, ～のを知っていますか). Ngoài ra còn dùng cho câu chẻ nhấn mạnh thông tin.',
    formulaSteps: [
      'Bước 1 (Đánh giá & Sở thích): [Vる] + の は + [A-い / A-な] + です  |  [Vる] + の が + 好き・上手・速いです.',
      'Bước 2 (Quên / Biết sự việc): [Vる] + の を 忘れました  |  [Thể thông thường (Aな/N + な)] + の を 知っていますか.',
      'Bước 3 (Câu chẻ nhấn mạnh): [A が Vした] + のは + [Thông tin trọng tâm] + です.',
    ],
    pitfalls: [
      '❌ Sai: テニスを します のは 楽しいです。(Quên đưa động từ về thể thông thường trước の)',
      '✅ Đúng: テニスを する のは 楽しいです。(Trước の luôn chia về Vる / Thể thông thường)',
      '❌ Sai: わたしの 趣味は 絵を 描く のです。(Dùng のです ở cuối câu sở thích thay vì ことです)',
      '✅ Đúng: Với mẫu [趣味は ～ことです] và [～ことができます], BẮT BUỘC dùng こと, không thay bằng の.',
    ],
  },

  // ======================== BÀI 39 ========================
  {
    lessons: [39],
    match: /Cảm xúc|ので|途中で|Vて・Vなくて|Sự kiện/,
    essence:
      'Bài 39 cung cấp thêm 2 cách nói nguyên nhân cực phổ biến ngoài から: (1) [Vて/Aくて/Nで] — nguyên nhân mang tính bản năng/tình huống dẫn tới CẢM XÚC hoặc TRẠNG THÁI KHÔNG THỂ LÀM GÌ (vui mừng, giật mình, bối rối, mất điện nên không học được); và (2) [～ので] — nguyên nhân khách quan, lịch sự nhẹ nhàng hơn hẳn から (rất hay dùng khi xin phép hay trình bày lý do với cấp trên).',
    formulaSteps: [
      'Bước 1 (Nguyên nhân bằng て/で): Vて / Vなくて / A-い bỏ い + くて / A-な + で / N + で + [Cảm xúc / Không thể].',
      'Bước 2 (Nguyên nhân lịch sự ので): [V / A-い] + ので  |  [A-な / N] + な + ので (NHỚ chữ な!).',
      'Bước 3 (Giữa chừng): [Danh từ の / Vる] + 途中で ("Trên đường / Đang giữa chừng thì...").',
    ],
    pitfalls: [
      '❌ Sai: 雨が 降って、うちへ 帰りましょう / 行ってください。(Dùng ý chí/rủ rê/mệnh lệnh sau nguyên nhân Vて)',
      '✅ Đúng: 雨が 降っているので、うちへ 帰りましょう。(Nếu vế sau có ý chí, rủ rê hoặc nhờ vả → phải dùng ので hoặc から!)',
      '❌ Sai: 病気 ので、会社を 休みました。(Quên な trước ので với danh từ/tính từ な)',
      '✅ Đúng: 病気 な ので、会社を 休みました。(A-な & N bắt buộc thêm な trước ので)',
    ],
  },

  // ======================== BÀI 40 ========================
  {
    lessons: [40],
    match: /Câu hỏi lồng|かどうか|て みます|Chia trong lời mời/,
    essence:
      'Khi bạn muốn lồng một câu hỏi vào giữa một câu khác ("Tôi không biết anh ấy là ai", "Hãy kiểm tra xem có đúng không"), tiếng Nhật dùng 2 công thức cực gọn: (1) Câu hỏi có TỪ ĐỂ HỎI → giữ nguyên cả cụm [Thể thông thường (bỏ だ) + か]; (2) Câu hỏi Có/Không → dùng [Thể thông thường (bỏ だ) + かどうか]. Còn Vてみます là mẫu "làm thử xem thế nào".',
    formulaSteps: [
      'Bước 1 (Lồng câu có từ để hỏi): [Từ để hỏi + Mệnh đề thông thường (A-な/N bỏ だ)] + か + [Động từ: 知っています / 分かります / 聞きます].',
      'Bước 2 (Lồng câu Có/Không): [Mệnh đề thông thường (A-な/N bỏ だ)] + かどうか + [Động từ].',
      'Bước 3 (Làm thử xem sao): [Động từ thể て] + みます / みてください / みたいです.',
    ],
    pitfalls: [
      '❌ Sai: 田中さんは 何歳だ か 知っていますか。(Giữ thừa だ trước か / かどうか)',
      '✅ Đúng: 田中さんは 何歳 か 知っていますか。(Danh từ và Tính từ な LUÔN bỏ だ trước か và かどうか)',
      '❌ Sai: 明日 雨が 降る か 分かりません khi muốn nói "có mưa hay không" (Thiếu どうか)',
      '✅ Đúng: 明日 雨が 降る かどうか 分かりません。(Câu hỏi Không có từ để hỏi → bắt buộc dùng かどうか)',
    ],
  },

  // ======================== BÀI 41 ========================
  {
    lessons: [41],
    match: /いただきます|くださいます|やります|さしあげます|Cấp độ lịch sự/,
    essence:
      'Bài 41 nâng cấp toàn bộ hệ thống cho-nhận ở Bài 7 & 24 lên theo THANG BẬC XÃ HỘI (Trên - Ngang - Dưới): Với người trên/khách hàng/giáo viên, あげます → さしあげます, もらいます → いただきます, くれます → くださいます! Còn với người nhỏ tuổi hơn mình nhiều, động vật hoặc cây cối thì dùng やります.',
    formulaSteps: [
      'Bước 1 (TẶNG): Người trên → さしあげます | Ngang/bạn → あげます | Con nhỏ/cây/thú cưng → やります.',
      'Bước 2 (NHẬN từ người trên): わたしは [Người trên] に + [Vật] を いただきます / [Vて] いただきます.',
      'Bước 3 (NGƯỜI TRÊN TẶNG/LÀM CHO MÌNH): [Người trên] が (わたしに) + くださいます / [Vて] くださいます.',
      'Bước 4 (Nhờ vả 3 cấp): Vてくれませんか (thân mật) < Vてくださいませんか (lịch sự) < Vていただけませんか (trang trọng nhất).',
    ],
    pitfalls: [
      '❌ Sai: 社長に コーヒーを あげました。(Dùng từ ngang hàng với giám đốc)',
      '✅ Đúng: 社長に コーヒーを さしあげました (hoặc dùng khiêm nhường hơn với đồ uống là お入れしました ở Bài 50).',
      '❌ Sai: 先生は わたしに 本を くれました。(Nói chưa đủ kính trọng khi thầy giáo tặng mình)',
      '✅ Đúng: 先生は わたしに 本を くださいました。(Người trên tặng/làm giúp mình luôn dùng くださいます)',
    ],
  },

  // ======================== BÀI 42 ========================
  {
    lessons: [42],
    match: /ために|のに|Phân biệt ために/,
    essence:
      'Đây là cặp mẫu chỉ mục đích dễ nhầm nhất toàn cấp N4: ために vs ように (Bài 36) và のに! Quy tắc phân biệt cốt lõi: (1) [Vる ために] chỉ mục đích có Ý CHÍ CHỦ ĐỘNG (tiết kiệm tiền ĐỂ mua nhà), cùng 1 chủ ngữ cả 2 vế; (2) [Vる のに] dùng để đánh giá CÔNG DỤNG, SỰ TIỆN LỢI hoặc CHI PHÍ THỜI GIAN/TIỀN BẠC cho hành động V ("Từ điển này tiện lợi cho việc học", "Mất 2 tiếng để nấu").',
    formulaSteps: [
      'Bước 1 (Mục đích ý chí / Vì ai): [V có ý chí (Vる)] + ために  |  [Danh từ] + の + ために.',
      'Bước 2 (Công dụng / Chi phí): [Vる] + のに + [使います / 便利です / 役に立ちます / ～時間かかります].',
      'Bước 3 (Đối chiếu ために vs ように): V ý chí → ために  |  V khả năng / Tự động từ / Vない → ように.',
    ],
    pitfalls: [
      '❌ Sai: 自分の 店を 持つ ように、貯金しています。(Dùng nhầm ように cho mục tiêu ý chí cá nhân rõ ràng)',
      '✅ Đúng: 自分の 店を 持つ ために、貯金しています。(Hành động kiểm soát được bằng ý chí + cùng chủ ngữ → dùng ために)',
      '❌ Sai: この ナイフは パンを 切る ために 便利です。(Dùng ために trước tính từ đánh giá tiện ích)',
      '✅ Đúng: この ナイフは パンを 切る のに 便利です。(Trước 便利・必要・使います・かかります luôn dùng のに)',
    ],
  },

  // ======================== BÀI 43 ========================
  {
    lessons: [43],
    match: /そうです|て きます|そうな N|sắp xảy ra|Phủ định/,
    essence:
      'Mẫu ～そうです ở Bài 43 diễn tả PHÁN ĐOÁN TRỰC QUAN BẰNG MẮT ("Trông có vẻ ngon", "Nhìn bầu trời thấy sắp mưa đến nơi rồi!"). Điểm ăn tiền nằm ở CÁCH GHÉP ĐẶC BIỆT: phải CẮT BỎ đuôi ます (với động từ) hoặc CẮT BỎ đuôi い (với tính từ い) trước khi gắn そうです — hoàn toàn khác với ～そうです "nghe nói" ở Bài 47!',
    formulaSteps: [
      'Bước 1 (Trông có vẻ / Sắp sửa): [V bỏ ます] + そうです | [A-い bỏ い] + そうです (riêng いい → よさそうです, ない → なさそうです) | [A-な] + そうです.',
      'Bước 2 (Làm bổ ngữ cho danh từ): [Gốc trên] + そうな + [Danh từ] (Ví dụ: おいしそうな ケーキ).',
      'Bước 3 (Phủ định): Động từ sắp → そうもありません / そうにありません | Tính từ trông không có vẻ → ～くなさそうです / ～じゃなさそうです.',
      'Bước 4 (Đi rồi quay lại): [Động từ thể て] + きます ("Tôi đi mua đồ một chút rồi quay lại ngay").',
    ],
    pitfalls: [
      '❌ Sai: この ケーキは おいしい そうです khi muốn khen "trông có vẻ ngon" (Nhầm thành "nghe người ta nói là ngon")',
      '✅ Đúng: この ケーキは おいし そうです。(Phải BỎ い của tính từ thì mới là "trông có vẻ")',
      '❌ Sai: いい → いさそうです。(Quên ngoại lệ của いい và ない)',
      '✅ Đúng: いい → よさそうです  |  ない → なさそうです.',
    ],
  },

  // ======================== BÀI 44 ========================
  {
    lessons: [44],
    match: /すぎます|やすい|にくい|に します|く\(に\) します|なります/,
    essence:
      'Bài 44 cung cấp 3 hậu tố nối vào gốc [V bỏ ます] cực hữu dụng trong đời sống: すぎます ("quá mức, thường mang ý không tốt như ăn quá nhiều, phòng tối quá"), やすい ("dễ làm/dễ hỏng"), にくい ("khó làm/khó gãy"). Ngoài ra học cặp chủ động します ("chủ ý làm cho biến đổi: vặn to tiếng lên" hoặc "chọn món: cho tôi cà phê") đối lập với なります ("tự biến đổi") ở Bài 19.',
    formulaSteps: [
      'Bước 1 (Quá mức): [V bỏ ます / A-い bỏ い / A-な] + すぎます (Tất cả chia như động từ Nhóm 2!).',
      'Bước 2 (Dễ / Khó thao tác): [V bỏ ます] + やすいです (dễ) / にくいです (khó) (Chia như tính từ đuôi い!).',
      'Bước 3 (Chủ động tác động & Chọn): [A-い bỏ い] + く します | [A-な / N] + に します | [Món hàng/Quyết định] + に します ("Tôi chọn món này").',
    ],
    pitfalls: [
      '❌ Sai: 今日の 試験は とても 簡単すぎます! (Dùng すぎます để khen hoặc ngạc nhiên tích cực hơi gượng ép, hoặc giữ い ở 大きすぎ → sai nếu thành 大きいすぎます)',
      '✅ Đúng: Tính từ い bắt buộc BỎ い trước すぎます (ví dụ: 高すぎます), riêng いい → よすぎます.',
      '❌ Sai: コーヒーが します (khi gọi món ở quán).',
      '✅ Đúng: コーヒーに します。(Chọn quyết định một danh từ luôn dùng trợ từ に + します)',
    ],
  },

  // ======================== BÀI 45 ========================
  {
    lessons: [45],
    match: /場合は|のに|Vる のに|Phòng ngừa|Phê phán/,
    essence:
      'Bài 45 trình bày 2 mẫu bản lề của N4: (1) 場合は ("Trong trường hợp giả định X xảy ra thì xử lý theo cách Y" — chuyên dùng trong hướng dẫn sự cố, hỏa hoạn, nội quy); và (2) ～のに ("Mặc dù... thế mà lại..." — thể hiện sự NGẠC NHIÊN, THẤT VỌNG hoặc TRÁCH MÓC vì kết quả trái ngược hoàn toàn với kỳ vọng). Đừng nhầm lẫn のに này với Vる のに ("dùng để...") ở Bài 42!',
    formulaSteps: [
      'Bước 1 (Trong trường hợp): [Vる / Vた / Vない / A-い / A-な + な / Danh từ + の] + 場合は (に)、[Cách xử lý].',
      'Bước 2 (Mặc dù... thế mà): [V / A-い thể thông thường] + のに  |  [A-な / Danh từ] + な + のに.',
      'Bước 3 (Phân biệt 2 chữ のに): V1る のに + [Tiện lợi/Cần thiết/Tốn tiền] (Bài 42)  ≠  [Mệnh đề] のに、[Trái kỳ vọng] (Bài 45).',
    ],
    pitfalls: [
      '❌ Sai: 明日 日曜日 のに、仕事に 行かなければなりません。(Quên chữ な sau danh từ/tính từ な trước のに)',
      '✅ Đúng: 明日 日曜日 な のに、仕事に 行かなければなりません。(A-な và N bắt buộc thêm な trước のに)',
      '❌ Sai: 雨が 降っているのに、傘を 持って行きましょう。(Dùng rủ rê/mệnh lệnh ở vế sau のに)',
      '✅ Đúng: Sau のに nhượng bộ chỉ nêu SỰ THẬT/CẢM XÚC trái kỳ vọng, không dùng rủ rê hay mệnh lệnh.',
    ],
  },

  // ======================== BÀI 46 ========================
  {
    lessons: [46],
    match: /ところです|ばかりです|はずです|はずがありません/,
    essence:
      'Bài 46 dạy cách định vị chính xác thời điểm một hành động so với "ngay lúc này": Vる ところです (ngay bây giờ sắp bắt đầu làm), Vている ところです (đang đúng giữa lúc thực hiện), Vた ところです (vừa mới kết thúc xong tức thì vài giây/phút). So với nó, Vた ばかりです là "vừa mới" theo CẢM NHẬN TÂM LÝ (kể cả đã kết hôn hay vào công ty 2–3 tháng trước!). Còn はずです diễn tả suy luận LOGIC CÓ CĂN CỨ.',
    formulaSteps: [
      'Bước 1 (Đúng thời điểm): これから Vる ところです (sắp làm) | 今 Vている ところです (đang làm) | たった今 Vた ところです (vừa xong tức thì).',
      'Bước 2 (Vừa mới tâm lý): [Vた] + ばかりです (Chia giống danh từ/tính từ な: 買ったばかりの本, 食べたばかりなのに).',
      'Bước 3 (Chắc chắn có căn cứ): [V / A-い] + はずです | [A-な + な / Danh từ + の] + はずです (Phủ định chắc chắn: はずがありません).',
    ],
    pitfalls: [
      '❌ Sai: 先月 日本へ 来た ところです。(Dùng ところです cho việc đã xảy ra tận tháng trước)',
      '✅ Đúng: 先月 日本へ 来た ばかりです。(Việc đã trôi qua lâu nhưng người nói vẫn cảm thấy "mới đây thôi" → phải dùng ばかりです)',
      '❌ Sai: 彼は もうすぐ 来る はず だろう / Danh từ + はず → quên trợ từ の trước はず!',
      '✅ Đúng: Trước はず: Tính từ な giữ な (暇なはず), Danh từ phải thêm の (日曜日の はず).',
    ],
  },

  // ======================== BÀI 47 ========================
  {
    lessons: [47],
    match: /によると|ようです|音がします|Phân biệt ～そうです|どうやら/,
    essence:
      'Bài 47 tháo gỡ triệt để điểm gây nhầm nhất của cả giáo trình Minna no Nihongo: (1) ～そうです "NGHE NÓI" (đi kèm [Nguồn tin] によると, bắt buộc nối sau THỂ THÔNG THƯỜNG ĐẦY ĐỦ kể cả だ!) khác hoàn toàn ～そうです "trông có vẻ" ở Bài 43 (cắt い/ます); (2) ～ようです là suy đoán DỰA TRÊN CẢM NHẬN GIÁCN QUAN / DẤU HIỆU THỰC TẾ ("Có vẻ như...").',
    formulaSteps: [
      'Bước 1 (Nghe nói theo nguồn tin): [Nguồn tin] によると、[V / A-い / A-な + だ / N + だ] + そうです.',
      'Bước 2 (Dường như có dấu hiệu): [V / A-い] + ようです  |  [A-な + な / Danh từ + の] + ようです.',
      'Bước 3 (Cảm nhận giác quan): [Từ mô tả] + 音 / 声 / におい / 味 + が します.',
      'Bước 4 (Phó từ đi kèm よう): どうやら ～ようです (có vẻ là)  |  まるで [Danh từ + の] ようです (giống hệt như thể...).',
    ],
    pitfalls: [
      '❌ Sai: 天気予報によると、あしたは 寒 そうです。(Cắt mất đuôi い khi dùng そうです "nghe nói")',
      '✅ Đúng: 天気予報によると、あしたは 寒い そうです。(Nghe nói = giữ nguyên Thể thông thường đầy đủ; với N/A-な giữ nguyên cả だ, ví dụ: 雨だそうです)',
      '❌ Sai: 雨が 降る だ ようです hoặc Danh từ không thêm の trước ようです.',
      '✅ Đúng: Trước ようです: Tính từ な thêm な (静かなようです), Danh từ thêm の (風邪のようです).',
    ],
  },

  // ======================== BÀI 48 ========================
  {
    lessons: [48],
    match: /sai khiến|使役|楽しみにしています|くれませんか/,
    essence:
      'Thể sai khiến (使役形 - Sai khiến = Vさせ) diễn tả cả 2 nghĩa ngược nhau tùy ngữ cảnh: "BẮT / ÉP ai làm gì" hoặc "CHO PHÉP ai làm gì". Điểm khó nhất nhưng cũng rõ ràng nhất là chọn trợ từ đứng sau NGƯỜI BỊ SAI: nếu động từ là Tự động từ (đi, về, đứng, khóc) thì dùng [Người を]; nếu là Ngoại động từ đã có tân ngữ を rồi (ăn cơm, viết báo cáo) thì tránh lặp hai chữ を bằng cách đổi người sang [Người に]!',
    formulaSteps: [
      'Bước 1 (Chia Thể sai khiến): Nhóm 1 cột い → cột あ + せます (い→わ: 行かせます) | Nhóm 2 bỏ ます + させます (食べさせます) | Nhóm 3: させます / 来させます.',
      'Bước 2 (Chọn trợ từ cho người): Tự động từ → [Người] + を + Vさせます  |  Ngoại động từ → [Người] + に + [Vật] を + Vさせます.',
      'Bước 3 (Xin phép làm gì): [V sai khiến thể て] + いただけませんか (lịch sự nhất: "Xin hãy cho phép tôi được làm...") / ください.',
      'Bước 4 (Mong chờ): [Danh từ / Vること] + を 楽しみに しています.',
    ],
    pitfalls: [
      '❌ Sai: 部長は わたしを レポートを 書かせました。(Để 2 trợ từ を liên tiếp trong cùng một mệnh đề)',
      '✅ Đúng: 部長は わたしに レポートを 書かせました。(Động từ có tân ngữ を sẵn → người thực hiện phải dùng に!)',
      '❌ Sai: Dễ nhầm đuôi Bị động (られる) với Sai khiến (させる).',
      '✅ Đúng: Nhớ mẹo "SAi khiến = SAsê (せる/させる); Bị động = RArê (れる/られる)".',
    ],
  },

  // ======================== BÀI 49 ========================
  {
    lessons: [49],
    match: /Tôn kính ngữ|お \[V bỏ ます\] に なります|Vられます|いらっしゃ|quy tắc cấm kỵ/,
    essence:
      'Tôn kính ngữ (尊敬語 - Bài 49) là cách NÂNG CAO hành động của ĐỐI PHƯƠNG (khách hàng, sếp, thầy cô, bác sĩ) để bày tỏ sự kính trọng — tuyệt đối KHÔNG BAO GIỜ dùng Tôn kính ngữ để nói về hành động của BẢN THÂN mình! Có 3 tầng: (1) Dùng 6 động từ đặc biệt bất quy tắc (いらっしゃる, おっしゃる, 召し上がる, ご覧になる, なさる, くださる); (2) Công thức chung [お V bỏ ます になります]; (3) Dùng Thể bị động [Vられます].',
    formulaSteps: [
      'Bước 1 (Động từ đặc biệt): 行く・来る・いる → いらっしゃいます | 食べる・飲む → 召し上がります | 言う → おっしゃいます | 見る → ご覧になります | する → なさいます.',
      'Bước 2 (Công thức chung): お + [V bỏ ます] + に なります (hoặc ご + [Danh động từ Hán-Nhật] + に なります).',
      'Bước 3 (Mời khách lịch sự & Đang làm): Mời → お + [V bỏ ます] + ください  |  Đang làm → Vて + いらっしゃいます.',
      'Bước 4 (Kính ngữ nhẹ): Chia sang thể bị động [Vられます] (tuy nhiên các động từ có 1 âm trước ます như います/みます không dùng cách này).',
    ],
    pitfalls: [
      '❌ Sai: わたしは あした 大阪へ いらっしゃいます。(Tự tôn kính hóa hành động của chính mình!)',
      '✅ Đúng: 社長が あした 大阪へ いらっしゃいます。(Tôn kính ngữ CHỈ dùng cho người trên / khách hàng / đối phương, KHÔNG dùng cho mình hoặc người nhà mình khi nói với người ngoài)',
      '❌ Sai: お 説明に なります。(Dùng nhầm tiền tố thuần Nhật お trước từ Hán-Nhật します)',
      '✅ Đúng: ご 説明に なります / ご 説明ください。(Từ Hán-Nhật đi với ご, động từ thuần Nhật đi với お)',
    ],
  },

  // ======================== BÀI 50 ========================
  {
    lessons: [50],
    match: /Khiêm nhường ngữ|お \[V bỏ ます\] します|おります|ございます|Phân biệt tổng hợp|いたし/,
    essence:
      'Khiêm nhường ngữ (謙譲語 - Bài 50) hoàn thiện mảnh ghép còn lại của Kính ngữ Nhật Bản: dùng để HẠ THẤP hành động của CHÍNH BẢN THÂN MÌNH (hoặc người nhà/đồng nghiệp cùng công ty mình) khi hành động đó HƯỚNG TỚI đối phương (gửi báo cáo cho sếp, đến thăm khách hàng, xem tài liệu của thầy). Kèm với thể lịch sự trang trọng 丁寧語 (～ております, ～でございます) chuẩn tác phong công sở Nhật.',
    formulaSteps: [
      'Bước 1 (Động từ đặc biệt cho mình): 行く・来る → 参ります | いる → おります | 言う → 申します | する → いたします | 見る → 拝見します | 聞く・訪問 → 伺います.',
      'Bước 2 (Làm giúp / hướng tới đối phương): お + [V bỏ ます] + します / いたします  |  ご + [Danh động từ Hán-Nhật] + します / いたします.',
      'Bước 3 (Lịch sự trang trọng 丁寧語): あります → ございます  |  Vています → Vて おります.',
      'Bước 4 (Phân biệt 2 chiều Kính ngữ): Hành động CỦA KHÁCH/SẾP → Tôn kính ngữ (Bài 49)  |  Hành động CỦA MÌNH → Khiêm nhường ngữ (Bài 50).',
    ],
    pitfalls: [
      '❌ Sai: 先生、コーヒーを お飲みします。(Dùng nhầm từ tự nhiên 飲みます làm khiêm nhường cho mình khi lẽ ra phải mời khách!)',
      '✅ Đúng: Cẩn thận NGƯỜI THỰC HIỆN hành động: Nếu thầy uống → 召し上がります; nếu mình bê/đưa cho thầy → お持ちします.',
      '❌ Sai: 部長は もう 会議室に 参りました。(Dùng Khiêm nhường ngữ cho hành động của sếp!)',
      '✅ Đúng: 部長は もう 会議室に いらっしゃいました。(Hành động của sếp luôn dùng Tôn kính ngữ)',
    ],
  },
];

/**
 * Splits a Japanese example sentence into readable particle/phrase chunks
 * so beginners can see how each word & particle snaps together.
 */
function dissectJapaneseSentence(jp: string): string {
  const clean = jp.trim();
  const annotated = clean
    .replace(/([、。])/g, '$1 ')
    // Highlight standalone particles (typically followed by space in Minna sentences)
    .replace(/([はがをにへでとも])(?=\s|$)/g, '【$1】')
    .replace(
      /(から|まで|までに|より|ほど|ので|のに|ながら|ために|ように|ばかり|ところです|そうです|ようです|はずです|つもりです|予定です|まえに|あとで|とおりに|てはいけません|てもいいです|てください|ています|てあります|ておきます|てしまいます|てみます|てきます|なければなりません|なくてもいいです|ことができます|ことがあります|ほうがいいです|かもしれません|と思います|と言いました)/g,
      ' [$1] ',
    )
    .replace(/\s+/g, ' ')
    .trim();
  return annotated;
}

function buildExampleDissection(
  examples: ExamplePair[],
  pattern: string,
  structure?: string,
  patternHint?: string,
): string[] {
  const lines: string[] = [];
  const chosen = examples.slice(0, 2);

  chosen.forEach((ex, idx) => {
    const chunked = dissectJapaneseSentence(ex.jp);
    lines.push(`• Ví dụ ${idx + 1}: 「${ex.jp}」`);
    lines.push(`  ↳ Dịch nghĩa: "${ex.vi}"`);
    lines.push(`  ↳ Tách cụm từ & trợ từ chốt: ${chunked}`);
    if (idx === 0 && structure) {
      lines.push(`  ↳ Khớp công thức (${pattern}): ${structure}`);
    }
  });

  if (patternHint) {
    lines.push(`• Góc nhìn nhanh: ${patternHint}`);
  }

  return lines;
}

export function buildDeepGrammarExplanation(
  lessonOrder: number,
  g: GrammarSeedItem,
  detailExtraExplanation?: string,
  allExamples?: ExamplePair[],
): string {
  const targetText = `${g.pattern} ${g.meaningVi}`;

  const matched =
    DEEP_TOPICS.find(
      (t) => (!t.lessons || t.lessons.includes(lessonOrder)) && t.match.test(targetText),
    ) ??
    DEEP_TOPICS.find(
      (t) => t.lessons && t.lessons.includes(lessonOrder),
    );

  const rawBase = [g.explanation, detailExtraExplanation]
    .filter(Boolean)
    .join(' ')
    .trim();

  const essenceParts: string[] = [];
  if (matched?.essence) {
    essenceParts.push(matched.essence);
  }
  if (rawBase) {
    essenceParts.push(`Điểm trọng tâm bài ${lessonOrder}: ${rawBase}`);
  }

  const formulaSteps = matched?.formulaSteps?.length
    ? matched.formulaSteps
    : [
        `Bước 1: Nắm chắc cấu trúc khung: ${g.structure || g.pattern}.`,
        'Bước 2: Xác định đúng dạng chia của từ đứng trước mẫu (Thể thông thường / Thể ます / Thể て / Thể ない / Danh từ + の).',
        'Bước 3: Chốt thì (hiện tại/quá khứ) và mức độ lịch sự (です/ます hay thông thường) ở cuối câu.',
      ];

  const examples = allExamples && allExamples.length > 0 ? allExamples : g.examples;
  const dissectionLines = buildExampleDissection(
    examples,
    g.pattern,
    g.structure,
    matched?.patternHint,
  );

  const pitfalls = matched?.pitfalls?.length
    ? matched.pitfalls
    : [
        '💡 Kiểm tra trợ từ đi kèm và dạng chia từ đứng ngay trước mẫu câu — đây là chỗ người học dễ mất điểm nhất khi làm bài tập tổng hợp.',
      ];

  return [
    `【Bản chất & Khi nào dùng】\n${essenceParts.join('\n')}`,
    `【Cách ghép & Quy tắc chia】\n${formulaSteps.join('\n')}`,
    `【Phân tích ví dụ từng phần】\n${dissectionLines.join('\n')}`,
    `【Bẫy thường gặp & Phân biệt】\n${pitfalls.join('\n')}`,
  ].join('\n\n');
}
