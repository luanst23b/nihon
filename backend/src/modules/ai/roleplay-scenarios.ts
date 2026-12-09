export type RoleplayCategory = 'free' | 'life' | 'office' | 'interview';

export const ROLEPLAY_SCENARIO_IDS = [
  'free',
  'daily',
  'hobby_travel',
  'debate_news',
  'restaurant',
  'konbini',
  'station',
  'hospital',
  'pharmacy',
  'bank',
  'post_office',
  'city_hall',
  'apartment',
  'hair_salon',
  'izakaya',
  'complaint_return',
  'office',
  'keigo_call',
  'hourensou',
  'meeting_opinion',
  'late_leave',
  'client_visit',
  'negotiation',
  'apology_business',
  'presentation',
  'it_standup',
  'baito_interview',
  'engineer_interview',
  'tokutei_interview',
  'senmon_admission',
  'immigration',
  'apartment_neighbor',
  // 21 additional N5 -> N1 real-world immersion scenarios (53 total / 52 Studio)
  'anime_manga_talk',
  'culture_etiquette',
  'tech_society_future',
  'supermarket',
  'train_delay',
  'gym_registration',
  'lost_found',
  'dentist_clinic',
  'driving_license',
  'typhoon_disaster',
  'tax_pension',
  'nomikai_manners',
  'sick_leave_call',
  'expense_reimbursement',
  'requirement_clarification',
  'incident_postmortem',
  'salary_evaluation',
  'jlpt_speaking_test',
  'scholarship_interview',
  'university_seminar',
  'executive_final_round',
] as const;

export type RoleplayScenario = (typeof ROLEPLAY_SCENARIO_IDS)[number];

export interface RoleplaySuggestedReply {
  jp: string;
  romaji: string;
  vi: string;
}

export interface RoleplayTurnScript {
  match?: RegExp;
  jpReply: string;
  romaji: string;
  viMeaning: string;
  coachingTip: string;
  suggestedReplies: RoleplaySuggestedReply[];
}

export interface RoleplayScenarioDefinition {
  id: RoleplayScenario;
  category: RoleplayCategory;
  categoryLabel: string;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  title: string;
  setting: string;
  roleAi: string;
  roleUser: string;
  missionVi: string;
  keyVocab: string[];
  opener: RoleplayTurnScript;
  turns: RoleplayTurnScript[];
}

export interface RoleplayScenarioPublic {
  id: RoleplayScenario;
  category: RoleplayCategory;
  categoryLabel: string;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  title: string;
  setting: string;
  roleAi: string;
  roleUser: string;
  missionVi: string;
  keyVocab: string[];
  opener: RoleplayTurnScript;
}

function makeScenario(
  def: RoleplayScenarioDefinition,
): RoleplayScenarioDefinition {
  return def;
}

export const ROLEPLAY_SCENARIOS: Record<
  RoleplayScenario,
  RoleplayScenarioDefinition
> = {
  free: makeScenario({
    id: 'free',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N5',
    title: 'Haru Sensei 1-1 — Trò chuyện tự nhiên & Kiểm tra phản xạ',
    setting: 'Lớp học riêng 1-1 cùng Giáo viên Haru Sensei',
    roleAi:
      'Giáo viên tiếng Nhật 1-1 siêu lém lỉnh, nói chuyện kiểu "láo láo duyên dáng" (Haru Sensei)',
    roleUser: 'Học viên luyện giao tiếp tự nhiên và thử trình cùng Sensei',
    missionVi:
      'Nói chuyện tự nhiên bằng tiếng Việt hoặc tiếng Nhật để Sensei bắt bài, cà khịa vui khi sai và sửa phát âm 1-1 cực thấm.',
    keyVocab: ['こんにちは', '日本語 (tiếng Nhật)', 'チェックしましょう'],
    opener: {
      jpReply:
        'こんにちは！ハル先生です。今日は日本語でもベトナム語でも、何でも気軽に話しましょう！調子はどうですか？',
      romaji:
        'Konnichiwa! Haru-sensei desu. Kyou wa Nihongo demo Betonamugo demo, nandemo kigaru ni hanashimashou! Choushi wa dou desu ka?',
      viMeaning:
        'Ê hê hê! Haru Sensei đây! 😎🇯🇵 Hôm nay cứ thoải mái nói chuyện bằng tiếng Nhật hay tiếng Việt nhé! Đừng ngại sai, cũng đừng sợ quê! Ở đây không có chê bai, chỉ có vừa học vừa cười, sai đâu sửa đó, càng nói càng giỏi! Nào, khởi động cái miệng lên! Hôm nay muốn tám chuyện bằng tiếng Nhật hay thử thách Sensei đây? 😂🔥',
      coachingTip:
        'Bạn có thể kể chuyện đời thường, bấm 3 nút chủ đề ngẫu nhiên bên trên, hoặc nhắn "Sensei kiểm tra mình đi!" xem bạn trụ được mấy câu bẫy nhé 😆.',
      suggestedReplies: [],
    },
    turns: [],
  }),

  daily: makeScenario({
    id: 'daily',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N5',
    title: 'Làm quen & trò chuyện đời sống hằng ngày',
    setting: 'Quán cà phê cùng bạn Nhật',
    roleAi: 'Bạn người Nhật mới quen tên Kenji',
    roleUser: 'Du học sinh / kỹ sư Việt Nam tại Nhật',
    missionVi:
      'Giới thiệu bản thân, quê hương Việt Nam và rủ bạn đi chơi cuối tuần.',
    keyVocab: ['出身 (quê quán)', '趣味 (sở thích)', '〜ませんか'],
    opener: {
      jpReply: 'こんにちは！日本語がとても上手ですね。どちらから来ましたか？',
      romaji:
        'Konnichiwa! Nihongo ga totemo jouzu desu ne. Dochira kara kimashita ka?',
      viMeaning: 'Xin chào! Tiếng Nhật của bạn giỏi quá. Bạn từ đâu tới vậy?',
      coachingTip:
        'Khi được khen, người Nhật thường khiêm tốn đáp: 「いいえ、まだまだです」 (Không đâu, tôi vẫn còn kém lắm ạ).',
      suggestedReplies: [
        {
          jp: 'いいえ、まだまだです。ベトナムから来ました。',
          romaji: 'Iie, madamada desu. Betonamu kara kimashita.',
          vi: 'Không đâu, vẫn còn kém lắm ạ. Mình đến từ Việt Nam.',
        },
        {
          jp: '日本が大好きです！',
          romaji: 'Nihon ga daisuki desu!',
          vi: 'Mình rất thích Nhật Bản!',
        },
      ],
    },
    turns: [
      {
        match: /ベトナム|日本|大好き|まだまだ|出身|から来ました|việt nam/i,
        jpReply: 'ベトナムですか！いいですね。休みの日は何をしていますか？',
        romaji:
          'Betonamu desu ka! Ii desu ne. Yasumi no hi wa nani o shite imasu ka?',
        viMeaning: 'Việt Nam à! Tuyệt quá. Ngày nghỉ bạn thường làm gì?',
        coachingTip:
          'Dùng mẫu 「〜たり〜たりします」 hoặc 「〜のが好きです」 để kể sở thích nhé!',
        suggestedReplies: [
          {
            jp: '映画を見たり、日本語を勉強したりします。',
            romaji: 'Eiga o mitari, Nihongo o benkyou shitari shimasu.',
            vi: 'Mình xem phim và học tiếng Nhật.',
          },
          {
            jp: '日本の料理を作るのが好きです。',
            romaji: 'Nihon no ryouri o tsukuru no ga suki desu.',
            vi: 'Mình thích nấu món ăn Nhật.',
          },
        ],
      },
      {
        match: /映画|勉強|料理|音楽|旅行|好き|趣味|thích|phim/i,
        jpReply: 'すごいですね！今度いっしょにコーヒーを飲みに行きませんか？',
        romaji: 'Sugoi desu ne! Kondo issho ni koohii o nomi ni ikimasen ka?',
        viMeaning: 'Tuyệt vời quá! Lần tới chúng mình cùng đi uống cà phê nhé?',
        coachingTip:
          'Mẫu rủ rê: 「〜ませんか」 -> Đồng ý vui vẻ bằng 「ええ、いいですね！行きましょう！」.',
        suggestedReplies: [
          {
            jp: 'ええ、いいですね！行きましょう！',
            romaji: 'Ee, ii desu ne! Ikimashou!',
            vi: 'Vâng, tuyệt quá! Đi thôi!',
          },
        ],
      },
    ],
  }),

  hobby_travel: makeScenario({
    id: 'hobby_travel',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N3',
    title: 'Chia sẻ kế hoạch du lịch Kyoto & ẩm thực',
    setting: 'Sân ga tàu Shinkansen chuẩn bị đi du lịch',
    roleAi: 'Đồng nghiệp người Nhật sành du lịch Kyoto',
    roleUser: 'Người đang hỏi kinh nghiệm du lịch và đặc sản địa phương',
    missionVi: 'Hỏi gợi ý địa điểm đẹp ở Kyoto và cách đặt vé tham quan trước.',
    keyVocab: ['おすすめ (gợi ý)', '予約 (đặt trước)', '名物 (đặc sản)'],
    opener: {
      jpReply: '来週、京都へ旅行に行くそうですね。もうホテルは予約しましたか？',
      romaji:
        'Raishuu, Kyouto e ryokou ni iku sou desu ne. Mou hoteru wa yoyaku shimashita ka?',
      viMeaning:
        'Nghe nói tuần sau bạn đi du lịch Kyoto à? Bạn đã đặt khách sạn chưa?',
      coachingTip:
        'Dùng 「まだですが、…しようと思っています」 để nói dự định sắp làm (N4–N3).',
      suggestedReplies: [
        {
          jp: 'はい、もう予約しました。京都のおすすめを教えてもらえませんか？',
          romaji:
            'Hai, mou yoyaku shimashita. Kyouto no osusume o oshiete moraemasen ka?',
          vi: 'Vâng, mình đặt rồi. Bạn gợi ý giúp mình chỗ hay ở Kyoto được không?',
        },
        {
          jp: 'これから探そうと思っています。',
          romaji: 'Kore kara sagasou to omotte imasu.',
          vi: 'Mình đang định từ giờ mới tìm đây.',
        },
      ],
    },
    turns: [
      {
        match: /おすすめ|予約|ホテル|場所|観光|行く|kyoto|du lịch/i,
        jpReply:
          '嵐山の竹林と清水寺が有名ですよ。朝早く行くと空いていて綺麗です。',
        romaji:
          'Arashiyama no chikurin to Kiyomizu-dera ga yuumei desu yo. Asa hayaku iku to suite ite kirei desu.',
        viMeaning:
          'Rừng trúc Arashiyama và chùa Kiyomizu nổi tiếng lắm. Đi sáng sớm sẽ vắng và đẹp nữa.',
        coachingTip:
          'Phản hồi tự nhiên với câu cảm thán 「それは楽しみですね！」 hoặc hỏi về món ăn.',
        suggestedReplies: [
          {
            jp: '朝早く行くようにします。美味しい名物は何ですか？',
            romaji:
              'Asa hayaku iku you ni shimasu. Oishii meibutsu wa nan desu ka?',
            vi: 'Mình sẽ cố gắng đi từ sáng sớm. Đặc sản ngon ở đó là gì vậy?',
          },
        ],
      },
    ],
  }),

  debate_news: makeScenario({
    id: 'debate_news',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N2',
    title: 'Thảo luận về làm việc từ xa & AI tại Nhật',
    setting: 'Phiên trao đổi tiếng Nhật trình độ cao N2–N1',
    roleAi: 'Đồng nghiệp/chuyên gia Nhật thích tranh luận lịch sự',
    roleUser: 'Ứng viên thể hiện quan điểm cá nhân bằng lập luận N2–N1',
    missionVi:
      'Nêu ưu điểm, nhược điểm của AI/Remote work và dùng mẫu 「〜一方で」「〜ものの」.',
    keyVocab: ['効率的 (hiệu quả)', '一方で (mặt khác)', 'コミュニケーション'],
    opener: {
      jpReply:
        '最近、日本の企業でもAIや在宅勤務が急速に広がっていますが、どう思われますか？',
      romaji:
        'Saikin, Nihon no kigyou demo AI ya zaitaku kinmu ga kyuusoku ni hirogatte imasu ga, dou omowaremasu ka?',
      viMeaning:
        'Gần đây các công ty Nhật cũng áp dụng AI và làm việc từ xa rất nhanh, bạn nghĩ sao?',
      coachingTip:
        'Áp dụng cấu trúc N2 「確かに〜が、その一方で…」 (Đúng là… nhưng mặt khác…).',
      suggestedReplies: [
        {
          jp: '確かに通勤時間が減って効率的な一方で、雑談が減るという課題もありますね。',
          romaji:
            'Tashika ni tsuukin jikan ga hette kouritsuteki na ippou de, zatsudan ga heru to iu kadai mo arimasu ne.',
          vi: 'Đúng là giảm thời gian đi lại nên hiệu quả hơn, nhưng mặt khác cũng có vấn đề là ít trò chuyện trực tiếp hơn.',
        },
      ],
    },
    turns: [
      {
        match: /一方|効率|課題|便利|AI|在宅|意見|đồng ý|hiệu quả/i,
        jpReply:
          'なるほど。ではAIを活用しつつ、人間ならではの強みはどう活かすのがよいでしょうか？',
        romaji:
          'Naruhodo. Dewa AI o katsuyou shitsutsu, ningen nara dewa no tsuyomi wa dou ikasu no ga yoi deshou ka?',
        viMeaning:
          'Ra vậy. Thế vừa tận dụng AI vừa phát huy thế mạnh riêng của con người như thế nào sẽ tốt hơn?',
        coachingTip:
          'Thử dùng mẫu 「〜つつも」 hoặc 「〜を踏まえて」 để kết luận sắc bén.',
        suggestedReplies: [
          {
            jp: '単純作業はAIに任せつつ、共感力や創造性を磨くべきだと思います。',
            romaji:
              'Tanjun sagyou wa AI ni makasetsutsu, kyoukanryoku ya souzousei o migaku beki da to omoimasu.',
            vi: 'Tôi nghĩ vừa giao việc lặp lại cho AI, vừa nên rèn luyện sự đồng cảm và tính sáng tạo.',
          },
        ],
      },
    ],
  }),

  restaurant: makeScenario({
    id: 'restaurant',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Đặt bàn & gọi món ở nhà hàng Nhật',
    setting: 'Nhà hàng Ramen & Izakaya tại Tokyo',
    roleAi: 'Nhân viên phục vụ nhà hàng nhiệt tình',
    roleUser: 'Khách hàng đến dùng bữa',
    missionVi: 'Báo số người, gọi món, hỏi gợi ý và xin thanh toán.',
    keyVocab: [
      '人数 (số người)',
      'おすすめ (món gợi ý)',
      'お会計 (thanh toán)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！何名様ですか？',
      romaji: 'Irasshaimase! Nanmeisama desu ka?',
      viMeaning: 'Kính chào quý khách! Quý khách đi mấy người ạ?',
      coachingTip:
        'Dùng ひとり (1 người), ふたり (2 người), hoặc số + にん (3 người: さんにん).',
      suggestedReplies: [
        {
          jp: 'ひとりです。',
          romaji: 'Hitori desu.',
          vi: 'Tôi đi một mình ạ.',
        },
        {
          jp: 'ふたりです。',
          romaji: 'Futari desu.',
          vi: 'Chúng tôi đi hai người ạ.',
        },
      ],
    },
    turns: [
      {
        match: /人|ひとり|ふたり|にん|meisama|1|2|3|hitori|futari/i,
        jpReply: 'かしこまりました。お席へどうぞ。ご注文はお決まりですか？',
        romaji:
          'Kashikomarimashita. Oseki e douzo. Gochuumon wa okimari desu ka?',
        viMeaning:
          'Vâng ạ. Mời quý khách vào bàn. Quý khách đã chọn món chưa ạ?',
        coachingTip:
          'Khi gọi món, hãy dùng danh từ món + を + お願いします hoặc ください.',
        suggestedReplies: [
          {
            jp: 'ラーメンをひとつお願いします。',
            romaji: 'Raamen o hitotsu onegaishimasu.',
            vi: 'Cho tôi 1 tô ramen ạ.',
          },
          {
            jp: 'おすすめは何ですか？',
            romaji: 'Osusume wa nan desu ka?',
            vi: 'Món gợi ý của quán là gì ạ?',
          },
        ],
      },
      {
        match:
          /ラーメン|すし|うどん|カレー|お水|みず|おすすめ|メニュー|お願い|ください|chọn|món/i,
        jpReply:
          'はい、かしこまりました。少々お待ちください。ほかにもご注文はありますか？',
        romaji:
          'Hai, kashikomarimashita. Shoushou omachi kudasai. Hoka ni mo gochuumon wa arimasu ka?',
        viMeaning:
          'Vâng, tôi ghi nhận ngay ạ. Xin vui lòng đợi một lát. Quý khách có gọi thêm gì nữa không?',
        coachingTip:
          'Nếu đủ rồi, nói 「だいじょうぶです」 hoặc xin tính tiền bằng 「お会計お願いします」.',
        suggestedReplies: [
          {
            jp: 'お会計をお願いします。',
            romaji: 'Okaikei o onegaishimasu.',
            vi: 'Cho tôi thanh toán ạ.',
          },
          {
            jp: 'だいじょうぶです。ありがとう。',
            romaji: 'Daijoubu desu. Arigatou.',
            vi: 'Không, vậy đủ rồi. Cảm ơn bạn.',
          },
        ],
      },
      {
        match: /会計|いくら|カード|お金|tính tiền|thanh toán/i,
        jpReply:
          'お会計は１,２５０円になります。ありがとうございました！またお越しください。',
        romaji:
          'Okaikei wa sen nihyaku gojuu en ni narimasu. Arigatou gozaimashita!',
        viMeaning:
          'Tổng hóa đơn là 1.250 yên ạ. Xin cảm ơn và hẹn gặp lại quý khách!',
        coachingTip:
          'Khi rời quán nói ngắn gọn: 「ごちそうさまでした！」 (Cảm ơn vì bữa ăn ngon).',
        suggestedReplies: [
          {
            jp: 'ごちそうさまでした！',
            romaji: 'Gochisousama deshita!',
            vi: 'Cảm ơn vì bữa ăn rất ngon ạ!',
          },
        ],
      },
    ],
  }),

  konbini: makeScenario({
    id: 'konbini',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Mua sắm & thanh toán tại Konbini',
    setting: 'Quầy thu ngân 7-Eleven / Lawson tại Nhật',
    roleAi: 'Nhân viên thu ngân cửa hàng tiện lợi',
    roleUser: 'Khách mua cơm hộp và đồ uống',
    missionVi:
      'Trả lời câu hỏi hâm nóng cơm, lấy túi nilon và chọn phương thức thanh toán.',
    keyVocab: [
      'あたためますか (hâm nóng)',
      'レジ袋 (túi nilon)',
      'カード (thẻ)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！お弁当はあたためますか？',
      romaji: 'Irasshaimase! Obentou wa atatamemasu ka?',
      viMeaning:
        'Kính chào quý khách! Quý khách có muốn hâm nóng hộp cơm không ạ?',
      coachingTip:
        'Trả lời 「はい、お願いします」 (Có, nhờ bạn) hoặc 「いいえ、大丈夫です」 (Không sao ạ).',
      suggestedReplies: [
        {
          jp: 'はい、お願いします。',
          romaji: 'Hai, onegaishimasu.',
          vi: 'Vâng, nhờ bạn hâm giúp mình.',
        },
        {
          jp: 'いいえ、大丈夫です。',
          romaji: 'Iie, daijoubu desu.',
          vi: 'Không, không cần đâu ạ.',
        },
      ],
    },
    turns: [
      {
        match: /はい|いいえ|お願い|大丈夫|だいじょうぶ|có|không/i,
        jpReply: 'かしこまりました。レジ袋はご利用ですか？',
        romaji: 'Kashikomarimashita. Rejibukuro wa goriyou desu ka?',
        viMeaning: 'Vâng ạ. Quý khách có dùng túi nilon không ạ?',
        coachingTip:
          'Ở Nhật túi nilon tính phí ~3–5 yên. Nếu có túi sẵn bạn nói 「袋はいりません」.',
        suggestedReplies: [
          {
            jp: '一枚お願いします。',
            romaji: 'Ichimai onegaishimasu.',
            vi: 'Cho tôi 1 túi ạ.',
          },
          {
            jp: '袋はいりません。',
            romaji: 'Fukuro wa irimasen.',
            vi: 'Tôi không cần túi ạ.',
          },
        ],
      },
      {
        match: /袋|一枚|いりません|カード|スイカ|パスモ|現金|túi|thẻ/i,
        jpReply: 'お会計は６５０円です。お支払い方法はお決まりですか？',
        romaji:
          'Okaikei wa roppyaku gojuu en desu. Oshiharai houhou wa okimari desu ka?',
        viMeaning:
          'Tổng cộng 650 yên ạ. Quý khách thanh toán bằng hình thức nào ạ?',
        coachingTip:
          'Trả bằng tiền mặt 「現金で」, thẻ 「カードで」 hoặc thẻ tàu 「Suicaで」.',
        suggestedReplies: [
          {
            jp: 'カードでお願いします。',
            romaji: 'Kaado de onegaishimasu.',
            vi: 'Thanh toán bằng thẻ ạ.',
          },
          {
            jp: '現金でお願いします。',
            romaji: 'Genkin de onegaishimasu.',
            vi: 'Bằng tiền mặt ạ.',
          },
        ],
      },
    ],
  }),

  station: makeScenario({
    id: 'station',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Hỏi đường & mua vé tại ga tàu',
    setting: 'Nhà ga Shinjuku, Tokyo',
    roleAi: 'Nhân viên trực cửa soát vé nhà ga',
    roleUser: 'Hành khách tìm sân ga và hỏi giá vé',
    missionVi:
      'Hỏi đường tới ga Shibuya / Tokyo, hỏi số sân ga và thời gian tàu chạy.',
    keyVocab: ['何番線 (sân ga số mấy)', '乗り換え (đổi tàu)', '出口 (lối ra)'],
    opener: {
      jpReply: 'こんにちは！どちらへ行かれますか？お手伝いしましょうか？',
      romaji: 'Konnichiwa! Dochira e ikaremasu ka? Otetsudai shimashou ka?',
      viMeaning:
        'Xin chào! Bạn định đi đâu vậy? Tôi có thể giúp gì cho bạn không?',
      coachingTip:
        'Dùng 「〜へ行きたいんですが…」 (Tôi muốn đi tới ~ thì đi đường nào?) rất tự nhiên.',
      suggestedReplies: [
        {
          jp: '渋谷駅へ行きたいんですが、何番線ですか？',
          romaji: 'Shibuya-eki e ikitai n desu ga, nanbansen desu ka?',
          vi: 'Tôi muốn đi đến ga Shibuya, ở sân ga số mấy vậy ạ?',
        },
        {
          jp: '東京までいくらですか？',
          romaji: 'Toukyou made ikura desu ka?',
          vi: 'Đến Tokyo giá vé bao nhiêu ạ?',
        },
      ],
    },
    turns: [
      {
        match: /駅|渋谷|東京|大阪|どこ|行きたい|切符|いくら|何番線|ga|vé/i,
        jpReply:
          '山手線の３番線ですよ。切符は２００円で、あと５分で電車が来ます。',
        romaji:
          'Yamanote-sen no sanbansen desu yo. Kippu wa nihyaku en de, ato gofun de densha ga kimasu.',
        viMeaning:
          'Tuyến Yamanote ở sân ga số 3 bạn nhé. Vé 200 yên và 5 phút nữa tàu tới.',
        coachingTip:
          'Xác nhận lại bằng 「〜番線ですね。ありがとうございます！」 để tránh nhầm sân ga.',
        suggestedReplies: [
          {
            jp: '３番線ですね。ありがとうございます！',
            romaji: 'Sanbansen desu ne. Arigatou gozaimasu!',
            vi: 'Sân ga số 3 đúng không ạ. Cảm ơn bạn rất nhiều!',
          },
          {
            jp: '乗り換えは必要ですか？',
            romaji: 'Norikae wa hitsuyou desu ka?',
            vi: 'Có cần phải đổi tàu không ạ?',
          },
        ],
      },
    ],
  }),

  hospital: makeScenario({
    id: 'hospital',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Khám bệnh & mô tả triệu chứng ở phòng khám',
    setting: 'Bệnh viện nội khoa (Naika) tại Nhật',
    roleAi: 'Bác sĩ phòng khám nhẹ nhàng',
    roleUser: 'Bệnh nhân đi khám cảm cúm / đau bụng',
    missionVi:
      'Mô tả triệu chứng (sốt, ho, đau họng), thời gian phát bệnh và hỏi dị ứng thuốc.',
    keyVocab: [
      '熱がある (bị sốt)',
      '喉が痛い (đau họng)',
      '保険証 (thẻ bảo hiểm)',
    ],
    opener: {
      jpReply: 'こんにちは。今日はどうされましたか？いつから体調が悪いですか？',
      romaji:
        'Konnichiwa. Kyou wa dou saremashita ka? Itsu kara taichou ga warui desu ka?',
      viMeaning:
        'Chào bạn. Hôm nay bạn thấy trong người thế nào? Bạn bị mệt từ khi nào vậy?',
      coachingTip:
        'Dùng 「昨日から頭が痛くて、熱があります」 để nối hai triệu chứng bằng thể て.',
      suggestedReplies: [
        {
          jp: '昨日から熱があって、喉も痛いです。',
          romaji: 'Kinou kara netsu ga atte, nodo mo itai desu.',
          vi: 'Từ hôm qua tôi bị sốt và cũng đau họng nữa ạ.',
        },
        {
          jp: '今朝から胃が痛くて気分が悪いです。',
          romaji: 'Kesa kara i ga itakute kibun ga warui desu.',
          vi: 'Từ sáng nay tôi bị đau dạ dày và thấy buồn nôn/khó chịu.',
        },
      ],
    },
    turns: [
      {
        match: /熱|痛|喉|頭|咳|昨日|今朝|胃|sốt|đau/i,
        jpReply:
          '風邪のようですね。薬のアレルギーや、今飲んでいる薬はありますか？',
        romaji:
          'Kaze no you desu ne. Kusuri no arerugii ya, ima nonde iru kusuri wa arimasu ka?',
        viMeaning:
          'Có vẻ bạn bị cảm rồi. Bạn có bị dị ứng thuốc hay đang uống thuốc gì không?',
        coachingTip:
          'Trả lời rõ 「アレルギーはありません」 (Không dị ứng) và hỏi số ngày uống thuốc.',
        suggestedReplies: [
          {
            jp: 'アレルギーはありません。何日分のお薬が出ますか？',
            romaji:
              'Arerugii wa arimasen. Nannichibun no okusuri ga demasu ka?',
            vi: 'Tôi không bị dị ứng. Bác sĩ kê thuốc cho mấy ngày ạ?',
          },
        ],
      },
    ],
  }),

  pharmacy: makeScenario({
    id: 'pharmacy',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Mua thuốc & hỏi liều dùng tại Drugstore',
    setting: 'Hiệu thuốc Matsumoto Kiyoshi / Tsuruha',
    roleAi: 'Dược sĩ tư vấn thuốc tại quầy',
    roleUser: 'Khách mua thuốc ho / giảm đau không kê đơn',
    missionVi: 'Hỏi loại thuốc phù hợp và xác nhận uống trước hay sau bữa ăn.',
    keyVocab: ['食後 (sau ăn)', '副作用 (tác dụng phụ)', '眠くなる (buồn ngủ)'],
    opener: {
      jpReply: 'いらっしゃいませ。お薬をお探しですか？どのような症状ですか？',
      romaji:
        'Irasshaimase. Okusuri o osagashi desu ka? Dono you na shoujou desu ka?',
      viMeaning:
        'Xin chào quý khách. Bạn đang tìm thuốc gì? Triệu chứng ra sao ạ?',
      coachingTip:
        'Nêu rõ triệu chứng + 「〜の薬はありますか？」 để dược sĩ chọn đúng loại.',
      suggestedReplies: [
        {
          jp: '眠くなりにくい風邪薬はありますか？',
          romaji: 'Nemuku narinikui kazegusuri wa arimasu ka?',
          vi: 'Có loại thuốc cảm nào ít gây buồn ngủ không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /風邪|眠|頭痛|咳| thuốc|cảm|uống/i,
        jpReply: 'こちらがおすすめです。1日3回、食後30分以内に飲んでください。',
        romaji:
          'Kochira ga osusume desu. Ichinichi sankai, shokugo sanjuppun inai ni nonde kudasai.',
        viMeaning:
          'Loại này rất phù hợp ạ. Mỗi ngày uống 3 lần, trong vòng 30 phút sau bữa ăn nhé.',
        coachingTip:
          'Hỏi thêm xem có cần tránh gì không bằng 「気をつけることはありますか？」.',
        suggestedReplies: [
          {
            jp: 'わかりました。飲むときに気をつけることはありますか？',
            romaji:
              'Wakarimashita. Nomu toki ni ki o tsukeru koto wa arimasu ka?',
            vi: 'Tôi hiểu rồi. Khi uống có điều gì cần lưu ý không ạ?',
          },
        ],
      },
    ],
  }),

  bank: makeScenario({
    id: 'bank',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Mở tài khoản ngân hàng Nhật & làm thẻ',
    setting: 'Quầy giao dịch ngân hàng Yucho / MUFG',
    roleAi: 'Nhân viên ngân hàng lịch sự',
    roleUser: 'Khách hàng lần đầu mở tài khoản tại Nhật',
    missionVi:
      'Xuất trình thẻ ngoại kiều (在留カード), hộ chiếu và hỏi thời gian nhận thẻ ATM.',
    keyVocab: [
      '口座開設 (mở tài khoản)',
      '在留カード (thẻ ngoại kiều)',
      '暗証番号 (mã PIN)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ。本日はどのようなご用件でしょうか？',
      romaji: 'Irasshaimase. Honjitsu wa dono you na goyouken deshou ka?',
      viMeaning:
        'Kính chào quý khách. Hôm nay quý khách đến giao dịch việc gì ạ?',
      coachingTip:
        'Dùng 「新しい口座を作りたいのですが」 (Tôi muốn mở tài khoản mới ạ).',
      suggestedReplies: [
        {
          jp: '新しい口座を作りたいのですが、必要なものは何ですか？',
          romaji:
            'Atarashii kouza o tsukuritai no desu ga, hitsuyou na mono wa nan desu ka?',
          vi: 'Tôi muốn mở tài khoản mới, cần những giấy tờ gì ạ?',
        },
      ],
    },
    turns: [
      {
        match: /口座|作り|カード|必要|通帳|tài khoản/i,
        jpReply:
          '在留カードとパスポート、それに印鑑かサインが必要です。お持ちですか？',
        romaji:
          'Zairyuu kaado to pasupooto, sore ni inkan ka sain ga hitsuyou desu. Omochi desu ka?',
        viMeaning:
          'Cần thẻ lưu trú, hộ chiếu và con dấu hoặc chữ ký ạ. Bạn có mang theo không?',
        coachingTip:
          'Nộp giấy tờ và nói 「はい、持っています。キャッシュカードはいつ届きますか？」.',
        suggestedReplies: [
          {
            jp: 'はい、持っています。カードはいつ届きますか？',
            romaji: 'Hai, motte imasu. Kaado wa itsu todokimasu ka?',
            vi: 'Vâng, tôi có mang theo. Khi nào thì nhận được thẻ ạ?',
          },
        ],
      },
    ],
  }),

  post_office: makeScenario({
    id: 'post_office',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Gửi bưu phẩm & xin giao lại hàng vắng mặt',
    setting: 'Bưu điện trung tâm Nhật Bản (Yuubinkyoku)',
    roleAi: 'Nhân viên bưu điện',
    roleUser: 'Người gửi đồ về Việt Nam hoặc nhận bưu kiện',
    missionVi:
      'Hỏi phí gửi hàng không/EMS và thời gian giao hàng tới Việt Nam.',
    keyVocab: [
      '航空便 (đường hàng không)',
      '壊れ物 (đồ dễ vỡ)',
      '不在票 (giấy báo vắng)',
    ],
    opener: {
      jpReply: 'こんにちは！こちらのお荷物をお送りになりますか？',
      romaji: 'Konnichiwa! Kochira no onimotsu o ookuri ni narimasu ka?',
      viMeaning: 'Xin chào! Bạn muốn gửi kiện hàng này đi phải không ạ?',
      coachingTip: 'Nói 「ベトナムへ送りたいんですが、EMSだといくらですか？」.',
      suggestedReplies: [
        {
          jp: 'はい、ベトナムまで航空便で送りたいんですが、何日くらいかかりますか？',
          romaji:
            'Hai, Betonamu made koukuubin de okuritai n desu ga, nannichi kurai kakarimasu ka?',
          vi: 'Vâng, tôi muốn gửi đi Việt Nam bằng đường hàng không, mất khoảng mấy ngày ạ?',
        },
      ],
    },
    turns: [
      {
        match: /ベトナム|航空|日数|いくら|荷|壊|gửi/i,
        jpReply:
          'EMSなら通常3日から5日ほどで届きます。中に電池や割れ物は入っていますか？',
        romaji:
          'EMS nara tsuujou mikka kara itsuka hodo de todokimasu. Naka ni denchi ya waremono wa haitte imasu ka?',
        viMeaning:
          'Gửi EMS thường 3–5 ngày sẽ tới. Bên trong có pin hay đồ dễ vỡ không ạ?',
        coachingTip: 'Trả lời rõ thành phần gói hàng 「服とお菓子だけです」.',
        suggestedReplies: [
          {
            jp: '服とお菓子だけで、壊れ物はありません。',
            romaji: 'Fuku to okashi dake de, kowaremono wa arimasen.',
            vi: 'Chỉ có quần áo và bánh kẹo thôi, không có đồ dễ vỡ ạ.',
          },
        ],
      },
    ],
  }),

  city_hall: makeScenario({
    id: 'city_hall',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Đăng ký cư trú & bảo hiểm tại Shiyakusho',
    setting: 'Quầy tiếp nhận Tòa thị chính (Kuyakusho)',
    roleAi: 'Nhân viên hành chính quận/thành phố',
    roleUser: 'Cư dân mới chuyển tới làm thủ tục chuyển đến (転入届)',
    missionVi:
      'Hoàn tất đăng ký địa chỉ mới, xin My Number và bảo hiểm quốc dân.',
    keyVocab: [
      '転入届 (giấy chuyển đến)',
      '国民健康保険 (bảo hiểm quốc dân)',
      '住民票 (phiếu cư dân)',
    ],
    opener: {
      jpReply: 'おはようございます。本日は転入のお手続きでしょうか？',
      romaji: 'Ohayou gozaimasu. Honjitsu wa tennyuu no otetsuzuki deshou ka?',
      viMeaning:
        'Chào buổi sáng. Hôm nay bạn đến làm thủ tục đăng ký chuyển đến đúng không ạ?',
      coachingTip:
        'Dùng 「はい、先日引っ越してきました」 (Vâng, tôi mới chuyển nhà hôm trước).',
      suggestedReplies: [
        {
          jp: 'はい、先日この市に引っ越してきました。住民票もお願いできますか？',
          romaji:
            'Hai, senjitsu kono shi ni hikkoshite kimashita. Juuminhyou mo onegai dekimasu ka?',
          vi: 'Vâng, hôm trước tôi mới chuyển đến thành phố này. Cho tôi xin cấp phiếu cư dân luôn được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /引っ越|転入|住民票|保険|マイナンバー|chuyển|địa chỉ/i,
        jpReply:
          '承知しました。こちらの申請書にお名前と新しいご住所をご記入いただけますか？',
        romaji:
          'Shouchi shimashita. Kochira no shinseisho ni onamae to atarashii gojuusho o gokinyuu itadakemasu ka?',
        viMeaning:
          'Tôi rõ rồi ạ. Bạn vui lòng điền tên và địa chỉ mới vào tờ đơn này nhé.',
        coachingTip:
          'Hỏi xác nhận về bảo hiểm y tế: 「国民健康保険の手続きも今日できますか？」.',
        suggestedReplies: [
          {
            jp: '国民健康保険の加入手続きも今日ここでできますか？',
            romaji:
              'Kokumin kenkou hoken no kanyuu tetsuzuki mo kyou koko de dekimasu ka?',
            vi: 'Thủ tục tham gia bảo hiểm y tế quốc dân cũng làm ở đây hôm nay được ạ?',
          },
        ],
      },
    ],
  }),

  apartment: makeScenario({
    id: 'apartment',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: 'Xem phòng & đàm phán tiền nhà tại Fudousan',
    setting: 'Công ty bất động sản gần ga tàu',
    roleAi: 'Nhân viên môi giới bất động sản Nhật',
    roleUser: 'Khách tìm thuê căn hộ 1K gần ga',
    missionVi:
      'Nêu ngân sách thuê nhà, yêu cầu cách ga dưới 10 phút và hỏi về Shikikin/Reikin.',
    keyVocab: [
      '家賃 (tiền nhà)',
      '敷金・礼金 (tiền cọc/lễ)',
      '駅から徒歩 (đi bộ từ ga)',
    ],
    opener: {
      jpReply:
        'ご希望のお部屋は見つかりそうですか？家賃や広さのご条件をお聞かせください。',
      romaji:
        'Gokibou no oheya wa mitsukarisou desu ka? Yachin ya hirosa no gojouken o okikase kudasai.',
      viMeaning:
        'Bạn có kỳ vọng gì về căn phòng cần tìm? Hãy cho tôi biết ngân sách tiền nhà và diện tích nhé.',
      coachingTip: 'Dùng 「家賃は〜万円以内で、駅から徒歩〜分以内がいいです」.',
      suggestedReplies: [
        {
          jp: '家賃は6万円以内で、駅から歩いて10分以内の部屋を探しています。',
          romaji:
            'Yachin wa rokuman-en inai de, eki kara aruite juppun inai no heya o sagashite imasu.',
          vi: 'Tôi tìm phòng tiền thuê dưới 6 vạn yên và đi bộ từ ga dưới 10 phút ạ.',
        },
      ],
    },
    turns: [
      {
        match: /家賃|駅|分|広|敷金|礼金|部屋|nhà|phòng/i,
        jpReply:
          '駅徒歩8分で2階の南向きの1Kがありますよ。初期費用が気になる場合は敷金・礼金ゼロの物件もあります。',
        romaji: 'Eki toho happun de nikai no minamimuki no 1K ga arimasu yo.',
        viMeaning:
          'Có căn 1K tầng 2 hướng nam cách ga 8 phút đi bộ đấy ạ. Cũng có căn 0 tiền cọc/lễ nữa.',
        coachingTip:
          'Hỏi thêm xem người nước ngoài thuê được không & giờ xem phòng (内見 - ないけん).',
        suggestedReplies: [
          {
            jp: '外国人の入居は可能ですか？ぜひ内見してみたいです。',
            romaji:
              'Gaikokujin no nyuukyo wa kanou desu ka? Zehi naiken shite mitai desu.',
            vi: 'Người nước ngoài có thuê được căn đó không ạ? Tôi rất muốn đi xem phòng thực tế.',
          },
        ],
      },
    ],
  }),

  hair_salon: makeScenario({
    id: 'hair_salon',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Cắt tóc & mô tả kiểu tóc ở Salon Nhật',
    setting: 'Tiệm cắt tóc Biyoushitsu ở Tokyo',
    roleAi: 'Nhà tạo mẫu tóc Nhật Bản thân thiện',
    roleUser: 'Khách đến cắt tóc và gội đầu',
    missionVi:
      'Mô tả độ dài cần cắt, cắt mái ngắn hay dài và phản hồi sau khi xem gương.',
    keyVocab: ['前髪 (tóc mái)', '整える (tỉa gọn)', '肩ぐらい (ngang vai)'],
    opener: {
      jpReply: 'いらっしゃいませ！今日はどのような髪型にいたしましょうか？',
      romaji: 'Irasshaimase! Kyou wa dono you na kamigata ni itashimashou ka?',
      viMeaning:
        'Chào mừng quý khách! Hôm nay bạn muốn cắt kiểu tóc như thế nào ạ?',
      coachingTip:
        'Dùng 「全体的に少し短くしてください」 hoặc 「3センチぐらい切ってください」.',
      suggestedReplies: [
        {
          jp: '全体的に3センチくらい短くして、前髪は軽めにお願いします。',
          romaji:
            'Zentaiteki ni sansenchi kurai mijikaku shite, maegami wa karume ni onegaishimasu.',
          vi: 'Cắt ngắn tổng thể khoảng 3cm và tỉa nhẹ phần mái giúp tôi nhé.',
        },
      ],
    },
    turns: [
      {
        match: /短|前髪|センチ|軽|切|tóc|cắt/i,
        jpReply:
          'かしこまりました。後ろの長さはこれくらいでよろしいでしょうか？',
        romaji:
          'Kashikomarimashita. Ushiro no nagasa wa kore kurai de yoroshii deshou ka?',
        viMeaning:
          'Tôi hiểu rồi ạ. Độ dài phía sau tầm như thế này được chưa ạ?',
        coachingTip:
          'Trả lời 「ちょうどいいです！」 (Vừa đẹp lắm ạ) hoặc 「もう少し短くてもいいです」.',
        suggestedReplies: [
          {
            jp: 'ちょうどいいです！すごくすっきりしました。',
            romaji: 'Choudo ii desu! Sugoku sukkiri shimashita.',
            vi: 'Vừa đẹp luôn ạ! Thấy nhẹ đầu hẳn rồi.',
          },
        ],
      },
    ],
  }),

  izakaya: makeScenario({
    id: 'izakaya',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Tiệc liên hoan công ty tại quán Izakaya',
    setting: 'Bữa tiệc chào mừng Nomikai cùng đồng nghiệp Nhật',
    roleAi: 'Đồng nghiệp Nhật vui vẻ ngồi cạnh bạn',
    roleUser: 'Thành viên mới tham gia Nomikai',
    missionVi:
      'Gọi đồ uống khai vị (とりあえずビール / 烏龍茶), chúc rượu Kanpai và chia sẻ về đồ ăn Nhật.',
    keyVocab: ['乾杯 (cạn ly)', '食べ放題 (ăn buffet)', 'お通し (món khai vị)'],
    opener: {
      jpReply: 'まずは飲み物を頼みましょう！最初の1杯は何にしますか？',
      romaji:
        'Mazu wa nomimono o tanomimashou! Saisho no ippai wa nani ni shimasu ka?',
      viMeaning: 'Trước tiên gọi đồ uống thôi nào! Ly đầu tiên bạn uống gì?',
      coachingTip:
        'Câu kinh điển của dân văn phòng Nhật: 「とりあえずビールで！」 hoặc 「私はお茶にします」.',
      suggestedReplies: [
        {
          jp: 'とりあえず生ビールをお願いします！',
          romaji: 'Toriaezu nama biiru o onegaishimasu!',
          vi: 'Trước hết cho mình một ly bia tươi nhé!',
        },
        {
          jp: 'お酒が弱いので、烏龍茶にします。',
          romaji: 'Osake ga yowai no de, uuroncha ni shimasu.',
          vi: 'Mình uống rượu hơi yếu nên mình chọn trà ô long nhé.',
        },
      ],
    },
    turns: [
      {
        match: /ビール|茶|酒|乾杯|uống|bia/i,
        jpReply:
          'では、みんな揃いましたね！お疲れ様でした、乾杯〜！焼き鳥も食べますか？',
        romaji:
          'Dewa, minna soroimashita ne! Otsukaresama deshita, kanpai~! Yakitori mo tabemasu ka?',
        viMeaning:
          'Nào mọi người đủ cả rồi! Vất vả rồi, cạn ly nhé! Bạn ăn thêm gà xiên nướng không?',
        coachingTip:
          'Nhớ nâng ly thấp hơn sếp chút khi chạm cốc và hô 「乾杯！」 nhé.',
        suggestedReplies: [
          {
            jp: '乾杯！はい、焼き鳥が大好きなので、塩とタレ両方頼みましょう！',
            romaji:
              'Kanpai! Hai, yakitori ga daisuki nano de, shio to tare ryouhou tanomimashou!',
            vi: 'Cạn ly! Vâng, mình thích yakitori lắm nên gọi cả vị muối và vị sốt luôn nhé!',
          },
        ],
      },
    ],
  }),

  complaint_return: makeScenario({
    id: 'complaint_return',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: 'Đổi trả hàng lỗi & phản ánh lịch sự',
    setting: 'Quầy dịch vụ khách hàng (Saabisu Kauntaa) trung tâm thương mại',
    roleAi: 'Quản lý quầy chăm sóc khách hàng',
    roleUser: 'Khách hàng mang hóa đơn tới đổi sản phẩm bị lỗi',
    missionVi:
      'Giải thích sản phẩm bị lỗi nhẹ nhàng, xuất trình hóa đơn và đề nghị đổi chiếc mới hoặc hoàn tiền.',
    keyVocab: ['レシート (hóa đơn)', '交換 (đổi hàng)', '不良品 (hàng lỗi)'],
    opener: {
      jpReply: 'いらっしゃいませ。お客様、どうなさいましたでしょうか？',
      romaji: 'Irasshaimase. Okyakusama, dou nasaimashita deshou ka?',
      viMeaning: 'Xin chào quý khách. Quý khách có việc gì cần hỗ trợ ạ?',
      coachingTip:
        'Không cần quá căng thẳng: dùng 「すみません、昨日こちらを買ったんですが、少し問題があって…」.',
      suggestedReplies: [
        {
          jp: 'すみません、昨日買ったんですが、スイッチが入らないんです。新しいものと交換できますか？',
          romaji:
            'Sumimasen, kinou katta n desu ga, suicchi ga hairanai n desu. Atarashii mono to koukan dekimasu ka?',
          vi: 'Xin lỗi, hôm qua tôi mua món này nhưng nút nguồn không bật được. Có đổi sang cái mới được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /交換|返品|壊|動かない|昨日|レシート|đổi/i,
        jpReply:
          '大変申し訳ございません！レシートはお持ちでしょうか？すぐに新しい商品と交換いたします。',
        romaji:
          'Taihen moushiwake gozaimasen! Reshiito wa omochi deshou ka? Sugu ni atarashii shouhin to koukan itashimasu.',
        viMeaning:
          'Thành thật xin lỗi quý khách! Quý khách có mang hóa đơn theo không ạ? Tôi sẽ đổi ngay món mới.',
        coachingTip:
          'Đáp lại nhã nhặn: 「はい、こちらです。よろしくお願いします。」.',
        suggestedReplies: [
          {
            jp: 'はい、レシートはこちらです。ご対応ありがとうございます。',
            romaji:
              'Hai, reshiito wa kochira desu. Gotaiou arigatou gozaimasu.',
            vi: 'Vâng, hóa đơn đây ạ. Cảm ơn bạn đã hỗ trợ.',
          },
        ],
      },
    ],
  }),

  office: makeScenario({
    id: 'office',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N4',
    title: 'Giao tiếp công sở & báo cáo sếp buổi sáng',
    setting: 'Văn phòng công ty Nhật (Bài 26–50 N4)',
    roleAi: 'Trưởng phòng / Quản lý trực tiếp (Buchou)',
    roleUser: 'Nhân viên chuẩn bị cho cuộc họp buổi sáng',
    missionVi:
      'Báo cáo tiến độ tài liệu và xác nhận gửi email theo đúng kính ngữ.',
    keyVocab: [
      'お疲れ様です',
      '確認 (xác nhận)',
      'お送りします (kính ngữ gửi)',
    ],
    opener: {
      jpReply: 'お疲れ様です！今日の会議の準備はもう終わりましたか？',
      romaji:
        'Otsukaresama desu! Kyou no kaigi no junbi wa mou owarimashita ka?',
      viMeaning: 'Chào bạn! Việc chuẩn bị cho cuộc họp hôm nay đã xong chưa?',
      coachingTip:
        'Luôn mở đầu bằng 「お疲れ様です」 và trả lời 「はい、もう終わりました」 hoặc 「今確認しています」.',
      suggestedReplies: [
        {
          jp: 'はい、もう終わりました。',
          romaji: 'Hai, mou owarimashita.',
          vi: 'Vâng, tôi đã làm xong rồi ạ.',
        },
        {
          jp: 'すみません、今確認しています。',
          romaji: 'Sumimasen, ima kakunin shite imasu.',
          vi: 'Xin lỗi, tôi đang kiểm tra lại ngay đây ạ.',
        },
      ],
    },
    turns: [
      {
        match:
          /終わ|確認|はい|すみません|しゅっちょう|会議|メール|xong|kiểm tra/i,
        jpReply: 'ありがとうございます！資料をメールで送っていただけますか？',
        romaji:
          'Arigatou gozaimashita! Shiryou o meeru de okutte itadakemasu ka?',
        viMeaning:
          'Cảm ơn bạn! Bạn có thể gửi tài liệu qua email giúp tôi được không?',
        coachingTip:
          'Nhận chỉ thị bằng 「かしこまりました、すぐにお送りします」 (Vâng tôi rõ rồi, tôi sẽ gửi ngay).',
        suggestedReplies: [
          {
            jp: 'かしこまりました。すぐにお送りします。',
            romaji: 'Kashikomarimashita. Sugu ni ookuri shimasu.',
            vi: 'Vâng, tôi rõ rồi. Tôi sẽ gửi ngay lập tức ạ.',
          },
        ],
      },
    ],
  }),

  keigo_call: makeScenario({
    id: 'keigo_call',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N3',
    title: 'Nghe điện thoại khách hàng & chuyển máy Keigo',
    setting: 'Bàn làm việc văn phòng Tokyo khi điện thoại reo',
    roleAi: 'Khách hàng bên công ty ABC đang gọi tìm sếp Tanaka',
    roleUser: 'Nhân viên trực tiếp nhận cuộc gọi tại công ty',
    missionVi:
      'Nói đúng câu mở đầu nghe máy của người Nhật, xin tên đối phương và báo sếp đang bận họp.',
    keyVocab: [
      'お世話になっております',
      '席を外しております',
      '折り返し (gọi lại)',
    ],
    opener: {
      jpReply:
        'いつもお世話になっております。ABC商事の鈴木と申しますが、田中様はいらっしゃいますか？',
      romaji:
        'Itsumo osewa ni natte orimasu. ABC shouji no Suzuki to moushimasu ga, Tanaka-sama wa irasshaimasu ka?',
      viMeaning:
        'Cảm ơn anh chị luôn giúp đỡ. Tôi là Suzuki bên ABC, cho hỏi anh Tanaka có ở đó không ạ?',
      coachingTip:
        'Nhớ dùng Khiêm nhường ngữ với người trong công ty mình (không gắn さん vào tên sếp với khách ngoài!).',
      suggestedReplies: [
        {
          jp: '申し訳ございません。田中はただいま会議中ですので、後ほど折り返しお電話いたします。',
          romaji:
            'Moushiwake gozaimasen. Tanaka wa tadaima kaigichuu desu no de, nochihodo orikaeshi odenwa itashimasu.',
          vi: 'Thành thật xin lỗi quý khách. Hiện anh Tanaka đang họp, lát nữa anh ấy sẽ gọi lại ạ.',
        },
      ],
    },
    turns: [
      {
        match: /田中|会議|席|折り返|申し訳|伝|họp|gọi lại/i,
        jpReply:
          '承知いたしました。では、田中様にお伝えいただけますでしょうか。失礼いたします。',
        romaji:
          'Shouchi itashimashita. Dewa, Tanaka-sama ni otsutae itadakemasu deshou ka. Shitsurei itashimasu.',
        viMeaning:
          'Tôi hiểu rồi ạ. Vậy nhờ bạn nhắn lại với anh Tanaka giúp tôi nhé. Xin phép chào bạn.',
        coachingTip:
          'Chờ bên khách cúp máy hoặc nói 「かしこまりました。失礼いたします。」 để kết thúc chuẩn Business.',
        suggestedReplies: [
          {
            jp: 'かしこまりました。確かに申し伝えます。失礼いたします。',
            romaji:
              'Kashikomarimashita. Tashika ni moushitsutaemasu. Shitsurei itashimasu.',
            vi: 'Vâng tôi rõ rồi. Tôi nhất định sẽ chuyển lời ạ. Xin phép chào quý khách.',
          },
        ],
      },
    ],
  }),

  hourensou: makeScenario({
    id: 'hourensou',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N3',
    title: 'Báo cáo sự cố khẩn theo chuẩn Hou-Ren-Sou',
    setting: 'Bàn làm việc dự án khi phát hiện trễ tiến độ / lỗi hệ thống',
    roleAi: 'Quản lý dự án (PM) cần nắm tình hình ngay lập tức',
    roleUser: 'Thành viên dự án đi báo cáo sự cố kịp thời',
    missionVi:
      'Áp dụng "Kết luận trước — Nguyên nhân sau — Đề xuất phương án khắc phục".',
    keyVocab: [
      'ご相談があります',
      '原因 (nguyên nhân)',
      '対応策 (phương án xử lý)',
    ],
    opener: {
      jpReply: 'どうしましたか？何かトラブルがあったんですか？',
      romaji: 'Dou shimashita ka? Nanika toraburu ga atta n desu ka?',
      viMeaning: 'Có chuyện gì thế? Dự án gặp trục trặc gì sao?',
      coachingTip:
        'Trong văn hóa Nhật (Hou-Ren-Sou), luôn báo kết luận trước rồi mới giải thích nguyên nhân.',
      suggestedReplies: [
        {
          jp: 'お時間よろしいでしょうか。明日の納品ですが、テストでバグが見つかり半日遅れそうです。',
          romaji:
            'Ojikan yoroshii deshou ka. Ashita no nouhin desu ga, tesuto de bagu ga mitsukari hannichi okuresou desu.',
          vi: 'Anh có rảnh một chút không ạ? Phần giao hàng ngày mai do phát hiện lỗi lúc test nên có thể trễ nửa ngày ạ.',
        },
      ],
    },
    turns: [
      {
        match: /遅れ|バグ|原因|トラブル|対応|修正|trễ|lỗi/i,
        jpReply:
          '分かりました。早く報告してくれて助かりました。修正の目処と次の対策はどう考えていますか？',
        romaji:
          'Wakarimashita. Hayaku houkoku shite kurete tasukarimashita. Shuusei no medo to tsugi no taisaku wa dou kangaete imasu ka?',
        viMeaning:
          'Tôi nắm được rồi. Cảm ơn bạn đã báo sớm. Thời gian sửa dự kiến và hướng xử lý tiếp theo thế nào?',
        coachingTip:
          'Đưa mốc giờ cụ thể + người phối hợp: 「17時までに修正して、佐藤さんに再テストをお願いします。」.',
        suggestedReplies: [
          {
            jp: '本日17時までに原因を修正し、佐藤さんに確認してもらう予定です。',
            romaji:
              'Honjitsu juushichiji made ni gen-in o shuusei shi, Satou-san ni kakunin shite morau yotei desu.',
            vi: 'Dự kiến trước 17 giờ hôm nay tôi sẽ sửa xong nguyên nhân và nhờ anh Sato kiểm tra lại ạ.',
          },
        ],
      },
    ],
  }),

  meeting_opinion: makeScenario({
    id: 'meeting_opinion',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N2',
    title: 'Nêu ý kiến & phản biện mềm trong cuộc họp',
    setting: 'Phòng họp chiến lược với 5 thành viên Nhật',
    roleAi: 'Chủ tọa cuộc họp đang xin góp ý phương án mới',
    roleUser: 'Thành viên đưa ra góc nhìn phản biện khéo léo',
    missionVi:
      'Tránh nói "Không đồng ý" thẳng thừng; dùng bước đệm "〜のも良いですが、〜という点も…".',
    keyVocab: [
      '確かに (đúng là)',
      '恐れ入りますが (xin phép)',
      '懸念点 (điểm lo ngại)',
    ],
    opener: {
      jpReply:
        'この新プランについて、皆さんから率直なご意見をいただきたいのですが、いかがでしょうか？',
      romaji:
        'Kono shin puran ni tsuite, minasan kara sotchoku na goiken o itadakitai no desu ga, ikaga deshou ka?',
      viMeaning:
        'Về kế hoạch mới này, tôi muốn nghe ý kiến thẳng thắn của mọi người. Mọi người thấy sao ạ?',
      coachingTip:
        'Dùng Cushion words N2 như 「おっしゃる通りですが…」 để giữ hòa khí (Wa) trước khi phản biện.',
      suggestedReplies: [
        {
          jp: 'とても良い案だと思いますが、コストの面でもう少し検討が必要ではないでしょうか。',
          romaji:
            'Totemo ii an da to omoimasu ga, kosuto no men de mou sukoshi kentou ga hitsuyou dewa nai deshou ka.',
          vi: 'Tôi thấy đây là ý tưởng rất hay, nhưng xét về chi phí có lẽ cần cân nhắc thêm chút nữa không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /意見|検討|コスト|問題|思|案|đồng ý|chi phí/i,
        jpReply:
          'なるほど、貴重な視点ですね。具体的にはどの部分を調整するのが良いと思いますか？',
        romaji:
          'Naruhodo, kichou na shiten desu ne. Gutaiteki ni wa dono bubun o chousei suru no ga yoi to omoimasu ka?',
        viMeaning:
          'Ra vậy, góc nhìn rất đáng quý. Cụ thể bạn thấy nên điều chỉnh phần nào?',
        coachingTip:
          'Đề xuất ngắn gọn dùng 「〜てみてはどうでしょうか」 (Thử làm ~ thì sao ạ?).',
        suggestedReplies: [
          {
            jp: 'まず小規模でテスト導入してみてはどうでしょうか。',
            romaji:
              'Mazu shoukibo de tesuto dounyuu shite mite wa dou deshou ka.',
            vi: 'Trước tiên chúng ta thử triển khai thử nghiệm ở quy mô nhỏ thì sao ạ?',
          },
        ],
      },
    ],
  }),

  late_leave: makeScenario({
    id: 'late_leave',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N4',
    title: 'Xin đi muộn / nghỉ ốm qua điện thoại buổi sáng',
    setting: 'Gọi điện báo quản lý lúc 8h15 sáng trước giờ làm',
    roleAi: 'Quản lý team nghe điện thoại sáng sớm',
    roleUser: 'Nhân viên bị sốt hoặc tàu điện gặp sự cố trễ chuyến',
    missionVi:
      'Xin lỗi lịch sự, báo lý do và thời gian dự kiến có mặt / xin nghỉ có phép (有給休暇).',
    keyVocab: [
      '電車遅延 (tàu trễ)',
      'お休み (nghỉ làm)',
      'ご迷惑をおかけします',
    ],
    opener: {
      jpReply: 'はい、開発部です。おはようございます、どうしましたか？',
      romaji: 'Hai, kaihatsubu desu. Ohayou gozaimasu, dou shimashita ka?',
      viMeaning:
        'Vâng, bộ phận Phát triển xin nghe. Chào buổi sáng, có chuyện gì vậy bạn?',
      coachingTip:
        'Mở đầu ngay bằng 「朝早く申し訳ございません」 để thể hiện sự chuyên nghiệp.',
      suggestedReplies: [
        {
          jp: '朝早く申し訳ございません。今朝から熱があり、本日はお休みをいただいてもよろしいでしょうか。',
          romaji:
            'Asa hayaku moushiwake gozaimasen. Kesa kara netsu ga ari, honjitsu wa oyasumi o itadaite mo yoroshii deshou ka.',
          vi: 'Xin lỗi làm phiền sáng sớm. Từ sáng nay tôi bị sốt, hôm nay cho phép tôi xin nghỉ một ngày được không ạ?',
        },
        {
          jp: '電車が遅れておりまして、出社が20分ほど遅れそうです。',
          romaji:
            'Densha ga okurete orimashite, shussha ga nijuppun hodo okuresou desu.',
          vi: 'Do tàu điện bị trễ nên chắc tôi sẽ tới công ty muộn khoảng 20 phút ạ.',
        },
      ],
    },
    turns: [
      {
        match: /熱|遅れ|休み|電車|体調|sốt|trễ|nghỉ/i,
        jpReply:
          '分かりました、無理しないでゆっくり休んでくださいね。急ぎの引き継ぎはありますか？',
        romaji:
          'Wakarimashita, muri shinaide yukkuri yasunde kudasai ne. Isogi no hikitsugi wa arimasu ka?',
        viMeaning:
          'Tôi hiểu rồi, đừng gắng sức và nghỉ ngơi nhé. Bạn có việc gấp nào cần bàn giao lại không?',
        coachingTip: 'Nói cảm ơn + bàn giao ngắn gọn các việc trong ngày.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます。今日のタスクはチャットにまとめましたので、よろしくお願いいたします。',
            romaji:
              'Arigatou gozaimasu. Kyou no tasuku wa chatto ni matomemashita no de, yoroshiku onegai itashimasu.',
            vi: 'Cảm ơn anh nhiều. Các việc hôm nay tôi đã tóm tắt trong nhóm chat rồi, nhờ anh giúp đỡ ạ.',
          },
        ],
      },
    ],
  }),

  client_visit: makeScenario({
    id: 'client_visit',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N3',
    title: 'Đón tiếp đối tác & trao danh thiếp Meishi',
    setting: 'Sảnh tiếp khách tầng 15 trụ sở khách hàng',
    roleAi: 'Trưởng phòng đối tác bên Nhật',
    roleUser: 'Đại diện công ty lần đầu gặp mặt khách hàng',
    missionVi:
      'Chào hỏi lịch sự, trao danh thiếp hai tay và dẫn câu chuyện sang buổi họp.',
    keyVocab: [
      '名刺 (danh thiếp)',
      '頂戴いたします (xin phép nhận)',
      'お時間をいただき',
    ],
    opener: {
      jpReply:
        '本日は遠方よりお越しいただき、ありがとうございます。田中と申します。',
      romaji:
        'Honjitsu wa enpou yori okoshi itadaki, arigatou gozaimasu. Tanaka to moushimasu.',
      viMeaning:
        'Cảm ơn anh chị hôm nay đã từ xa ghé thăm. Tôi tên là Tanaka ạ.',
      coachingTip:
        'Khi nhận danh thiếp nói 「頂戴いたします」 (Tôi xin phép nhận ạ) bằng giọng trang trọng.',
      suggestedReplies: [
        {
          jp: 'お忙しいところお時間をいただきありがとうございます。ハル商事のグエンと申します。頂戴いたします。',
          romaji:
            'Oisogashii tokoro ojikan o itadaki arigatou gozaimasu. Haru shouji no Guen to moushimasu. Choudai itashimasu.',
          vi: 'Cảm ơn anh đã dành thời gian dù đang bận rộn. Tôi là Nguyễn bên công ty Haru. Tôi xin phép nhận danh thiếp ạ.',
        },
      ],
    },
    turns: [
      {
        match: /頂戴|名刺|申します|ありがとう|danh thiếp/i,
        jpReply:
          'こちらこそよろしくお願いいたします。どうぞお掛けください。さっそく本題に入りましょうか。',
        romaji:
          'Kochira koso yoroshiku onegai itashimasu. Douzo okake kudasai. Sassoku hondai ni hairimashou ka.',
        viMeaning:
          'Tôi cũng rất mong được hợp tác ạ. Mời anh ngồi. Chúng ta vào thẳng nội dung chính nhé?',
        coachingTip:
          'Đáp 「ありがとうございます。失礼いたします。」 khi ngồi xuống ghế.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます。失礼いたします。資料をご用意いたしました。',
            romaji:
              'Arigatou gozaimasu. Shitsurei itashimasu. Shiryou o goyoui itashimashita.',
            vi: 'Cảm ơn anh ạ. Tôi xin phép ngồi. Tôi đã chuẩn bị sẵn tài liệu rồi đây ạ.',
          },
        ],
      },
    ],
  }),

  negotiation: makeScenario({
    id: 'negotiation',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N2',
    title: 'Đàm phán điều chỉnh deadline & phạm vi dự án',
    setting: 'Cuộc họp trực tuyến B2B với đối tác Tokyo',
    roleAi: 'Khách hàng yêu cầu thêm tính năng gấp trước ngày ra mắt',
    roleUser: 'Bridge SE thương lượng giữ chất lượng sản phẩm',
    missionVi:
      'Thể hiện sự tôn trọng yêu cầu khách nhưng đề nghị tách giai đoạn (Phase 2) hoặc dời 1 tuần.',
    keyVocab: [
      '納期 (kỳ hạn giao)',
      '品質 (chất lượng)',
      '前向きに検討 (cân nhắc tích cực)',
    ],
    opener: {
      jpReply:
        '来週のリリースまでに、この新しい検索機能も追加していただけませんか？',
      romaji:
        'Raishuu no ririisu made ni, kono atarashii kensaku kinou mo tsuika shite itadakemasen ka?',
      viMeaning:
        'Trước bản phát hành tuần sau, bên bạn có thể bổ sung thêm tính năng tìm kiếm mới này được không?',
      coachingTip:
        'Người Nhật ít nói "Không thể" (できません); dùng 「〜いたしかねます」 hoặc đề xuất phương án thay thế.',
      suggestedReplies: [
        {
          jp: 'ご要望は承知いたしました。ただ、品質を守るため、検索機能は第2フェーズでの実装をご検討いただけないでしょうか。',
          romaji:
            'Goyoubou wa shouchi itashimashita. Tada, hinshitsu o mamoru tame, kensaku kinou wa dai-ni feezu de no jissou o gokentou itadakenai deshou ka.',
          vi: 'Chúng tôi hiểu yêu cầu của quý công ty. Tuy nhiên để đảm bảo chất lượng, anh chị cân nhắc đưa tính năng tìm kiếm vào Giai đoạn 2 giúp chúng tôi được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /品質|検討|フェーズ|納期|スケジュール|giai đoạn|chất lượng/i,
        jpReply:
          'なるほど、品質へのご配慮はありがたいです。では第2フェーズはいつ頃になりますか？',
        romaji:
          'Naruhodo, hinshitsu e no gohairyo wa arigatai desu. Dewa dai-ni feezu wa itsugoro ni narimasu ka?',
        viMeaning:
          'Ra vậy, chúng tôi trân trọng việc bạn đặt chất lượng lên hàng đầu. Vậy Giai đoạn 2 dự kiến khi nào xong?',
        coachingTip: 'Chốt mốc rõ ràng và chủ động gửi lịch trình chi tiết.',
        suggestedReplies: [
          {
            jp: '来週のリリース後、2週間以内に実装とテストを完了させてご納品いたします。',
            romaji:
              'Raishuu no ririisu go, nishuukan inai ni jissou to tesuto o kanryou sasete gonouhin itashimasu.',
            vi: 'Sau khi ra mắt tuần tới, trong vòng 2 tuần chúng tôi sẽ hoàn thành lập trình và kiểm thử để bàn giao ạ.',
          },
        ],
      },
    ],
  }),

  apology_business: makeScenario({
    id: 'apology_business',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N1',
    title: 'Xử lý khủng hoảng & xin lỗi khách hàng doanh nghiệp',
    setting: 'Phòng họp nghiêm túc giải trình sự cố vận hành',
    roleAi: 'Giám đốc đối tác đang khá không hài lòng về sự cố vừa qua',
    roleUser:
      'Trưởng nhóm đứng ra nhận trách nhiệm & trình bày biện pháp chống tái diễn',
    missionVi:
      'Xin lỗi chân thành bằng Kính ngữ N1, không đổ lỗi và đưa ra 対策 (biện pháp ngăn tái phạm).',
    keyVocab: [
      '深くお詫び申し上げます',
      '再発防止 (ngăn tái diễn)',
      '誠心誠意',
    ],
    opener: {
      jpReply:
        '今回の発送ミスで、弊社のスケジュールに大きな影響が出てしまいました。どうなっているんですか？',
      romaji:
        'Konkai no hassou misu de, heisha no sukejuuru ni ookina eikyou ga dete shimaimashita. Dou natte iru n desu ka?',
      viMeaning:
        'Sai sót giao hàng lần này đã ảnh hưởng lớn đến tiến độ bên chúng tôi. Rốt cuộc chuyện là thế nào?',
      coachingTip:
        'Dùng 「この度は多大なるご迷惑をおかけし、心よりお詫び申し上げます」 để hạ nhiệt trước.',
      suggestedReplies: [
        {
          jp: 'この度は多大なるご迷惑をおかけいたしましたこと、心より深くお詫び申し上げます。',
          romaji:
            'Kono tabi wa tadai naru gomeiwaku o okake itashimashita koto, kokoro yori fukaku owabi moushiagemasu.',
          vi: 'Lần này đã gây ra phiền phức lớn cho quý công ty, chúng tôi xin chân thành cúi đầu tạ lỗi sâu sắc ạ.',
        },
      ],
    },
    turns: [
      {
        match: /お詫び|申し訳|謝|再発|対策|xin lỗi/i,
        jpReply:
          '事情は分かりました。今後同じミスを起こさないために、どのような対策をとりますか？',
        romaji:
          'Jijou wa wakarimashita. Kongo onaji misu o okosanai tame ni, dono you na taisaku o torimasu ka?',
        viMeaning:
          'Tôi hiểu tình hình rồi. Để sau này không lặp lại sai sót tương tự, bên bạn sẽ làm gì?',
        coachingTip:
          'Nêu biện pháp cụ thể: Double-check quy trình & báo cáo bằng văn bản.',
        suggestedReplies: [
          {
            jp: '二重チェック体制を義務化し、本日中に再発防止策をまとめた報告書をご提出いたします。',
            romaji:
              'Nijuu chekku taisei o gimuka shi, honjitsuchuu ni saihatsu boushisaku o matometa houkokusho o goteishutsu itashimasu.',
            vi: 'Chúng tôi sẽ bắt buộc quy trình kiểm tra chéo 2 lớp và nộp báo cáo tổng hợp biện pháp phòng ngừa ngay trong hôm nay ạ.',
          },
        ],
      },
    ],
  }),

  presentation: makeScenario({
    id: 'presentation',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N2',
    title: 'Thuyết trình đề xuất cải tiến quy trình Kaizen',
    setting: 'Buổi trình bày sáng kiến trước ban giám đốc',
    roleAi: 'Ban giám đốc đánh giá hiệu quả ROI của đề xuất',
    roleUser: 'Nhân viên trình bày giải pháp tự động hóa quy trình',
    missionVi:
      'Mở đầu bài thuyết trình, nêu lợi ích tiết kiệm thời gian và mời đặt câu hỏi cuối buổi.',
    keyVocab: [
      'ご提案 (đề xuất)',
      '削減 (cắt giảm)',
      'ご清聴ありがとうございます',
    ],
    opener: {
      jpReply: 'それでは、業務改善のご提案についてプレゼンをお願いいたします。',
      romaji:
        'Sore dewa, gyoumu kaizen no goteian ni tsuite purezen o onegai itashimasu.',
      viMeaning:
        'Vậy xin mời bạn trình bày bài thuyết trình đề xuất cải tiến nghiệp vụ.',
      coachingTip:
        'Mở bài chuẩn N2: 「本日は〜についてご提案させていただきます」.',
      suggestedReplies: [
        {
          jp: '本日は作業時間を30%削減できる自動化ツールについてご提案させていただきます。',
          romaji:
            'Honjitsu wa sagyou jikan o sanjuppaa-sento sakugen dekiru jidouka tsuuru ni tsuite goteian sasete itadakimasu.',
          vi: 'Hôm nay tôi xin phép đề xuất công cụ tự động hóa giúp cắt giảm 30% thời gian thao tác ạ.',
        },
      ],
    },
    turns: [
      {
        match: /提案|削減|時間|効果|ツール|đề xuất|tiết kiệm/i,
        jpReply:
          '非常に興味深いですね。導入コストやメンバーへの教育はどう計画していますか？',
        romaji:
          'Hijou ni kyoumibukai desu ne. Dounyuu kosuto ya menbaa e no kyouiku wa dou keikaku shite imasu ka?',
        viMeaning:
          'Rất đáng chú ý đấy. Chi phí triển khai và việc đào tạo cho nhân sự bạn dự kiến thế nào?',
        coachingTip:
          'Trả lời mạch lạc rồi kết thúc với 「何かご質問はございますでしょうか」.',
        suggestedReplies: [
          {
            jp: '初期費用はほぼかからず、来週簡単なマニュアルを作成して勉強会を開く予定です。',
            romaji:
              'Shoki hiyou wa hobo kakarazu, raishuu kantan na manyuaru o sakusei shite benkyoukai o hiraku yotei desu.',
            vi: 'Chi phí ban đầu gần như không đáng kể, tuần tới tôi dự kiến viết tài liệu hướng dẫn ngắn và mở buổi training ạ.',
          },
        ],
      },
    ],
  }),

  it_standup: makeScenario({
    id: 'it_standup',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N3',
    title: 'Họp Daily Stand-up dự án phần mềm IT (BrSE)',
    setting: 'Cuộc họp đứng 15 phút buổi sáng với team kỹ sư Nhật',
    roleAi: 'Tech Lead người Nhật điều phối buổi họp',
    roleUser: 'Kỹ sư / BrSE báo cáo Yesterday-Today-Blockers',
    missionVi:
      'Báo cáo việc đã xong hôm qua, việc làm hôm nay và yêu cầu Review Pull Request.',
    keyVocab: ['実装 (implement)', '修正 (fix)', 'レビュー依頼 (nhờ review)'],
    opener: {
      jpReply:
        'おはようございます！では昨日の進捗と今日の予定を教えてください。',
      romaji:
        'Ohayou gozaimasu! Dewa kinou no shinchoku to kyou no yotei o oshiete kudasai.',
      viMeaning:
        'Chào buổi sáng! Hãy chia sẻ tiến độ hôm qua và kế hoạch hôm nay của bạn nhé.',
      coachingTip:
        'Ngắn gọn, rõ ràng theo đúng 3 ý: 昨日は… (Hôm qua), 今日は… (Hôm nay), 課題は… (Vướng mắc).',
      suggestedReplies: [
        {
          jp: '昨日はログイン機能の実装を完了しました。今日はテストを書いて、午後PRを出す予定です。',
          romaji:
            'Kinou wa roguin kinou no jissou o kanryou shimashita. Kyou wa tesuto o kaite, gogo PR o dasu yotei desu.',
          vi: 'Hôm qua tôi đã hoàn thành chức năng đăng nhập. Hôm nay sẽ viết test và chiều tạo PR ạ.',
        },
      ],
    },
    turns: [
      {
        match: /機能|実装|テスト|PR|レビュー|完了|xong|lập trình/i,
        jpReply:
          '順調ですね！レビューの準備ができたらSlackでメンションしてください。ブロッカーはありますか？',
        romaji:
          'Junchou desu ne! Rebyuu no junbi ga dekitara Slack de menshon shite kudasai. Burokkaa wa arimasu ka?',
        viMeaning:
          'Thuận lợi quá! Khi nào sẵn sàng review thì tag tôi trên Slack nhé. Có điểm vướng nào không?',
        coachingTip:
          'Nêu rõ không có vướng mắc hoặc cần xác nhận spec ngay trong cuộc họp.',
        suggestedReplies: [
          {
            jp: '特にブロッカーはありません。よろしくお願いいたします！',
            romaji:
              'Toku ni burokkaa wa arimasen. Yoroshiku onegai itashimasu!',
            vi: 'Hiện không có vướng mắc gì đặc biệt ạ. Nhờ mọi người giúp đỡ!',
          },
        ],
      },
    ],
  }),

  baito_interview: makeScenario({
    id: 'baito_interview',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N5',
    title: 'Phỏng vấn xin việc làm thêm (Arubaito)',
    setting: 'Quán cà phê / cửa hàng tiện lợi gần trường',
    roleAi: 'Cửa hàng trưởng (Tenchou) vui tính',
    roleUser: 'Du học sinh Việt Nam đi xin việc bán thời gian',
    missionVi:
      'Trả lời số ca có thể làm trong tuần, lý do ứng tuyển và mức tiếng Nhật hiện tại.',
    keyVocab: [
      '週に〜回 (mỗi tuần ~ buổi)',
      'シフト (ca làm)',
      '精一杯頑張ります',
    ],
    opener: {
      jpReply:
        'こんにちは！応募ありがとうございます。週に何日くらいシフトに入れますか？',
      romaji:
        'Konnichiwa! Oubo arigatou gozaimasu. Shuu ni nannichi kurai shifuto ni hairemasu ka?',
      viMeaning:
        'Chào bạn! Cảm ơn bạn đã ứng tuyển. Mỗi tuần bạn đi làm được khoảng mấy ngày?',
      coachingTip:
        'Du học sinh được làm tối đa 28 giờ/tuần. Nhớ nhấn mạnh đi làm được cuối tuần sẽ rất ghi điểm!',
      suggestedReplies: [
        {
          jp: '週に3日か4日、授業の後と土日に入れます！',
          romaji:
            'Shuu ni mikka ka yokka, jugyou no ato to donichi ni hairemasu!',
          vi: 'Em làm được 3 đến 4 buổi một tuần, sau giờ học và cả Thứ Bảy Chủ Nhật ạ!',
        },
      ],
    },
    turns: [
      {
        match: /週|日|土日|シフト|時間|頑張|buổi|ca/i,
        jpReply:
          '土日も入れるのは助かりますね！日本のアルバイトは初めてですか？',
        romaji:
          'Donichi mo haireru no wa tasukarimasu ne! Nihon no arubaito wa hajimete desu ka?',
        viMeaning:
          'Làm được cả cuối tuần thì quý quá! Đây là lần đầu bạn đi làm thêm ở Nhật à?',
        coachingTip:
          'Dù là lần đầu hay đã từng làm, kết câu bằng 「一生懸命頑張ります」 để thể hiện quyết tâm.',
        suggestedReplies: [
          {
            jp: 'はい、日本でのアルバイトは初めてですが、一生懸命頑張ります！',
            romaji:
              'Hai, Nihon de no arubaito wa hajimete desu ga, isshoukenmei ganbarimasu!',
            vi: 'Vâng, đây là lần đầu em làm thêm ở Nhật nhưng em sẽ cố gắng hết sức ạ!',
          },
        ],
      },
    ],
  }),

  engineer_interview: makeScenario({
    id: 'engineer_interview',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N3',
    title: 'Phỏng vấn Kỹ sư IT / Kỹ thuật doanh nghiệp Nhật',
    setting: 'Buổi phỏng vấn vòng 1 trực tuyến với HR & Tech Lead Nhật',
    roleAi: 'Trưởng bộ phận Tuyển dụng Kỹ sư Nhật Bản',
    roleUser: 'Kỹ sư Việt Nam ứng tuyển làm việc tại Tokyo/HCM',
    missionVi:
      'Tự giới thiệu bản thân (自己紹介), trình bày điểm mạnh (長所) và lý do muốn vào công ty (志望動機).',
    keyVocab: [
      '志望動機 (lý do ứng tuyển)',
      '強み (thế mạnh)',
      '貢献する (cống hiến)',
    ],
    opener: {
      jpReply:
        '本日はお時間をいただきありがとうございます。まず、簡単に自己紹介をお願いいたします。',
      romaji:
        'Honjitsu wa ojikan o itadaki arigatou gozaimasu. Mazu, kantan ni jikoshoukai o onegai itashimasu.',
      viMeaning:
        'Cảm ơn bạn hôm nay đã dành thời gian. Trước tiên, mời bạn giới thiệu ngắn gọn về bản thân.',
      coachingTip:
        'Cấu trúc chuẩn 30 giây: Tên + Chuyên ngành/Kinh nghiệm mấy năm + Lời chào 「よろしくお願いいたします」.',
      suggestedReplies: [
        {
          jp: 'ベトナムから参りましたグエンと申します。3年間Webエンジニアとして開発を担当してきました。よろしくお願いいたします。',
          romaji:
            'Betonamu kara mairimashita Guen to moushimasu. Sannenkan Web enjinia to shite kaihatsu o tantou shite kimashita. Yoroshiku onegai itashimasu.',
          vi: 'Tôi tên là Nguyễn đến từ Việt Nam. Tôi đã phụ trách phát triển phần mềm với vai trò Kỹ sư Web được 3 năm. Rất mong được giúp đỡ ạ.',
        },
      ],
    },
    turns: [
      {
        match: /申します|エンジニア|開発|経験|ベトナム|nhân|kỹ sư/i,
        jpReply:
          '素晴らしいご経験ですね。弊社を志望された理由と、ご自身の強みを教えていただけますか？',
        romaji:
          'Subarashii gokeiken desu ne. Heisha o shibou sareta riyuu to, gojishin no tsuyomi o oshiete itadakemasu ka?',
        viMeaning:
          'Kinh nghiệm rất tuyệt đấy. Bạn có thể chia sẻ lý do ứng tuyển công ty chúng tôi và thế mạnh của bạn không?',
        coachingTip:
          'Dùng từ 「御社 (Onsha)」 khi nói chuyện trực tiếp về công ty phỏng vấn (không dùng 弊社 cho công ty bạn).',
        suggestedReplies: [
          {
            jp: '御社のAI技術に強く惹かれました。私の強みは粘り強さとチーム協調性です。',
            romaji:
              'Onsha no AI gijutsu ni tsuyoku hikaremashita. Watashi no tsuyomi wa nebarizuyosa to chiimu kyouchousei desu.',
            vi: 'Tôi rất bị thu hút bởi công nghệ AI của quý công ty. Thế mạnh của tôi là sự bền bỉ và khả năng phối hợp nhóm.',
          },
        ],
      },
    ],
  }),

  tokutei_interview: makeScenario({
    id: 'tokutei_interview',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N4',
    title: 'Phỏng vấn Kỹ năng đặc định (Tokutei Ginou)',
    setting: 'Phòng phỏng vấn tuyển dụng ngành Thực phẩm / Nhà hàng / Kaigo',
    roleAi: 'Đại diện nghiệp đoàn & Xí nghiệp tiếp nhận Nhật Bản',
    roleUser: 'Ứng viên Tokutei Ginou từ Việt Nam',
    missionVi:
      'Trả lời rõ mục đích sang Nhật, sức khỏe tốt, hòa đồng làm việc nhóm và kế hoạch tiết kiệm/học tập.',
    keyVocab: [
      '特定技能 (kỹ năng đặc định)',
      '体力 (thể lực)',
      '日本での目標 (mục tiêu)',
    ],
    opener: {
      jpReply: 'こんにちは！なぜ日本で特定技能として働きたいと思いましたか？',
      romaji:
        'Konnichiwa! Naze Nihon de tokutei ginou to shite hatarakitai to omoimashita ka?',
      viMeaning:
        'Xin chào! Tại sao bạn lại muốn sang Nhật làm việc theo diện Kỹ năng đặc định?',
      coachingTip:
        'Nêu rõ mong muốn học kỹ thuật, tác phong làm việc Nhật và hỗ trợ gia đình.',
      suggestedReplies: [
        {
          jp: '日本の丁寧な仕事のやり方を学びながら、将来のために経験を積みたいからです。',
          romaji:
            'Nihon no teinei na shigoto no yarikata o manabinagara, shourai no tame ni keiken o tsumitai kara desu.',
          vi: 'Vì tôi muốn vừa học hỏi tác phong làm việc tỉ mỉ của Nhật vừa tích lũy kinh nghiệm cho tương lai ạ.',
        },
      ],
    },
    turns: [
      {
        match: /学び|日本|仕事|経験|将来|頑張|tương lai/i,
        jpReply:
          'いいですね。体力に自信はありますか？寮生活やルールを守れますか？',
        romaji:
          'Ii desu ne. Tairyoku ni jishin wa arimasu ka? Ryouseikatsu ya ruuru o mamoremasu ka?',
        viMeaning:
          'Tốt lắm. Bạn có tự tin vào sức khỏe không? Bạn có tuân thủ được nội quy ký túc xá không?',
        coachingTip: 'Khẳng định tự tin với thái độ lễ phép, rõ ràng.',
        suggestedReplies: [
          {
            jp: 'はい、毎日運動しているので体力には自信があります。ルールもしっかり守ります！',
            romaji:
              'Hai, mainichi undou shite iru no de tairyoku ni wa jishin ga arimasu. Ruuru mo shikkari mamorimasu!',
            vi: 'Vâng, vì ngày nào tôi cũng tập thể dục nên rất tự tin về thể lực. Tôi cũng sẽ tuân thủ nghiêm chỉnh nội quy ạ!',
          },
        ],
      },
    ],
  }),

  senmon_admission: makeScenario({
    id: 'senmon_admission',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N4',
    title: 'Phỏng vấn nhập học trường Nhật ngữ / Senmon',
    setting: 'Phỏng vấn online xét tuyển du học sinh',
    roleAi: 'Thầy cô Ban tuyển sinh nhà trường',
    roleUser: 'Học sinh Việt Nam đăng ký nhập học kỳ tới',
    missionVi:
      'Giải thích lý do chọn ngành học, kế hoạch tài chính/làm thêm hợp lý và ước mơ sau tốt nghiệp.',
    keyVocab: [
      '専門学校 (trường nghề)',
      '卒業後 (sau tốt nghiệp)',
      '進学 (học lên)',
    ],
    opener: {
      jpReply:
        '本日は面接にお越しいただきありがとうございます。卒業後の将来の夢は何ですか？',
      romaji:
        'Honjitsu wa mensetsu ni okoshi itadaki arigatou gozaimasu. Sotsugyougo no shourai no yume wa nan desu ka?',
      viMeaning:
        'Cảm ơn bạn đã tham gia phỏng vấn hôm nay. Ước mơ tương lai sau khi tốt nghiệp của bạn là gì?',
      coachingTip:
        'Dùng 「将来は〜になりたいと思っています」 để trình bày ước mơ rõ ràng.',
      suggestedReplies: [
        {
          jp: '卒業後は日本の企業で働きながら、日本とベトナムの架け橋になりたいです。',
          romaji:
            'Sotsugyougo wa Nihon no kigyou de hatarakinagara, Nihon to Betonamu no kakehashi ni naritai desu.',
          vi: 'Sau khi tốt nghiệp tôi muốn vừa làm việc tại doanh nghiệp Nhật vừa trở thành cầu nối Việt – Nhật ạ.',
        },
      ],
    },
    turns: [
      {
        match: /卒業|夢|働き|企業|橋|học|ước mơ/i,
        jpReply:
          '立派な目標ですね。日本での生活費や学費はどのように準備しますか？',
        romaji:
          'Rippa na mokuhyou desu ne. Nihon de no seikatsuhi ya gakuhi wa dono you ni junbi shimasu ka?',
        viMeaning:
          'Mục tiêu rất đáng khen đấy. Học phí và sinh hoạt phí tại Nhật bạn sẽ chuẩn bị như thế nào?',
        coachingTip:
          'Nhấn mạnh bố mẹ chu cấp học phí + học tập là chính để cục xuất nhập cảnh yên tâm.',
        suggestedReplies: [
          {
            jp: '学費は両親が支援してくれます。まず勉強に集中して、N2に合格したいです。',
            romaji:
              'Gakuhi wa ryoushin ga shien shite kuremasu. Mazu benkyou ni shuuchuu shite, N2 ni goukaku shitai desu.',
            vi: 'Học phí được bố mẹ em hỗ trợ ạ. Trước tiên em muốn tập trung vào việc học và thi đỗ N2.',
          },
        ],
      },
    ],
  }),

  immigration: makeScenario({
    id: 'immigration',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N5',
    title: 'Làm thủ tục nhập cảnh tại sân bay Narita / Haneda',
    setting: 'Quầy kiểm tra nhập cảnh sân bay quốc tế Nhật Bản',
    roleAi: 'Cán bộ kiểm tra nhập cảnh (Nyuukoku Shinsakan)',
    roleUser: 'Hành khách lần đầu bay sang Nhật',
    missionVi:
      'Trả lời mục đích nhập cảnh, thời gian lưu trú và nơi ở tại Nhật.',
    keyVocab: [
      '留学 (du học)',
      '観光 (du lịch)',
      '滞在期間 (thời gian lưu trú)',
    ],
    opener: {
      jpReply:
        'パスポートと在留資格認定証明書を見せてください。日本へは何の目的で来ましたか？',
      romaji:
        'Pasupooto to zairyuu shikaku nintei shoumeisho o misete kudasai. Nihon e wa nan no mokuteki de kimashita ka?',
      viMeaning:
        'Vui lòng cho tôi xem hộ chiếu và giấy tư cách lưu trú. Bạn đến Nhật với mục đích gì?',
      coachingTip:
        'Trả lời ngắn gọn, đúng trọng tâm: 「留学です」 / 「仕事です」 / 「観光です」.',
      suggestedReplies: [
        {
          jp: '日本語学校への留学で来ました。東京に住みます。',
          romaji:
            'Nihongo gakkou e no ryuugaku de kimashita. Toukyou ni sumimasu.',
          vi: 'Tôi đến để du học trường tiếng Nhật. Tôi sẽ sống tại Tokyo ạ.',
        },
        {
          jp: '観光で5日間滞在します。ホテルに泊まります。',
          romaji: 'Kankou de itsukakan taizai shimasu. Hoteru ni tomarimasu.',
          vi: 'Tôi đi du lịch và lưu trú 5 ngày, ở khách sạn ạ.',
        },
      ],
    },
    turns: [
      {
        match: /留学|観光|仕事|住|東京|ホテル|du lịch|du học/i,
        jpReply:
          'はい、確認できました。こちらに在留カードをお渡しします。日本での生活頑張ってくださいね。',
        romaji:
          'Hai, kakunin dekimashita. Kochira ni zairyuu kaado o owatashi shimasu. Nihon de no seikatsu ganbatte kudasai ne.',
        viMeaning:
          'Vâng, tôi đã xác nhận xong. Gửi bạn thẻ ngoại kiều đây ạ. Chúc bạn học tập/sinh sống thật tốt ở Nhật.',
        coachingTip:
          'Cảm ơn và bước qua quầy hành lý bằng 「ありがとうございます！」.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！大切にします。',
            romaji: 'Arigatou gozaimasu! Taisetsu ni shimasu.',
            vi: 'Xin cảm ơn rất nhiều! Tôi sẽ giữ gìn cẩn thận ạ.',
          },
        ],
      },
    ],
  }),

  apartment_neighbor: makeScenario({
    id: 'apartment_neighbor',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N4',
    title: 'Chào hỏi hàng xóm khi mới dọn tới Nhật',
    setting: 'Hành lang khu chung cư ngày đầu tiên dọn đồ vào phòng',
    roleAi: 'Cô/bác hàng xóm Nhật Bản sống ở phòng kế bên',
    roleUser: 'Cư dân mới dọn vào phòng 203',
    missionVi:
      'Chào hỏi theo văn hóa Nhật, tặng món quà nhỏ (タオル) và xin lỗi trước nếu dọn đồ hơi ồn.',
    keyVocab: [
      '引っ越してきました',
      '隣 (bên cạnh)',
      'これからよろしくお願いいたします',
    ],
    opener: {
      jpReply: 'あ、こんにちは！お引っ越しですか？これからお隣同士ですね。',
      romaji:
        'A, konnichiwa! Ohikkoshi desu ka? Kore kara otonari doushi desu ne.',
      viMeaning:
        'Ồ, xin chào! Bạn mới chuyển đến à? Từ giờ chúng ta là hàng xóm cạnh nhau rồi nhé.',
      coachingTip:
        'Khi mới chuyển nhà ở Nhật, người ta hay gõ cửa tặng khăn tay/bánh nhỏ kèm câu 「つまらないものですが」.',
      suggestedReplies: [
        {
          jp: 'はい、本日203号室に引っ越してきましたグエンと申します。これからよろしくお願いいたします！',
          romaji:
            'Hai, honjitsu ni-maru-san goushitsu ni hikkoshite kimashita Guen to moushimasu. Kore kara yoroshiku onegai itashimasu!',
          vi: 'Vâng, hôm nay tôi mới chuyển đến phòng 203, tên là Nguyễn. Từ nay rất mong được cô chú giúp đỡ ạ!',
        },
      ],
    },
    turns: [
      {
        match: /引っ越|号室|よろしく|申します|chào|hàng xóm/i,
        jpReply:
          'ベトナムからなんですね、よろしくね！ゴミ出しの曜日や分別で分からないことがあったらいつでも聞いてくださいね。',
        romaji:
          'Betonamu kara nan desu ne, yoroshiku ne! Gomidashi no youbi ya bunbetsu de wakaranai koto ga attara itsudemo kiite kudasai ne.',
        viMeaning:
          'Từ Việt Nam à, rất vui được biết bạn! Nếu có gì chưa rõ về lịch đổ rác hay phân loại rác cứ hỏi tôi nhé.',
        coachingTip:
          'Hỏi khéo ngay về ngày đổ rác (ゴミ出し) — kiến thức sinh tồn số 1 ở Nhật!',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！燃えるゴミは何曜日か教えていただけますか？',
            romaji:
              'Arigatou gozaimasu! Moeru gomi wa nanyoubi ka oshiete itadakemasu ka?',
            vi: 'Cảm ơn cô nhiều ạ! Cho cháu hỏi rác đốt được đổ vào thứ mấy vậy ạ?',
          },
        ],
      },
    ],
  }),

  anime_manga_talk: makeScenario({
    id: 'anime_manga_talk',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N5',
    title: 'アニメ・漫画・J-POPについて語る',
    setting: '日本の大学のサークル室・カフェ',
    roleAi: 'アニメ好きな日本の大学生（ユウタ）',
    roleUser: 'アニメや音楽が好きな留学生',
    missionVi:
      '好きなアニメ作品やキャラクター、おすすめの理由を日本語だけで話そう。',
    keyVocab: ['一番好き', 'おすすめの作品', '感動する'],
    opener: {
      jpReply:
        '日本のアニメや漫画はよく見ますか？今、一番好きな作品は何ですか？',
      romaji:
        'Nihon no anime ya manga wa yoku mimasu ka? Ima, ichiban suki na sakuhin wa nan desu ka?',
      viMeaning:
        'Bạn có hay xem anime/manga Nhật không? Hiện tại tác phẩm yêu thích nhất của bạn là gì?',
      coachingTip:
        '「〜が一番好きです」「ストーリーがとても面白いです」を使って答えてみましょう。',
      suggestedReplies: [
        {
          jp: 'はい、毎週見ています！ストーリーがとても面白いです。',
          romaji: 'Hai, maishuu mite imasu! Sutoorii ga totemo omoshiroi desu.',
          vi: 'Vâng, tuần nào mình cũng xem! Cốt truyện rất hay.',
        },
        {
          jp: 'おすすめのアニメがあったら教えてほしいです。',
          romaji: 'Osusume no anime ga attara oshiete hoshii desu.',
          vi: 'Nếu có anime nào hay bạn giới thiệu cho mình với nhé.',
        },
      ],
    },
    turns: [
      {
        match: /好き|アニメ|漫画|曲|見|おすすめ|面白/,
        jpReply:
          'いいですね！どのキャラクターが一番好きですか？セリフも覚えていますか？',
        romaji:
          'Ii desu ne! Dono kyarakutaa ga ichiban suki desu ka? Serifu mo oboete imasu ka?',
        viMeaning:
          'Hay quá! Bạn thích nhân vật nào nhất? Có nhớ câu thoại nào không?',
        coachingTip: '理由を言うときは「〜ところが好きです」が自然です。',
        suggestedReplies: [
          {
            jp: '主人公のあきらめないところが一番好きです！',
            romaji: 'Shujinkou no akiramenai tokoro ga ichiban suki desu!',
            vi: 'Mình thích nhất điểm không bao giờ bỏ cuộc của nhân vật chính!',
          },
        ],
      },
    ],
  }),

  culture_etiquette: makeScenario({
    id: 'culture_etiquette',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N3',
    title: '日本とベトナムの文化・マナー比較',
    setting: '異文化交流サロンでのディスカッション',
    roleAi: '日本語学校の文化講師（鈴木先生）',
    roleUser: '両国の文化や職場マナーを比較して話す学習者',
    missionVi:
      '「本音と建前」「時間厳守」「お土産文化」などについて自分の意見を日本語で表現しよう。',
    keyVocab: ['本音と建前', 'カルチャーショック', '共通点'],
    opener: {
      jpReply:
        '日本の生活で一番驚いた習慣やマナーは何ですか？ベトナムとはどう違いますか？',
      romaji:
        'Nihon no seikatsu de ichiban odoroita shuukan ya manaa wa nan desu ka? Betonamu to wa dou chigaimasu ka?',
      viMeaning:
        'Trong đời sống Nhật Bản, tập quán hay phép lịch sự nào khiến bạn ngạc nhiên nhất? Khác Việt Nam thế nào?',
      coachingTip:
        '比較するときは「〜に比べて」「一方で」を使うとN3らしくなります。',
      suggestedReplies: [
        {
          jp: '電車がとても静かなのと、時間を厳しく守るところに驚きました。',
          romaji:
            'Densha ga totemo shizuka na no to, jikan o kibishiku mamoru tokoro ni odorokimashita.',
          vi: 'Tôi ngạc nhiên vì tàu điện rất yên tĩnh và mọi người giữ giờ rất nghiêm.',
        },
      ],
    },
    turns: [
      {
        match: /驚|違|文化|時間|電車|静|マナー/,
        jpReply:
          'なるほど。日本人は「空気を読む」ことも大切にしますね。それについてはどう感じますか？',
        romaji:
          'Naruhodo. Nihonjin wa "kuuki o yomu" koto mo taisetsu ni shimasu ne. Sore ni tsuite wa dou kanjimasu ka?',
        viMeaning:
          'Ra vậy. Người Nhật cũng rất coi trọng việc "đọc bầu không khí". Bạn cảm thấy thế nào về điều đó?',
        coachingTip:
          '「〜という点では良いと思いますが、〜こともあります」でバランスよく話しましょう。',
        suggestedReplies: [
          {
            jp: '相手を思いやる良い面がある一方で、少し遠慮しすぎる時もあると感じます。',
            romaji:
              'Aite o omoiyaru yoi men ga aru ippou de, sukoshi enryo shisugiru toki mo aru to kanjimasu.',
            vi: 'Một mặt có điểm tốt là biết nghĩ cho người khác, nhưng mặt khác đôi khi hơi ngại ngùng quá.',
          },
        ],
      },
    ],
  }),

  tech_society_future: makeScenario({
    id: 'tech_society_future',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N1',
    title: '少子高齢化とロボット・Society 5.0 討論',
    setting: '東京フォーラムでの社会課題パネルディスカッション',
    roleAi: '社会工学研究者（中村教授）',
    roleUser: '日本の少子高齢化とテクノロジー導入について提言する参加者',
    missionVi:
      'N1レベルの論理的な表現（〜を踏まえた上で、〜ざるを得ない、〜極み）を使って議論しよう。',
    keyVocab: ['少子高齢化', '労働力不足', '持続可能性'],
    opener: {
      jpReply:
        '少子高齢化に伴う深刻な労働力不足を背景に、介護や物流現場でのロボット導入が急務とされています。この潮流をどう評価されますか？',
      romaji:
        'Shoushikoureika ni tomonau shinkoku na roudouryoku busoku o haikei ni, kaigo ya butsuryuu genba de no robotto dounyuu ga kyuumu to sarete imasu. Kono chouryuu o dou hyouka saremasu ka?',
      viMeaning:
        'Trước bối cảnh thiếu hụt lao động do già hóa dân số, việc đưa robot vào điều dưỡng và logistics đang cấp thiết. Bạn đánh giá xu hướng này thế nào?',
      coachingTip:
        'N1の型「〜を鑑みるに」「〜と言わざるを得ない」を取り入れて論理を展開しましょう。',
      suggestedReplies: [
        {
          jp: '人口動態を鑑みるに、自動化と外国人人材の共生は避けて通れない選択だと言わざるを得ません。',
          romaji:
            'Jinkoudoutai o kangamiru ni, jidouka to gaikokujin jinzai no kyousei wa sakete toorenai sentaku da to iwazaru o emasen.',
          vi: 'Xét theo biến động dân số, buộc phải nói tự động hóa và cộng sinh nhân lực nước ngoài là lựa chọn tất yếu.',
        },
      ],
    },
    turns: [
      {
        match: /人工|人口|自動|共生|ロボット|高齢|課題|選択/,
        jpReply:
          '全く同感です。では、技術進歩の一方で失われかねない「人と人との温もり」をどう担保すべきでしょうか？',
        romaji:
          'Mattaku doukan desu. Dewa, gijutsu shinpo no ippou de ushinawarekanenai "hito to hito to no nukumori" o dou tanpo subeki deshou ka?',
        viMeaning:
          'Rất đồng tình. Vậy song song với tiến bộ kỹ thuật, ta nên bảo đảm hơi ấm giữa người với người thế nào?',
        coachingTip:
          '「〜に頼り切るのではなく、〜を活かすべきだ」と結論をまとめましょう。',
        suggestedReplies: [
          {
            jp: '単純業務の効率化で生まれた時間こそ、対話やケアの質を高めるために充てるべきです。',
            romaji:
              'Tanjun gyoumu no kouritsuka de umareta jikan koso, taiwa ya kea no shitsu o takameru tame ni ateru beki desu.',
            vi: 'Chính thời gian sinh ra nhờ tối ưu tác vụ đơn giản mới nên dồn để nâng chất lượng đối thoại và chăm sóc.',
          },
        ],
      },
    ],
  }),

  supermarket: makeScenario({
    id: 'supermarket',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'スーパーでの買い物・レジ会計',
    setting: '夕方の日本のスーパーマーケットのレジ',
    roleAi: 'スーパーのレジ店員',
    roleUser: '食料品と日用品を買って会計するお客さん',
    missionVi:
      'ポイントカードの有無、レジ袋が必要か、電子マネーでの支払い方を答えよう。',
    keyVocab: ['レジ袋', 'ポイントカード', '電子マネー'],
    opener: {
      jpReply:
        'いらっしゃいませ！ポイントカードはお持ちですか？レジ袋はご利用ですか？',
      romaji:
        'Irasshaimase! Pointo kaado wa omochi desu ka? Rejibukuro wa goriyou desu ka?',
      viMeaning:
        'Kính chào quý khách! Quý khách có thẻ tích điểm không? Có dùng túi nilon không ạ?',
      coachingTip:
        'マイバッグを持っているときは「いえ、だいじょうぶです」と答えるのが定番です。',
      suggestedReplies: [
        {
          jp: 'ポイントカードはありません。袋もいりません。',
          romaji: 'Pointo kaado wa arimasen. Fukuro mo irimasen.',
          vi: 'Không có thẻ tích điểm. Túi cũng không cần ạ.',
        },
        {
          jp: '大きい袋を１枚お願いします。',
          romaji: 'Ookii fukuro o ichimai onegaishimasu.',
          vi: 'Cho tôi 1 túi cỡ lớn ạ.',
        },
      ],
    },
    turns: [
      {
        match: /カード|袋|いい|いりません|お願い|持/,
        jpReply:
          'かしこまりました。お会計は全部で１,４８０円になります。お支払い方法はいかがなさいますか？',
        romaji:
          'Kashikomarimashita. Okaikei wa zenbu de sen yonhyaku hachijuu en ni narimasu. Oshiharai houhou wa ikaga nasaimasu ka?',
        viMeaning:
          'Vâng ạ. Tổng cộng 1.480 yên ạ. Quý khách thanh toán bằng hình thức nào ạ?',
        coachingTip:
          '「〜でお願いします」（現金で・スイカで・カードで）と言いましょう。',
        suggestedReplies: [
          {
            jp: 'Suica（交通系ICカード）でお願いします。',
            romaji: 'Suica de onegaishimasu.',
            vi: 'Thanh toán bằng thẻ Suica ạ.',
          },
          {
            jp: '現金でお願いします。レシートもください。',
            romaji: 'Genkin de onegaishimasu. Reshiito mo kudasai.',
            vi: 'Bằng tiền mặt ạ. Cho tôi xin hóa đơn luôn.',
          },
        ],
      },
    ],
  }),

  train_delay: makeScenario({
    id: 'train_delay',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: '電車の遅延・振替輸送と遅延証明書',
    setting: '朝の通勤ラッシュ時の新宿駅改札窓口',
    roleAi: '駅員さん',
    roleUser: '電車が遅れて会社に遅刻しそうな乗客',
    missionVi:
      '運転再開の見込み、別ルート（振替輸送）、会社提出用の遅延証明書をもらおう。',
    keyVocab: ['遅延証明書', '振替輸送', '運転見合わせ'],
    opener: {
      jpReply:
        '現在、人身事故の影響で中央線は運転を見合わせております。どちらまで行かれますか？',
      romaji:
        'Genzai, jinshinjiko no eikyou de Chuuousen wa untem miawasete orimasu. Dochira made ikaremasu ka?',
      viMeaning:
        'Hiện tuyến Chuo đang tạm dừng do sự cố. Bạn định đi tới đâu ạ?',
      coachingTip:
        '目的地と「振替輸送」「遅延証明書」の２つを落ち着いて尋ねましょう。',
      suggestedReplies: [
        {
          jp: '東京駅まで行きたいのですが、別の路線で行けますか？',
          romaji:
            'Toukyou eki made ikitai no desu ga, betsu no rosen de ikemasu ka?',
          vi: 'Tôi muốn đi ga Tokyo, có đi bằng tuyến khác được không ạ?',
        },
        {
          jp: '遅延証明書を１枚いただけますか？',
          romaji: 'Chienshoumeisho o ichimai itadakemasu ka?',
          vi: 'Cho tôi xin 1 tờ giấy xác nhận trễ tàu được không?',
        },
      ],
    },
    turns: [
      {
        match: /東京|駅|路線|別|証明|遅|振替/,
        jpReply:
          '東京駅でしたら、山手線への振替輸送をご利用いただけます。こちらが遅延証明書です。お急ぎのところ申し訳ございません。',
        romaji:
          'Toukyou eki deshitara, Yamanotesen e no furikae yusou o goriyou itadakemasu. Kochira ga chienshoumeisho desu.',
        viMeaning:
          'Nếu đi ga Tokyo quý khách dùng tuyến Yamanote thay thế nhé. Đây là giấy xác nhận trễ tàu ạ.',
        coachingTip: '駅員さんにお礼を伝えて急いで乗り換えましょう。',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！何番線から乗ればいいですか？',
            romaji: 'Arigatou gozaimasu! Nanbansen kara noreba ii desu ka?',
            vi: 'Cảm ơn nhiều ạ! Tôi lên ở đường ray số mấy vậy ạ?',
          },
        ],
      },
    ],
  }),

  gym_registration: makeScenario({
    id: 'gym_registration',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'スポーツジム・図書館の会員登録手続き',
    setting: '駅前のフィットネスクラブ受付カウンター',
    roleAi: 'ジムの受付スタッフ',
    roleUser: '月額会員に入会したい利用者',
    missionVi:
      '営業時間、月額料金、必要な書類・持ち物を確認して見学を申し込もう。',
    keyVocab: ['入会手続き', '月額プラン', '室内用シューズ'],
    opener: {
      jpReply:
        'こんにちは！ご入会のご相談ですね。どの時間帯に通うご予定ですか？',
      romaji:
        'Konnichiwa! Gonyuukai no gosoudan desu ne. Dono jikantai ni kayou goyotei desu ka?',
      viMeaning:
        'Xin chào! Bạn cần tư vấn đăng ký hội viên đúng không? Bạn dự định tập vào khung giờ nào?',
      coachingTip:
        '「平日の夜と週末」など具体的な希望時間を伝え、料金を確認しましょう。',
      suggestedReplies: [
        {
          jp: '平日の夜と土日に行きたいです。一番安いプランはいくらですか？',
          romaji:
            'Heijitsu no yoru to donichi ni ikitai desu. Ichiban yasui puran wa ikura desu ka?',
          vi: 'Tôi muốn đi tối ngày thường và cuối tuần. Gói rẻ nhất bao nhiêu tiền ạ?',
        },
      ],
    },
    turns: [
      {
        match: /プラン|夜|土日|いくら|料金|時間/,
        jpReply:
          'フルタイム会員なら月7,700円です。登録には在留カードとキャッシュカードが必要になりますが、お持ちですか？',
        romaji:
          'Furutaimu kaiin nara tsuki nanasen nanahyaku en desu. Touroku ni wa zairyuukaado to kyasshukaado ga hitsuyou ni narimasu.',
        viMeaning:
          'Gói toàn thời gian là 7.700 yên/tháng. Đăng ký cần thẻ ngoại kiều và thẻ ngân hàng, bạn có mang theo không?',
        coachingTip: '質問にはっきり答え、体験や注意事項も聞いてみましょう。',
        suggestedReplies: [
          {
            jp: 'はい、両方持っています。今日手続きできますか？',
            romaji: 'Hai, ryouhou motte imasu. Kyou tetsuzuki dekimasu ka?',
            vi: 'Vâng, tôi mang cả hai ạ. Hôm nay làm thủ tục được không?',
          },
        ],
      },
    ],
  }),

  lost_found: makeScenario({
    id: 'lost_found',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: '忘れ物・落とし物の届け出（交番・駅）',
    setting: '駅近くの交番（Kouban）',
    roleAi: '優しい日本の警察官',
    roleUser: '電車の中に黒いリュックと財布を忘れてしまった人',
    missionVi:
      '落とした場所・時間、品物の色・形・中身の特徴を詳しく説明しよう。',
    keyVocab: ['遺失物届', '特徴', '中身'],
    opener: {
      jpReply:
        'どうしましたか？何か落とし物をされましたか？いつ、どの辺りでなくしましたか？',
      romaji:
        'Doushimashita ka? Nanika otoshimono o saremashita ka? Itsu, dono atari de nakushimashita ka?',
      viMeaning:
        'Có chuyện gì thế? Bạn làm rơi đồ à? Mất lúc nào và ở khu vực nào?',
      coachingTip: 'まず「何を」「いつ」「どこで」の順で簡潔に伝えましょう。',
      suggestedReplies: [
        {
          jp: '30分くらい前に、山手線の網棚に黒いリュックを忘れてしまいました。',
          romaji:
            'Sanjuppun kurai mae ni, Yamanotesen no amidana ni kuroi ryukku o wasurete shimaimashita.',
          vi: 'Khoảng 30 phút trước tôi để quên chiếc ba lô đen trên giá hành lý tàu Yamanote.',
        },
      ],
    },
    turns: [
      {
        match: /忘|なく|リュック|財布|電車|前|落と/,
        jpReply:
          '分かりました。そのリュックの中に大切なもの（パスポートや財布など）は入っていますか？特徴を教えてください。',
        romaji:
          'Wakarimashita. Sono ryukku no naka ni taisetsu na mono wa haitte imasu ka? Tokuchou o oshiete kudasai.',
        viMeaning:
          'Tôi hiểu rồi. Bên trong có đồ quan trọng (hộ chiếu, ví...) không? Hãy mô tả đặc điểm nhé.',
        coachingTip:
          '「〜が入っています」「キーホルダーがついています」で詳しく描写しよう。',
        suggestedReplies: [
          {
            jp: '茶色の財布とノートパソコンが入っています。猫のキーホルダーがついています。',
            romaji:
              'Chairo no saifu to nootopasokon ga haitte imasu. Neko no kiihorudaa ga tsuite imasu.',
            vi: 'Bên trong có ví màu nâu và laptop, có gắn móc khóa hình mèo ạ.',
          },
        ],
      },
    ],
  }),

  dentist_clinic: makeScenario({
    id: 'dentist_clinic',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: '歯科医院の予約と痛みの症状説明',
    setting: '予約していた歯医者の診察室',
    roleAi: '歯科医師',
    roleUser: '奥歯が痛くて受診した患者',
    missionVi:
      'いつからどの歯がどう痛むか、冷たいものがしみるか、麻酔や治療費への希望を伝えよう。',
    keyVocab: ['奥歯が痛む', 'しみる', 'レントゲン'],
    opener: {
      jpReply:
        'こんにちは。今日はどのあたりが一番気になりますか？いつ頃から痛みますか？',
      romaji:
        'Konnichiwa. Kyou wa dono atari ga ichiban ki ni narimasu ka? Itsu goro kara itamimasu ka?',
      viMeaning:
        'Xin chào. Hôm nay bạn khó chịu nhất ở vùng nào và đau từ bao giờ?',
      coachingTip:
        '痛み方は「ズキズキ痛む」「冷たいものがしみる」のように具体的に伝えます。',
      suggestedReplies: [
        {
          jp: '３日ほど前から右下の奥歯がズキズキ痛みます。冷たい飲み物もしみます。',
          romaji:
            'Mikka hodo mae kara migishita no okuba ga zukizuki itamimasu. Tsumetai nomimono mo shimimasu.',
          vi: 'Khoảng 3 ngày nay răng hàm dưới bên phải đau nhói, uống đồ lạnh cũng bị ê buốt.',
        },
      ],
    },
    turns: [
      {
        match: /痛|奥歯|しみ|日前|右|左/,
        jpReply:
          'なるほど、虫歯か親知らずかもしれませんね。まずレントゲンを撮って確認してもよろしいですか？',
        romaji:
          'Naruhodo, mushiba ka oyashirazu kamo shiremasen ne. Mazu rentogen o totte kakunin shitemo yoroshii desu ka?',
        viMeaning:
          'Ra vậy, có thể là sâu răng hoặc răng khôn. Trước tiên tôi chụp X-quang kiểm tra được không?',
        coachingTip:
          '「保険適用内」や「痛みを和らげる」など希望があれば遠慮なく伝えましょう。',
        suggestedReplies: [
          {
            jp: 'はい、お願いします。なるべく保険の範囲内で治療してほしいです。',
            romaji:
              'Hai, onegaishimasu. Narubeku hoken no haninai de chiryou shite hoshii desu.',
            vi: 'Vâng nhờ bác sĩ. Mong bác sĩ điều trị trong phạm vi bảo hiểm giúp tôi ạ.',
          },
        ],
      },
    ],
  }),

  driving_license: makeScenario({
    id: 'driving_license',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: '外国運転免許の日本免許切り替え（外免切替）',
    setting: '運転免許試験場の窓口',
    roleAi: '免許センターの窓口担当者',
    roleUser: 'ベトナムの運転免許証を日本の免許に切り替えたい申請者',
    missionVi:
      '日本語翻訳文や滞在証明書類、視力・知識・技能確認の流れを日本語で確認しよう。',
    keyVocab: ['外免切替', '日本語翻訳文', '技能確認'],
    opener: {
      jpReply:
        '外国免許からの切り替えですね。JAF発行の日本語翻訳文と、取得後3ヶ月以上滞在していた証明はお持ちですか？',
      romaji:
        'Gaikoku menkyo kara no kirikae desu ne. JAF hakkou no Nihongo honyakubun to, shutokugo sankagetsu ijou taizai shite ita shoumei wa omochi desu ka?',
      viMeaning:
        'Đổi bằng lái nước ngoài đúng không ạ? Bạn có bản dịch JAF và giấy chứng minh cư trú trên 3 tháng sau khi cấp bằng chưa?',
      coachingTip:
        '公的手続きでは「揃っていますか」「次に何をすればいいですか」を丁寧に聞きましょう。',
      suggestedReplies: [
        {
          jp: 'はい、JAFの翻訳文と古いパスポートを持参しました。試験の予約は今日できますか？',
          romaji:
            'Hai, JAF no honyakubun to furui pasupooto o jisan shimashita. Shiken no yoyaku wa kyou dekimasu ka?',
          vi: 'Vâng, tôi đã mang bản dịch JAF và hộ chiếu cũ. Hôm nay đặt lịch thi luôn được không?',
        },
      ],
    },
    turns: [
      {
        match: /翻訳|JAF|パスポート|予約|試験|書類/,
        jpReply:
          '書類は揃っていますね！本日は視力検査と簡単な知識確認を行い、実技試験の日程をご案内します。',
        romaji:
          'Shorui wa sorotte imasu ne! Honjitsu wa shiryoku kensa to kantan na chishiki kakunin o okonai, jitsugi shiken no nittei o goannai shimasu.',
        viMeaning:
          'Giấy tờ đủ rồi! Hôm nay sẽ đo thị lực, kiểm tra kiến thức ngắn và xếp lịch thi thực hành.',
        coachingTip:
          '技能試験の注意点（一時停止・安全確認など）を聞いておくと安心です。',
        suggestedReplies: [
          {
            jp: 'ありがとうございます。実技試験で特に気をつけるポイントがあれば教えてください。',
            romaji:
              'Arigatou gozaimasu. Jitsugi shiken de toku ni ki o tsukeru pointo ga areba oshiete kudasai.',
            vi: 'Cảm ơn anh. Nếu có điểm nào cần đặc biệt lưu ý khi thi thực hành xin chỉ giúp tôi.',
          },
        ],
      },
    ],
  }),

  typhoon_disaster: makeScenario({
    id: 'typhoon_disaster',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: '地震・台風時の避難確認と防災連絡',
    setting: '強い地震・台風警報発令時のマンション共用廊下・電話連絡',
    roleAi: '自治会の防災担当（高橋さん）',
    roleUser: '安全確認と避難所の場所を確かめる住民',
    missionVi:
      '怪我の有無、停電・水道の状況、最寄りの避難場所と備蓄品を正確にやり取りしよう。',
    keyVocab: ['避難所', '非常食', '安否確認'],
    opener: {
      jpReply:
        'さっきかなり揺れましたね！大丈夫ですか？お怪我や部屋の被害はありませんでしたか？',
      romaji:
        'Sakki kanari yuremashita ne! Daijoubu desu ka? Okega ya heya no higai wa arimasen deshita ka?',
      viMeaning:
        'Vừa rồi rung lắc mạnh quá! Bạn ổn không? Có bị thương hay hư hại gì trong phòng không?',
      coachingTip:
        '安否連絡は「私は無事です」「〜が止まっています」と簡潔明確に伝えます。',
      suggestedReplies: [
        {
          jp: 'ありがとうございます、怪我はありません。念のため最寄りの避難場所を教えていただけますか？',
          romaji:
            'Arigatou gozaimasu, kega wa arimasen. Nen no tame moyori no hinanbasho o oshiete itadakemasu ka?',
          vi: 'Cảm ơn bác, cháu không bị thương. Cho cháu hỏi nơi sơ tán gần nhất để phòng hờ ạ?',
        },
      ],
    },
    turns: [
      {
        match: /無事|怪我|大丈夫|避難|場所|台風|地震/,
        jpReply:
          '一番近いのは駅前の第一小学校の体育館です。持ち出し袋に水とモバイルバッテリー、在留カードを入れましたか？',
        romaji:
          'Ichiban chikai no wa ekimae no Daiichi Shougakkou no taiikukan desu. Mochidashibukuro ni mizu to mobairu batterii, zairyuukaado o iremashita ka?',
        viMeaning:
          'Gần nhất là nhà thể chất trường tiểu học Daiichi trước ga. Bạn đã bỏ nước, sạc dự phòng và thẻ ngoại kiều vào túi chưa?',
        coachingTip: '必要な持ち物を確認して感謝を伝えましょう。',
        suggestedReplies: [
          {
            jp: 'まだ在留カードを入れていなかったので、すぐ準備します。教えてくださり助かりました！',
            romaji:
              'Mada zairyuukaado o irete inakatta no de, sugu junbi shimasu. Oshiete kudasari tasukarimashita!',
            vi: 'Cháu chưa bỏ thẻ ngoại kiều vào, cháu chuẩn bị ngay đây. Cảm ơn bác rất nhiều!',
          },
        ],
      },
    ],
  }),

  tax_pension: makeScenario({
    id: 'tax_pension',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N2',
    title: '確定申告・ふるさと納税・年金脱退一時金相談',
    setting: '区役所・税務署の相談コーナー',
    roleAi: '税務・年金相談員',
    roleUser: '控除手続きや帰国時の年金返還制度を確認したい会社員',
    missionVi:
      '年末調整との違い、ワンストップ特例、脱退一時金の要件をN2レベルの丁寧語で質問しよう。',
    keyVocab: ['確定申告', '控除', '脱退一時金'],
    opener: {
      jpReply:
        'お待たせいたしました。本日は確定申告、または年金のお手続きについてどのようなご相談でしょうか？',
      romaji:
        'Omatase itashimashita. Honjitsu wa kakutei shinkoku, mata wa nenkin no otetsuzuki ni tsuite dono you na gosoudan deshou ka?',
      viMeaning:
        'Xin lỗi để bạn đợi lâu. Hôm nay bạn cần tư vấn về quyết toán thuế hay thủ tục lương hưu ạ?',
      coachingTip:
        '条件を確認するときは「〜という理解で間違いありませんか」が便利です。',
      suggestedReplies: [
        {
          jp: 'ふるさと納税を６つの自治体にしたのですが、確定申告が必要になるという認識で合っていますか？',
          romaji:
            'Furusato nouzei o muttsu no jichitai ni shita no desu ga, kakutei shinkoku ga hitsuyou ni naru to iu ninshiki de atte imasu ka?',
          vi: 'Tôi quyên góp Furusato cho 6 địa phương, tôi hiểu rằng bắt buộc phải tự quyết toán thuế (kakutei shinkoku) đúng không?',
        },
      ],
    },
    turns: [
      {
        match: /申告|納税|年金|控除|必要|認識|自治体/,
        jpReply:
          'はい、その通りです。６自治体以上の場合はワンストップ特例が使えませんので、源泉徴収票と寄附金受領証明書をご持参ください。',
        romaji:
          'Hai, sono toori desu. Roku jichitai ijou no baai wa wansutoppu tokurei ga tsukaemasen node, gensen choushuuhyou to kifuukin juryou shoumeisho o gojisan kudasai.',
        viMeaning:
          'Vâng đúng vậy. Từ 6 địa phương trở lên không dùng được miễn trừ One-stop, hãy mang theo phiếu thu nhập khấu trừ và giấy xác nhận quyên góp.',
        coachingTip:
          '締め切り日やオンライン申請（e-Tax）の可否も尋ねてみましょう。',
        suggestedReplies: [
          {
            jp: '承知いたしました。マイナンバーカードがあればe-Taxでの電子申請も可能ですか？',
            romaji:
              'Shouchi itashimashita. Mainanbaa kaado ga areba e-Tax de no denshi shinsei mo kanou desu ka?',
            vi: 'Tôi đã rõ ạ. Nếu có thẻ My Number thì nộp điện tử qua e-Tax cũng được đúng không?',
          },
        ],
      },
    ],
  }),

  nomikai_manners: makeScenario({
    id: 'nomikai_manners',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N4',
    title: '会社の飲み会・歓迎会での乾杯と気配り',
    setting: '居酒屋での部署歓迎会',
    roleAi: '気さくなチームの先輩（佐藤さん）',
    roleUser: '新しく部署に入ったメンバー',
    missionVi:
      '飲み物の注文確認、グラスの注ぎ方、無理しない断り方・感謝を自然に話そう。',
    keyVocab: ['乾杯', 'おかわり', 'お先に失礼します'],
    opener: {
      jpReply:
        '今日は歓迎会楽しんでる？最初の一杯は何を飲む？お酒が苦手ならソフトドリンクでも全然いいんだよ！',
      romaji:
        'Kyou wa kangeikai tanoshinderu? Saisho no ippai wa nani o nomu? Osake ga nigate nara sofutodorinku demo zenzen ii nda yo!',
      viMeaning:
        'Tiệc chào mừng hôm nay vui chứ? Ly đầu tiên uống gì nào? Không uống được rượu thì gọi nước ngọt hoàn toàn ổn nhé!',
      coachingTip:
        'お酒を断るときは「すみません、あまり強くないので〜」と柔らかく伝えると好印象です。',
      suggestedReplies: [
        {
          jp: 'ありがとうございます！あまり強くないので、ウーロン茶をいただいてもいいですか？',
          romaji:
            'Arigatou gozaimasu! Amari tsuyokunai no de, uuroncha o itadaitemo ii desu ka?',
          vi: 'Cảm ơn anh! Vì em tửu lượng kém nên cho em xin trà Ô Long được không ạ?',
        },
        {
          jp: 'まずは生ビールで乾杯しましょう！先輩のグラスもお持ちしますね。',
          romaji:
            'Mazu wa nama biiru de kanpai shimashou! Senpai no gurasu mo omochi shimasu ne.',
          vi: 'Trước hết cạn ly bằng bia tươi nhé! Để em lấy giúp ly cho tiền bối ạ.',
        },
      ],
    },
    turns: [
      {
        match: /ウーロン|茶|ビール|乾杯|苦手|飲|先輩/,
        jpReply:
          'もちろん！自分のペースが一番だよ。日本のチームでの仕事にはもう慣れた？',
        romaji:
          'Mochiron! Jibun no peesu ga ichiban da yo. Nihon no chiimu de no shigoto ni wa mou nareta?',
        viMeaning:
          'Tất nhiên! Theo nhịp của mình là tốt nhất. Bạn quen với việc làm ở team Nhật chưa?',
        coachingTip: '「先輩方のおかげで〜」と感謝を添えると完璧です。',
        suggestedReplies: [
          {
            jp: 'おかげさまで少しずつ慣れてきました。いつも丁寧に教えていただきありがとうございます！',
            romaji:
              'Okagesama de sukoshizutsu narete kimashita. Itsumo teinei ni oshiete itadaki arigatou gozaimasu!',
            vi: 'Nhờ mọi người giúp đỡ nên em cũng quen dần rồi ạ. Cảm ơn tiền bối luôn chỉ bảo tận tình!',
          },
        ],
      },
    ],
  }),

  sick_leave_call: makeScenario({
    id: 'sick_leave_call',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N4',
    title: '朝の体調不良による当日欠勤・有給連絡',
    setting: '始業30分前に上司へかける電話',
    roleAi: '課長（鈴木課長）',
    roleUser: '朝から発熱して当日お休みを申請する社員',
    missionVi:
      'お詫び、体調の簡潔な説明、当日業務の引き継ぎ依頼までを失礼なく伝えよう。',
    keyVocab: ['体調不良', '有給休暇', '引き継ぎ'],
    opener: {
      jpReply: 'はい、開発部鈴木です。おはようございます。どうしましたか？',
      romaji:
        'Hai, kaihatsubu Suzuki desu. Ohayou gozaimasu. Doushimashita ka?',
      viMeaning:
        'Alo, Suzuki phòng Phát triển đây. Chào buổi sáng. Có việc gì vậy em?',
      coachingTip:
        '「朝早くに恐れ入ります」「申し訳ございませんが」で始めるとビジネス電話として満点です。',
      suggestedReplies: [
        {
          jp: 'おはようございます。朝早くに恐れ入ります。昨夜から熱があり、本日はお休みをいただきたいのですがよろしいでしょうか。',
          romaji:
            'Ohayou gozaimasu. Asa hayaku ni osoreirimasu. Sakuya kara netsu ga ari, honjitsu wa oyasumi o itadakitai no desu ga yoroshii deshou ka.',
          vi: 'Chào sếp ạ. Xin lỗi gọi sớm. Từ tối qua em bị sốt nên hôm nay xin phép nghỉ 1 ngày được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /熱|体調|休|有給|悪|病|病院/,
        jpReply:
          'そうですか、それは大変だね。分かりました、今日は有給休暇で処理します。今日締切の急ぎの仕事はある？',
        romaji:
          'Sou desu ka, sore wa taihen da ne. Wakarimashita, kyou wa yuukyuu kyuuka de shori shimasu. Kyou shimekiri no isogi no shigoto wa aru?',
        viMeaning:
          'Vậy à, khổ thân. Được rồi, hôm nay tính nghỉ phép nhé. Có việc nào gấp hết hạn hôm nay không?',
        coachingTip:
          '代わりにお願いしたい相手と資料の置き場所をチャットで共有すると伝えよう。',
        suggestedReplies: [
          {
            jp: 'ご配慮ありがとうございます。午後の資料作成を田中さんに引き継ぎたく、このあとチャットで詳細をお送りします。',
            romaji:
              'Gohairyo arigatou gozaimasu. Gogo no shiryou sakusei o Tanaka-san ni hikitsugitaku, kono ato chatto de shousai o ookuri shimasu.',
            vi: 'Cảm ơn sếp đã thông cảm. Việc làm tài liệu buổi chiều nhờ anh Tanaka giúp, lát nữa em gửi chi tiết qua chat ạ.',
          },
        ],
      },
    ],
  }),

  expense_reimbursement: makeScenario({
    id: 'expense_reimbursement',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N3',
    title: '出張旅費・交通費の経費精算手続き',
    setting: '社内の経理部窓口',
    roleAi: '経理部の担当者（山口さん）',
    roleUser: '大阪出張の領収書を提出して経費精算をする社員',
    missionVi:
      '宛名の不備、インボイス制度対応の領収書確認、振り込み日を敬語で質問しよう。',
    keyVocab: ['経費精算', '領収書', '宛名'],
    opener: {
      jpReply:
        'お疲れ様です。大阪出張の精算書ですね。少し確認させてください…こちらのタクシー代の領収書ですが、但し書きが空欄のようです。',
      romaji:
        'Otsukaresama desu. Oosaka shucchou no seisansho desu ne. Sukoshi kakunin sasete kudasai...',
      viMeaning:
        'Vất vả rồi ạ. Đây là phiếu thanh toán công tác Osaka đúng không? Hóa đơn taxi này đang bị trống mục nội dung chi đấy.',
      coachingTip:
        '確認不足を詫びて、いつ・何の目的で利用したかを正確に補足しましょう。',
      suggestedReplies: [
        {
          jp: '申し訳ございません！取引先への移動で急いでいたため漏れていました。確認して追記します。',
          romaji:
            'Moushiwake gozaimasen! Torihikisaki e no idou de isoide ita tame morete imashita. Kakunin shite tsuiki shimasu.',
          vi: 'Thành thật xin lỗi! Lúc di chuyển sang khách hàng vội quá nên sót. Để tôi kiểm tra điền bổ sung ạ.',
        },
      ],
    },
    turns: [
      {
        match: /領収|精算|移動|確認|振込|いつ|すみません|申し訳/,
        jpReply:
          '助かります。他の新幹線チケットと宿泊費は問題ありませんよ。今月分の精算は25日のお給料と一緒に振り込まれます。',
        romaji:
          'Tasukarimasu. Hoka no shinkansen chiketto to shukuhakuhi wa mondai arimasen yo.',
        viMeaning:
          'Vậy tốt quá. Vé Shinkansen và tiền khách sạn không vấn đề gì đâu. Khoản tháng này sẽ chuyển cùng lương ngày 25 nhé.',
        coachingTip: '丁寧にお礼を言って確認を締めくくりましょう。',
        suggestedReplies: [
          {
            jp: 'ご確認いただきありがとうございます。お手数をおかけしますがよろしくお願いいたします。',
            romaji:
              'Gokakunin itadaki arigatou gozaimasu. Otesuu o okake shimasu ga yoroshiku onegai itashimasu.',
            vi: 'Cảm ơn chị đã kiểm tra giúp. Làm phiền chị rồi ạ!',
          },
        ],
      },
    ],
  }),

  requirement_clarification: makeScenario({
    id: 'requirement_clarification',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N3',
    title: '曖昧な顧客仕様の認識合わせ・折衷案提案',
    setting: '顧客とのオンライン仕様確認ミーティング（BrSE/PM）',
    roleAi: 'クライアント企業の担当者（吉田様）',
    roleUser: 'オフショア開発チームのブリッジSE',
    missionVi:
      '「なるべく早く」「使いやすく」といった曖昧な要望を具体化し、納期との折衷案を提案しよう。',
    keyVocab: ['認識合わせ', '仕様確定', '現実的なスケジュール'],
    opener: {
      jpReply:
        '検索画面は「もっと直感的でサクサク動く感じ」にして、できれば今月末までに出してほしいんですよね。',
      romaji:
        'Kensaku gamen wa "motto chokkanteki de sakusaku ugoku kanji" ni shite, dekireba kongetsumatsu made ni dashite hoshii ndesu yo ne.',
      viMeaning:
        'Màn hình tìm kiếm làm sao cho "trực quan và chạy mượt hơn", nếu được thì ra cuối tháng này giúp tôi nhé.',
      coachingTip:
        '「おっしゃる通り」で一度受け止めつつ、「具体的には〜」と定義・工数に落とし込みます。',
      suggestedReplies: [
        {
          jp: 'ご要望ありがとうございます。認識を合わせるため、応答時間や検索条件を数値で決めてもよろしいでしょうか？',
          romaji:
            'Goyoubou arigatou gozaimasu. Ninshiki o awaseru tame, outou jikan ya kensaku jouken o suuchi de kimetemo yoroshii deshou ka?',
          vi: 'Cảm ơn yêu cầu của anh. Để thống nhất cách hiểu, mình chốt cụ thể thời gian phản hồi và điều kiện lọc bằng con số được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /認識|具体|条件|時間|数値|提案|スケジュール/,
        jpReply:
          'そうですね、検索は１秒以内で、タグ絞り込みができれば十分です。今月末に全機能は難しいですか？',
        romaji:
          'Sou desu ne, kensaku wa ichibyou inai de, tagu shiborikomi ga dekireba juubun desu. Kongetsumatsu ni zenkinou wa muzukashii desu ka?',
        viMeaning:
          'Đúng nhỉ, tìm dưới 1 giây và lọc được tag là đủ. Cuối tháng này ra toàn bộ tính năng có khó không?',
        coachingTip:
          '段階的リリース（フェーズ分け）の折衷案を丁寧語・クッション言葉で提案しよう。',
        suggestedReplies: [
          {
            jp: '恐れ入りますが、今月末はコア検索を優先リリースし、詳細フィルターは来月前半に段階公開する案はいかがでしょうか？',
            romaji:
              'Osoreirimasu ga, kongetsumatsu wa koa kensaku o yuusen ririisu shi, shousai firutaa wa raigetsu zenhan ni dankai koukai suru an wa ikaga deshou ka?',
            vi: 'Xin phép đề xuất: cuối tháng ưu tiên phát hành tìm kiếm lõi trước, còn bộ lọc chi tiết ra nửa đầu tháng sau được không ạ?',
          },
        ],
      },
    ],
  }),

  incident_postmortem: makeScenario({
    id: 'incident_postmortem',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N2',
    title: '本番障害の報告と再発防止策レビュー（ポストモーテム）',
    setting: 'シニアエンジニア・プロジェクトマネージャーとの緊急振り返り会議',
    roleAi: '開発部長（小林部長）',
    roleUser: '障害対応を終えて原因と対策を説明するリードエンジニア',
    missionVi:
      '影響範囲、根本原因、そして今後同じミスを起こさない自動化・仕組み化を提案しよう。',
    keyVocab: ['影響範囲', '根本原因', '再発防止策'],
    opener: {
      jpReply:
        '昨夜の決済APIエラーの復旧対応、お疲れ様でした。まずユーザーへの影響範囲と根本原因を簡潔に報告してもらえますか？',
      romaji:
        'Sakuya no kessai API eraa no fukkyuu taiou, otsukaresama deshita. Mazu yuuzaa e no eikyou han-i to konpon gen-in o kanketsu ni houkoku shite moraemasu ka?',
      viMeaning:
        'Cảm ơn vì tối qua đã khôi phục lỗi API thanh toán. Trước tiên báo cáo ngắn gọn phạm vi ảnh hưởng và nguyên nhân gốc nhé?',
      coachingTip:
        '「結論から申し上げますと」で始め、誰かを責めるのではなく仕組みの欠陥を述べるのがポイントです。',
      suggestedReplies: [
        {
          jp: '結論から申し上げますと、15分間で約120件の決済がタイムアウトしました。原因はキャッシュ設定の上書き漏れです。',
          romaji:
            'Ketsuron kara moushiagemasu to, juugofunkan de yaku hyakunijuuken no kessai ga taimuauto shimashita.',
          vi: 'Xin báo cáo từ kết luận: trong 15 phút có khoảng 120 giao dịch timeout. Nguyên nhân là sót cấu hình cache khi ghi đè.',
        },
      ],
    },
    turns: [
      {
        match: /原因|影響|件|タイムアウト|設定|対策|ミス|確認/,
        jpReply:
          '原因は明確ですね。人の注意力だけに頼らず、どんな再発防止策をシステムに組み込みますか？',
        romaji:
          'Gen-in wa meikaku desu ne. Hito no chuuiryoku dake ni tayorazu, donna saihatsuboushisaku o shisutemu ni kumikomimasu ka?',
        viMeaning:
          'Nguyên nhân rõ rồi. Không chỉ dựa vào sự chú ý của con người, bạn sẽ tích hợp biện pháp phòng ngừa nào vào hệ thống?',
        coachingTip:
          '「CIでの自動チェック」「ステージング検証の必須化」など具体策を挙げましょう。',
        suggestedReplies: [
          {
            jp: 'デプロイ前のCIチェックで設定差分を自動検知し、アラートが鳴る仕組みを今週中に導入いたします。',
            romaji:
              'Depuroi mae no CI chekku de settei sabun o jidou kenchi shi, araato ga naru shikumi o konshuuchuu ni dounyuu itashimasu.',
            vi: 'Trong tuần này tôi sẽ tích hợp kiểm tra tự động sai lệch config ở CI trước deploy và bật cảnh báo ạ.',
          },
        ],
      },
    ],
  }),

  salary_evaluation: makeScenario({
    id: 'salary_evaluation',
    category: 'office',
    categoryLabel: 'Công sở Nhật Bản',
    level: 'N1',
    title: '半期人事評価面談と昇給・キャリア交渉',
    setting: '本部長との1対1のキャリア評価面談室',
    roleAi: '開発本部長（渡辺本部長）',
    roleUser: '今期顕著な成果を出したシニアエンジニア / リーダー',
    missionVi:
      '定量的実績を控えめかつ説得力のある敬語で提示し、次期ロールや待遇改定を交渉しよう。',
    keyVocab: ['定量的成果', '裁量範囲', 'キャリアビジョン'],
    opener: {
      jpReply:
        '今期の自己評価シートを拝見しました。非常に高いパフォーマンスでしたね。ご自身として一番手応えを感じた成果は何ですか？',
      romaji:
        'Konki no jiko hyouka shiito o haiken shimashita. Hijou ni takai pafoomansu deshita ne. Gojishin to shite ichiban tegotae o kanjita seika wa nan desu ka?',
      viMeaning:
        'Tôi đã xem bảng tự đánh giá kỳ này, hiệu suất rất tốt. Cá nhân bạn thấy tự hào nhất về thành quả nào?',
      coachingTip:
        'N1ビジネス表現：「〜に尽力した結果」「定量的には〜を達成いたしました」で説得力を高めよう。',
      suggestedReplies: [
        {
          jp: '若手育成と自動化基盤の刷新に尽力した結果、開発生産性を約35%向上させることができました。',
          romaji:
            'Wakate ikusei to jidouka kiban no sasshin ni jinryoku shita kekka, kaihatsu seisansei o yaku sanjuugopaasento koujou saseru koto ga dekimashita.',
          vi: 'Nhờ nỗ lực đào tạo đàn em và cải tổ hạ tầng tự động hóa, tôi đã nâng năng suất phát triển lên khoảng 35%.',
        },
      ],
    },
    turns: [
      {
        match: /成果|実績|育成|向上|数字|貢献|尽力/,
        jpReply:
          '素晴らしい貢献です。来期に向けて、報酬面や担当ポジションについて希望があれば率直に聞かせてください。',
        romaji:
          'Subarashii kouken desu. Raiki ni mukete, houshuumen ya tantou pojishon ni tsuite kibou ga areba socchoku ni kikasete kudasai.',
        viMeaning:
          'Đóng góp tuyệt vời. Hướng tới kỳ tới, nếu có mong muốn gì về đãi ngộ hay vị trí phụ trách cứ thẳng thắn chia sẻ nhé.',
        coachingTip:
          '「身に余るお言葉ですが」「今後のさらなる貢献を見据え」で品格よく希望を述べましょう。',
        suggestedReplies: [
          {
            jp: '恐れ入ります。来期はテックリードとして組織横断の課題にも挑みたく、職責に見合うグレード評価をご検討いただけますと幸いです。',
            romaji:
              'Osoreirimasu. Raiki wa tekkuriido to shite soshiki oudan no kadai ni mo idomitaku, shokuseki ni miau gureedo hyouka o gokentou itadakemasu to saiwai desu.',
            vi: 'Cảm ơn anh. Kỳ tới tôi muốn thử sức vai trò Tech Lead ở các bài toán liên phòng ban, rất mong được xem xét bậc đánh giá tương xứng trách nhiệm.',
          },
        ],
      },
    ],
  }),

  jlpt_speaking_test: makeScenario({
    id: 'jlpt_speaking_test',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N4',
    title: '日本語会話力レベルチェック試験（口頭試問）',
    setting: '日本語学校の定期スピーキングテスト会場',
    roleAi: '試験官の先生（森先生）',
    roleUser: '会話テストを受験する学生',
    missionVi: '質問に対して「結論＋理由＋具体例」の型で即興スピーチしよう。',
    keyVocab: ['一番の理由', 'たとえば', '将来'],
    opener: {
      jpReply:
        'これから日本語のスピーキングテストを始めます。まず、あなたが日本語を勉強していて一番楽しいと感じるのはどんな時ですか？',
      romaji:
        'Kore kara Nihongo no supiikingu tesuto o hajimemasu. Mazu, anata ga Nihongo o benkyou shite ite ichiban tanoshii to kanjiru no wa donna toki desu ka?',
      viMeaning:
        'Giờ chúng ta bắt đầu bài thi nói tiếng Nhật. Trước tiên, khi học tiếng Nhật bạn thấy vui nhất là lúc nào?',
      coachingTip:
        '一文だけで終わらせず、「〜ときです。なぜなら〜からです」と２文以上で答えましょう。',
      suggestedReplies: [
        {
          jp: '日本人と日本語で会話が通じたときが一番楽しいです。自分の言葉が伝わるととても嬉しいからです。',
          romaji:
            'Nihonjin to Nihongo de kaiwa ga tsuujita toki ga ichiban tanoshii desu.',
          vi: 'Vui nhất là khi nói chuyện bằng tiếng Nhật với người Nhật mà hiểu được nhau ạ.',
        },
      ],
    },
    turns: [
      {
        match: /楽しい|嬉|通じ|話|読|聞|分か|好き/,
        jpReply:
          'とても分かりやすい答えですね！では次の質問です。１年後、日本語を使ってどんなことを達成していたいですか？',
        romaji:
          'Totemo wakariyasui kotae desu ne! Dewa tsugi no shitsumon desu. Ichinengo, Nihongo o tsukatte donna koto o tassei shite itai desu ka?',
        viMeaning:
          'Câu trả lời rất dễ hiểu! Câu tiếp theo: 1 năm nữa, bạn muốn đạt được điều gì bằng tiếng Nhật?',
        coachingTip:
          '「N3に合格して」「〜できるようになりたいです」と明確な目標を述べましょう。',
        suggestedReplies: [
          {
            jp: '１年後はN3に合格して、職場の日本人同僚とスムーズに相談できるようになりたいです。',
            romaji:
              'Ichinengo wa N3 ni goukaku shite, shokuba no Nihonjin douryou to sumuuzu ni soudan dekiru you ni naritai desu.',
            vi: 'Một năm nữa tôi muốn đỗ N3 và có thể trao đổi công việc trôi chảy với đồng nghiệp Nhật.',
          },
        ],
      },
    ],
  }),

  scholarship_interview: makeScenario({
    id: 'scholarship_interview',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N3',
    title: '国費・JASSO奨学金 面接試験',
    setting: '奨学金財団の選考面接会場',
    roleAi: '奨学金選考委員（藤本様）',
    roleUser: '日本の大学・研究に志望する奨学金候補者',
    missionVi:
      '研究テーマの社会的意義、日本を選んだ理由、帰国後・卒業後の貢献を論理的に述べよう。',
    keyVocab: ['社会貢献', '研究計画', '懸け橋'],
    opener: {
      jpReply:
        'お座りください。数ある国の中から、なぜ日本の大学で学ぶこと、そして当財団の奨学金を希望されたのですか？',
      romaji:
        'Osuwari kudasai. Kazu aru kuni no naka kara, naze Nihon no daigaku de manabu koto, soshite tou zaidan no shougakukin o kibou sareta no desu ka?',
      viMeaning:
        'Mời bạn ngồi. Trong nhiều quốc gia, vì sao bạn chọn học ở Nhật và ứng tuyển học bổng của quỹ chúng tôi?',
      coachingTip:
        '「日本の〜分野における先進的な知見」と自分の将来の社会還元を結びつけましょう。',
      suggestedReplies: [
        {
          jp: '環境技術における日本の先進的な研究を学び、将来は母国の持続可能な都市開発に貢献したいと考えたためです。',
          romaji:
            'Kankyou gijutsu ni okeru Nihon no senshinteki na kenkyuu o manabi, shourai wa bokoku no jizokukanou na toshi kaihatsu ni kouken shitai to kangaeta tame desu.',
          vi: 'Vì tôi muốn học nghiên cứu tiên tiến của Nhật về công nghệ môi trường để đóng góp cho đô thị bền vững nước nhà.',
        },
      ],
    },
    turns: [
      {
        match: /研究|貢献|日本|技術|将来|学|希望|環境/,
        jpReply:
          '明確な志望動機ですね。もし奨学金が採用された場合、学業以外に地域や他の留学生とどのような交流をしたいですか？',
        romaji:
          'Meikaku na shibou douki desu ne. Moshi shougakukin ga saiyou sareta baai, gakugyou igai ni chiiki ya hoka no ryuugakusei to dono you na kouryuu o shitai desu ka?',
        viMeaning:
          'Động lực rất rõ ràng. Nếu nhận học bổng, ngoài việc học bạn muốn giao lưu gì với địa phương và du học sinh khác?',
        coachingTip:
          'ボランティアや後輩留学生のサポートなど具体的な行動を語ると好印象です。',
        suggestedReplies: [
          {
            jp: '地域の国際交流イベントにボランティアとして参加し、後輩留学生の生活立ち上げも支援したいです。',
            romaji:
              'Chiiki no kokusai kouryuu ibento ni borantia to shite sanka shi, kouhai ryuugakusei no seikatsu tachiage mo shien shitai desu.',
            vi: 'Tôi muốn tham gia tình nguyện tại sự kiện giao lưu quốc tế địa phương và hỗ trợ các bạn khóa sau ổn định cuộc sống.',
          },
        ],
      },
    ],
  }),

  university_seminar: makeScenario({
    id: 'university_seminar',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N2',
    title: '大学のゼミ発表と指導教授との質疑応答',
    setting: '学部・大学院のゼミナール発表室',
    roleAi: '指導教授（木村教授）',
    roleUser: '先行研究と仮説を発表するゼミ生',
    missionVi:
      '先行研究の課題、自分の仮説、データ収集手法への指摘にアカデミックな日本語で切り返そう。',
    keyVocab: ['先行研究', '仮説の検証', 'サンプルサイズ'],
    opener: {
      jpReply:
        '興味深い発表でした。ただ、先行研究との差異が少し見えにくいのですが、本研究ならではの新規性はどこにありますか？',
      romaji:
        'Kyoumibukai happyou deshita. Tada, senkou kenkyuu to no sai ga sukoshi mienikui no desu ga, honkenkyuu nara dewa no shinkisei wa doko ni arimasu ka?',
      viMeaning:
        'Bài trình bày rất thú vị. Tuy nhiên điểm khác biệt với nghiên cứu trước chưa rõ lắm — tính mới của nghiên cứu này ở đâu?',
      coachingTip:
        '「ご指摘ありがとうございます」で受け、既存研究との比較軸を１つ絞って説明しましょう。',
      suggestedReplies: [
        {
          jp: 'ご指摘ありがとうございます。既存研究は都市部のみが対象でしたが、本研究では地方自治体を含めた比較を行う点が新規性です。',
          romaji:
            'Goshiteki arigatou gozaimasu. Kison kenkyuu wa toshibu nomi ga taishou deshita ga, honkenkyuu de wa chihou jichitai o fukumeta hikaku o okonau ten ga shinkisei desu.',
          vi: 'Cảm ơn thầy đã góp ý. Nghiên cứu trước chỉ xét đô thị, điểm mới của em là so sánh cả các địa phương ạ.',
        },
      ],
    },
    turns: [
      {
        match: /指摘|研究|比較|対象|新規|仮説|データ/,
        jpReply:
          'なるほど、説得力がありますね。ではアンケート調査のサンプル数に偏りが出ないよう、どのように抽出しますか？',
        romaji:
          'Naruhodo, settokuryoku ga arimasu ne. Dewa ankeeto chousa no sanpuru suu ni katayori ga denai you, dono you ni chuushutsu shimasu ka?',
        viMeaning:
          'Ra vậy, rất thuyết phục. Vậy làm sao lấy mẫu khảo sát tránh bị thiên lệch?',
        coachingTip:
          '「年代別・地域別に割付を行う」など調査設計を具体的に述べましょう。',
        suggestedReplies: [
          {
            jp: '年代と地域ごとの人口比率に合わせて層化抽出を行い、バイアスを最小限に抑える計画です。',
            romaji:
              'Nendai to chiiki goto no jinkou hiritsu ni awasete souka chuushutsu o okonai, baiasu o saishougen ni osaeru keikaku desu.',
            vi: 'Em dự kiến lấy mẫu phân tầng theo tỷ lệ dân số từng độ tuổi và khu vực để giảm thiểu sai lệch ạ.',
          },
        ],
      },
    ],
  }),

  executive_final_round: makeScenario({
    id: 'executive_final_round',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N1',
    title: '日系大手企業 最終役員面接（逆質問あり）',
    setting: '本社役員会議室での最終面接',
    roleAi: '取締役・執行役員（山本役員）',
    roleUser: '総合職・リード候補の最終面接受験者',
    missionVi:
      '企業の経営理念への共感、価値観の軸、そして役員に刺さる鋭い逆質問を日本語だけで行おう。',
    keyVocab: ['経営理念', '中長期ビジョン', '逆質問'],
    opener: {
      jpReply:
        '最終面接にお越しいただきありがとうございます。現場からは技術力も人柄も高く評価されています。あなたにとって「仕事をする上で絶対に譲れない軸」は何ですか？',
      romaji:
        'Saishuu mensetsu ni okoshi itadaki arigatou gozaimasu. Anata ni totte "shigoto o suru ue de zettai ni yuzurenai jiku" wa nan desu ka?',
      viMeaning:
        'Cảm ơn bạn đã tới vòng cuối. Bạn được chuyên môn đánh giá rất cao. Với bạn, nguyên tắc không thể nhân nhượng trong công việc là gì?',
      coachingTip:
        '「本質的な課題解決」や「誠実な対話」など、自分の価値観を具体的な原体験とともに述べましょう。',
      suggestedReplies: [
        {
          jp: '私にとって譲れない軸は「顧客の真の課題に向き合い、言葉の壁を越えて誠実に伴走すること」です。',
          romaji:
            'Watashi ni totte yuzurenai jiku wa "kokyaku no shin no kadai ni mukiai, kotoba no kabe o koete seijitsu ni bansou suru koto" desu.',
          vi: 'Trục giá trị cốt lõi của tôi là đối diện bài toán thật của khách hàng và đồng hành chân thành vượt qua rào cản ngôn ngữ.',
        },
      ],
    },
    turns: [
      {
        match: /軸|価値|課題|誠実|挑戦|理念|成長/,
        jpReply:
          '大変頼もしいお考えですね。最後に、私や当社の経営戦略について、ぜひ聞きたいことがあればどうぞ。',
        romaji:
          'Taihen tanomoshii okangae desu ne. Saigo ni, watashi ya tousha no keiei senryaku ni tsuite, zehi kikitai koto ga areba douzo.',
        viMeaning:
          'Suy nghĩ rất đáng tin cậy. Cuối cùng, nếu có câu hỏi nào dành cho tôi hay chiến lược công ty, mời bạn.',
        coachingTip:
          '最終面接の逆質問では「中期経営計画の実現に向け、私に最初期から期待される役割」を問うと高評価です。',
        suggestedReplies: [
          {
            jp: 'ありがとうございます。御社の中期経営計画におけるグローバル推進の中で、私が入社１年目に最も貢献すべき領域はどこだとお考えでしょうか？',
            romaji:
              'Arigatou gozaimasu. Onsha no chuuki keiei keikaku ni okeru guroobaru suishin no naka de, watashi ga nyuusha ichinenme ni mottomo kouken subeki ryouiki wa doko da to okangae deshou ka?',
            vi: 'Xin hỏi trong lộ trình toàn cầu hóa của kế hoạch trung hạn quý công ty, tôi nên đóng góp mạnh nhất ở mảng nào trong năm đầu tiên ạ?',
          },
        ],
      },
    ],
  }),
};

export function listPublicRoleplayScenarios(): RoleplayScenarioPublic[] {
  return ROLEPLAY_SCENARIO_IDS.map((id) => {
    const s = ROLEPLAY_SCENARIOS[id];
    return {
      id: s.id,
      category: s.category,
      categoryLabel: s.categoryLabel,
      level: s.level,
      title: s.title,
      setting: s.setting,
      roleAi: s.roleAi,
      roleUser: s.roleUser,
      missionVi: s.missionVi,
      keyVocab: s.keyVocab,
      opener: s.opener,
    };
  });
}
