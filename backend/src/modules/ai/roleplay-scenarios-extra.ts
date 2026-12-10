import type { RoleplayScenarioDefinition } from './roleplay-scenarios.types';

export const EXTRA_ROLEPLAY_SCENARIO_IDS = [
  // +13 kịch bản N5 (câu ngắn, ít Kanji khó, ưu tiên Hiragana/Furigana)
  'n5_konbini_pay',
  'n5_supermarket_discount',
  'n5_station_ic_charge',
  'n5_cafe_takeout',
  'n5_asking_way',
  'n5_100yen_shop',
  'n5_ramen_customize',
  'n5_bento_lunch',
  'n5_bus_stop',
  'n5_dorm_trash',
  'n5_clinic_checkin',
  'n5_pharmacy_cold',
  'n5_baito_greeting',
  // +12 kịch bản N4 (đời sống & làm thêm thực tế, câu gọn kèm Hiragana/Furigana)
  'n4_baito_interview_cafe',
  'n4_shift_swap',
  'n4_sick_day_baito',
  'n4_clinic_symptoms',
  'n4_post_redelivery',
  'n4_coin_laundry',
  'n4_bicycle_rental',
  'n4_phone_sim',
  'n4_izakaya_allergy',
  'n4_lost_ic_card',
  'n4_real_estate_view',
  'n4_friend_weekend',
  // +5 kịch bản N3 -> N2 thực tế
  'n3_municipal_moving',
  'n3_bank_app_trouble',
  'n3_parttime_raise',
  'n2_vendor_schedule',
  'n2_tech_onboarding',
] as const;

export type ExtraRoleplayScenario =
  (typeof EXTRA_ROLEPLAY_SCENARIO_IDS)[number];

function makeExtra(
  def: RoleplayScenarioDefinition<ExtraRoleplayScenario>,
): RoleplayScenarioDefinition<ExtraRoleplayScenario> {
  return def;
}

export const EXTRA_ROLEPLAY_SCENARIOS: Record<
  ExtraRoleplayScenario,
  RoleplayScenarioDefinition<ExtraRoleplayScenario>
> = {
  // ======================== N5 (+13, tổng N5 = 22) ========================
  n5_konbini_pay: makeExtra({
    id: 'n5_konbini_pay',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Trả tiền bằng thẻ & xin túi ở Konbini (Ít Kanji)',
    setting: 'Quầy thanh toán cửa hàng tiện lợi gần nhà',
    roleAi: 'Nhân viên thu ngân thân thiện',
    roleUser: 'Khách mua nước và cơm nắm buổi sáng',
    missionVi:
      'Trả lời có/không lấy túi nilon, chọn trả bằng thẻ Suica và nhận hóa đơn.',
    keyVocab: ['ふくろ (túi)', 'カードで (bằng thẻ)', 'レシート (hóa đơn)'],
    opener: {
      jpReply: 'おはようございます！ふくろは いりますか？',
      romaji: 'Ohayou gozaimasu! Fukuro wa irimasu ka?',
      viMeaning: 'Chào buổi sáng! Bạn có cần lấy túi nilon không ạ?',
      coachingTip:
        'Nếu cần túi nói 「おねがいします」, không cần nói 「だいじょうぶです」.',
      suggestedReplies: [
        {
          jp: 'はい、ひとつ おねがいします。',
          romaji: 'Hai, hitotsu onegaishimasu.',
          vi: 'Vâng, cho mình 1 cái túi nhé.',
        },
        {
          jp: 'いいえ、だいじょうぶです。',
          romaji: 'Iie, daijoubu desu.',
          vi: 'Không, mình không cần túi đâu ạ.',
        },
      ],
    },
    turns: [
      {
        match: /ふくろ|はい|いいえ|だいじょうぶ|おねがい|túi/i,
        jpReply: 'おかいけいは 450えんです。おしはらいは どうしますか？',
        romaji:
          'Okaikei wa yonhyaku gojuu en desu. Oshiharai wa dou shimasu ka?',
        viMeaning: 'Tổng cộng hết 450 yên ạ. Bạn thanh toán bằng cách nào ạ?',
        coachingTip:
          'Dùng mẫu [Phương thức] + で + おねがいします (ví dụ: スイカで おねがいします).',
        suggestedReplies: [
          {
            jp: 'スイカで おねがいします。',
            romaji: 'Suika de onegaishimasu.',
            vi: 'Cho mình trả bằng thẻ Suica ạ.',
          },
          {
            jp: 'げんきんで おねがいします。',
            romaji: 'Genkin de onegaishimasu.',
            vi: 'Mình trả bằng tiền mặt nhé.',
          },
        ],
      },
      {
        match: /スイカ|カード|げんきん|ペイ|suica|tiền/i,
        jpReply: 'こちらに タッチしてください。レシートは いりますか？',
        romaji: 'Kochira ni tacchi shite kudasai. Reshiito wa irimasu ka?',
        viMeaning: 'Mời bạn chạm thẻ vào đây. Bạn có lấy hóa đơn không?',
        coachingTip:
          'Trả lời nhanh 「はい、ください」 (Có, cho mình xin) hoặc 「けっこうです」 (Thôi ạ).',
        suggestedReplies: [
          {
            jp: 'はい、ください。ありがとう！',
            romaji: 'Hai, kudasai. Arigatou!',
            vi: 'Có, cho mình xin nhé. Cảm ơn bạn!',
          },
        ],
      },
    ],
  }),

  n5_supermarket_discount: makeExtra({
    id: 'n5_supermarket_discount',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Hỏi quầy đồ ăn & tem giảm giá ở siêu thị (Ít Kanji)',
    setting: 'Siêu thị bình dân lúc 7 giờ tối',
    roleAi: 'Nhân viên siêu thị đang xếp hàng',
    roleUser: 'Sinh viên đi mua đồ nấu ăn tối',
    missionVi: 'Hỏi vị trí trứng/sữa và hỏi giá hộp cơm đã dán tem giảm chưa.',
    keyVocab: [
      'どこですか (ở đâu ạ)',
      'たまご (trứng)',
      'はんがく (giảm một nửa)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！なにか おさがしですか？',
      romaji: 'Irasshaimase! Nanika osagashi desu ka?',
      viMeaning: 'Kính chào quý khách! Bạn đang tìm món gì vậy ạ?',
      coachingTip:
        'Hỏi chỗ để đồ bằng: 「すみません、[Tên món] は どこですか？」',
      suggestedReplies: [
        {
          jp: 'すみません、たまごは どこですか？',
          romaji: 'Sumimasen, tamago wa doko desu ka?',
          vi: 'Xin lỗi, trứng ở quầy nào vậy ạ?',
        },
        {
          jp: 'ぎゅうにゅうは どこに ありますか？',
          romaji: 'Gyuunyuu wa doko ni arimasu ka?',
          vi: 'Sữa tươi để ở đâu vậy ạ?',
        },
      ],
    },
    turns: [
      {
        match: /たまご|ぎゅうにゅう|パン|どこ|trứng|sữa/i,
        jpReply: 'たまごは あの みぎの たなに ありますよ。',
        romaji: 'Tamago wa ano migi no tana ni arimasu yo.',
        viMeaning: 'Trứng ở trên kệ bên phải kia kìa bạn nhé.',
        coachingTip:
          'Cảm ơn ngắn gọn rồi hỏi thêm món giảm giá 「おべんとうは やすくなりますか？」',
        suggestedReplies: [
          {
            jp: 'ありがとう！この おべんとうは いくらですか？',
            romaji: 'Arigatou! Kono obentou wa ikura desu ka?',
            vi: 'Cảm ơn ạ! Hộp cơm này bao nhiêu tiền thế ạ?',
          },
        ],
      },
      {
        match: /いくら|べんとう|やすい|はんがく|tiền|giảm/i,
        jpReply: 'いま 30パーセント やすくなって 350えんです。どうぞ！',
        romaji:
          'Ima sanjuu paasento yasuku natte sanbyaku gojuu en desu. Douzo!',
        viMeaning: 'Hiện đang giảm 30% còn 350 yên ạ. Mời bạn lấy nhé!',
        coachingTip: 'Đáp vui vẻ: 「わあ、やすいですね！これを 買います。」',
        suggestedReplies: [
          {
            jp: 'わあ、やすいですね！これを ひとつ ください。',
            romaji: 'Waa, yasui desu ne! Kore o hitotsu kudasai.',
            vi: 'Oa, rẻ thế ạ! Cho mình lấy 1 hộp này nhé.',
          },
        ],
      },
    ],
  }),

  n5_station_ic_charge: makeExtra({
    id: 'n5_station_ic_charge',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Hỏi sân ga & nạp tiền thẻ tàu điện (Ít Kanji)',
    setting: 'Cổng soát vé nhà ga Tokyo',
    roleAi: 'Nhân viên trực ga thân thiện',
    roleUser: 'Người mới qua Nhật đi tàu lần đầu',
    missionVi: 'Hỏi tàu đi Shibuya ở sân ga số mấy và hỏi chỗ nạp tiền thẻ IC.',
    keyVocab: [
      'なんばんせん (sân ga số mấy)',
      'チャージ (nạp tiền)',
      'きっぷ (vé tàu)',
    ],
    opener: {
      jpReply: 'こんにちは。どこかへ いきますか？',
      romaji: 'Konnichiwa. Dokoka e ikimasu ka?',
      viMeaning: 'Xin chào. Bạn muốn đi đâu vậy ạ?',
      coachingTip: 'Hỏi ga đến bằng mẫu: 「[Tên ga] へ いきたいですが…」',
      suggestedReplies: [
        {
          jp: 'しぶやへ いきたいです。なんばんせん ですか？',
          romaji: 'Shibuya e ikitai desu. Nanbansen desu ka?',
          vi: 'Mình muốn đi Shibuya. Là sân ga số mấy ạ?',
        },
      ],
    },
    turns: [
      {
        match: /しぶや|しんじゅく|なんばん|いきたい|ga|sân/i,
        jpReply: 'しぶやは 2ばんせんです。あそこに かいだんが ありますよ。',
        romaji: 'Shibuya wa nibansen desu. Asoko ni kaidan ga arimasu yo.',
        viMeaning:
          'Đi Shibuya ở sân ga số 2 nhé. Đằng kia có cầu thang xuống ạ.',
        coachingTip:
          'Hỏi thêm chỗ nạp tiền thẻ tàu: 「チャージの きかいは どこですか？」',
        suggestedReplies: [
          {
            jp: 'わかりました。スイカの チャージは どこですか？',
            romaji: 'Wakarimashita. Suika no chaaji wa doko desu ka?',
            vi: 'Mình hiểu rồi. Chỗ nạp tiền thẻ Suica ở đâu vậy ạ?',
          },
        ],
      },
      {
        match: /チャージ|おかね|スイカ|パスモ|nạp|thẻ/i,
        jpReply:
          'みぎの ピンクの きかいで チャージできますよ。いってらっしゃい！',
        romaji: 'Migi no pinku no kikai de chaaji dekimasu yo. Itterasshai!',
        viMeaning:
          'Bạn nạp ở máy màu hồng bên phải kia nhé. Chúc bạn đi đường bình an!',
        coachingTip: 'Đáp lễ lịch sự: 「ありがとうございます！」',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！たすかりました。',
            romaji: 'Arigatou gozaimasu! Tasukarimashita.',
            vi: 'Cảm ơn nhiều ạ! Giúp ích cho mình quá!',
          },
        ],
      },
    ],
  }),

  n5_cafe_takeout: makeExtra({
    id: 'n5_cafe_takeout',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Gọi trà sữa / cà phê mang đi (Ít Kanji)',
    setting: 'Quán cà phê buổi sáng',
    roleAi: 'Nhân viên pha chế vui vẻ',
    roleUser: 'Khách ghé mua đồ uống trước khi đi học',
    missionVi: 'Chọn đồ uống nóng/đá, cỡ ly M hoặc L và báo mang đi.',
    keyVocab: [
      'アイス / ホット (đá / nóng)',
      'もちかえり (mang đi)',
      'サイズ (kích cỡ)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！ごちゅうもんを どうぞ。',
      romaji: 'Irasshaimase! Gochuumon o douzo.',
      viMeaning: 'Kính chào quý khách! Mời bạn gọi đồ uống ạ.',
      coachingTip: 'Gọi đơn giản: 「アイスコーヒーを ひとつ おねがいします。」',
      suggestedReplies: [
        {
          jp: 'アイスコーヒーを ひとつ おねがいします。',
          romaji: 'Aisu koohii o hitotsu onegaishimasu.',
          vi: 'Cho mình 1 ly cà phê đá nhé.',
        },
        {
          jp: 'まっちゃラテは ありますか？',
          romaji: 'Matcha rate wa arimasu ka?',
          vi: 'Quán có matcha latte không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /コーヒー|ラテ|まっちゃ|ひとつ|tea|cà phê/i,
        jpReply: 'はい！サイズは S、M、L どれにしますか？ここで のみますか？',
        romaji:
          'Hai! Saizu wa S, M, L dore ni shimasu ka? Koko de nomimasu ka?',
        viMeaning:
          'Vâng! Bạn chọn size S, M hay L ạ? Bạn uống tại quán luôn chứ?',
        coachingTip:
          'Trả lời size + 「もちかえりで おねがいします」 (Cho mình mang đi).',
        suggestedReplies: [
          {
            jp: 'Mサイズで、もちかえりで おねがいします。',
            romaji: 'Emu saizu de, mochikaeri de onegaishimasu.',
            vi: 'Size M và cho mình mang đi nhé.',
          },
        ],
      },
      {
        match: /S|M|L|もちかえり|ここ|サイズ|mang/i,
        jpReply: 'かしこまりました！380えんです。あちらで おまちください。',
        romaji:
          'Kashikomarimashita! Sanbyaku hachijuu en desu. Achira de omachi kudasai.',
        viMeaning: 'Vâng ạ! Hết 380 yên. Mời bạn đợi ở phía kia nhé.',
        coachingTip: 'Đáp cảm ơn tự nhiên.',
        suggestedReplies: [
          {
            jp: 'はい、ありがとうございます！',
            romaji: 'Hai, arigatou gozaimasu!',
            vi: 'Vâng, cảm ơn bạn nhiều!',
          },
        ],
      },
    ],
  }),

  n5_asking_way: makeExtra({
    id: 'n5_asking_way',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Hỏi đường tới bưu điện & cửa hàng gần đây (Ít Kanji)',
    setting: 'Ngã tư khu dân cư yên tĩnh ở Nhật',
    roleAi: 'Người dân địa phương tốt bụng',
    roleUser: 'Học viên vừa chuyển tới khu phố',
    missionVi: 'Hỏi đường đi thẳng, rẽ trái/phải và hỏi mất khoảng mấy phút.',
    keyVocab: [
      'まっすぐ (đi thẳng)',
      'ひだり / みぎ (trái / phải)',
      'あるいて (đi bộ)',
    ],
    opener: {
      jpReply: 'はい、どうしましたか？みちに まよいましたか？',
      romaji: 'Hai, dou shimashita ka? Michi ni mayoimashita ka?',
      viMeaning: 'Vâng, có chuyện gì thế ạ? Bạn bị lạc đường à?',
      coachingTip: 'Nói 「すみません、[Địa điểm] は どこですか？」',
      suggestedReplies: [
        {
          jp: 'すみません、ゆうびんきょくは どこですか？',
          romaji: 'Sumimasen, yuubinkyoku wa doko desu ka?',
          vi: 'Xin lỗi, bưu điện ở đâu vậy ạ?',
        },
      ],
    },
    turns: [
      {
        match: /ゆうびんきょく|コンビニ|えき|スーパー|どこ|bưu điện|đường/i,
        jpReply:
          'この みちを まっすぐ いって、ふたつめの かどを ひだりに まがってください。',
        romaji:
          'Kono michi o massugu itte, futatsume no kado o hidari ni magatte kudasai.',
        viMeaning:
          'Bạn đi thẳng đường này, đến góc rẽ thứ hai thì rẽ sang trái nhé.',
        coachingTip:
          'Hỏi xem đi bộ mất mấy phút: 「あるいて なんぷん ですか？」',
        suggestedReplies: [
          {
            jp: 'あるいて なんぷん くらい ですか？',
            romaji: 'Aruite nanpun kurai desu ka?',
            vi: 'Đi bộ mất khoảng mấy phút vậy ạ?',
          },
        ],
      },
      {
        match: /なんぷん|じかん|とおい|あるいて|phút/i,
        jpReply: 'あるいて 5ふん くらいですよ。しろい たてものです。',
        romaji: 'Aruite gofun kurai desu yo. Shiroi tatemono desu.',
        viMeaning: 'Đi bộ khoảng 5 phút thôi ạ. Đó là tòa nhà màu trắng nhé.',
        coachingTip: 'Cảm ơn: 「よく わかりました！ありがとうございます。」',
        suggestedReplies: [
          {
            jp: 'よく わかりました！どうも ありがとうございます。',
            romaji: 'Yoku wakarimashita! Doumo arigatou gozaimasu.',
            vi: 'Mình hiểu rõ rồi! Cảm ơn bạn rất nhiều ạ.',
          },
        ],
      },
    ],
  }),

  n5_100yen_shop: makeExtra({
    id: 'n5_100yen_shop',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Mua đồ sinh hoạt ở cửa hàng 100 yên (Ít Kanji)',
    setting: 'Cửa hàng 100 yên (Daiso / Seria)',
    roleAi: 'Nhân viên cửa hàng',
    roleUser: 'Du học sinh đi sắm đồ dùng phòng',
    missionVi: 'Hỏi chỗ bán móc áo, chén bát và kiểm tra giá món đồ đặc biệt.',
    keyVocab: ['ひゃくえん (100 yên)', 'おさら (cái đĩa)', 'ぜんぶ (tất cả)'],
    opener: {
      jpReply: 'いらっしゃいませ！なにか おさがし ですか？',
      romaji: 'Irasshaimase! Nanika osagashi desu ka?',
      viMeaning: 'Kính chào quý khách! Bạn cần tìm món gì không ạ?',
      coachingTip:
        'Hỏi: 「すみません、ハンガーや おさらは どこに ありますか？」',
      suggestedReplies: [
        {
          jp: 'すみません、おさらと コップは どこですか？',
          romaji: 'Sumimasen, osara to koppu wa doko desu ka?',
          vi: 'Xin lỗi, đĩa và cốc để ở đâu vậy ạ?',
        },
      ],
    },
    turns: [
      {
        match: /さら|コップ|ハンガー|ペン|どこ|đĩa|cốc/i,
        jpReply: 'あちらの 2ばんの たなに たくさん ありますよ。',
        romaji: 'Achira no niban no tana ni takusan arimasu yo.',
        viMeaning: 'Ở kệ số 2 đằng kia có rất nhiều bạn nhé.',
        coachingTip: 'Hỏi giá món đồ trên tay: 「これも 100えん ですか？」',
        suggestedReplies: [
          {
            jp: 'これも 100えんですか？',
            romaji: 'Kore mo hyakuen desu ka?',
            vi: 'Cái này cũng 100 yên phải không ạ?',
          },
        ],
      },
      {
        match: /100|ひゃくえん|いくら|やす|yên/i,
        jpReply: 'はい、ぜいきんを いれて 110えんです。レジは あちらです。',
        romaji: 'Hai, zeikin o irete hyaku juuen desu. Reji wa achira desu.',
        viMeaning:
          'Vâng, tính cả thuế là 110 yên ạ. Quầy tính tiền ở đằng kia nhé.',
        coachingTip: 'Cảm ơn và nói đi thanh toán.',
        suggestedReplies: [
          {
            jp: 'わかりました、ありがとうございます！',
            romaji: 'Wakarimashita, arigatou gozaimasu!',
            vi: 'Mình hiểu rồi, cảm ơn bạn!',
          },
        ],
      },
    ],
  }),

  n5_ramen_customize: makeExtra({
    id: 'n5_ramen_customize',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Gọi mì Ramen thêm trứng, bỏ hành (Ít Kanji)',
    setting: 'Quán mì Ramen địa phương',
    roleAi: 'Chủ quán Ramen thân thiện',
    roleUser: 'Khách muốn điều chỉnh món theo khẩu vị',
    missionVi:
      'Gọi mì, xin thêm trứng (tamago), bỏ hành (negi nuki) hoặc chọn nước.',
    keyVocab: [
      'ねぎぬき (không bỏ hành)',
      'おおもり (tô lớn)',
      'おみず (nước lọc)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！ラーメンの ごちゅうもんは おきまりですか？',
      romaji: 'Irasshaimase! Raamen no gochuumon wa okimari desu ka?',
      viMeaning: 'Chào quý khách! Quý khách đã chọn được món Ramen chưa ạ?',
      coachingTip:
        'Gọi mì + nói không thích hành: 「ねぎは いれないで ください」.',
      suggestedReplies: [
        {
          jp: 'しょうゆラーメンを ひとつ おねがいします。',
          romaji: 'Shouyu raamen o hitotsu onegaishimasu.',
          vi: 'Cho mình 1 tô Ramen vị xì dầu ạ.',
        },
      ],
    },
    turns: [
      {
        match: /ラーメン|しょうゆ|みそ|とんこつ|ひとつ|ramen/i,
        jpReply: 'はい！にんにくや ねぎは 大丈夫(だいじょうぶ)ですか？',
        romaji: 'Hai! Ninniku ya negi wa daijoubu desu ka?',
        viMeaning: 'Vâng! Bạn ăn được tỏi với hành lá chứ ạ?',
        coachingTip:
          'Nếu không ăn hành: 「すみません、ねぎは ぬきで おねがいします。」',
        suggestedReplies: [
          {
            jp: 'ねぎは いれないで ください。たまごも おねがいします。',
            romaji: 'Negi wa irenaide kudasai. Tamago mo onegaishimasu.',
            vi: 'Xin đừng bỏ hành nhé. Cho mình thêm quả trứng nữa ạ.',
          },
        ],
      },
      {
        match: /ねぎ|たまご|おみず|だいじょうぶ|いれない|hành|trứng/i,
        jpReply: 'わかりました！おみずは こちらに どうぞ。すぐ つくりますね！',
        romaji:
          'Wakarimashita! Omizu wa kochira ni douzo. Sugu tsukurimasu ne!',
        viMeaning: 'Rõ rồi ạ! Nước lọc ở đây mời bạn dùng. Quán làm ngay đây!',
        coachingTip: 'Cảm ơn nhẹ nhàng khi được phục vụ.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます。たのしみです！',
            romaji: 'Arigatou gozaimasu. Tanoshimi desu!',
            vi: 'Cảm ơn chú! Cháu háo hức quá!',
          },
        ],
      },
    ],
  }),

  n5_bento_lunch: makeExtra({
    id: 'n5_bento_lunch',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Mua cơm hộp buổi trưa & nhờ hâm nóng (Ít Kanji)',
    setting: 'Tiệm cơm hộp (Bento-ya) giờ nghỉ trưa',
    roleAi: 'Cô bán cơm hộp hiền hậu',
    roleUser: 'Học viên mua cơm mang về ăn',
    missionVi:
      'Chọn cơm hộp gà chiên / cá nướng, nhờ hâm nóng và xin 1 đôi đũa.',
    keyVocab: [
      'おべんとう (cơm hộp)',
      'あたためますか (hâm nóng không)',
      'おはし (đũa)',
    ],
    opener: {
      jpReply: 'こんにちは！きょうの おすすめは からあげべんとう ですよ！',
      romaji: 'Konnichiwa! Kyou no osusume wa karaage bentou desu yo!',
      viMeaning: 'Xin chào! Món gợi ý hôm nay là cơm gà chiên giòn nhé!',
      coachingTip:
        'Chốt chọn món: 「じゃあ、からあげべんとうを ひとつ ください。」',
      suggestedReplies: [
        {
          jp: 'じゃあ、からあげべんとうを ひとつ ください。',
          romaji: 'Jaa, karaage bentou o hitotsu kudasai.',
          vi: 'Vậy cho mình 1 hộp cơm gà chiên nhé.',
        },
      ],
    },
    turns: [
      {
        match: /からあげ|べんとう|さかな|ひとつ|cơm/i,
        jpReply: 'おべんとう、あたためますか？おはしは いりますか？',
        romaji: 'Obentou, atatamemasu ka? Ohashi wa irimasu ka?',
        viMeaning: 'Cơm hộp có cần hâm nóng không ạ? Bạn có lấy đũa không?',
        coachingTip:
          'Nhờ làm giúp: 「はい、あたためて ください。おはしも おねがいします。」',
        suggestedReplies: [
          {
            jp: 'はい、おねがいします。おはしも 1ぽん ください。',
            romaji: 'Hai, onegaishimasu. Ohashi mo ippon kudasai.',
            vi: 'Vâng, hâm giúp mình nhé. Cho mình xin 1 đôi đũa luôn ạ.',
          },
        ],
      },
      {
        match: /はい|あたため|おはし|おねがい|đũa|hâm/i,
        jpReply: 'おまたせしました！550えんです。いってらっしゃい！',
        romaji: 'Omatase shimashita! Gohyaku gojuu en desu. Itterasshai!',
        viMeaning:
          'Xin lỗi để bạn đợi lâu! Hết 550 yên nhé. Chúc bạn ngon miệng!',
        coachingTip: 'Đáp: 「ありがとうございます！」',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！',
            romaji: 'Arigatou gozaimasu!',
            vi: 'Cảm ơn cô nhiều ạ!',
          },
        ],
      },
    ],
  }),

  n5_bus_stop: makeExtra({
    id: 'n5_bus_stop',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Hỏi chuyến xe buýt & cách xuống xe (Ít Kanji)',
    setting: 'Trạm dừng xe buýt ngoại ô',
    roleAi: 'Tài xế xe buýt vui tính',
    roleUser: 'Khách lần đầu đi xe buýt Nhật',
    missionVi:
      'Hỏi xe buýt có qua bệnh viện/ga không và hỏi cách quẹt thẻ khi xuống.',
    keyVocab: [
      'いきますか (có đi đến không)',
      'つぎ (tiếp theo)',
      'おります (xuống xe)',
    ],
    opener: {
      jpReply: 'こんにちは！どちらまで のりますか？',
      romaji: 'Konnichiwa! Dochira made norimasu ka?',
      viMeaning: 'Xin chào! Bạn đi xe đến trạm nào vậy ạ?',
      coachingTip: 'Hỏi tuyến xe: 「この バスは [Địa điểm] へ いきますか？」',
      suggestedReplies: [
        {
          jp: 'この バスは みなみえきへ いきますか？',
          romaji: 'Kono basu wa Minami eki e ikimasu ka?',
          vi: 'Xe buýt này có đi đến ga Minami không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /えき|びょういん|バス|いきます|ga|xe/i,
        jpReply: 'はい、いきますよ！つぎの つぎの ていりゅうじょ です。',
        romaji: 'Hai, ikimasu yo! Tsugi no tsugi no teiryuujo desu.',
        viMeaning: 'Có đi bạn nhé! Là trạm dừng sau trạm kế tiếp đó ạ.',
        coachingTip:
          'Hỏi trả tiền khi lên hay khi xuống: 「おりるときに はらいますか？」',
        suggestedReplies: [
          {
            jp: 'ありがとうございます。おかねは いつ はらいますか？',
            romaji: 'Arigatou gozaimasu. Okane wa itsu haraimasu ka?',
            vi: 'Cảm ơn bác. Tiền vé trả lúc nào vậy ạ?',
          },
        ],
      },
      {
        match: /おかね|カード|いつ|スイカ|はらい|tiền/i,
        jpReply: 'おりるときに まえの きかいに タッチしてくださいね！',
        romaji: 'Oriru toki ni mae no kikai ni tacchi shite kudasai ne!',
        viMeaning: 'Khi xuống xe bạn chạm thẻ vào máy ở phía trước nhé!',
        coachingTip:
          'Nói khi xuống: 「おりるときに ボタンを おしますか？ありがとうございます！」',
        suggestedReplies: [
          {
            jp: 'はい、わかりました！ありがとうございます。',
            romaji: 'Hai, wakarimashita! Arigatou gozaimasu.',
            vi: 'Vâng, cháu hiểu rồi! Cảm ơn bác tài ạ.',
          },
        ],
      },
    ],
  }),

  n5_dorm_trash: makeExtra({
    id: 'n5_dorm_trash',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Hỏi bạn cùng ký túc xá ngày vứt rác (Ít Kanji)',
    setting: 'Bếp chung của ký túc xá sinh viên',
    roleAi: 'Bạn cùng phòng người Nhật tên Sato',
    roleUser: 'Tân sinh viên mới chuyển vào',
    missionVi: 'Hỏi thứ mấy vứt rác cháy được, chai nhựa và vứt ở đâu.',
    keyVocab: [
      'ごみ (rác)',
      'もえるごみ (rác cháy được)',
      'ペットボトル (chai nhựa)',
    ],
    opener: {
      jpReply: 'あ、こんにちは！きょうから この りょうに すみますか？',
      romaji: 'A, konnichiwa! Kyou kara kono ryou ni sumimasu ka?',
      viMeaning: 'À chào bạn! Từ hôm nay bạn sống ở ký túc xá này đúng không?',
      coachingTip: 'Chào lại và hỏi chuyện vứt rác luôn cho thân thiện.',
      suggestedReplies: [
        {
          jp: 'はい！よろしく おねがいします。ごみは いつ すてますか？',
          romaji: 'Hai! Yoroshiku onegaishimasu. Gomi wa itsu sutemasu ka?',
          vi: 'Vâng! Rất mong được giúp đỡ. Rác thì vứt vào hôm nào vậy bạn?',
        },
      ],
    },
    turns: [
      {
        match: /ごみ|いつ|すて|なんようび|rác/i,
        jpReply: 'もえるごみは かようびと きんようびの あさ8じまで ですよ。',
        romaji:
          'Moeru gomi wa kayoubi to kinyoubi no asa hachiji made desu yo.',
        viMeaning: 'Rác cháy được vứt trước 8 giờ sáng thứ Ba và thứ Sáu nhé.',
        coachingTip: 'Hỏi thêm chai nhựa / lon nước ngọt bỏ đâu.',
        suggestedReplies: [
          {
            jp: 'そうですか！ペットボトルは なんようび ですか？',
            romaji: 'Sou desu ka! Petto botoru wa nanyoubi desu ka?',
            vi: 'Vậy à! Thế còn chai nhựa thì vào thứ mấy ạ?',
          },
        ],
      },
      {
        match: /ペットボトル|かん|ビン|どこ|chai|lon/i,
        jpReply:
          'ペットボトルは すいようび です。そとの あおい ボックスに いれてね！',
        romaji:
          'Petto botoru wa suiyoubi desu. Soto no aoi bokkusu ni irete ne!',
        viMeaning:
          'Chai nhựa vứt vào thứ Tư nhé. Bạn bỏ vào thùng màu xanh ở ngoài cổng nha!',
        coachingTip: 'Cảm ơn bạn cùng nhà.',
        suggestedReplies: [
          {
            jp: '助かりました(たすかりました)！ありがとう！',
            romaji: 'Tasukarimashita! Arigatou!',
            vi: 'May quá có bạn chỉ! Cảm ơn nhiều nhé!',
          },
        ],
      },
    ],
  }),

  n5_clinic_checkin: makeExtra({
    id: 'n5_clinic_checkin',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Đăng ký khám & đưa thẻ bảo hiểm ở phòng khám (Ít Kanji)',
    setting: 'Quầy lễ tân phòng khám gần nhà',
    roleAi: 'Nhân viên lễ tân phòng khám',
    roleUser: 'Bệnh nhân lần đầu tới khám',
    missionVi:
      'Báo lần đầu tới khám, đưa thẻ bảo hiểm và báo bị sốt / đau đầu.',
    keyVocab: [
      'はじめて (lần đầu tiên)',
      'ほけんしょう (thẻ bảo hiểm)',
      'ねつ (sốt)',
    ],
    opener: {
      jpReply: 'こんにちは。きょうは はじめて ですか？',
      romaji: 'Konnichiwa. Kyou wa hajimete desu ka?',
      viMeaning: 'Xin chào. Hôm nay là lần đầu bạn đến khám phải không?',
      coachingTip: 'Trả lời có/không rồi hỏi đưa thẻ bảo hiểm.',
      suggestedReplies: [
        {
          jp: 'はい、はじめて です。ほけんしょうを どうぞ。',
          romaji: 'Hai, hajimete desu. Hokenshou o douzo.',
          vi: 'Vâng, đây là lần đầu ạ. Mời bạn xem thẻ bảo hiểm.',
        },
      ],
    },
    turns: [
      {
        match: /はい|はじめて|ほけん|カード|đầu|bảo hiểm/i,
        jpReply: 'ありがとうございます。きょうは どこが わるい ですか？',
        romaji: 'Arigatou gozaimasu. Kyou wa doko ga warui desu ka?',
        viMeaning: 'Cảm ơn bạn. Hôm nay bạn thấy khó chịu ở đâu ạ?',
        coachingTip:
          'Dùng mẫu đơn giản N5: 「ねつが あります」 (bị sốt) / 「あたまが いたいです」 (đau đầu).',
        suggestedReplies: [
          {
            jp: 'きのうから あたまが いたくて、ねつも あります。',
            romaji: 'Kinou kara atama ga itakute, netsu mo arimasu.',
            vi: 'Từ hôm qua mình bị đau đầu và có sốt nữa ạ.',
          },
        ],
      },
      {
        match: /あたま|ねつ|のど|おなか|いたい|sốt|đau/i,
        jpReply:
          'たいへんですね。この かみを かいて、あそこで おまちください。',
        romaji: 'Taihen desu ne. Kono kami o kaite, asoko de omachi kudasai.',
        viMeaning:
          'Vất vả cho bạn quá. Bạn điền tờ phiếu này rồi ngồi đợi ở kia nhé.',
        coachingTip: 'Đáp ngắn gọn: 「わかりました。おねがいします。」',
        suggestedReplies: [
          {
            jp: 'はい、わかりました。よろしく おねがいします。',
            romaji: 'Hai, wakarimashita. Yoroshiku onegaishimasu.',
            vi: 'Vâng, mình hiểu rồi. Nhờ phòng khám giúp đỡ ạ.',
          },
        ],
      },
    ],
  }),

  n5_pharmacy_cold: makeExtra({
    id: 'n5_pharmacy_cold',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N5',
    title: 'Mua thuốc cảm & hỏi giờ uống tại tiệm thuốc (Ít Kanji)',
    setting: 'Quầy thuốc Drugstore (Matsumoto Kiyoshi)',
    roleAi: 'Dược sĩ thân thiện',
    roleUser: 'Khách cần mua thuốc cảm nhẹ',
    missionVi:
      'Hỏi mua thuốc cảm và hỏi 1 ngày uống mấy lần, trước hay sau bữa ăn.',
    keyVocab: [
      'かぜぐすり (thuốc cảm)',
      'なんかい (mấy lần)',
      'ごはんのあと (sau khi ăn)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！どんな おくすりを おさがしですか？',
      romaji: 'Irasshaimase! Donna okusuri o osagashi desu ka?',
      viMeaning: 'Xin chào quý khách! Bạn đang tìm loại thuốc nào ạ?',
      coachingTip: 'Hỏi mua thuốc cảm: 「かぜの くすりは どれですか？」',
      suggestedReplies: [
        {
          jp: 'かぜの くすりを ください。せきが でます。',
          romaji: 'Kaze no kusuri o kudasai. Seki ga demasu.',
          vi: 'Cho mình thuốc cảm với ạ. Mình đang bị ho.',
        },
      ],
    },
    turns: [
      {
        match: /かぜ|せき|ねつ|くすり|thuốc|ho/i,
        jpReply:
          'この くすりが よく ききますよ。ほかに しつもんは ありますか？',
        romaji:
          'Kono kusuri ga yoku kikimasu yo. Hoka ni shitsumon wa arimasu ka?',
        viMeaning: 'Thuốc này hiệu quả lắm nhé. Bạn có câu hỏi nào khác không?',
        coachingTip: 'Hỏi liều uống: 「1にちに なんかい のみますか？」',
        suggestedReplies: [
          {
            jp: '1にちに なんかい のみますか？ごはんの あとですか？',
            romaji: 'Ichinichi ni nankai nomimasu ka? Gohan no ato desu ka?',
            vi: 'Một ngày uống mấy lần ạ? Uống sau bữa ăn phải không ạ?',
          },
        ],
      },
      {
        match: /なんかい|のみ|ごはん|まえ|あと|lần|uống/i,
        jpReply:
          'はい、1にち 3かい、ごはんの あとに 2じょう のんでくださいね。',
        romaji:
          'Hai, ichinichi sankai, gohan no ato ni nijou nonde kudasai ne.',
        viMeaning: 'Vâng, ngày 3 lần, mỗi lần uống 2 viên sau khi ăn nhé.',
        coachingTip: 'Cảm ơn dược sĩ.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！これを ひとつ ください。',
            romaji: 'Arigatou gozaimasu! Kore o hitotsu kudasai.',
            vi: 'Cảm ơn nhiều ạ! Cho mình lấy 1 hộp này nhé.',
          },
        ],
      },
    ],
  }),

  n5_baito_greeting: makeExtra({
    id: 'n5_baito_greeting',
    category: 'office',
    categoryLabel: 'Công việc & Làm thêm',
    level: 'N5',
    title: 'Ngày đầu đi làm thêm chào hỏi đồng nghiệp (Ít Kanji)',
    setting: 'Phòng thay đồ quán ăn / cửa hàng trước giờ vào ca',
    roleAi: 'Quản lý ca làm vui tính tên Tanaka',
    roleUser: 'Nhân viên mới ngày đầu đi làm Arubaito',
    missionVi:
      'Chào hỏi tên mình, nói rất mong được giúp đỡ và hỏi mặc đồng phục gì.',
    keyVocab: [
      'はじめまして (rất hân hạnh)',
      'これから (từ nay)',
      'よろしく おねがいします',
    ],
    opener: {
      jpReply:
        'おはようございます！きょうから いっしょに はたらく ひとですね！',
      romaji: 'Ohayou gozaimasu! Kyou kara issho ni hataraku hito desu ne!',
      viMeaning:
        'Chào buổi sáng! Bạn là người từ hôm nay làm việc cùng tụi mình nhỉ!',
      coachingTip: 'Giới thiệu tên ngắn gọn kèm 「よろしく おねがいします」.',
      suggestedReplies: [
        {
          jp: 'はじめまして！ランです。きょうから よろしく おねがいします！',
          romaji: 'Hajimemashite! Ran desu. Kyou kara yoroshiku onegaishimasu!',
          vi: 'Xin chào lần đầu gặp! Mình là Lan. Từ hôm nay mong mọi người giúp đỡ ạ!',
        },
      ],
    },
    turns: [
      {
        match: /はじめまして|よろしく|です|おはよう|chào|tên/i,
        jpReply:
          'こちらこそ！まず なにを しましょうか。エプロンは ありますか？',
        romaji: 'Kochirakoso! Mazu nani o shimashou ka. Epuron wa arimasu ka?',
        viMeaning:
          'Mình cũng vậy nhé! Trước tiên mình chuẩn bị gì nhỉ. Bạn có tạp dề chưa?',
        coachingTip:
          'Hỏi: 「まだです。どこに ありますか？」 hoặc hỏi việc đầu tiên.',
        suggestedReplies: [
          {
            jp: 'まだです。エプロンは どこに ありますか？',
            romaji: 'Mada desu. Epuron wa doko ni arimasu ka?',
            vi: 'Em chưa có ạ. Tạp dề để ở đâu vậy ạ?',
          },
        ],
      },
      {
        match: /エプロン|まだ|どこ|しごと|なに|tạp dề/i,
        jpReply: 'みぎの たなに ありますよ。きょうは がんばりましょう！',
        romaji: 'Migi no tana ni arimasu yo. Kyou wa ganbarimashou!',
        viMeaning: 'Để trên kệ bên phải kia nhé. Hôm nay cùng cố gắng nào!',
        coachingTip: 'Đáp đầy năng lượng: 「はい、がんばります！」',
        suggestedReplies: [
          {
            jp: 'はい、がんばります！よろしく おねがいします！',
            romaji: 'Hai, ganbarimasu! Yoroshiku onegaishimasu!',
            vi: 'Vâng, em sẽ cố gắng ạ! Rất mong được chỉ bảo!',
          },
        ],
      },
    ],
  }),

  // ======================== N4 (+12, tổng N4 = 30) ========================
  n4_baito_interview_cafe: makeExtra({
    id: 'n4_baito_interview_cafe',
    category: 'interview',
    categoryLabel: 'Phỏng vấn & Du học',
    level: 'N4',
    title: 'Phỏng vấn làm thêm quán Cafe (Hỏi ca & lương giờ · Ít Kanji)',
    setting: 'Bàn phỏng vấn tại quán cà phê Tokyo',
    roleAi: 'Cửa hàng trưởng (てんちょう) dễ tính',
    roleUser: 'Du học sinh đi xin việc làm thêm 28 tiếng/tuần',
    missionVi:
      'Trả lời số ngày làm được mỗi tuần, ca tối/cuối tuần và tiền đi tàu.',
    keyVocab: [
      'シフト (ca làm)',
      'しゅうに 3かい (3 buổi/tuần)',
      'こうつうひ (tiền đi lại)',
    ],
    opener: {
      jpReply: 'こんにちは！しゅうに なんにち くらい はたらけますか？',
      romaji: 'Konnichiwa! Shuu ni nannichi kurai hatarakemasu ka?',
      viMeaning: 'Xin chào! Một tuần bạn có thể đi làm khoảng mấy ngày vậy?',
      coachingTip:
        'Dùng N4 nhẹ nhàng: 「しゅうに 3かい か 4かい はたらけます。」',
      suggestedReplies: [
        {
          jp: 'しゅうに 3かい くらい はたらけます。どようびも だいじょうぶです！',
          romaji:
            'Shuu ni sankai kurai hatarakemasu. Doyoubi mo daijoubu desu!',
          vi: 'Một tuần em làm được khoảng 3 buổi ạ. Thứ Bảy em cũng làm được!',
        },
      ],
    },
    turns: [
      {
        match: /しゅう|かい|にち|どようび|にちようび|やすみ|buổi|tuần/i,
        jpReply:
          'どようびに はいれるのは たすかります！なんじから なんじまで が いいですか？',
        romaji:
          'Doyoubi ni haireru no wa tasukarimasu! Nanji kara nanji made ga ii desu ka?',
        viMeaning:
          'Bạn làm được thứ Bảy thì quý quá! Bạn muốn làm từ mấy giờ đến mấy giờ?',
        coachingTip:
          'Nói giờ rảnh sau giờ học và hỏi thêm tiền đi lại 「こうつうひは でますか？」',
        suggestedReplies: [
          {
            jp: '17じから 21じまで できます。こうつうひは でますか？',
            romaji:
              'Juushichiji kara nijuuichiji made dekimasu. Koutsuuhi wa demasu ka?',
            vi: 'Em làm từ 17h đến 21h được ạ. Quán có hỗ trợ tiền tàu xe không ạ?',
          },
        ],
      },
      {
        match: /こうつうひ|じきゅう|いくら|じかん|17|tiền|lương/i,
        jpReply:
          'はい、じきゅうは 1,150えんで、こうつうひも ぜんぶ でますよ。らいしゅうから おねがいします！',
        romaji:
          'Hai, jikyuu wa sen hyaku gojuu en de, koutsuuhi mo zenbu demasu yo. Raishuu kara onegaishimasu!',
        viMeaning:
          'Có nhé, lương giờ là 1.150 yên và hỗ trợ toàn bộ tiền đi lại. Tuần sau bắt đầu nhé!',
        coachingTip: 'Cảm ơn trang trọng khi được nhận việc.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！いっしょうけんめい がんばります！',
            romaji: 'Arigatou gozaimasu! Isshoukenmei ganbarimasu!',
            vi: 'Em cảm ơn ạ! Em sẽ cố gắng hết sức!',
          },
        ],
      },
    ],
  }),

  n4_shift_swap: makeExtra({
    id: 'n4_shift_swap',
    category: 'office',
    categoryLabel: 'Công việc & Làm thêm',
    level: 'N4',
    title: 'Nhờ đồng nghiệp hoặc quản lý đổi ca làm (Ít Kanji)',
    setting: 'Quán ăn vào giờ giải lao',
    roleAi: 'Tiền bối làm cùng ca tên Ken',
    roleUser: 'Nhân viên muốn đổi ca thứ Bảy vì có việc bận',
    missionVi: 'Giải thích lý do bận bằng 「〜んです」 và nhờ đổi ca lịch sự.',
    keyVocab: [
      'シフトを かわる (đổi ca)',
      'ようじが ある (có việc bận)',
      '〜て いただけませんか',
    ],
    opener: {
      jpReply: 'おつかれさま！どうしたの？なにか そうだん が あるの？',
      romaji: 'Otsukaresama! Dou shita no? Nanika soudan ga aru no?',
      viMeaning: 'Vất vả rồi! Có chuyện gì thế? Muốn bàn việc gì à?',
      coachingTip: 'Dùng mẫu 「すみません、こんしゅうの どようび なのですが…」',
      suggestedReplies: [
        {
          jp: 'すみません、どようびに ようじが あるんです。シフトを かわって もらえませんか？',
          romaji:
            'Sumimasen, doyoubi ni youji ga arun desu. Shifuto o kawatte moraemasen ka?',
          vi: 'Xin lỗi anh, thứ Bảy em có việc bận mất rồi. Anh đổi ca giúp em được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /かわって|シフト|ようじ|どようび|bận|đổi ca/i,
        jpReply: 'どようびだね。かわりに いつ はいって くれるの？',
        romaji: 'Doyoubi da ne. Kawari ni itsu haitte kureru no?',
        viMeaning: 'Thứ Bảy à. Vậy đổi lại hôm nào bạn làm bù cho mình được?',
        coachingTip:
          'Đề xuất ngày bù bằng 「かわりに にちようびに はいります。」',
        suggestedReplies: [
          {
            jp: 'かわりに つぎの にちようびに はいれます！だいじょうぶですか？',
            romaji:
              'Kawari ni tsugi no nichiyoubi ni hairemasu! Daijoubu desu ka?',
            vi: 'Đổi lại Chủ Nhật tuần này em đi làm thay được ạ! Có ổn không anh?',
          },
        ],
      },
      {
        match: /かわり|にちようび|げつようび|だいじょうぶ|はいる|bù/i,
        jpReply:
          'いいよ、それなら たすかる！てんちょうにも れんらく しておくね。',
        romaji: 'Ii yo, sorenara tasukaru! Tenchou ni mo renraku shite oku ne.',
        viMeaning:
          'Được luôn, thế thì tiện quá! Để mình nhắn báo quản lý giúp cho nhé.',
        coachingTip:
          'Cảm ơn rối rít bằng 「ほんとうに たすかります！ありがとうございます！」',
        suggestedReplies: [
          {
            jp: 'ほんとうに たすかります！ありがとうございます！',
            romaji: 'Hontou ni tasukarimasu! Arigatou gozaimasu!',
            vi: 'Thật sự nhờ có anh quá ạ! Em cảm ơn nhiều lắm!',
          },
        ],
      },
    ],
  }),

  n4_sick_day_baito: makeExtra({
    id: 'n4_sick_day_baito',
    category: 'office',
    categoryLabel: 'Công việc & Làm thêm',
    level: 'N4',
    title: 'Gọi điện xin nghỉ ốm đột xuất khi đi làm thêm (Ít Kanji)',
    setting: 'Cuộc gọi điện buổi sáng tới cửa hàng làm thêm',
    roleAi: 'Quản lý cửa hàng nghe điện thoại',
    roleUser: 'Nhân viên bị sốt không thể đi làm ca chiều',
    missionVi:
      'Xin lỗi vì báo gấp, nói rõ bị sốt từ tối qua và hứa báo lại tình hình.',
    keyVocab: [
      'きゅうに (đột ngột)',
      'おやすみ させてください (xin cho nghỉ)',
      'おだいじに (bảo trọng)',
    ],
    opener: {
      jpReply: 'はい、さくらカフェです。あ、どうしましたか？',
      romaji: 'Hai, Sakura Kafe desu. A, dou shimashita ka?',
      viMeaning: 'Vâng, Sakura Cafe xin nghe. À, có chuyện gì thế em?',
      coachingTip:
        'Bắt đầu bằng 「おはようございます。すみません、きょうの バイトなんですが…」',
      suggestedReplies: [
        {
          jp: 'おはようございます。きのうの よるから ねつが あって、きょうは やすませて ください。',
          romaji:
            'Ohayou gozaimasu. Kinou no yoru kara netsu ga atte, kyou wa yasumasete kudasai.',
          vi: 'Chào anh ạ. Từ tối qua em bị sốt nên hôm nay cho em xin nghỉ phép ạ.',
        },
      ],
    },
    turns: [
      {
        match: /ねつ|おなか|いた|やす|びょういん|sốt|nghỉ|ốm/i,
        jpReply: 'そうですか、だいじょうぶ？ねつは なんど くらい ありますか？',
        romaji: 'Sou desu ka, daijoubu? Netsu wa nando kurai arimasu ka?',
        viMeaning: 'Vậy à, em ổn không đấy? Sốt khoảng bao nhiêu độ rồi?',
        coachingTip: 'Báo nhiệt độ + nói sắp đi khám bệnh viện.',
        suggestedReplies: [
          {
            jp: '38ど あります。これから びょういんへ いってきます。',
            romaji: 'Sanjuu hachido arimasu. Kore kara byouin e itte kimasu.',
            vi: 'Em sốt 38 độ ạ. Bây giờ em đi khám bệnh viện đây ạ.',
          },
        ],
      },
      {
        match: /ど|びょういん|くすり|すみません|あした|khám|độ/i,
        jpReply: 'わかりました。ゆっくり やすんでね。おだいじに！',
        romaji: 'Wakarimashita. Yukkuri yasunde ne. Odaijini!',
        viMeaning:
          'Anh hiểu rồi. Em nghỉ ngơi cho khỏe nhé. Chúc mau khỏi nha!',
        coachingTip: 'Xin lỗi lần nữa vì làm phiền và hứa báo lại sau.',
        suggestedReplies: [
          {
            jp: 'きゅうに すみません。また れんらくします！',
            romaji: 'Kyuu ni sumimasen. Mata renraku shimasu!',
            vi: 'Em xin lỗi vì báo gấp ạ. Chút nữa em sẽ liên lạc lại ạ!',
          },
        ],
      },
    ],
  }),

  n4_clinic_symptoms: makeExtra({
    id: 'n4_clinic_symptoms',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Kể triệu chứng cảm, đau bụng & dị ứng với bác sĩ (Ít Kanji)',
    setting: 'Phòng khám nội tổng quát',
    roleAi: 'Bác sĩ khám bệnh nhẹ nhàng',
    roleUser: 'Bệnh nhân đi khám triệu chứng mệt và dị ứng',
    missionVi:
      'Mô tả triệu chứng bắt đầu từ bao giờ và báo có bị dị ứng thuốc hay không.',
    keyVocab: [
      'せきが とまらない (ho không dứt)',
      'アレルギー (dị ứng)',
      'くすりを だす (kê đơn thuốc)',
    ],
    opener: {
      jpReply: 'どうぞ おかけください。いつごろから ちょうしが わるい ですか？',
      romaji: 'Douzo okake kudasai. Itsugoro kara choushi ga warui desu ka?',
      viMeaning:
        'Mời bạn ngồi. Bạn thấy trong người không khỏe từ khoảng lúc nào?',
      coachingTip:
        'Dùng N4 「おとといから のどが いたくて、せきも でるんです。」',
      suggestedReplies: [
        {
          jp: 'おとといから のどが いたくて、せきが でるんです。',
          romaji: 'Ototoi kara nodo ga itakute, seki mo derun desu.',
          vi: 'Từ hôm kia em bị đau họng và còn bị ho nữa ạ.',
        },
      ],
    },
    turns: [
      {
        match: /きのう|おととい|のど|せき|おなか|いたい|họng|bụng|ho/i,
        jpReply: 'わかりました。くすりの アレルギーは ありますか？',
        romaji: 'Wakarimashita. Kusuri no arerugii wa arimasu ka?',
        viMeaning: 'Tôi hiểu rồi. Bạn có bị dị ứng loại thuốc nào không?',
        coachingTip: 'Nói có/không có dị ứng rõ ràng.',
        suggestedReplies: [
          {
            jp: 'いいえ、アレルギーは ありません。ねむく ならない くすりが いいです。',
            romaji:
              'Iie, arerugii wa arimasen. Nemuku naranai kusuri ga ii desu.',
            vi: 'Không ạ, em không dị ứng gì. Em muốn xin thuốc không gây buồn ngủ ạ.',
          },
        ],
      },
      {
        match: /アレルギー|ありません|ねむく|くすり|dị ứng|thuốc/i,
        jpReply:
          'しょうちしました。3にちぶんの くすりを だしますから、あたたかく して やすんでね。',
        romaji:
          'Shouchi shimashita. Mikkabun no kusuri o dashimasu kara, atatakaku shite yasunde ne.',
        viMeaning:
          'Tôi ghi nhận rồi. Tôi kê thuốc uống 3 ngày, bạn nhớ giữ ấm và nghỉ ngơi nhé.',
        coachingTip: 'Cảm ơn bác sĩ rồi ra quầy lấy đơn thuốc.',
        suggestedReplies: [
          {
            jp: 'ありがとうございます！気をつけます(きをつけます)。',
            romaji: 'Arigatou gozaimasu! Ki o tsukemasu.',
            vi: 'Em cảm ơn bác sĩ ạ! Em sẽ chú ý giữ gìn sức khỏe.',
          },
        ],
      },
    ],
  }),

  n4_post_redelivery: makeExtra({
    id: 'n4_post_redelivery',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Hẹn giao lại bưu kiện vắng mặt (さいはいたつ · Ít Kanji)',
    setting: 'Gọi điện hoặc quầy giao nhận bưu kiện Yamato / Bưu điện',
    roleAi: 'Nhân viên giao hàng lịch sự',
    roleUser: 'Khách hàng có giấy báo lỡ nhận hàng (ふざいひょう)',
    missionVi:
      'Báo có giấy hẹn giao lại và chọn khung giờ tối 19h–21h ngày mai.',
    keyVocab: [
      'さいはいたつ (giao lại)',
      'ふざいひょう (giấy báo vắng mặt)',
      'あしたの よる (tối mai)',
    ],
    opener: {
      jpReply: 'おでんわ ありがとうございます！にもつの さいはいたつ ですか？',
      romaji: 'Odenwa arigatou gozaimasu! Nimotsu no saihaitatsu desu ka?',
      viMeaning:
        'Cảm ơn đã gọi điện! Bạn muốn hẹn giao lại bưu kiện đúng không ạ?',
      coachingTip: 'Nói 「はい、ふざいひょうが はいって いたんですが…」',
      suggestedReplies: [
        {
          jp: 'はい！にもつを あしたの よるに もって きて もらえますか？',
          romaji: 'Hai! Nimotsu o ashita no yoru ni motte kite moraemasu ka?',
          vi: 'Vâng! Nhờ bên mình mang gói hàng đến vào tối mai giúp mình được không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /はい|さいはいたつ|にもつ|あした|きょう|もって|giao|bưu/i,
        jpReply:
          'かしこまりました。18じ〜20じ と 19じ〜21じ、どちらの じかんが いいですか？',
        romaji:
          'Kashikomarimashita. Juuhachiji kara nijuujiji to juukuji kara nijuuichiji, dochira no jikan ga ii desu ka?',
        viMeaning:
          'Vâng ạ. Khung 18h–20h với 19h–21h, bạn tiện nhận giờ nào hơn ạ?',
        coachingTip:
          'Chốt giờ và nói thêm 「いえに います」 (Mình có ở nhà lúc đó).',
        suggestedReplies: [
          {
            jp: '19じから 21じの あいだで おねがいします。かならず いえに います！',
            romaji:
              'Juukuji kara nijuuichiji no aida de onegaishimasu. Kanarazu ie ni imasu!',
            vi: 'Cho mình khung 19h–21h nhé. Mình chắc chắn có ở nhà ạ!',
          },
        ],
      },
      {
        match: /18|19|20|21|じ|おねがい|います|giờ/i,
        jpReply: 'しょうちしました！では あしたの よるに うかがいますね。',
        romaji: 'Shouchi shimashita! Dewa ashita no yoru ni ukagaimasu ne.',
        viMeaning: 'Đã ghi nhận! Vậy tối mai bên mình sẽ giao qua nhé.',
        coachingTip: 'Đáp cảm ơn gọn gàng.',
        suggestedReplies: [
          {
            jp: 'よろしく おねがいします。ありがとうございます！',
            romaji: 'Yoroshiku onegaishimasu. Arigatou gozaimasu!',
            vi: 'Nhờ bên bạn giúp nhé. Cảm ơn nhiều ạ!',
          },
        ],
      },
    ],
  }),

  n4_coin_laundry: makeExtra({
    id: 'n4_coin_laundry',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Giặt sấy tự động & hỏi cách đổi tiền xu (Ít Kanji)',
    setting: 'Tiệm giặt tự động Coin Laundry ngày mưa',
    roleAi: 'Chú hàng xóm cũng đang chờ lấy đồ',
    roleUser: 'Sinh viên lần đầu đi sấy chăn / áo ở tiệm',
    missionVi:
      'Hỏi máy nào sấy khô được, hết bao nhiêu xu 100 yên và mất mấy phút.',
    keyVocab: [
      'かんそうき (máy sấy)',
      'りょうがえき (máy đổi tiền)',
      'ひゃくえんだま (đồng 100 yên)',
    ],
    opener: {
      jpReply: 'きょうは あめが ひどいですね。せんたくですか、かんそうですか？',
      romaji: 'Kyou wa ame ga hidoi desu ne. Sentaku desu ka, kansou desu ka?',
      viMeaning: 'Hôm nay mưa to quá nhỉ. Bạn đến giặt hay đến sấy đồ thế?',
      coachingTip:
        'Hỏi: 「かんそうきを つかいたいんですが、どうやって つかいますか？」',
      suggestedReplies: [
        {
          jp: 'かんそうきを つかいたいんですが、100えんだま しか つかえませんか？',
          romaji:
            'Kansouki o tsukaitain desu ga, hyakuendama shika tsukaemasen ka?',
          vi: 'Em muốn dùng máy sấy, mà chỉ nhét được đồng 100 yên thôi phải không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /かんそう|100|おかね|コイン|つかい|sấy|tiền/i,
        jpReply:
          'そうそう。でも おくに りょうがえきが あるから、1000えんさつを かえられるよ！',
        romaji:
          'Sou sou. Demo oku ni ryougaeki ga aru kara, senensatsu o kaerareru yo!',
        viMeaning:
          'Đúng rồi. Nhưng góc trong có máy đổi tiền nên đổi tờ 1000 yên ra xu được nha!',
        coachingTip: 'Hỏi thêm nên sấy mấy phút thì khô áo dày.',
        suggestedReplies: [
          {
            jp: 'よかった！30ぷん くらい で かわきますか？',
            romaji: 'Yokatta! Sanjuppun kurai de kawakimasu ka?',
            vi: 'May quá! Sấy khoảng 30 phút thì có khô không ạ?',
          },
        ],
      },
      {
        match: /ふん|ぷん|じかん|かわき|30|phút|khô/i,
        jpReply: 'ふつうの ふくなら 20〜30ぷんで ふわふわに かわくよ！',
        romaji:
          'Futsuu no fuku nara nijuppun kara sanjuppun de fuwafuwa ni kawaku yo!',
        viMeaning: 'Quần áo thường thì 20–30 phút là khô mềm mịn ngay nhé!',
        coachingTip: 'Cảm ơn bác hàng xóm.',
        suggestedReplies: [
          {
            jp: 'おしえて くれて ありがとうございます！やってみます。',
            romaji: 'Oshiete kurete arigatou gozaimasu! Yatte mimasu.',
            vi: 'Cảm ơn chú đã chỉ cho cháu ạ! Cháu thử làm ngay đây.',
          },
        ],
      },
    ],
  }),

  n4_bicycle_rental: makeExtra({
    id: 'n4_bicycle_rental',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Thuê xe đạp & hỏi bãi gửi xe gần ga (Ít Kanji)',
    setting: 'Quầy dịch vụ thuê xe đạp du lịch / gần ga',
    roleAi: 'Nhân viên quầy thuê xe',
    roleUser: 'Người muốn thuê xe đạp đi dạo nửa ngày',
    missionVi:
      'Hỏi giá thuê theo giờ, thời gian phải trả xe và nơi khóa xe an toàn.',
    keyVocab: [
      'じてんしゃ (xe đạp)',
      'ちゅうりんじょう (bãi đỗ xe đạp)',
      'なんじまで (đến mấy giờ)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！じてんしゃを かりますか？',
      romaji: 'Irasshaimase! Jitensha o karimasu ka?',
      viMeaning: 'Xin chào! Bạn muốn thuê xe đạp đúng không ạ?',
      coachingTip: 'Trả lời có và hỏi giá thuê 1 ngày hoặc 4 tiếng.',
      suggestedReplies: [
        {
          jp: 'はい、いちにち かりると いくらですか？',
          romaji: 'Hai, ichinichi kariru to ikura desu ka?',
          vi: 'Vâng, nếu thuê 1 ngày thì hết bao nhiêu tiền ạ?',
        },
      ],
    },
    turns: [
      {
        match: /いくら|いちにち|じかん|かり|xe|giá/i,
        jpReply: 'いちにち 500えんです。18じまでに かえして くださいね。',
        romaji:
          'Ichinichi gohyakuen desu. Juuhachiji made ni kaeshite kudasai ne.',
        viMeaning: '1 ngày là 500 yên ạ. Bạn nhớ trả xe trước 18 giờ nhé.',
        coachingTip:
          'Hỏi đỗ xe ở đâu không bị phạt: 「どこに とめても いいですか？」',
        suggestedReplies: [
          {
            jp: 'わかりました。えきの まえに とめても いいですか？',
            romaji: 'Wakarimashita. Eki no mae ni tomete mo ii desu ka?',
            vi: 'Mình hiểu rồi. Mình đỗ xe trước cửa ga có được không ạ?',
          },
        ],
      },
      {
        match: /とめ|ちゅうりん|えき|カギ|đỗ|khóa/i,
        jpReply:
          'かならず 「ちゅうりんじょう」 の なかに とめて、カギを かけてね！',
        romaji: 'Kanarazu "chuurinjou" no naka ni tomete, kagi o kakete ne!',
        viMeaning:
          'Nhất định phải để bên trong bãi đỗ xe đạp và khóa xe cẩn thận nhé!',
        coachingTip: 'Xác nhận rõ ràng với nhân viên.',
        suggestedReplies: [
          {
            jp: 'はい、きを つけます。500えん おねがいします！',
            romaji: 'Hai, ki o tsukemasu. Gohyakuen onegaishimasu!',
            vi: 'Vâng, mình sẽ chú ý. Gửi bạn 500 yên nhé!',
          },
        ],
      },
    ],
  }),

  n4_phone_sim: makeExtra({
    id: 'n4_phone_sim',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Mua SIM điện thoại & chọn gói data giá rẻ (Ít Kanji)',
    setting: 'Quầy bán SIM điện thoại tại siêu thị điện máy',
    roleAi: 'Nhân viên tư vấn viễn thông',
    roleUser: 'Người mới qua Nhật cần mua SIM nghe gọi + mạng',
    missionVi:
      'Hỏi gói 20GB bao nhiêu mỗi tháng và hỏi có cần hộ chiếu/thẻ ngoại kiều không.',
    keyVocab: [
      'シムカード (thẻ SIM)',
      'まいづき (hằng tháng)',
      'ざいりゅうカード (thẻ ngoại kiều)',
    ],
    opener: {
      jpReply: 'いらっしゃいませ！スマホの シムカードを おさがしですか？',
      romaji: 'Irasshaimase! Sumaho no shimu kaado o osagashi desu ka?',
      viMeaning:
        'Kính chào quý khách! Bạn đang tìm SIM điện thoại phải không ạ?',
      coachingTip: 'Nói muốn SIM giá rẻ có dung lượng vừa phải.',
      suggestedReplies: [
        {
          jp: 'はい、やすい プランは ありますか？インターネットを よく つかいます。',
          romaji:
            'Hai, yasui puran wa arimasu ka? Intaanetto o yoku tsukaimasu.',
          vi: 'Vâng, có gói cước nào rẻ không ạ? Mình hay dùng internet lắm.',
        },
      ],
    },
    turns: [
      {
        match: /プラン|やすい|ギガ|ネット|でんわ|gói|sim|mạng/i,
        jpReply: '20ギガで まいづき 2,000えんの プランが にんきですよ。',
        romaji: 'Nijuu giga de maitsuki nisenen no puran ga ninki desu yo.',
        viMeaning:
          'Gói 20GB giá 2.000 yên mỗi tháng đang được chuộng nhất đó bạn.',
        coachingTip: 'Hỏi giấy tờ cần mang: 「なにが ひつようですか？」',
        suggestedReplies: [
          {
            jp: 'いいですね！もうしこみに なにが ひつようですか？',
            romaji: 'Ii desu ne! Moushikomi ni nani ga hitsuyou desu ka?',
            vi: 'Hay quá ạ! Khi đăng ký thì cần những giấy tờ gì vậy ạ?',
          },
        ],
      },
      {
        match: /ひつよう|パスポート|カード|もうしこみ|giấy tờ/i,
        jpReply:
          'ざいりゅうカードと クレジットカードが あれば すぐ つくれますよ！',
        romaji:
          'Zairyuu kaado to kurejitto kaado ga areba sugu tsukuremasu yo!',
        viMeaning:
          'Chỉ cần thẻ ngoại kiều và thẻ tín dụng là làm được ngay luôn nhé!',
        coachingTip: 'Chốt đăng ký gói.',
        suggestedReplies: [
          {
            jp: 'ぜんぶ もっています！それで おねがいします。',
            romaji: 'Zenbu motte imasu! Sore de onegaishimasu.',
            vi: 'Mình có mang đủ cả! Làm cho mình gói đó nhé.',
          },
        ],
      },
    ],
  }),

  n4_izakaya_allergy: makeExtra({
    id: 'n4_izakaya_allergy',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Báo dị ứng thức ăn & xin tách hóa đơn nhóm (Ít Kanji)',
    setting: 'Quán ăn tối cùng nhóm bạn',
    roleAi: 'Nhân viên phục vụ bàn',
    roleUser: 'Khách bị dị ứng tôm/cua và muốn tính tiền riêng',
    missionVi:
      'Hỏi món có tôm không, dặn tránh dị ứng và xin tách hóa đơn trả riêng.',
    keyVocab: [
      'えびが だめ (không ăn được tôm)',
      'はいっていますか (có bỏ vào không)',
      'べつべつに (tách riêng)',
    ],
    opener: {
      jpReply:
        'お待たせ(おまたせ)しました！おのみものと りょうりは いかがですか？',
      romaji: 'Omatase shimashita! Onomimono to ryouri wa ikaga desu ka?',
      viMeaning: 'Xin lỗi để mọi người đợi! Mọi người gọi đồ uống và món gì ạ?',
      coachingTip:
        'Hỏi trước thành phần: 「この サラダに えびは はいっていますか？」',
      suggestedReplies: [
        {
          jp: 'すみません、えびの アレルギーが あるので、はいっていない ものが いいです。',
          romaji:
            'Sumimasen, ebi no arerugii ga aru node, haitte inai mono ga ii desu.',
          vi: 'Xin lỗi, mình bị dị ứng tôm nên mình chọn món không có tôm nhé.',
        },
      ],
    },
    turns: [
      {
        match: /えび|アレルギー|だめ|たべられ|はいって|dị ứng|tôm/i,
        jpReply:
          'かしこまりました！こちらの やきとりと サラダは えびなし ですよ。',
        romaji:
          'Kashikomarimashita! Kochira no yakitori to sarada wa ebi nashi desu yo.',
        viMeaning:
          'Vâng ạ! Món gà nướng và salad này hoàn toàn không có tôm đâu nhé.',
        coachingTip:
          'Cuối bữa xin tách bill: 「おかいけいは べつべつに おねがいできますか？」',
        suggestedReplies: [
          {
            jp: 'それを おねがいします！あと、おかいけいは べつべつに できますか？',
            romaji:
              'Sore o onegaishimasu! Ato, okaikei wa betsubetsu ni dekimasu ka?',
            vi: 'Cho mình món đó nhé! À, thanh toán tách riêng từng người được không ạ?',
          },
        ],
      },
      {
        match: /べつべつ|わけて|おかいけい|りょうしゅう|tách|bill/i,
        jpReply: 'はい、べつべつで だいじょうぶですよ！ごゆっくり どうぞ！',
        romaji: 'Hai, betsubetsu de daijoubu desu yo! Goyukkuri douzo!',
        viMeaning:
          'Vâng, tách riêng được hoàn toàn bạn nhé! Mời mọi người dùng bữa ngon miệng!',
        coachingTip: 'Cảm ơn lịch sự.',
        suggestedReplies: [
          {
            jp: '助かります！ありがとう ございます。',
            romaji: 'Tasukarimasu! Arigatou gozaimasu.',
            vi: 'May quá! Cảm ơn bạn nhiều nhé.',
          },
        ],
      },
    ],
  }),

  n4_lost_ic_card: makeExtra({
    id: 'n4_lost_ic_card',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Báo rơi mất thẻ tàu / ô tại phòng trực nhà ga (Ít Kanji)',
    setting: 'Phòng thất lạc (おとしもの) ở nhà ga',
    roleAi: 'Nhân viên trực ga phòng thất lạc',
    roleUser: 'Học viên làm rơi thẻ tàu hoặc chiếc ô trên tàu',
    missionVi:
      'Báo thời gian rơi đồ, tả đặc điểm món đồ và để lại số điện thoại.',
    keyVocab: [
      'おとしました (đánh rơi mất)',
      'わすれました (bỏ quên)',
      'でんわばんごう (số điện thoại)',
    ],
    opener: {
      jpReply: 'どうしましたか？なにか でんしゃに わすれましたか？',
      romaji: 'Dou shimashita ka? Nanika densha ni wasuremashita ka?',
      viMeaning: 'Có chuyện gì thế bạn? Bạn bỏ quên đồ gì trên tàu à?',
      coachingTip:
        'Báo món đồ bị rơi/quên bằng thì quá khứ 「〜て しまいました」.',
      suggestedReplies: [
        {
          jp: 'すみません、でんしゃの なかに あおい かさを わすれて しまいました。',
          romaji:
            'Sumimasen, densha no naka ni aoi kasa o wasurete shimaimashita.',
          vi: 'Xin lỗi, em lỡ bỏ quên cái ô màu xanh trên tàu mất rồi ạ.',
        },
      ],
    },
    turns: [
      {
        match: /かさ|カード|さいふ|わすれ|おとし|quên|rơi|mất/i,
        jpReply: 'そうですか。なんじごろ、どの でんしゃに のって いましたか？',
        romaji: 'Sou desu ka. Nanjigoro, dono densha ni notte imashita ka?',
        viMeaning: 'Vậy à. Khoảng mấy giờ bạn đi chuyến tàu nào thế?',
        coachingTip: 'Nói khung giờ và tên tuyến tàu.',
        suggestedReplies: [
          {
            jp: 'あさ 8じごろ、やまのてせんに のって いました。とどいて いますか？',
            romaji:
              'Asa hachijigoro, Yamanotesen ni notte imashita. Todoite imasu ka?',
            vi: 'Khoảng 8 giờ sáng em đi tuyến Yamanote ạ. Có ai nhặt gửi lên chưa ạ?',
          },
        ],
      },
      {
        match: /じ|せん|やまのて|でんしゃ|とどい|giờ|tuyến/i,
        jpReply:
          'いま しらべますね！もし あったら でんわしますので、ばんごうを かいて ください。',
        romaji:
          'Ima shirabemasu ne! Moshi attara denwa shimasu node, bangou o kaite kudasai.',
        viMeaning:
          'Để tôi kiểm tra ngay! Nếu thấy tôi sẽ gọi điện báo nên bạn ghi lại số nhé.',
        coachingTip: 'Cảm ơn nhân viên trực ga.',
        suggestedReplies: [
          {
            jp: 'はい、かきます！よろしく おねがいします。',
            romaji: 'Hai, kakimasu! Yoroshiku onegaishimasu.',
            vi: 'Vâng, em viết ngay đây ạ! Nhờ anh giúp em với nhé.',
          },
        ],
      },
    ],
  }),

  n4_real_estate_view: makeExtra({
    id: 'n4_real_estate_view',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N4',
    title: 'Đi xem phòng trọ thực tế & hỏi tiện nghi (Ít Kanji)',
    setting: 'Căn phòng trọ nhỏ cách ga 8 phút đi bộ',
    roleAi: 'Nhân viên môi giới dẫn đi xem phòng',
    roleUser: 'Học viên kiểm tra phòng trước khi ký hợp đồng',
    missionVi:
      'Hỏi tiền nhà có kèm Wi-Fi không, máy lạnh còn mới không và cách âm thế nào.',
    keyVocab: [
      'やちん (tiền thuê nhà)',
      'えきから とほ8ぷん (đi bộ 8 phút)',
      'エアコン (điều hòa)',
    ],
    opener: {
      jpReply: 'ここが おへや ですよ。ひあたりが よくて 静か(しずか)でしょう？',
      romaji: 'Koko ga oheya desu yo. Hiatari ga yokute shizuka deshou?',
      viMeaning:
        'Đây là căn phòng nhé. Nhiều nắng lại yên tĩnh lắm đúng không?',
      coachingTip: 'Khen rồi hỏi xem tiền mạng / điều hòa có sẵn không.',
      suggestedReplies: [
        {
          jp: 'きれいですね！インターネットは むりょうで つかえますか？',
          romaji: 'Kirei desu ne! Intaanetto wa muryou de tsukaemasu ka?',
          vi: 'Phòng đẹp quá! Internet có được dùng miễn phí không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /ネット|Wi-Fi|エアコン|やちん|きれい|mạng|điều hòa/i,
        jpReply:
          'はい、Wi-Fiは むりょうですよ！ほかに きになる ところは ありますか？',
        romaji:
          'Hai, Wai-Fai wa muryou desu yo! Hoka ni ki ni naru tokoro wa arimasu ka?',
        viMeaning:
          'Có chứ, Wi-Fi miễn phí luôn bạn nhé! Bạn còn băn khoăn chỗ nào nữa không?',
        coachingTip: 'Hỏi khoảng cách tới siêu thị gần nhất hoặc tiền thuê.',
        suggestedReplies: [
          {
            jp: 'ちかくに スーパーは ありますか？あと、やちんは いくら ですか？',
            romaji:
              'Chikaku ni suupaa wa arimasu ka? Ato, yachin wa ikura desu ka?',
            vi: 'Gần đây có siêu thị nào không ạ? Với tiền nhà mỗi tháng bao nhiêu ạ?',
          },
        ],
      },
      {
        match: /スーパー|コンビニ|やちん|いくら|とほ|siêu thị|tiền nhà/i,
        jpReply:
          'あるいて 3ぷんの ところに スーパーが あります。やちんは 5まん5せんえん です！',
        romaji:
          'Aruite sanpun no tokoro ni suupaa ga arimasu. Yachin wa goman gosenen desu!',
        viMeaning:
          'Đi bộ 3 phút là tới siêu thị luôn nhé. Tiền nhà là 55.000 yên/tháng ạ!',
        coachingTip: 'Chốt muốn suy nghĩ hoặc hẹn ký hợp đồng.',
        suggestedReplies: [
          {
            jp: 'すごく いいですね！この へやに きめたいです。',
            romaji: 'Sugoku ii desu ne! Kono heya ni kimetai desu.',
            vi: 'Tuyệt quá ạ! Em muốn chốt thuê căn phòng này luôn ạ.',
          },
        ],
      },
    ],
  }),

  n4_friend_weekend: makeExtra({
    id: 'n4_friend_weekend',
    category: 'free',
    categoryLabel: 'Tự do & Giao lưu',
    level: 'N4',
    title: 'Rủ bạn Nhật đi chơi cuối tuần & hẹn giờ gặp (Ít Kanji)',
    setting: 'Trò chuyện rủ nhau đi chơi cuối tuần',
    roleAi: 'Bạn thân người Nhật tên Yuta',
    roleUser: 'Học viên rủ bạn đi ăn hoặc ngắm hoa',
    missionVi:
      'Hỏi bạn cuối tuần rảnh không, rủ đi ăn/đi chơi và chốt giờ gặp trước ga.',
    keyVocab: [
      'しゅうまつ (cuối tuần)',
      '〜ませんか (đi ... nhé?)',
      'まえで あいましょう (gặp ở trước ...)',
    ],
    opener: {
      jpReply: 'こんしゅうの どようび、なにか よていが ありますか？',
      romaji: 'Konshuu no doyoubi, nanika yotei ga arimasu ka?',
      viMeaning: 'Thứ Bảy tuần này bạn có dự định gì chưa?',
      coachingTip:
        'Trả lời chưa có việc gì và rủ bạn: 「いっしょに 〜ませんか？」',
      suggestedReplies: [
        {
          jp: 'まだ ひまですよ！いっしょに ラーメンを たべに いきませんか？',
          romaji: 'Mada hima desu yo! Issho ni raamen o tabe ni ikimasen ka?',
          vi: 'Mình vẫn rảnh nè! Tụi mình đi ăn Ramen cùng nhau không?',
        },
      ],
    },
    turns: [
      {
        match: /ひま|いき|たべ|のみ|あそ|rảnh|ăn|đi/i,
        jpReply: 'いいね！いこう！なんじに どこで あう？',
        romaji: 'Ii ne! Ikou! Nanji ni doko de au?',
        viMeaning: 'Hay quá! Đi luôn! Mấy giờ tụi mình gặp ở đâu nhỉ?',
        coachingTip:
          'Chốt thời gian & chỗ hẹn: 「12じに みなみぐちの まえで どう？」',
        suggestedReplies: [
          {
            jp: '12じに しんじゅくえきの まえで あいましょう！',
            romaji: 'Juuniji ni Shinjuku eki no mae de aimashou!',
            vi: '12 giờ hẹn gặp trước ga Shinjuku nhé!',
          },
        ],
      },
      {
        match: /じ|まえ|えき|あい|どう|giờ|ga/i,
        jpReply: 'オッケー！じゃあ どようびの 12じに ね！たのしみに してるよ！',
        romaji: 'Okkee! Jaa doyoubi no juuniji ni ne! Tanoshimi ni shiteru yo!',
        viMeaning: 'Okela! Vậy hẹn thứ Bảy lúc 12h nhé! Mong tới hôm đó quá!',
        coachingTip: 'Hẹn gặp lại thân mật.',
        suggestedReplies: [
          {
            jp: 'うん、また どようびに ね！',
            romaji: 'Un, mata doyoubi ni ne!',
            vi: 'Ừ, hẹn gặp lại thứ Bảy nha!',
          },
        ],
      },
    ],
  }),

  // ======================== N3 & N2 (+5) ========================
  n3_municipal_moving: makeExtra({
    id: 'n3_municipal_moving',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: 'Khai báo chuyển địa chỉ cư trú tại Ủy ban quận (区役所)',
    setting: 'Quầy thủ tục cư trú (転入届) tại tòa thị chính',
    roleAi: 'Nhân viên hành chính quận',
    roleUser: 'Cư dân mới chuyển từ quận khác tới',
    missionVi:
      'Nộp giấy chuyển đi (転出証明書), đăng ký địa chỉ mới và cập nhật My Number.',
    keyVocab: [
      '転入届 (đăng ký chuyển đến)',
      '転出証明書 (giấy chuyển đi)',
      '在留カード',
    ],
    opener: {
      jpReply:
        'いらっしゃいませ。本日はお引っ越しの転入手続き(てんにゅうてつづき)でしょうか？',
      romaji:
        'Irasshaimase. Honjitsu wa ohikkoshi no tennyuu tetsuzuki deshou ka?',
      viMeaning:
        'Xin chào. Hôm nay bạn đến làm thủ tục khai báo chuyển địa chỉ đến phải không?',
      coachingTip: 'Xuất trình giấy chuyển đi & thẻ ngoại kiều lịch sự.',
      suggestedReplies: [
        {
          jp: 'はい、先週末に引っ越してきました。転出証明書と在留カードをお持ちしました。',
          romaji:
            'Hai, senshuumatsu ni hikkoshite kimashita. Tenshutsu shoumeisho to zairyuu kaado o omochi shimashita.',
          vi: 'Vâng, cuối tuần trước tôi mới chuyển đến. Tôi mang theo giấy chuyển đi và thẻ ngoại kiều ạ.',
        },
      ],
    },
    turns: [
      {
        match: /引っ越し|転入|転出|住所|カード|chuyển|địa chỉ/i,
        jpReply:
          'ありがとうございます。マイナンバーカードと国民健康保険の切り替えも同時に行いますか？',
        romaji:
          'Arigatou gozaimasu. Mainanbaa kaado to kokumin kenkou hoken no kirikae mo douji ni okonaimasu ka?',
        viMeaning:
          'Cảm ơn bạn. Bạn có làm đồng thời thủ tục đổi địa chỉ thẻ My Number và bảo hiểm quốc dân luôn không?',
        coachingTip: 'Nên nói đồng ý làm luôn để khỏi mất công quay lại.',
        suggestedReplies: [
          {
            jp: 'はい、両方まとめてお願いできますか？どのくらい時間がかかりますか？',
            romaji:
              'Hai, ryouhou matomete onegai dekimasu ka? Dono kurai jikan ga kakarimasu ka?',
            vi: 'Vâng, nhờ làm gộp cả hai giúp tôi được không? Mất khoảng bao lâu ạ?',
          },
        ],
      },
      {
        match: /時間|はい|お願い|保険|マイナンバー|lâu/i,
        jpReply:
          '30分ほどで新しい住所の裏書きが完了します。番号札をお持ちになってお待ちください。',
        romaji:
          'Sanjuppun hodo de atarashii juusho no uragaki ga kanryou shimasu. Bangoufuda o omochi ni natte omachi kudasai.',
        viMeaning:
          'Khoảng 30 phút sẽ ghi cập nhật xong địa chỉ mới ở mặt sau thẻ. Mời bạn cầm số đợi nhé.',
        coachingTip: 'Cảm ơn và hỏi xem có cần nộp thêm phí không.',
        suggestedReplies: [
          {
            jp: '承知いたしました。番号が呼ばれるまでロビーで待ちます。',
            romaji:
              'Shouchi itashimashita. Bangou ga yobareru made robii de machimasu.',
            vi: 'Tôi đã rõ ạ. Tôi sẽ ngồi đợi ở sảnh cho đến khi được gọi số.',
          },
        ],
      },
    ],
  }),

  n3_bank_app_trouble: makeExtra({
    id: 'n3_bank_app_trouble',
    category: 'life',
    categoryLabel: 'Đời sống tại Nhật',
    level: 'N3',
    title: 'Xử lý lỗi khóa chuyển khoản trên App ngân hàng Nhật',
    setting: 'Tổng đài hỗ trợ khách hàng / quầy ngân hàng',
    roleAi: 'Chuyên viên hỗ trợ ngân hàng',
    roleUser: 'Khách hàng không chuyển được tiền vì nhập sai mã OTP',
    missionVi:
      'Giải thích app bị khóa, xác nhận danh tính và nhờ mở lại tính năng chuyển khoản.',
    keyVocab: [
      'ロックがかかる (bị khóa)',
      '振込 (chuyển khoản)',
      '本人確認 (xác minh danh tính)',
    ],
    opener: {
      jpReply:
        'お電話ありがとうございます。銀行アプリについてのお問い合わせでしょうか？',
      romaji:
        'Odenwa arigatou gozaimasu. Ginkou apuri ni tsuite no otoiawase deshou ka?',
      viMeaning:
        'Cảm ơn đã gọi điện. Bạn cần hỗ trợ về ứng dụng ngân hàng phải không ạ?',
      coachingTip: 'Mô tả vấn đề rõ ràng: nhập sai mật khẩu nên app bị khóa.',
      suggestedReplies: [
        {
          jp: 'はい、パスワードを何度か間違えてしまい、振込ができなくなりました。',
          romaji:
            'Hai, pasuwaado o nandoka machigaete shimai, furikomi ga dekinaku narimashita.',
          vi: 'Vâng, tôi lỡ nhập sai mật khẩu vài lần nên giờ không chuyển khoản được nữa ạ.',
        },
      ],
    },
    turns: [
      {
        match: /パスワード|ロック|振込|でき|間違|khóa|chuyển/i,
        jpReply:
          'ご不便をおかけしております。本人確認のため、お名前と生年月日をお伺いできますか？',
        romaji:
          'Gofuben o okake shite orimasu. Honnin kakunin no tame, onamae to seinengappi o oukagai dekimasu ka?',
        viMeaning:
          'Thành thật xin lỗi vì sự bất tiện. Để xác minh danh tính, cho tôi xin họ tên và ngày sinh của bạn nhé?',
        coachingTip:
          'Cung cấp tên/ngày sinh và hỏi xem bao lâu thì dùng lại được.',
        suggestedReplies: [
          {
            jp: 'グエンと申します。生年月日は1999年5月10日です。今日中に直りますか？',
            romaji:
              'Guen to moushimasu. Seinengappi wa senkyuuhyaku kyuujuukyuunen gogatsu tooka desu. Kyoujuu ni naorimasu ka?',
            vi: 'Tôi tên Nguyễn. Ngày sinh 10/05/1999 ạ. Hôm nay có mở lại được luôn không?',
          },
        ],
      },
      {
        match: /年|月|日|申し|直り|今日|hôm nay/i,
        jpReply:
          '確認できました。ただいまロックを解除しましたので、10分ほど後に再設定してください。',
        romaji:
          'Kakunin dekimashita. Tadaima rokku o kaijo shimashita node, juppun hodo go ni saisettei shite kudasai.',
        viMeaning:
          'Tôi đã xác nhận xong. Hệ thống vừa mở khóa, khoảng 10 phút nữa bạn cài đặt lại mật khẩu là được nhé.',
        coachingTip: 'Cảm ơn chuyên viên ngân hàng.',
        suggestedReplies: [
          {
            jp: '迅速なご対応ありがとうございます！10分後に試してみます。',
            romaji:
              'Jinsoku na gotaiou arigatou gozaimasu! Juppungo ni tameshite mimasu.',
            vi: 'Cảm ơn vì đã hỗ trợ nhanh chóng ạ! 10 phút nữa tôi sẽ thử lại.',
          },
        ],
      },
    ],
  }),

  n3_parttime_raise: makeExtra({
    id: 'n3_parttime_raise',
    category: 'office',
    categoryLabel: 'Công việc & Làm thêm',
    level: 'N3',
    title: 'Trao đổi tăng giờ làm & xem xét tăng lương làm thêm',
    setting: 'Cuộc trao đổi cuối ca với quản lý cửa hàng',
    roleAi: 'Quản lý cửa hàng',
    roleUser: 'Nhân viên làm tốt muốn tăng ca và hỏi chế độ tăng lương',
    missionVi:
      'Báo mình đã quen việc thu ngân/bếp và đề xuất tăng ca + hỏi xét bậc lương.',
    keyVocab: [
      '時給アップ (tăng lương giờ)',
      '仕事に慣れる (quen việc)',
      'シフトを増やす (tăng ca)',
    ],
    opener: {
      jpReply: '最近レジも接客もすごく早くなったね。今月、何か希望はあるかな？',
      romaji:
        'Saikin reji mo sekkyaku mo sugoku hayaku natta ne. Kongetsu, nanika kibou wa aru kana?',
      viMeaning:
        'Dạo này em tính tiền với tiếp khách nhanh lên hẳn đấy. Tháng này em có nguyện vọng gì không?',
      coachingTip: 'Thể hiện tinh thần chủ động muốn nhận thêm trách nhiệm.',
      suggestedReplies: [
        {
          jp: 'ありがとうございます！仕事にも慣れてきたので、来月からシフトを増やしたいです。',
          romaji:
            'Arigatou gozaimasu! Shigoto ni mo narete kita node, raigetsu kara shifuto o fuyashitai desu.',
          vi: 'Em cảm ơn ạ! Vì cũng quen việc hơn rồi nên từ tháng sau em muốn tăng thêm ca làm ạ.',
        },
      ],
    },
    turns: [
      {
        match: /慣れ|増やし|シフト|希望|責任|ca|tăng/i,
        jpReply:
          '頼もしいね！週5日入れる？それと、そろそろ時給の見直しも考えていたところだよ。',
        romaji:
          'Tanomoshii ne! Shuu itsuka haireru? Sore to, sorosoro jikyuu no minaoshi mo kangaete ita tokoro da yo.',
        viMeaning:
          'Đáng tin cậy quá! Em làm được 5 ngày/tuần không? Sẵn đây anh cũng đang tính xét tăng lương giờ cho em.',
        coachingTip: 'Đáp lịch sự và hỏi tiêu chí để được lên mức cao hơn.',
        suggestedReplies: [
          {
            jp: '本当ですか、嬉しいです！今後も店舗に貢献できるよう頑張ります。',
            romaji:
              'Hontou desu ka, ureshii desu! Kongo mo tenpo ni kouken dekiru you ganbarimasu.',
            vi: 'Thật ạ, em vui quá! Thời gian tới em sẽ cố gắng đóng góp nhiều hơn cho cửa hàng ạ.',
          },
        ],
      },
      {
        match: /嬉し|頑張|時給|貢献|ありがとう|vui|lương/i,
        jpReply: 'じゃあ、来月から時給を50円アップで本社に申請しておくね！',
        romaji:
          'Jaa, raigetsu kara jikyuu o gojuuen appu de honsha ni shinsei shite oku ne!',
        viMeaning:
          'Vậy từ tháng sau anh sẽ làm đề xuất lên tổng công ty tăng thêm 50 yên/giờ cho em nhé!',
        coachingTip: 'Cảm ơn trang trọng.',
        suggestedReplies: [
          {
            jp: 'お気遣いいただき本当にありがとうございます。引き続きよろしくお願いいたします！',
            romaji:
              'Okizukai itadaki hontou ni arigatou gozaimasu. Hikitsuzuki yoroshiku onegai itashimasu!',
            vi: 'Em chân thành cảm ơn sự quan tâm của anh ạ. Thời gian tới xin được tiếp tục giúp đỡ!',
          },
        ],
      },
    ],
  }),

  n2_vendor_schedule: makeExtra({
    id: 'n2_vendor_schedule',
    category: 'office',
    categoryLabel: 'Công việc & Làm thêm',
    level: 'N2',
    title: 'Thương lượng lùi mốc bàn giao với đối tác (N2 Business)',
    setting: 'Cuộc họp online B2B cùng đối tác phát triển phần mềm',
    roleAi: 'Quản lý dự án bên phía đối tác Nhật (Suzuki)',
    roleUser: 'Điều phối viên / BrSE bên phía cung ứng',
    missionVi:
      'Giải thích nguyên nhân thay đổi phạm vi kiểm thử và đề xuất phương án chia 2 đợt bàn giao.',
    keyVocab: [
      '段階的リリース (bàn giao theo giai đoạn)',
      '仕様変更 (đổi đặc tả)',
      '代替案 (phương án thay thế)',
    ],
    opener: {
      jpReply:
        'お時間いただきありがとうございます。今週金曜の納品スケジュールについて、現在の進捗を共有いただけますか？',
      romaji:
        'Ojikan itadaki arigatou gozaimasu. Konshuu kinyou no nouhin sukejuuru ni tsuite, genzai no shinchoku o kyouyuu itadakemasu ka?',
      viMeaning:
        'Cảm ơn đã dành thời gian. Về lịch bàn giao thứ Sáu tuần này, bạn chia sẻ giúp tiến độ hiện tại nhé?',
      coachingTip:
        'Báo rõ vấn đề phát sinh trước khi đưa giải pháp thay thế (đúng chuẩn Hourensou N2).',
      suggestedReplies: [
        {
          jp: '決済周りの追加テストが発生したため、全機能の同時納品は来週火曜への調整をご相談したいです。',
          romaji:
            'Kessai mawari no tsuika tesuto ga hassei shita tame, zenkinou no douji nouhin wa raishuu kayou e no chousei o gosoudan shitai desu.',
          vi: 'Do phát sinh kiểm thử bổ sung ở phần thanh toán, chúng tôi xin trao đổi điều chỉnh mốc bàn giao toàn bộ sang thứ Ba tuần tới ạ.',
        },
      ],
    },
    turns: [
      {
        match: /調整|相談|納品|テスト|遅れ|lùi|bàn giao/i,
        jpReply:
          '来週火曜ですか。社内広報の都合上、コア機能だけでも今週中に受け取ることは可能でしょうか？',
        romaji:
          'Raishuu kayou desu ka. Shanai kouhou no tsugou jou, koa kinou dake demo konshuu chuu ni uketoru koto wa kanou deshou ka?',
        viMeaning:
          'Thứ Ba tuần sau à. Do kế hoạch truyền thông nội bộ, bên tôi có thể nhận trước tính năng lõi trong tuần này không?',
        coachingTip:
          'Chấp nhận giải pháp chia 2 giai đoạn và cam kết mốc kiểm chứng cụ thể.',
        suggestedReplies: [
          {
            jp: '承知いたしました。コア機能は予定通り今週金曜にお渡しし、残りは火曜までに段階的にリリースします。',
            romaji:
              'Shouchi itashimashita. Koa kinou wa yotei doori konshuu kinyou ni owatashi shi, nokori wa kayou made ni dankaiteki ni ririisu shimasu.',
            vi: 'Chúng tôi xin tiếp nhận ạ. Phần lõi sẽ bàn giao đúng hạn thứ Sáu này, phần còn lại sẽ phát hành nốt trước thứ Ba.',
          },
        ],
      },
      {
        match: /段階|コア|金曜|火曜|約束|lõi|phát hành/i,
        jpReply:
          'その代替案でしたら社内の承認も通せそうです。正式な計画書を本日中にいただけますか？',
        romaji:
          'Sono daitaian deshitara shanai no shounin mo toosesou desu. Seishiki na keikakusho o honjitsu chuu ni itadakemasu ka?',
        viMeaning:
          'Với phương án thay thế đó thì bên tôi xin duyệt nội bộ được. Trong hôm nay gửi giúp bản kế hoạch chính thức nhé?',
        coachingTip: 'Chốt giờ gửi văn bản xác nhận trong ngày.',
        suggestedReplies: [
          {
            jp: 'かしこまりました。本日17時までに正式なスケジュール案をお送りいたします。',
            romaji:
              'Kashikomarimashita. Honjitsu juushichiji made ni seishiki na sukejuuru an o ookuri itashimasu.',
            vi: 'Vâng ạ. Trước 17h hôm nay chúng tôi sẽ gửi bản kế hoạch chính thức qua email ạ.',
          },
        ],
      },
    ],
  }),

  n2_tech_onboarding: makeExtra({
    id: 'n2_tech_onboarding',
    category: 'office',
    categoryLabel: 'Công việc & Làm thêm',
    level: 'N2',
    title: 'Họp bàn giao tài liệu kỹ thuật & kiến trúc hệ thống',
    setting: 'Phòng họp kỹ thuật tuần đầu dự án mới',
    roleAi: 'Kỹ sư trưởng phía Nhật (Watanabe)',
    roleUser: 'Kỹ sư tiếp nhận bảo trì module backend',
    missionVi:
      'Hỏi về tài liệu kiến trúc, quy trình review code và điểm rủi ro tồn đọng.',
    keyVocab: [
      '引き継ぎ (bàn giao)',
      '設計書 (tài liệu thiết kế)',
      '懸念点 (điểm đáng lo ngại)',
    ],
    opener: {
      jpReply:
        '今日から担当していただく認証モジュールの引き継ぎを始めます。まず資料で分かりにくい点はありましたか？',
      romaji:
        'Kyou kara tantou shite itadaku ninshou mojuuru no hikitsugi o hajimemasu. Mazu shiryou de wakarinikui ten wa arimashita ka?',
      viMeaning:
        'Hôm nay chúng ta bắt đầu bàn giao module xác thực bạn phụ trách nhé. Trước hết tài liệu có điểm nào khó hiểu không?',
      coachingTip:
        'Hỏi thẳng vào điểm quan trọng: cơ chế cache/rate-limit hoặc các điểm cần lưu ý.',
      suggestedReplies: [
        {
          jp: 'ありがとうございます。設計書は把握できましたが、現時点で特に注意すべき懸念点はありますか？',
          romaji:
            'Arigatou gozaimasu. Sekkeisho wa haaku dekimashita ga, genjiten de toku ni chuui subeki kenenten wa arimasu ka?',
          vi: 'Cảm ơn anh. Tài liệu thiết kế tôi đã nắm được, nhưng hiện có điểm rủi ro nào cần đặc biệt lưu ý không ạ?',
        },
      ],
    },
    turns: [
      {
        match: /懸念|注意|設計|資料|キャッシュ|lưu ý|rủi ro/i,
        jpReply:
          '高負荷時のRedisフォールバック処理と、本番デプロイ前の負荷テスト手順だけは必ず確認してください。',
        romaji:
          'Koufuka ji no Redis foorubakku shori to, honban depuroi mae no fuka tesuto tejun dake wa kanarazu kakunin shite kudasai.',
        viMeaning:
          'Hãy kiểm tra thật kỹ phần xử lý fallback Redis lúc tải cao và quy trình test tải trước khi deploy production nhé.',
        coachingTip: 'Xác nhận đã nắm và hỏi quy trình review Pull Request.',
        suggestedReplies: [
          {
            jp: '承知しました。ローカルで再現テストを行った上で、明日までに改善案のPRを出します。',
            romaji:
              'Shouchi shimashita. Rookaru de saigen tesuto o okonatta ue de, ashita made ni kaizenan no PR o dashimasu.',
            vi: 'Tôi đã rõ ạ. Sau khi kiểm chứng tái hiện ở local xong, trước ngày mai tôi sẽ mở PR đề xuất cải thiện ạ.',
          },
        ],
      },
      {
        match: /PR|テスト|レビュー|明日|確認|review|test/i,
        jpReply:
          '助かります。レビュー依頼を出したらチャットでメンションしてくださいね。',
        romaji:
          'Tasukarimasu. Rebyuu irai o dashitara chatto de menshon shite kudasai ne.',
        viMeaning:
          'Tốt quá. Khi nào tạo yêu cầu review thì tag mình trên nhóm chat nhé.',
        coachingTip: 'Đáp xác nhận chuyên nghiệp.',
        suggestedReplies: [
          {
            jp: 'かしこまりました！よろしくお願いいたします。',
            romaji: 'Kashikomarimashita! Yoroshiku onegai itashimasu.',
            vi: 'Tôi rõ rồi ạ! Xin nhờ anh hỗ trợ thêm nhé!',
          },
        ],
      },
    ],
  }),
};
