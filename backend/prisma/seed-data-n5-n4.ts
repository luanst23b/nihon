import { ExerciseType, JlptLevel } from '@prisma/client';

export const COURSES_SEED = [
  {
    level: JlptLevel.N5,
    title: 'Haru Sơ cấp 1 (Bài 01–25 · JLPT N5)',
    slug: 'jlpt-n5-nhap-mon',
    description:
      'Lộ trình Sơ cấp 1 chuẩn JLPT N5: Nhập môn Hiragana/Katakana lật 3D, 25 bài học Từ mới – Ngữ pháp – Hội thoại – Bài tập & Ôn tập 復習.',
    order: 1,
  },
  {
    level: JlptLevel.N4,
    title: 'Haru Sơ cấp 2 (Bài 26–50 · JLPT N4)',
    slug: 'jlpt-n4-so-cap',
    description:
      'Lộ trình Sơ cấp 2 chuẩn JLPT N4: Từ Bài 26 đến Bài 50 (Khả năng, Ý định, Điều kiện, Bị động, Sai khiến, Tôn kính ngữ & Khiêm nhường ngữ).',
    order: 2,
  },
  {
    level: JlptLevel.N3,
    title: 'Haru Trung cấp (Bài 51–60 · JLPT N3)',
    slug: 'jlpt-n3-trung-cap',
    description:
      'Chinh phục JLPT N3 với 10 bài chuyên đề: Quyết định chủ quan/khách quan, Xu hướng, Suy đoán, Điều kiện nâng cao, Đọc hiểu & Kính ngữ công sở.',
    order: 3,
  },
  {
    level: JlptLevel.N2,
    title: 'Haru Trung cao cấp (Bài 61–70 · JLPT N2)',
    slug: 'jlpt-n2-trung-cao-cap',
    description:
      'Chinh phục JLPT N2 với 10 bài chuyên đề báo chí, thương mại và lập luận logic: ～たとたん, ～ざるを得ない, ～にほかならない, ～を踏まえて.',
    order: 4,
  },
  {
    level: JlptLevel.N1,
    title: 'Haru Cao cấp (Bài 71–80 · JLPT N1)',
    slug: 'jlpt-n1-cao-cap',
    description:
      'Đỉnh cao JLPT N1 với 10 bài văn ngôn cổ điển, học thuật và kinh tế: ～や否や, ～てやまない, ～を余儀なくされる, ～んがため, ～たりとも.',
    order: 5,
  },
];

export const LESSONS_SEED = [
  // N5 (6 lessons)
  {
    level: JlptLevel.N5,
    slug: 'n5-bai-1-chao-hoi-gioi-thieu',
    title: 'Bài 1: Chào hỏi và giới thiệu bản thân',
    summary: 'Mẫu câu A は B です, giới thiệu tên, quốc tịch và nghề nghiệp.',
    isPro: false,
    order: 1,
    content: {
      objectives: [
        'Sử dụng mẫu câu khẳng định và phủ định với です / じゃありません',
        'Đặt câu hỏi nghi vấn với trợ từ か',
        'Nắm được cách chào hỏi cơ bản theo khung giờ',
      ],
      dialogue: [
        {
          speaker: 'Minh Anh',
          segments: [
            { text: 'はじめまして。わたしはミンです。' },
          ],
          romaji: 'Hajimemashite. Watashi wa Min desu.',
          meaningVi: 'Rất vui được làm quen. Tôi là Minh.',
        },
        {
          speaker: 'Tanaka',
          segments: [
            { text: '田中', reading: 'たなか' },
            { text: 'です。' },
            { text: '学生', reading: 'がくせい' },
            { text: 'ですか。' },
          ],
          romaji: 'Tanaka desu. Gakusei desu ka?',
          meaningVi: 'Tôi là Tanaka. Bạn có phải là sinh viên không?',
        },
        {
          speaker: 'Minh Anh',
          segments: [
            { text: 'はい、' },
            { text: '日本語', reading: 'にほんご' },
            { text: 'の' },
            { text: '学生', reading: 'がくせい' },
            { text: 'です。' },
          ],
          romaji: 'Hai, nihongo no gakusei desu.',
          meaningVi: 'Vâng, tôi là sinh viên học tiếng Nhật.',
        },
      ],
      cultureTip:
        'Người Nhật thường cúi chào (Ojigi) nhẹ 15–30 độ khi nói Hajimemashite.',
    },
  },
  {
    level: JlptLevel.N5,
    slug: 'n5-bai-2-do-vat-hang-ngay',
    title: 'Bài 2: Đồ vật và đại từ chỉ định これ・それ・あれ',
    summary: 'Phân biệt これ・それ・あれ và cách hỏi đồ vật thuộc về ai.',
    isPro: false,
    order: 2,
    content: {
      objectives: [
        'Phân biệt khoảng cách với これ / それ / あれ',
        'Sử dụng trợ từ sở hữu の',
        'Hỏi tên đồ vật bằng なんですか',
      ],
      dialogue: [
        {
          speaker: 'Lan',
          segments: [
            { text: 'これは' },
            { text: '日本語', reading: 'にほんご' },
            { text: 'の' },
            { text: '本', reading: 'ほん' },
            { text: 'ですか。' },
          ],
          romaji: 'Kore wa nihongo no hon desu ka?',
          meaningVi: 'Đây có phải là sách tiếng Nhật không?',
        },
        {
          speaker: 'Kenji',
          segments: [
            { text: 'はい、わたしの' },
            { text: '本', reading: 'ほん' },
            { text: 'です。' },
          ],
          romaji: 'Hai, watashi no hon desu.',
          meaningVi: 'Vâng, đó là sách của tôi.',
        },
      ],
      cultureTip:
        'Khi đưa đồ vật cho người khác, người Nhật thường dùng cả hai tay để thể hiện sự lịch sự.',
    },
  },
  {
    level: JlptLevel.N5,
    slug: 'n5-bai-3-thoi-gian-va-sinh-hoat',
    title: 'Bài 3: Động từ sinh hoạt và trợ từ を・で・に',
    summary: 'Chia động từ thể ます, chỉ tân ngữ を, nơi chốn で và thời gian に.',
    isPro: false,
    order: 3,
    content: {
      objectives: [
        'Sử dụng trợ từ を cho tân ngữ trực tiếp',
        'Phân biệt trợ từ で (nơi diễn ra hành động) và に (mốc thời gian)',
        'Chia thể khẳng định ます và phủ định ません',
      ],
      dialogue: [
        {
          speaker: 'Kenji',
          segments: [
            { text: '毎日', reading: 'まいにち' },
            { text: 'どこで' },
            { text: '昼', reading: 'ひる' },
            { text: 'ご飯', reading: 'ごはん' },
            { text: 'を' },
            { text: '食', reading: 'た' },
            { text: 'べますか。' },
          ],
          romaji: 'Mainichi doko de hirugohan o tabemasu ka?',
          meaningVi: 'Hàng ngày bạn ăn trưa ở đâu?',
        },
        {
          speaker: 'Minh Anh',
          segments: [
            { text: '学校', reading: 'がっこう' },
            { text: 'の' },
            { text: '食堂', reading: 'しょくどう' },
            { text: 'で' },
            { text: '食', reading: 'た' },
            { text: 'べます。' },
          ],
          romaji: 'Gakkou no shokudou de tabemasu.',
          meaningVi: 'Tôi ăn ở nhà ăn của trường.',
        },
      ],
      cultureTip:
        'Trước bữa ăn nói いただきます và sau bữa ăn nói ごちそうさまでした.',
    },
  },
  {
    level: JlptLevel.N5,
    slug: 'n5-bai-4-di-chuyen-va-phuong-tien',
    title: 'Bài 4: Đi lại với いきます・きます・かえります',
    summary: 'Trợ từ へ chỉ hướng đi và で chỉ phương tiện di chuyển.',
    isPro: true,
    order: 4,
    content: {
      objectives: [
        'Phân biệt いきます (đi), きます (đến), かえります (về)',
        'Dùng trợ từ で cho phương tiện (電車で, バスで)',
        'Hỏi ngày tháng và kết hợp với に',
      ],
      dialogue: [
        {
          speaker: 'Tanaka',
          segments: [
            { text: '明日', reading: 'あした' },
            { text: '東京', reading: 'とうきょう' },
            { text: 'へ' },
            { text: '行', reading: 'い' },
            { text: 'きますか。' },
          ],
          romaji: 'Ashita Toukyou e ikimasu ka?',
          meaningVi: 'Ngày mai bạn có đi Tokyo không?',
        },
        {
          speaker: 'Minh Anh',
          segments: [
            { text: 'はい、' },
            { text: '電車', reading: 'でんしゃ' },
            { text: 'で' },
            { text: '行', reading: 'い' },
            { text: 'きます。' },
          ],
          romaji: 'Hai, densha de ikimasu.',
          meaningVi: 'Vâng, tôi đi bằng tàu điện.',
        },
      ],
      cultureTip: 'Tàu điện ở Nhật luôn đúng giờ tới từng phút.',
    },
  },
  {
    level: JlptLevel.N5,
    slug: 'n5-bai-5-tinh-tu-va-so-thich',
    title: 'Bài 5: Tính từ đuôi い / な và cách nói sở thích (Pro)',
    summary: 'Biến đổi tính từ quá khứ, phủ định và mẫu câu ～が好きです・上手です.',
    isPro: true,
    order: 5,
    content: {
      objectives: [
        'Phân biệt tính từ đuôi い và tính từ đuôi な khi bổ nghĩa cho danh từ',
        'Chia thể phủ định (〜くないです / 〜じゃありません)',
        'Nói về sở thích, năng lực với trợ từ が',
      ],
      dialogue: [
        {
          speaker: 'Kenji',
          segments: [
            { text: 'ベトナム' },
            { text: '料理', reading: 'りょうり' },
            { text: 'はどうですか。' },
          ],
          romaji: 'Betonamu ryouri wa dou desu ka?',
          meaningVi: 'Món ăn Việt Nam thế nào?',
        },
        {
          speaker: 'Tanaka',
          segments: [
            { text: 'とてもおいしいです。わたしはフォーが' },
            { text: '好', reading: 'す' },
            { text: 'きです。' },
          ],
          romaji: 'Totemo oishii desu. Watashi wa Foo ga suki desu.',
          meaningVi: 'Rất ngon. Tôi thích món Phở.',
        },
      ],
      cultureTip:
        'Khi muốn từ chối khéo lời khen hoặc giảm nhẹ ý chê, người Nhật hay dùng あまり〜ない (không ... lắm).',
    },
  },
  {
    level: JlptLevel.N5,
    slug: 'n5-bai-6-the-te-va-yeu-cau',
    title: 'Bài 6: Thể て (Te-form), yêu cầu & đang diễn ra (Pro)',
    summary: 'Quy tắc chia thể て và ứng dụng ～てください, ～ています, ～てもいいです.',
    isPro: true,
    order: 6,
    content: {
      objectives: [
        'Thuộc lòng quy tắc chia động từ nhóm 1, 2, 3 sang thể て',
        'Nhờ vả lịch sự với 〜てください',
        'Diễn tả hành động đang diễn ra với 〜ています',
      ],
      dialogue: [
        {
          speaker: 'Minh Anh',
          segments: [
            { text: 'すみません、ここに' },
            { text: '名前', reading: 'なまえ' },
            { text: 'を' },
            { text: '書', reading: 'か' },
            { text: 'いてもいいですか。' },
          ],
          romaji: 'Sumimasen, koko ni namae o kaite mo ii desu ka?',
          meaningVi: 'Xin lỗi, tôi viết tên vào đây được không?',
        },
        {
          speaker: 'Nhân viên',
          segments: [
            { text: 'はい、どうぞ。ボールペンで' },
            { text: '書', reading: 'か' },
            { text: 'いてください。' },
          ],
          romaji: 'Hai, douzo. Boorupen de kaite kudasai.',
          meaningVi: 'Vâng, xin mời. Vui lòng viết bằng bút bi ạ.',
        },
      ],
      cultureTip:
        'Thể て là nền tảng quan trọng nhất để học lên N4; nắm vững nhóm động từ từ N5 sẽ giúp bạn tiến bộ rất nhanh.',
    },
  },

  // N4 (4 lessons)
  {
    level: JlptLevel.N4,
    slug: 'n4-bai-1-the-kha-nang',
    title: 'N4 Bài 1: Thể khả năng (可能形) và ことができます',
    summary: 'Diễn tả khả năng làm được việc gì đó trong tiếng Nhật N4.',
    isPro: true,
    order: 1,
    content: {
      objectives: [
        'Chia động từ nhóm 1, 2, 3 sang thể khả năng',
        'Phân biệt trợ từ が khi dùng thể khả năng',
        'So sánh 〜ことができます và động từ thể khả năng',
      ],
      dialogue: [
        {
          speaker: 'Tanaka',
          segments: [
            { text: 'ミンさんは' },
            { text: '漢字', reading: 'かんじ' },
            { text: 'が' },
            { text: '読', reading: 'よ' },
            { text: 'めますか。' },
          ],
          romaji: 'Min-san wa kanji ga yomemasu ka?',
          meaningVi: 'Minh có đọc được chữ Kanji không?',
        },
        {
          speaker: 'Minh Anh',
          segments: [
            { text: 'はい、' },
            { text: '少', reading: 'すこ' },
            { text: 'し' },
            { text: '読', reading: 'よ' },
            { text: 'めます。でも、まだ' },
            { text: '難', reading: 'むずか' },
            { text: 'しいのは' },
            { text: '書', reading: 'か' },
            { text: 'けません。' },
          ],
          romaji:
            'Hai, sukoshi yomemasu. Demo, mada muzukashii no wa kakemasen.',
          meaningVi:
            'Vâng, tôi đọc được một chút. Nhưng chữ khó thì vẫn chưa viết được.',
        },
      ],
      cultureTip:
        'Trong giao tiếp hàng ngày, người Nhật dùng thể khả năng (話せます) nhiều hơn 話すことができます.',
    },
  },
  {
    level: JlptLevel.N4,
    slug: 'n4-bai-2-y-dinh-va-loi-khuyen',
    title: 'N4 Bài 2: Dự định ～つもりです & Lời khuyên ～ほうがいいです (Pro)',
    summary: 'Nói về kế hoạch tương lai, dự định cá nhân và đưa ra lời khuyên.',
    isPro: true,
    order: 2,
    content: {
      objectives: [
        'Dùng Vる / Vない + つもりです để diễn tả dự định chắc chắn',
        'Dùng Vた / Vない + ほうがいいです để khuyên nhủ',
        'Phân biệt ～予定です (lịch trình khách quan)',
      ],
      dialogue: [
        {
          speaker: 'Kenji',
          segments: [
            { text: '来年', reading: 'らいねん' },
            { text: '、' },
            { text: '日本', reading: 'にほん' },
            { text: 'へ' },
            { text: '留学', reading: 'りゅうがく' },
            { text: 'するつもりです。' },
          ],
          romaji: 'Rainen, Nihon e ryuugaku suru tsumori desu.',
          meaningVi: 'Năm sau tôi dự định đi du học Nhật Bản.',
        },
        {
          speaker: 'Tanaka',
          segments: [
            { text: 'いいですね。' },
            { text: '早', reading: 'はや' },
            { text: 'く' },
            { text: '準備', reading: 'じゅんび' },
            { text: 'したほうがいいですよ。' },
          ],
          romaji: 'Ii desu ne. Hayaku junbi shita hou ga ii desu yo.',
          meaningVi: 'Tuyệt quá nhỉ. Bạn nên chuẩn bị sớm đi nhé.',
        },
      ],
      cultureTip:
        'Dùng Vた + ほうがいいです với người trên có thể hơi áp đặt; nên thay bằng ～たらどうですか cho mềm mại hơn.',
    },
  },
  {
    level: JlptLevel.N4,
    slug: 'n4-bai-3-the-bi-dong-va-sai-khien',
    title: 'N4 Bài 3: Thể bị động (受け身) & Thể sai khiến (使役) (Pro)',
    summary: 'Cách chia và sử dụng câu bị động, sai khiến trong công việc và đời sống.',
    isPro: true,
    order: 3,
    content: {
      objectives: [
        'Nắm quy tắc chia thể bị động (〜られる / 〜あれる)',
        'Nắm quy tắc chia thể sai khiến (〜させる / 〜あせる)',
        'Sử dụng mẫu xin phép lịch sự ～させてください',
      ],
      dialogue: [
        {
          speaker: 'Minh Anh',
          segments: [
            { text: '部長', reading: 'ぶちょう' },
            { text: 'に' },
            { text: '褒', reading: 'ほ' },
            { text: 'められました。' },
          ],
          romaji: 'Buchou ni homeraremashita.',
          meaningVi: 'Tôi đã được trưởng phòng khen ngợi.',
        },
      ],
      cultureTip:
        'Câu bị động trong tiếng Nhật thường mang sắc thái bị làm phiền (meiwaku ukemi), ví dụ: 雨に降られた (bị mưa ướt).',
    },
  },
  {
    level: JlptLevel.N4,
    slug: 'n4-bai-4-dieu-kien-va-kinh-ngu',
    title: 'N4 Bài 4: Câu điều kiện ～たら・～ば & Kính ngữ cơ bản (Pro)',
    summary: 'Phân biệt các mẫu câu điều kiện và tôn kính ngữ / khiêm nhường ngữ N4.',
    isPro: true,
    order: 4,
    content: {
      objectives: [
        'Sử dụng thành thạo ～たら (nếu/sau khi) và ～ば (điều kiện tổng quát)',
        'Nhớ các động từ kính ngữ đặc biệt: いらっしゃる, おっしゃる, 召し上がる',
        'Nhớ các động từ khiêm nhường đặc biệt: 参る, 申す, いただく',
      ],
      dialogue: [
        {
          speaker: 'Nhân viên',
          segments: [
            { text: '社長', reading: 'しゃちょう' },
            { text: 'はもう' },
            { text: '会議室', reading: 'かいぎしつ' },
            { text: 'にいらっしゃいます。' },
          ],
          romaji: 'Shachou wa mou kaigishitsu ni irasshaimasu.',
          meaningVi: 'Giám đốc đã ở trong phòng họp rồi ạ.',
        },
      ],
      cultureTip:
        'Kính ngữ nâng hành động của đối phương lên, còn khiêm nhường ngữ hạ hành động của bản thân xuống.',
    },
  },
];

export const KANJI_EXTRA_SEED = [
  {
    char: '火',
    onyomi: 'カ',
    kunyomi: 'ひ',
    sinoVi: 'HỎA',
    meaningVi: 'Lửa, thứ Ba',
    strokeCount: 4,
    level: JlptLevel.N5,
    strokesSvg: [
      'M24.5,33.5c3.5,5.5,7.5,13,8.75,17.5',
      'M81.5,27.5c0.45,1.25-0.1,2.6-1.25,4c-3.5,4.25-10,11-15.5,15',
      'M52.5,15.5c1.1,1.1,1.5,2.5,1.5,4.5c0,28.5-7.5,51.5-34.5,67.5',
      'M53.5,48.5c9.5,13.5,22.5,28,36,36.5',
    ],
  },
  {
    char: '月',
    onyomi: 'ゲツ, ガツ',
    kunyomi: 'つき',
    sinoVi: 'NGUYỆT',
    meaningVi: 'Mặt trăng, tháng',
    strokeCount: 4,
    level: JlptLevel.N5,
    strokesSvg: [
      'M32.5,18.5c0.9,0.9,1.25,2.25,1.25,4c0,24-2.5,46.5-15.25,63.5',
      'M34.5,20.5c10-1.25,29-3.5,34.5-4c2.75-0.25,4.5,1.25,4.5,4c0,2.75,0,54.5,0,61.5c0,8.5-5.5,2.5-9.5-1',
      'M34.5,41.5c11-1,27-2.5,38-3',
      'M33.5,61.5c10.5-1,28-2.5,39-2.75',
    ],
  },
  {
    char: '木',
    onyomi: 'モク, ボク',
    kunyomi: 'き, こ-',
    sinoVi: 'MỘC',
    meaningVi: 'Cây cối, gỗ',
    strokeCount: 4,
    level: JlptLevel.N5,
    strokesSvg: [
      'M19.5,37.5c1.75,0.4,4.25,0.35,6.5,0.15c13.5-1.15,40.5-3.65,55.5-4.15c2.25-0.08,4.25,0.1,5.75,0.45',
      'M52.5,13.5c1.15,1.15,1.5,2.5,1.5,4.5c0,8.75,0,64.5,0,74.5',
      'M51.5,37.5c-7,15.5-20.5,32-35,41.5',
      'M54.5,38c6.5,12.5,20.5,29.5,34.5,39.5',
    ],
  },
  {
    char: '大',
    onyomi: 'ダイ, タイ',
    kunyomi: 'おお.きい',
    sinoVi: 'ĐẠI',
    meaningVi: 'To lớn',
    strokeCount: 3,
    level: JlptLevel.N5,
    strokesSvg: [
      'M19.5,42.5c1.75,0.45,4.5,0.4,6.75,0.2c14.5-1.25,40.5-3.75,55.5-4.25c2.25-0.08,4.25,0.1,5.75,0.45',
      'M52.5,15.5c0.65,1.65,0.75,3.5,0.4,6.25C49.5,49.5,38.5,73.5,17.5,87.5',
      'M52.5,44.5c8.5,14.5,21.5,30.5,36.5,40.5',
    ],
  },
  {
    char: '小',
    onyomi: 'ショウ',
    kunyomi: 'ちい.さい, こ-, お-',
    sinoVi: 'TIỂU',
    meaningVi: 'Nhỏ bé',
    strokeCount: 3,
    level: JlptLevel.N5,
    strokesSvg: [
      'M53.5,17.5c1.1,1.1,1.5,2.5,1.5,4.5c0,13.5,0,58.5,0,64.5c0,7.5-5.75,2-9.5-1',
      'M32.5,42.5c0.1,1.25-0.25,2.5-1,3.75C27,54,21.5,62,15.5,67.5',
      'M74.5,42.5c5.5,6.5,12.5,16.5,15.5,24.5',
    ],
  },
  {
    char: '見',
    onyomi: 'ケン',
    kunyomi: 'み.る, み.える',
    sinoVi: 'KIẾN',
    meaningVi: 'Nhìn, xem',
    strokeCount: 7,
    level: JlptLevel.N5,
    strokesSvg: [
      'M32.5,17.5c0.9,0.9,1.25,2.25,1.25,3.75c0,1.25,0,34.5,0,41.5',
      'M34.5,19c10-1,29-3,35.5-3.5c2.25-0.18,3.75,1.25,3.75,3.5c0,1.5,0,34.5,0,42',
      'M34.5,33.5c11-1,28-2.5,38.5-3',
      'M34.5,47.5c11-1,28-2.5,38.5-3',
      'M34.5,61c11-1,28-2,38.5-2.5',
      'M43.5,64.5c0.12,1.25-0.2,2.5-1,3.75C37,77,27.5,85.5,15.5,91.5',
      'M58.5,63.5c0.9,0.9,1.25,2.25,1.25,4.25c0,5.5,0,12,0,15.5c0,6.5,2.5,8,16.5,8c13.5,0,15.5-1.75,15.5-8.5',
    ],
  },
  {
    char: '書',
    onyomi: 'ショ',
    kunyomi: 'か.く',
    sinoVi: 'THƯ',
    meaningVi: 'Viết, sách vở',
    strokeCount: 10,
    level: JlptLevel.N5,
    strokesSvg: [
      'M30.5,21.5c1.5,0.3,3.25,0.25,5,0.1c10.5-0.9,27-2.6,37-3.1c2.25-0.12,3.75,1.25,3.25,3.5c-0.75,3.5-1.75,9.5-2.75,15.5',
      'M16.5,32.5c2,0.4,4.5,0.35,7,0.15c15.5-1.25,44-3.75,61-4.25c2.25-0.08,4.25,0.1,5.75,0.45',
      'M29.5,42.5c1.5,0.3,3.25,0.25,5,0.1c10.5-0.9,26-2.35,36.5-2.85',
      'M25.5,53.5c1.5,0.3,3.5,0.25,5.5,0.1c12.5-0.95,33.5-2.7,45.5-3.2',
      'M17.5,64.5c2,0.4,4.25,0.35,6.75,0.15c15.5-1.25,43-3.5,59.5-4c2.25-0.08,4.25,0.1,5.75,0.45',
      'M52.5,11.5c1.1,1.1,1.5,2.5,1.5,4.25c0,6.5,0,39.5,0,46.5',
      'M32.5,72.5c0.8,0.8,1.15,1.75,1.25,2.75c0.65,5.5,1.35,11.5,1.95,17',
      'M34.5,74c9.5-1,29.5-2.75,37.5-3.25c2.25-0.15,3.5,1.25,3.1,3.25c-0.8,4-1.75,9.5-2.75,15.5',
      'M35.5,82.5c9.5-0.75,27.5-2.25,38-2.75',
      'M36.5,91.5c9.5-0.75,24.5-1.75,35-2.25',
    ],
  },
  {
    char: '話',
    onyomi: 'ワ',
    kunyomi: 'はな.す, はなし',
    sinoVi: 'THOẠI',
    meaningVi: 'Nói chuyện, câu chuyện',
    strokeCount: 13,
    level: JlptLevel.N5,
    strokesSvg: [
      'M23.5,15.5c2.5,1.75,6,6.5,6.75,9.25',
      'M11.5,33.5c1.5,0.3,3,0.35,4.75,0.15c6.5-0.75,16.5-2.15,22.25-2.65',
      'M17.5,46.5c1.25,0.2,2.75,0.2,4.25,0.05c4.5-0.45,10-1.3,13.5-1.75',
      'M17.5,58.5c1.25,0.2,2.75,0.2,4.25,0.05c4.5-0.45,10-1.3,13.5-1.75',
      'M16.5,72.5c0.8,0.8,1.15,1.75,1.25,2.75c0.65,4.5,1.35,9.25,1.95,13.75',
      'M18.5,73.75c5.5-0.9,12.5-2,16.5-2.5c1.5-0.2,2.5,0.9,2.25,2.4c-0.6,3.6-1.35,7.6-2.1,11.6',
      'M20.5,87.5c4.25-0.5,10.5-1.25,15.5-1.75',
      'M78.5,16.5c-0.25,1.25-1,2.25-2.5,3c-6.5,3.25-17.5,6.75-28.5,8.5',
      'M44.5,44.5c1.75,0.35,3.75,0.3,5.75,0.15c11.5-0.85,27.5-2.4,39-2.9',
      'M66.5,24.5c1,1,1.25,2.25,1.25,4c0,6.5,0,28.5,0,34.5',
      'M50.5,64.5c0.8,0.8,1.15,1.75,1.25,2.75c0.65,5.5,1.35,12.5,1.95,18.5',
      'M52.5,66c7.5-1,22.5-2.5,29-3c2-0.15,3.25,1.25,2.85,3.25c-0.8,4-1.75,10-2.75,16',
      'M54.5,84.5c7-0.5,18.5-1.5,27-2',
    ],
  },
  // N4 Kanji
  {
    char: '会',
    onyomi: 'カイ, エ',
    kunyomi: 'あ.う',
    sinoVi: 'HỘI',
    meaningVi: 'Gặp gỡ, hội họp, công ty',
    strokeCount: 6,
    level: JlptLevel.N4,
    strokesSvg: [
      'M52.5,13.5c0.12,1.25-0.2,2.75-1,4.25C45.5,29.5,32.5,45.5,15.5,56.5',
      'M54,17.5c7.5,8.5,22.5,23.5,34.5,32c2.5,1.75,5,3,7.5,3.75',
      'M34.5,49.5c1.5,0.3,3.25,0.25,5,0.1c7.5-0.65,20.5-2.15,28-2.65',
      'M21.5,65.5c1.75,0.35,3.75,0.3,5.75,0.15c13.5-1,37.5-3.25,52.5-3.75',
      'M48.5,65.5c-2.5,5.5-7.5,13-13.5,19.5c-2,2.25-1,3.5,1.75,3c8.5-1.5,25-4.5,36.5-6.5',
      'M66.5,73.5c4.5,3.5,11.5,13.5,13.5,19',
    ],
  },
  {
    char: '社',
    onyomi: 'シャ',
    kunyomi: 'やしろ',
    sinoVi: 'XÃ',
    meaningVi: 'Công ty, đền thờ, xã hội',
    strokeCount: 7,
    level: JlptLevel.N4,
    strokesSvg: [
      'M26.5,16.5c2.5,1.75,6,5.5,7.25,8.5',
      'M14.5,36.5c1.5,0.3,3.25,0.25,5,0.1c6-0.5,13.5-2.1,17.5-2.6c2.25-0.25,3.25,1.25,2,3.25C33.5,46,24.5,57,14.5,64.5',
      'M28.5,51.5c0.9,0.9,1.25,2.25,1.25,4c0,7.5,0,28.5,0,34.5',
      'M32.5,54.5c3.5,2,8.5,6.5,10.5,9.5',
      'M48.5,46.5c1.5,0.35,3.5,0.3,5.25,0.15c8.5-0.75,24.5-2.4,34-2.9',
      'M67.5,18.5c1.1,1.1,1.5,2.5,1.5,4.25c0,10.5,0,54.5,0,61.5',
      'M43.5,85.5c2,0.4,4.25,0.35,6.5,0.15c12.5-1.05,30.5-2.55,41-3.05',
    ],
  },
  {
    char: '仕',
    onyomi: 'シ, ジ',
    kunyomi: 'つか.える',
    sinoVi: 'SĨ',
    meaningVi: 'Phục vụ, công việc',
    strokeCount: 5,
    level: JlptLevel.N4,
    strokesSvg: [
      'M33.5,16.5c0.25,1.75-0.1,3.5-0.9,5.5C28,33.5,21.5,45.5,13.5,56.5',
      'M26.5,40.5c0.9,0.9,1.25,2.25,1.25,4c0,10.5,0,39.5,0,45.5',
      'M40.5,46.5c1.5,0.35,3.5,0.3,5.25,0.15c10.5-0.9,30.5-2.9,41.5-3.4',
      'M64.5,17.5c1.1,1.1,1.5,2.5,1.5,4.25c0,10.5,0,56.5,0,62.5',
      'M38.5,86.5c1.75,0.4,4,0.35,6.25,0.15c12.5-1.05,33.5-2.55,44.5-3.05',
    ],
  },
  {
    char: '事',
    onyomi: 'ジ, ズ',
    kunyomi: 'こと',
    sinoVi: 'SỰ',
    meaningVi: 'Sự việc, công việc',
    strokeCount: 8,
    level: JlptLevel.N4,
    strokesSvg: [
      'M21.5,24.5c2,0.4,4.5,0.35,7,0.15c14.5-1.15,38.5-3.4,52.5-3.9',
      'M30.5,35.5c0.8,0.8,1.15,1.75,1.25,2.75c0.45,3.5,0.95,7.25,1.45,10.75',
      'M32.5,37c10-1,31-3,39-3.5c2-0.12,3.25,1.25,2.75,3c-0.75,2.75-1.5,6-2.25,9',
      'M34.5,47.5c9.5-0.75,26.5-2,36.5-2.5',
      'M25.5,58.5c1.75,0.35,3.75,0.3,5.75,0.15c12.5-0.95,33.5-2.7,43.5-3.2c2.25-0.1,3.5,1.25,3.1,3.5c-0.75,4.5-1.75,11.5-2.75,17.5',
      'M15.5,69.5c2,0.4,4.5,0.35,7,0.15c16.5-1.25,45.5-3.5,62-4',
      'M26.5,79.5c1.75,0.3,3.75,0.25,5.75,0.1c11.5-0.85,29.5-2.35,40-2.85',
      'M52.5,11.5c1.1,1.1,1.5,2.5,1.5,4.25c0,12.5,0,66.5,0,72.5c0,7.5-5.75,2-9.5-1',
    ],
  },
  {
    char: '旅',
    onyomi: 'リョ',
    kunyomi: 'たび',
    sinoVi: 'LỮ',
    meaningVi: 'Du lịch, chuyến đi',
    strokeCount: 10,
    level: JlptLevel.N4,
    strokesSvg: [
      'M25.5,16.5c1,1,1.25,2.25,1.25,4v10.5',
      'M12.5,33.5c1.5,0.3,3,0.35,4.75,0.15c7.5-0.85,18.5-2.35,24.5-2.85',
      'M26.5,45.5c3.5,1,7.5,2,10.5,3c2,0.7,2.75,2.25,2.25,4.5c-1.5,7.5-4.5,21.5-8.5,29.5c-2.5,5-6.5,1.5-8.5-0.5',
      'M26.5,35.5c0.3,1.5,0.15,3.25-0.4,5.25c-3.5,12.5-9.5,27.5-16.5,37.5',
      'M56.5,16.5c0.1,1.25-0.2,2.5-0.9,3.75c-3.5,6.5-8.5,14.5-14.5,20.5',
      'M52.5,33.5c1.5,0.3,3.25,0.25,5,0.1c7.5-0.65,20.5-2.4,28.5-2.9',
      'M72.5,35.5c-0.25,1.5-1,2.75-2.5,4c-4.5,3.75-10.5,7.5-16.5,10',
      'M52.5,51.5c0.9,0.9,1.25,2.25,1.25,4c0,7.5,0,26.5,0,32.5c0,2.5,1.25,3.25,3.75,1.75c3.5-2,9.5-6,13.5-8.5',
      'M83.5,49.5c-0.25,1.25-1,2.25-2.25,3.25c-3,2.5-7,5-11,7',
      'M61.5,55.5c6.5,8.5,18.5,21.5,29.5,28.5',
    ],
  },
];

export const VOCAB_FULL_SEED = [
  // N5 Bài 1
  { word: 'わたし', reading: 'わたし', romaji: 'watashi', sinoVi: 'TƯ', meaningVi: 'Tôi', exampleJp: 'わたしはベトナム人です。', exampleVi: 'Tôi là người Việt Nam.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: [] },
  { word: 'あなた', reading: 'あなた', romaji: 'anata', sinoVi: '', meaningVi: 'Bạn, anh/chị', exampleJp: 'あなたは学生ですか。', exampleVi: 'Bạn có phải là sinh viên không?', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: [] },
  { word: '学生', reading: 'がくせい', romaji: 'gakusei', sinoVi: 'HỌC SINH', meaningVi: 'Học sinh, sinh viên', exampleJp: 'わたしは日本語の学生です。', exampleVi: 'Tôi là sinh viên tiếng Nhật.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: ['学', '生'] },
  { word: '先生', reading: 'せんせい', romaji: 'sensei', sinoVi: 'TIÊN SINH', meaningVi: 'Giáo viên, thầy/cô', exampleJp: '田中さんは先生です。', exampleVi: 'Anh Tanaka là giáo viên.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: ['生'] },
  { word: '会社員', reading: 'かいしゃいん', romaji: 'kaishain', sinoVi: 'HỘI XÃ VIÊN', meaningVi: 'Nhân viên công ty', exampleJp: '兄は会社員です。', exampleVi: 'Anh trai tôi là nhân viên công ty.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: ['会', '社'] },
  { word: '日本人', reading: 'にほんじん', romaji: 'nihonjin', sinoVi: 'NHẬT BẢN NHÂN', meaningVi: 'Người Nhật Bản', exampleJp: 'ケンジさんは日本人です。', exampleVi: 'Anh Kenji là người Nhật Bản.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: ['日', '本', '人'] },
  { word: '日本語', reading: 'にほんご', romaji: 'nihongo', sinoVi: 'NHẬT BẢN NGỮ', meaningVi: 'Tiếng Nhật', exampleJp: '毎日日本語を勉強します。', exampleVi: 'Mỗi ngày tôi học tiếng Nhật.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: ['日', '本', '語'] },
  { word: 'はじめまして', reading: 'はじめまして', romaji: 'hajimemashite', sinoVi: '', meaningVi: 'Rất vui được làm quen', exampleJp: 'はじめまして、ミンです。', exampleVi: 'Rất vui được làm quen, tôi là Minh.', level: JlptLevel.N5, lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu', kanjiChars: [] },
  // N5 Bài 2
  { word: '本', reading: 'ほん', romaji: 'hon', sinoVi: 'BẢN', meaningVi: 'Sách', exampleJp: 'これは日本語の本です。', exampleVi: 'Đây là sách tiếng Nhật.', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: ['本'] },
  { word: '辞書', reading: 'じしょ', romaji: 'jisho', sinoVi: 'TỪ THƯ', meaningVi: 'Từ điển', exampleJp: 'それは英語の辞書です。', exampleVi: 'Đó là từ điển tiếng Anh.', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: ['書'] },
  { word: 'ノート', reading: 'のーと', romaji: 'nooto', sinoVi: '', meaningVi: 'Quyển vở', exampleJp: 'ノートに漢字を書きます。', exampleVi: 'Tôi viết Kanji vào vở.', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: [] },
  { word: '時計', reading: 'とけい', romaji: 'tokei', sinoVi: 'THỜI KẾ', meaningVi: 'Đồng hồ', exampleJp: 'あれはわたしの時計です。', exampleVi: 'Kia là đồng hồ của tôi.', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: [] },
  { word: '傘', reading: 'かさ', romaji: 'kasa', sinoVi: 'TẢN', meaningVi: 'Cái ô / dù', exampleJp: 'この傘は誰のですか。', exampleVi: 'Cái ô này là của ai vậy?', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: [] },
  { word: '鍵', reading: 'かぎ', romaji: 'kagi', sinoVi: 'KIỆN', meaningVi: 'Chìa khóa', exampleJp: '部屋の鍵はどこですか。', exampleVi: 'Chìa khóa phòng ở đâu vậy?', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: [] },
  { word: '机', reading: 'つくえ', romaji: 'tsukue', sinoVi: 'KỶ', meaningVi: 'Cái bàn', exampleJp: '机の上に本があります。', exampleVi: 'Trên bàn có quyển sách.', level: JlptLevel.N5, lessonSlug: 'n5-bai-2-do-vat-hang-ngay', kanjiChars: [] },
  // N5 Bài 3
  { word: '食べる', reading: 'たべる', romaji: 'taberu', sinoVi: 'THỰC', meaningVi: 'Ăn', exampleJp: '朝ごはんを食べます。', exampleVi: 'Tôi ăn bữa sáng.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: ['食'] },
  { word: '飲む', reading: 'のむ', romaji: 'nomu', sinoVi: 'ẨM', meaningVi: 'Uống', exampleJp: '水を飲みます。', exampleVi: 'Tôi uống nước.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: [] },
  { word: '水', reading: 'みず', romaji: 'mizu', sinoVi: 'THỦY', meaningVi: 'Nước', exampleJp: '冷たい水をください。', exampleVi: 'Cho tôi xin nước lạnh.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: ['水'] },
  { word: '毎日', reading: 'まいにち', romaji: 'mainichi', sinoVi: 'MỖI NHẬT', meaningVi: 'Mỗi ngày, hàng ngày', exampleJp: '毎日７時に起きます。', exampleVi: 'Mỗi ngày tôi thức dậy lúc 7 giờ.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: ['日'] },
  { word: '学校', reading: 'がっこう', romaji: 'gakkou', sinoVi: 'HỌC HIỆU', meaningVi: 'Trường học', exampleJp: '学校の食堂で昼ごはんを食べます。', exampleVi: 'Tôi ăn trưa ở nhà ăn trường học.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: ['学'] },
  { word: '見る', reading: 'みる', romaji: 'miru', sinoVi: 'KIẾN', meaningVi: 'Xem, nhìn', exampleJp: '毎晩テレビを見ます。', exampleVi: 'Mỗi tối tôi xem tivi.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: ['見'] },
  { word: '読む', reading: 'よむ', romaji: 'yomu', sinoVi: 'ĐỘC', meaningVi: 'Đọc', exampleJp: '図書館で本を読みます。', exampleVi: 'Tôi đọc sách ở thư viện.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: [] },
  { word: '書く', reading: 'かく', romaji: 'kaku', sinoVi: 'THƯ', meaningVi: 'Viết', exampleJp: 'ノートに漢字を書きます。', exampleVi: 'Tôi viết Kanji vào vở.', level: JlptLevel.N5, lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat', kanjiChars: ['書'] },
  // N5 Bài 4
  { word: '行く', reading: 'いく', romaji: 'iku', sinoVi: 'HÀNH', meaningVi: 'Đi', exampleJp: '明日東京へ行きます。', exampleVi: 'Ngày mai tôi đi Tokyo.', level: JlptLevel.N5, lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien', kanjiChars: ['行'] },
  { word: '来る', reading: 'くる', romaji: 'kuru', sinoVi: 'LAI', meaningVi: 'Đến', exampleJp: '友達が家へ来ます。', exampleVi: 'Bạn tôi đến nhà chơi.', level: JlptLevel.N5, lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien', kanjiChars: [] },
  { word: '帰る', reading: 'かえる', romaji: 'kaeru', sinoVi: 'QUY', meaningVi: 'Trở về', exampleJp: '6時に家へ帰ります。', exampleVi: '6 giờ tôi về nhà.', level: JlptLevel.N5, lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien', kanjiChars: [] },
  { word: '電車', reading: 'でんしゃ', romaji: 'densha', sinoVi: 'ĐIỆN XA', meaningVi: 'Tàu điện', exampleJp: '電車で会社へ行きます。', exampleVi: 'Tôi đi đến công ty bằng tàu điện.', level: JlptLevel.N5, lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien', kanjiChars: ['電'] },
  { word: '山', reading: 'やま', romaji: 'yama', sinoVi: 'SƠN', meaningVi: 'Núi', exampleJp: '富士山は高い山です。', exampleVi: 'Núi Phú Sĩ là ngọn núi cao.', level: JlptLevel.N5, lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien', kanjiChars: ['山'] },
  { word: '川', reading: 'かわ', romaji: 'kawa', sinoVi: 'XUYÊN', meaningVi: 'Dòng sông', exampleJp: 'この川はとてもきれいです。', exampleVi: 'Con sông này rất đẹp.', level: JlptLevel.N5, lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien', kanjiChars: ['川'] },
  // N5 Bài 5 (Tính từ & sở thích)
  { word: '大きい', reading: 'おおきい', romaji: 'ookii', sinoVi: 'ĐẠI', meaningVi: 'To, lớn', exampleJp: 'これは大きい犬です。', exampleVi: 'Đây là con chó to.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: ['大'] },
  { word: '小さい', reading: 'ちいさい', romaji: 'chiisai', sinoVi: 'TIỂU', meaningVi: 'Nhỏ, bé', exampleJp: '部屋は小さいですが、きれいです。', exampleVi: 'Phòng nhỏ nhưng sạch đẹp.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: ['小'] },
  { word: 'おいしい', reading: 'おいしい', romaji: 'oishii', sinoVi: '', meaningVi: 'Ngon miệng', exampleJp: '日本のラーメンはおいしいです。', exampleVi: 'Mì Ramen Nhật rất ngon.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: [] },
  { word: '忙しい', reading: 'いそがしい', romaji: 'isogashii', sinoVi: 'MANG', meaningVi: 'Bận rộn', exampleJp: '今週はとても忙しいです。', exampleVi: 'Tuần này tôi rất bận.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: [] },
  { word: '好き', reading: 'すき', romaji: 'suki', sinoVi: 'HẢO', meaningVi: 'Thích', exampleJp: 'わたしは音楽が好きです。', exampleVi: 'Tôi thích âm nhạc.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: [] },
  { word: '上手', reading: 'じょうず', romaji: 'jouzu', sinoVi: 'THƯỢNG THỦ', meaningVi: 'Giỏi, khéo', exampleJp: 'ミンさんは日本語が上手ですね。', exampleVi: 'Minh giỏi tiếng Nhật quá nhỉ.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: [] },
  { word: '綺麗', reading: 'きれい', romaji: 'kirei', sinoVi: 'KHỈ LỆ', meaningVi: 'Đẹp, sạch sẽ', exampleJp: '京都はきれいな町です。', exampleVi: 'Kyoto là thành phố xinh đẹp.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: [] },
  { word: '静か', reading: 'しずか', romaji: 'shizuka', sinoVi: 'TĨNH', meaningVi: 'Yên tĩnh', exampleJp: '図書館は静かです。', exampleVi: 'Thư viện rất yên tĩnh.', level: JlptLevel.N5, lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich', kanjiChars: [] },
  // N5 Bài 6 (Thể て)
  { word: '待つ', reading: 'まつ', romaji: 'matsu', sinoVi: 'ĐÃI', meaningVi: 'Chờ đợi', exampleJp: 'ちょっと待ってください。', exampleVi: 'Xin vui lòng đợi một chút.', level: JlptLevel.N5, lessonSlug: 'n5-bai-6-the-te-va-yeu-cau', kanjiChars: [] },
  { word: '話す', reading: 'はなす', romaji: 'hanasu', sinoVi: 'THOẠI', meaningVi: 'Nói chuyện', exampleJp: 'ゆっくり話してください。', exampleVi: 'Xin hãy nói chậm một chút.', level: JlptLevel.N5, lessonSlug: 'n5-bai-6-the-te-va-yeu-cau', kanjiChars: ['話'] },
  { word: '教える', reading: 'おしえる', romaji: 'oshieru', sinoVi: 'GIÁO', meaningVi: 'Dạy, chỉ bảo', exampleJp: '道を教えてください。', exampleVi: 'Xin chỉ đường giúp tôi.', level: JlptLevel.N5, lessonSlug: 'n5-bai-6-the-te-va-yeu-cau', kanjiChars: [] },
  { word: '写真を撮る', reading: 'しゃしんをとる', romaji: 'shashin o toru', sinoVi: 'TẢ CHÂN', meaningVi: 'Chụp ảnh', exampleJp: 'ここで写真を撮ってもいいですか。', exampleVi: 'Tôi chụp ảnh ở đây được không?', level: JlptLevel.N5, lessonSlug: 'n5-bai-6-the-te-va-yeu-cau', kanjiChars: [] },
  { word: '開ける', reading: 'あける', romaji: 'akeru', sinoVi: 'KHAI', meaningVi: 'Mở (cửa)', exampleJp: '暑いから窓を開けてください。', exampleVi: 'Vì nóng nên hãy mở cửa sổ ra nhé.', level: JlptLevel.N5, lessonSlug: 'n5-bai-6-the-te-va-yeu-cau', kanjiChars: [] },
  // N4 Vocabulary
  { word: '会社', reading: 'かいしゃ', romaji: 'kaisha', sinoVi: 'HỘI XÃ', meaningVi: 'Công ty', exampleJp: '新しい会社で働いています。', exampleVi: 'Tôi đang làm việc ở công ty mới.', level: JlptLevel.N4, lessonSlug: 'n4-bai-1-the-kha-nang', kanjiChars: ['会', '社'] },
  { word: '仕事', reading: 'しごと', romaji: 'shigoto', sinoVi: 'SĨ SỰ', meaningVi: 'Công việc', exampleJp: '仕事は大変ですが楽しいです。', exampleVi: 'Công việc vất vả nhưng vui.', level: JlptLevel.N4, lessonSlug: 'n4-bai-1-the-kha-nang', kanjiChars: ['仕', '事'] },
  { word: '運転する', reading: 'うんてんする', romaji: 'unten suru', sinoVi: 'VẬN CHUYỂN', meaningVi: 'Lái xe', exampleJp: '車を運転することができます。', exampleVi: 'Tôi có thể lái xe ô tô.', level: JlptLevel.N4, lessonSlug: 'n4-bai-1-the-kha-nang', kanjiChars: [] },
  { word: 'ピアノ', reading: 'ぴあの', romaji: 'piano', sinoVi: '', meaningVi: 'Đàn piano', exampleJp: '妹はピアノが弾けます。', exampleVi: 'Em gái tôi biết chơi đàn piano.', level: JlptLevel.N4, lessonSlug: 'n4-bai-1-the-kha-nang', kanjiChars: [] },
  { word: '留学する', reading: 'りゅうがくする', romaji: 'ryuugaku suru', sinoVi: 'LƯU HỌC', meaningVi: 'Du học', exampleJp: '来年日本へ留学するつもりです。', exampleVi: 'Năm sau tôi định đi du học Nhật.', level: JlptLevel.N4, lessonSlug: 'n4-bai-2-y-dinh-va-loi-khuyen', kanjiChars: ['学'] },
  { word: '準備する', reading: 'じゅんびする', romaji: 'junbi suru', sinoVi: 'CHUẨN BỊ', meaningVi: 'Chuẩn bị', exampleJp: '旅行の準備をしたほうがいいです。', exampleVi: 'Bạn nên chuẩn bị cho chuyến du lịch.', level: JlptLevel.N4, lessonSlug: 'n4-bai-2-y-dinh-va-loi-khuyen', kanjiChars: [] },
  { word: '旅行', reading: 'りょこう', romaji: 'ryokou', sinoVi: 'LỮ HÀNH', meaningVi: 'Du lịch', exampleJp: '夏休みに北海道へ旅行します。', exampleVi: 'Kỳ nghỉ hè tôi đi du lịch Hokkaido.', level: JlptLevel.N4, lessonSlug: 'n4-bai-2-y-dinh-va-loi-khuyen', kanjiChars: ['旅', '行'] },
  { word: '経験', reading: 'けいけん', romaji: 'keiken', sinoVi: 'KINH NGHIỆM', meaningVi: 'Kinh nghiệm', exampleJp: '日本で働いた経験があります。', exampleVi: 'Tôi từng có kinh nghiệm làm việc ở Nhật.', level: JlptLevel.N4, lessonSlug: 'n4-bai-2-y-dinh-va-loi-khuyen', kanjiChars: [] },
  { word: '褒める', reading: 'ほめる', romaji: 'homeru', sinoVi: 'BAO', meaningVi: 'Khen ngợi', exampleJp: '先生に褒められました。', exampleVi: 'Tôi được thầy giáo khen ngợi.', level: JlptLevel.N4, lessonSlug: 'n4-bai-3-the-bi-dong-va-sai-khien', kanjiChars: [] },
  { word: '叱る', reading: 'しかる', romaji: 'shikaru', sinoVi: 'SẤT', meaningVi: 'Mắng, la rầy', exampleJp: '遅刻して部長に叱られました。', exampleVi: 'Vì đi muộn nên tôi bị trưởng phòng mắng.', level: JlptLevel.N4, lessonSlug: 'n4-bai-3-the-bi-dong-va-sai-khien', kanjiChars: [] },
  { word: '手伝う', reading: 'てつだう', romaji: 'tetsudau', sinoVi: 'THỦ TRUYỀN', meaningVi: 'Giúp đỡ', exampleJp: '引っ越しを手伝ってもらいました。', exampleVi: 'Tôi đã nhờ bạn giúp chuyển nhà.', level: JlptLevel.N4, lessonSlug: 'n4-bai-3-the-bi-dong-va-sai-khien', kanjiChars: [] },
  { word: '説明する', reading: 'せつめいする', romaji: 'setsumei suru', sinoVi: 'THUYẾT MINH', meaningVi: 'Giải thích', exampleJp: 'もう一度説明してください。', exampleVi: 'Xin hãy giải thích lại một lần nữa.', level: JlptLevel.N4, lessonSlug: 'n4-bai-3-the-bi-dong-va-sai-khien', kanjiChars: [] },
  { word: 'いらっしゃる', reading: 'いらっしゃる', romaji: 'irassharu', sinoVi: '', meaningVi: 'Đến / đi / ở (Kính ngữ)', exampleJp: '社長は会議室にいらっしゃいます。', exampleVi: 'Giám đốc đang ở trong phòng họp ạ.', level: JlptLevel.N4, lessonSlug: 'n4-bai-4-dieu-kien-va-kinh-ngu', kanjiChars: [] },
  { word: 'おっしゃる', reading: 'おっしゃる', romaji: 'ossharu', sinoVi: '', meaningVi: 'Nói (Kính ngữ)', exampleJp: '先生がおっしゃった通りです。', exampleVi: 'Đúng như những gì thầy giáo đã nói ạ.', level: JlptLevel.N4, lessonSlug: 'n4-bai-4-dieu-kien-va-kinh-ngu', kanjiChars: [] },
  { word: 'いただく', reading: 'いただく', romaji: 'itadaku', sinoVi: '', meaningVi: 'Nhận / Ăn uống (Khiêm nhường ngữ)', exampleJp: 'コーヒーをいただきました。', exampleVi: 'Tôi xin phép nhận ly cà phê ạ.', level: JlptLevel.N4, lessonSlug: 'n4-bai-4-dieu-kien-va-kinh-ngu', kanjiChars: [] },
  { word: '約束', reading: 'やくそく', romaji: 'yakusoku', sinoVi: 'ƯỚC THÚC', meaningVi: 'Lời hứa, cuộc hẹn', exampleJp: '約束の時間を守ります。', exampleVi: 'Tôi giữ đúng giờ hẹn.', level: JlptLevel.N4, lessonSlug: 'n4-bai-4-dieu-kien-va-kinh-ngu', kanjiChars: [] },
];

export interface GrammarSeedItem {
  pattern: string;
  meaningVi: string;
  explanation: string;
  structure: string;
  examples: { jp: string; vi: string }[];
  level: JlptLevel;
  isPro: boolean;
  lessonSlug: string;
  exercises: {
    type: ExerciseType;
    prompt: string;
    hint?: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }[];
}

export const GRAMMAR_FULL_SEED: GrammarSeedItem[] = [
  // N5 Grammar (10 points)
  {
    pattern: 'N1 は N2 です',
    meaningVi: 'N1 là N2',
    explanation:
      'Trợ từ は (đọc là wa) đánh dấu chủ đề của câu. です đặt ở cuối danh từ thể hiện sự lịch sự.',
    structure: '[Danh từ 1] + は + [Danh từ 2] + です',
    examples: [
      { jp: 'わたしは学生です。', vi: 'Tôi là sinh viên.' },
      { jp: '田中さんは先生です。', vi: 'Anh Tanaka là giáo viên.' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền trợ từ đúng: わたし（　）ベトナム人です。',
        hint: 'Đánh dấu chủ đề câu',
        options: ['は', 'を', 'が', 'に'],
        correctAnswer: 'は',
        explanation: 'Trợ từ は (wa) đánh dấu chủ đề của câu trong mẫu N1 は N2 です.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn câu phủ định đúng: "Tôi không phải là giáo viên."',
        options: [
          'わたしは先生じゃありません。',
          'わたしは先生ですか。',
          'わたしは先生です。',
          'わたしを先生じゃありません。',
        ],
        correctAnswer: 'わたしは先生じゃありません。',
        explanation: 'Phủ định của です là じゃありません (hoặc ではありません).',
      },
    ],
  },
  {
    pattern: 'N1 は N2 ですか',
    meaningVi: 'N1 có phải là N2 không?',
    explanation: 'Thêm trợ từ か vào cuối câu lịch sự để tạo câu hỏi nghi vấn.',
    structure: '[Danh từ 1] + は + [Danh từ 2] + ですか',
    examples: [
      { jp: 'あなたは日本人ですか。', vi: 'Bạn là người Nhật phải không?' },
      { jp: 'これは日本語の本ですか。', vi: 'Đây là sách tiếng Nhật à?' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-1-chao-hoi-gioi-thieu',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Hoàn thành câu hỏi: 田中さんは会社員です（　）。',
        options: ['か', 'の', 'を', 'へ'],
        correctAnswer: 'か',
        explanation: 'Trợ từ か ở cuối câu biến câu trần thuật thành câu hỏi.',
      },
    ],
  },
  {
    pattern: 'これ / それ / あれ は N です',
    meaningVi: 'Cái này / cái đó / cái kia là N',
    explanation:
      'これ chỉ vật gần người nói, それ chỉ vật gần người nghe, あれ chỉ vật xa cả hai.',
    structure: 'これ / それ / あれ + は + [Danh từ] + です',
    examples: [
      { jp: 'これは辞書です。', vi: 'Đây là quyển từ điển.' },
      { jp: 'あれはわたしの傘です。', vi: 'Kia là cái ô của tôi.' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-2-do-vat-hang-ngay',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Vật ở gần người nghe và xa người nói dùng đại từ nào?',
        options: ['それ', 'これ', 'あれ', 'どれ'],
        correctAnswer: 'それ',
        explanation: 'それ dùng để chỉ vật ở gần phía người nghe.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn đáp án đúng: （　）は誰の傘ですか。(cầm trên tay mình)',
        options: ['これ', 'それ', 'あれ', 'ここ'],
        correctAnswer: 'これ',
        explanation: 'Vật ở ngay trên tay người nói dùng これ.',
      },
    ],
  },
  {
    pattern: 'N1 の N2',
    meaningVi: 'N2 của N1 / N2 thuộc về N1',
    explanation: 'Trợ từ の nối hai danh từ, biểu thị sự sở hữu hoặc thuộc tính.',
    structure: '[Danh từ 1] + の + [Danh từ 2]',
    examples: [
      { jp: 'わたしの本です。', vi: 'Sách của tôi.' },
      { jp: '日本語の先生です。', vi: 'Giáo viên tiếng Nhật.' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-2-do-vat-hang-ngay',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền trợ từ sở hữu: あれは田中さん（　）時計です。',
        options: ['の', 'は', 'を', 'で'],
        correctAnswer: 'の',
        explanation: 'Trợ từ の nối danh từ chỉ chủ sở hữu (田中さん) với đồ vật (時計).',
      },
    ],
  },
  {
    pattern: 'N を Vます',
    meaningVi: 'Làm hành động V lên đối tượng N',
    explanation:
      'Trợ từ を (đọc là o) đánh dấu tân ngữ trực tiếp chịu tác động của ngoại động từ.',
    structure: '[Danh từ] + を + [Động từ thể ます]',
    examples: [
      { jp: 'ご飯を食べます。', vi: 'Tôi ăn cơm.' },
      { jp: '水を飲みます。', vi: 'Tôi uống nước.' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền trợ từ đúng: 毎朝、コーヒー（　）飲みます。',
        options: ['を', 'は', 'へ', 'に'],
        correctAnswer: 'を',
        explanation: '飲みます là ngoại động từ tác động lên tân ngữ コーヒー nên dùng を.',
      },
      {
        type: ExerciseType.FILL_BLANK,
        prompt: 'Gõ trợ từ thích hợp (hiragana): 図書館で本（　）読みます。',
        hint: 'Gõ 1 chữ hiragana (wo -> を)',
        options: ['を', 'で', 'に', 'は'],
        correctAnswer: 'を',
        explanation: 'Tân ngữ trực tiếp của hành động đọc (読みます) dùng trợ từ を.',
      },
    ],
  },
  {
    pattern: '[Địa điểm] で Vます',
    meaningVi: 'Thực hiện hành động V tại [địa điểm]',
    explanation: 'Trợ từ で chỉ nơi diễn ra một hành động cụ thể.',
    structure: '[Địa điểm] + で + [Động từ]',
    examples: [
      { jp: '食堂で昼ごはんを食べます。', vi: 'Tôi ăn trưa ở nhà ăn.' },
      { jp: '図書館で勉強します。', vi: 'Tôi học bài ở thư viện.' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-3-thoi-gian-va-sinh-hoat',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền trợ từ chỉ nơi diễn ra hành động: 部屋（　）テレビを見ます。',
        options: ['で', 'へ', 'を', 'と'],
        correctAnswer: 'で',
        explanation: 'Hành động xem tivi diễn ra trong phòng nên dùng trợ từ で.',
      },
    ],
  },
  {
    pattern: '[Phương tiện] で [Địa điểm] へ 行きます',
    meaningVi: 'Đi đến [địa điểm] bằng [phương tiện]',
    explanation:
      'Trợ từ で chỉ phương tiện di chuyển, trợ từ へ (đọc là e) chỉ hướng di chuyển.',
    structure: '[Phương tiện] + で + [Địa điểm] + へ + 行きます / 来ます / 帰ります',
    examples: [
      { jp: '電車で学校へ行きます。', vi: 'Tôi đi đến trường bằng tàu điện.' },
      { jp: 'バスで家へ帰ります。', vi: 'Tôi về nhà bằng xe buýt.' },
    ],
    level: JlptLevel.N5,
    isPro: false,
    lessonSlug: 'n5-bai-4-di-chuyen-va-phuong-tien',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn cặp trợ từ đúng: 電車（　）東京（　）行きます。',
        options: ['で / へ', 'を / に', 'に / で', 'は / を'],
        correctAnswer: 'で / へ',
        explanation: 'Phương tiện dùng で, hướng đi dùng へ (hoặc に).',
      },
    ],
  },
  {
    pattern: 'A-い / A-な + N (Tính từ bổ nghĩa)',
    meaningVi: 'Danh từ có tính chất A',
    explanation:
      'Tính từ đuôi い giữ nguyên い trước danh từ; tính từ đuôi な phải giữ な trước danh từ.',
    structure: '[Tính từ い] + N / [Tính từ な] + な + N',
    examples: [
      { jp: '大きい犬ですね。', vi: 'Con chó to quá nhỉ.' },
      { jp: '京都は静かな町です。', vi: 'Kyoto là thành phố yên tĩnh.' },
    ],
    level: JlptLevel.N5,
    isPro: true,
    lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn dạng đúng: ここはとても（　）公園です。',
        options: ['きれいな', 'きれい', 'きれいく', 'きれいだ'],
        correctAnswer: 'きれいな',
        explanation: 'きれい tuy kết thúc bằng い nhưng là tính từ đuôi な, bổ nghĩa cho 公園 phải thêm な.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chia phủ định của tính từ 忙しい (bận):',
        options: ['忙しくないです', '忙しいじゃありません', '忙しくありませんでした', '忙しいくない'],
        correctAnswer: '忙しくないです',
        explanation: 'Tính từ đuôi い bỏ い thêm くないです để chia phủ định hiện tại.',
      },
    ],
  },
  {
    pattern: 'N が 好きです / 上手です',
    meaningVi: 'Thích N / Giỏi về N',
    explanation:
      'Các tính từ chỉ cảm xúc, sở thích, năng lực (好き, 嫌い, 上手, 下手) dùng trợ từ が.',
    structure: '[Chủ ngữ] は [Danh từ] が 好きです / 上手です',
    examples: [
      { jp: 'わたしは音楽が好きです。', vi: 'Tôi thích âm nhạc.' },
      { jp: '姉は料理が上手です。', vi: 'Chị gái tôi nấu ăn rất giỏi.' },
    ],
    level: JlptLevel.N5,
    isPro: true,
    lessonSlug: 'n5-bai-5-tinh-tu-va-so-thich',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền trợ từ đúng: わたしは日本語（　）好きです。',
        options: ['が', 'を', 'で', 'へ'],
        correctAnswer: 'が',
        explanation: 'Tính từ 好き luôn đi với trợ từ が cho đối tượng được thích.',
      },
    ],
  },
  {
    pattern: 'Vて ください / Vて います',
    meaningVi: 'Xin hãy làm V / Đang làm V',
    explanation:
      'Vて ください dùng để yêu cầu, nhờ vả lịch sự. Vて います diễn tả hành động đang diễn ra hoặc trạng thái kéo dài.',
    structure: '[Động từ thể て] + ください / います',
    examples: [
      { jp: 'ゆっくり話してください。', vi: 'Xin hãy nói chậm một chút.' },
      { jp: '今、日本語を勉強しています。', vi: 'Bây giờ tôi đang học tiếng Nhật.' },
    ],
    level: JlptLevel.N5,
    isPro: true,
    lessonSlug: 'n5-bai-6-the-te-va-yeu-cau',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chia động từ 待つ (chờ) sang thể て để nói "Xin hãy đợi":',
        options: ['待ってください', '待ちてください', '待んてください', '待いてください'],
        correctAnswer: '待ってください',
        explanation: 'Động từ nhóm 1 kết thúc bằng つ chuyển sang thể て thành って -> 待って.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chia động từ 読む (đọc) sang thể て:',
        options: ['読んで', '読いて', '読って', '読みて'],
        correctAnswer: '読んで',
        explanation: 'Nhóm 1 kết thúc bằng む・ぶ・ぬ chuyển thành んで -> 読んで.',
      },
    ],
  },

  // N4 Grammar (6 comprehensive points)
  {
    pattern: 'Vる ことができます / Thể khả năng',
    meaningVi: 'Có thể làm V',
    explanation:
      'Diễn tả khả năng hoặc điều kiện cho phép làm việc gì. Tân ngữ đi với thể khả năng dùng trợ từ が.',
    structure: '[Động từ nguyên mẫu] + ことができます / [Thể khả năng]',
    examples: [
      { jp: '日本語を話すことができます。', vi: 'Tôi có thể nói tiếng Nhật.' },
      { jp: '漢字が読めます。', vi: 'Tôi đọc được chữ Kanji.' },
    ],
    level: JlptLevel.N4,
    isPro: false,
    lessonSlug: 'n4-bai-1-the-kha-nang',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chuyển động từ 書く (viết) sang thể khả năng lịch sự:',
        options: ['書けます', '書きます', '書かれます', '書きますことができます'],
        correctAnswer: '書けます',
        explanation: 'Nhóm 1 đổi âm cuối hàng う sang hàng え + ます: 書く -> 書ける -> 書けます.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn trợ từ thích hợp: ミンさんはピアノ（　）弾けます。',
        options: ['が', 'を', 'で', 'へ'],
        correctAnswer: 'が',
        explanation: 'Khi dùng động từ thể khả năng (弾けます), đối tượng thường đi với trợ từ が.',
      },
    ],
  },
  {
    pattern: 'Vる / Vない つもりです',
    meaningVi: 'Dự định làm V / Dự định không làm V',
    explanation: 'Diễn tả ý định, kế hoạch đã quyết định từ trước của người nói.',
    structure: '[Động từ Vる / Vない] + つもりです',
    examples: [
      { jp: '来年日本へ留学するつもりです。', vi: 'Năm sau tôi định đi du học Nhật.' },
      { jp: '今日はお酒を飲まないつもりです。', vi: 'Hôm nay tôi định không uống rượu.' },
    ],
    level: JlptLevel.N4,
    isPro: true,
    lessonSlug: 'n4-bai-2-y-dinh-va-loi-khuyen',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Hoàn thành câu: 大学を卒業したら、日本で（　）つもりです。',
        options: ['働く', '働いた', '働いて', '働き'],
        correctAnswer: '働く',
        explanation: 'Trước つもりです dùng động từ thể nguyên mẫu (Vる) hoặc Vない.',
      },
    ],
  },
  {
    pattern: 'Vた / Vない ほうがいいです',
    meaningVi: 'Nên làm V / Không nên làm V',
    explanation: 'Đưa ra lời khuyên dựa trên sự so sánh tốt hơn cho người nghe.',
    structure: '[Động từ Vた / Vない] + ほうがいいです',
    examples: [
      { jp: '早く寝たほうがいいですよ。', vi: 'Bạn nên đi ngủ sớm đi nhé.' },
      { jp: '無理をしないほうがいいです。', vi: 'Bạn không nên làm quá sức.' },
    ],
    level: JlptLevel.N4,
    isPro: true,
    lessonSlug: 'n4-bai-2-y-dinh-va-loi-khuyen',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn dạng đúng để khuyên: "Bạn nên uống thuốc đi."',
        options: [
          '薬を飲んだほうがいいです。',
          '薬を飲むほうがいいです。',
          '薬を飲んでほうがいいです。',
          '薬を飲みたほうがいいです。',
        ],
        correctAnswer: '薬を飲んだほうがいいです。',
        explanation: 'Khi khuyên NÊN làm gì, luôn chia động từ sang thể quá khứ Vた + ほうがいいです.',
      },
    ],
  },
  {
    pattern: 'Thể bị động (N1 は N2 に Vられる)',
    meaningVi: 'N1 được/bị N2 làm V',
    explanation:
      'Người thực hiện hành động đi với trợ từ に. Nhóm 1 đổi sang cột あ + れる; Nhóm 2 bỏ る + られる; する -> される; 来る -> 来られる.',
    structure: '[Đối tượng] は [Tác nhân] に [Động từ bị động]',
    examples: [
      { jp: 'わたしは部長に褒められました。', vi: 'Tôi đã được trưởng phòng khen.' },
      { jp: '雨に降られました。', vi: 'Tôi bị mắc mưa.' },
    ],
    level: JlptLevel.N4,
    isPro: true,
    lessonSlug: 'n4-bai-3-the-bi-dong-va-sai-khien',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chuyển 叱る (mắng) sang thể bị động quá khứ lịch sự:',
        options: ['叱られました', '叱らせました', '叱れました', '叱りられました'],
        correctAnswer: '叱られました',
        explanation: '叱る (nhóm 1) -> 叱られる -> quá khứ lịch sự 叱られました.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền trợ từ chỉ tác nhân trong câu bị động: 弟は母（　）叱られました。',
        options: ['に', 'を', 'が', 'で'],
        correctAnswer: 'に',
        explanation: 'Trong câu bị động, người thực hiện hành động đi với trợ từ に.',
      },
    ],
  },
  {
    pattern: 'Thể sai khiến (Vさせる) & ～させてください',
    meaningVi: 'Bắt / cho phép ai làm V & Xin hãy cho tôi làm V',
    explanation:
      'Thể sai khiến diễn tả việc yêu cầu hoặc cho phép người khác làm hành động nào đó. ～させてください dùng để xin phép một cách lịch sự.',
    structure: '[Người] に / を [Động từ sai khiến] | Vさせてください',
    examples: [
      { jp: '少し休ませてください。', vi: 'Xin hãy cho tôi nghỉ một chút.' },
      { jp: '子どもに野菜を食べさせます。', vi: 'Tôi cho/bắt con ăn rau.' },
    ],
    level: JlptLevel.N4,
    isPro: true,
    lessonSlug: 'n4-bai-3-the-bi-dong-va-sai-khien',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Chọn câu xin phép lịch sự: "Xin hãy cho tôi giải thích một lần nữa."',
        options: [
          'もう一度説明させてください。',
          'もう一度説明されてください。',
          'もう一度説明してください。',
          'もう一度説明できますか。',
        ],
        correctAnswer: 'もう一度説明させてください。',
        explanation: 'する sang thể sai khiến là させる -> 説明させてください (cho phép tôi giải thích).',
      },
    ],
  },
  {
    pattern: 'Vたら / Vば & Kính ngữ (いらっしゃいます)',
    meaningVi: 'Nếu / Sau khi V... & Tôn kính ngữ',
    explanation:
      'Vたら dùng linh hoạt cho cả giả định lẫn trình tự thời gian. Kính ngữ dùng để tôn trọng hành động của cấp trên/khách hàng.',
    structure: '[Thể Vた] + ら、... | 先生はいらっしゃいます',
    examples: [
      { jp: '日本へ行ったら、富士山を見たいです。', vi: 'Nếu đến Nhật, tôi muốn ngắm núi Phú Sĩ.' },
      { jp: '社長はもうお帰りになりました。', vi: 'Giám đốc đã về rồi ạ.' },
    ],
    level: JlptLevel.N4,
    isPro: true,
    lessonSlug: 'n4-bai-4-dieu-kien-va-kinh-ngu',
    exercises: [
      {
        type: ExerciseType.CHOICE,
        prompt: 'Điền kính ngữ thay cho います / 行きます của Giám đốc: 社長は会議室に（　）。',
        options: ['いらっしゃいます', 'まいります', '申します', 'いただきます'],
        correctAnswer: 'いらっしゃいます',
        explanation: 'いらっしゃいます là tôn kính ngữ của いる, 行く, 来る.',
      },
      {
        type: ExerciseType.CHOICE,
        prompt: 'Hoàn thành câu điều kiện: 駅に（　）、電話してください。',
        options: ['着いたら', '着くたら', '着いてら', '着いたば'],
        correctAnswer: '着いたら',
        explanation: 'Cấu trúc Vた + ら: 着く -> 着いた -> 着いたら (khi đến ga thì...).',
      },
    ],
  },
];

