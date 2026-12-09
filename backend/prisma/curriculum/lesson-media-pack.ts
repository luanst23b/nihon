import type {
  CurriculumLessonSeed,
  DialogueLineItem,
  DialogueScene,
  LessonPassage,
} from './types';

interface PassageMeta {
  titleJp: string;
  titleVi: string;
  introJp: string;
  introVi: string;
  outroJp: string;
  outroVi: string;
}

const PASSAGE_META_BY_LESSON: Record<number, PassageMeta> = {
  1: {
    titleJp: 'わたしの じこしょうかい',
    titleVi: 'Bài văn: Giới thiệu bản thân & đồng nghiệp mới',
    introJp: 'はじめまして。わたしは ミンです。ベトナムから 来ました。今年 24歳です。さくら大学の 学生じゃありません。IMCの エンジニアです。',
    introVi: 'Rất vui được làm quen. Tôi là Minh. Tôi đến từ Việt Nam. Năm nay tôi 24 tuổi. Tôi không phải sinh viên đại học Sakura. Tôi là kỹ sư của công ty IMC.',
    outroJp: 'あの方は 田中さんです。田中さんも IMCの 社員です。これから よろしく おねがいします。',
    outroVi: 'Vị kia là anh Tanaka. Anh Tanaka cũng là nhân viên công ty IMC. Từ nay xin hãy giúp đỡ tôi nhiều hơn.',
  },
  2: {
    titleJp: '新しい つくえの うえ',
    titleVi: 'Bài văn: Góc bàn làm việc mới của tôi',
    introJp: 'これは わたしの 新しい 机です。その 黒い かばんも わたしのです。机の 上に 日本語の 辞書と ノートが あります。',
    introVi: 'Đây là chiếc bàn mới của tôi. Chiếc cặp màu đen kia cũng là của tôi. Trên bàn có từ điển tiếng Nhật và quyển vở.',
    outroJp: 'あれは 佐藤さんの 傘です。この 雑誌は カメラの 本です。とても おもしろいです。',
    outroVi: 'Kia là chiếc ô của chị Sato. Quyển tạp chí này là sách về máy ảnh. Nó rất thú vị.',
  },
  3: {
    titleJp: 'IMCの かいしゃと かいもの',
    titleVi: 'Bài văn: Tham quan công ty & cửa hàng bách hóa',
    introJp: 'ここは わたしの 会社の 受付です。あそこは 会議室です。わたしの 部屋は 3階です。',
    introVi: 'Đây là quầy lễ tân công ty tôi. Đằng kia là phòng họp. Phòng của tôi ở tầng 3.',
    outroJp: 'きょう デパートで 日本の 時計を 買いました。あの 時計は 15,000円でした。すこし 高いですが、とても いいです。',
    outroVi: 'Hôm nay tôi đã mua một chiếc đồng hồ Nhật ở trung tâm thương mại. Chiếc đồng hồ đó giá 15.000 yên. Hơi đắt một chút nhưng rất tốt.',
  },
  4: {
    titleJp: 'わたしの まいにちの せいかつ',
    titleVi: 'Bài văn: Một ngày sinh hoạt hàng ngày của tôi',
    introJp: 'わたしは 毎朝 6時に 起きます。6時半に 朝ごはんを 食べます。会社は 午前 9時から 午後 5時までです。',
    introVi: 'Mỗi sáng tôi thức dậy lúc 6 giờ. Tôi ăn sáng lúc 6 giờ rưỡi. Công ty làm việc từ 9 giờ sáng đến 5 giờ chiều.',
    outroJp: 'きのうは 夜 10時まで 日本語を 勉強しました。土曜日と 日曜日は 休みですから、ゆっくり 休みます。',
    outroVi: 'Hôm qua tôi đã học tiếng Nhật tới tận 10 giờ tối. Thứ Bảy và Chủ Nhật là ngày nghỉ nên tôi nghỉ ngơi thư giãn.',
  },
  5: {
    titleJp: 'きょうとへ りょこうします',
    titleVi: 'Bài văn: Chuyến đi tham quan Kyoto cuối tuần',
    introJp: '先週の 日曜日、わたしは 友だちの ミラーさんと 京都へ 行きました。新幹線で 行きましたから、とても 早かったです。',
    introVi: 'Chủ Nhật tuần trước, tôi đã đi Kyoto cùng bạn Miller. Vì đi bằng tàu siêu tốc Shinkansen nên rất nhanh.',
    outroJp: '駅から 歩いて お寺へ 行きました。来週の 土曜日、また 電車で 奈良へ 行きます。',
    outroVi: 'Từ nhà ga chúng tôi đi bộ tới ngôi chùa. Thứ Bảy tuần sau, tôi sẽ lại đi tàu điện tới Nara.',
  },
  6: {
    titleJp: 'しゅうまつの 楽しい 予定',
    titleVi: 'Bài văn: Ngày cuối tuần thư giãn & lời hẹn bạn bè',
    introJp: 'きのう わたしは 図書館で 日本語の 本を 読みました。それから、駅の 喫茶店で コーヒーを 飲みました。',
    introVi: 'Hôm qua tôi đã đọc sách tiếng Nhật ở thư viện. Sau đó tôi uống cà phê ở quán nước gần ga.',
    outroJp: 'あした 友だちと 公園で テニスを します。夜 いっしょに レストランで 晩ごはんを 食べましょう。',
    outroVi: 'Ngày mai tôi sẽ chơi tennis ở công viên cùng bạn. Tối chúng ta cùng ăn tối ở nhà hàng nhé.',
  },
  7: {
    titleJp: 'たんじょうびの プレゼント',
    titleVi: 'Bài văn: Quà sinh nhật & bữa cơm tại Nhật',
    introJp: 'きょうは わたしの 誕生日です。日本の 友だちに きれいな 花を もらいました。わたしは はしで ごはんを 食べます。',
    introVi: 'Hôm nay là sinh nhật của tôi. Tôi đã nhận được bó hoa đẹp từ người bạn Nhật. Tôi ăn cơm bằng đũa.',
    outroJp: '夜、母に 日本語で 手紙を 書きます。もう 父に 電話を かけました。みんな とても うれしかったです。',
    outroVi: 'Tối nay tôi sẽ viết thư cho mẹ bằng tiếng Nhật. Tôi đã gọi điện cho bố rồi. Mọi người đều rất vui.',
  },
  8: {
    titleJp: '富士山の まちと 日本の 生活',
    titleVi: 'Bài văn: Cảm nhận về thành phố yên bình ở Nhật',
    introJp: 'わたしの 町は とても 静かで、きれいな 町です。春は 桜が 咲きますから、ほんとうに にぎやかです。',
    introVi: 'Thị trấn của tôi là một nơi rất yên tĩnh và xinh đẹp. Mùa xuân hoa anh đào nở nên thực sự rất nhộn nhịp.',
    outroJp: '日本の 生活は すこし いそがしいですが、とても おもしろいです。駅の 近くの 料理は あまり 高くないです。',
    outroVi: 'Cuộc sống ở Nhật hơi bận rộn một chút nhưng rất thú vị. Món ăn gần ga cũng không đắt lắm.',
  },
  9: {
    titleJp: 'わたしの すきな こと',
    titleVi: 'Bài văn: Sở thích âm nhạc & học tiếng Nhật',
    introJp: 'わたしは 日本の 音楽と スポーツが 好きです。よく クラシック音楽を 聞きます。でも、漢字は まだ すこし むずかしいです。',
    introVi: 'Tôi thích âm nhạc Nhật Bản và thể thao. Tôi hay nghe nhạc cổ điển. Nhưng chữ Kanji vẫn còn hơi khó một chút.',
    outroJp: '毎日 練習しますから、だいたい 日本語が わかります。今晩は 時間がありますから、映画を 見ます。',
    outroVi: 'Vì luyện tập mỗi ngày nên tôi hiểu tiếng Nhật đại khái rồi. Tối nay vì có thời gian nên tôi sẽ xem phim.',
  },
  10: {
    titleJp: 'わたしの へやの なか',
    titleVi: 'Bài văn: Mô tả căn phòng nhỏ ấm cúng',
    introJp: 'わたしの 部屋は アパートの 2階に あります。部屋の 真ん中に 大きい テーブルが あります。テーブルの 上に パソコンと 写真が あります。',
    introVi: 'Phòng của tôi ở tầng 2 khu chung cư. Giữa phòng có một chiếc bàn lớn. Trên bàn có máy tính và bức ảnh.',
    outroJp: '椅子の 下に かわいい 白い 猫が います。外に コンビニや 郵便局などが ありますから、とても 便利です。',
    outroVi: 'Dưới chiếc ghế có một chú mèo trắng dễ thương. Bên ngoài có cửa hàng tiện lợi và bưu điện nên rất tiện lợi.',
  },
};

function buildPassageForLesson(lesson: CurriculumLessonSeed): LessonPassage {
  const curated = PASSAGE_META_BY_LESSON[lesson.order];
  const exSentences = lesson.grammar
    .flatMap((g) => g.examples.slice(0, 1))
    .slice(0, 4);

  if (curated) {
    const midJp = exSentences.map((e) => e.jp).join(' ');
    const midVi = exSentences.map((e) => e.vi).join(' ');
    return {
      titleJp: curated.titleJp,
      titleVi: curated.titleVi,
      topicTag: `Bài ${String(lesson.order).padStart(2, '0')} · ${lesson.level}`,
      paragraphs: [
        { jp: curated.introJp, vi: curated.introVi },
        ...(midJp
          ? [{ jp: midJp, vi: midVi }]
          : []),
        { jp: curated.outroJp, vi: curated.outroVi },
      ],
    };
  }

  const allExamples = lesson.grammar.flatMap((g) => g.examples).slice(0, 6);
  const para1 = allExamples.slice(0, 3);
  const para2 = allExamples.slice(3, 6);

  const cleanTitle = lesson.title.replace(/^Bài\s*\d+\s*:\s*/i, '');
  const openerJp =
    lesson.level === 'N5'
      ? `きょうは「${cleanTitle}」について お話しします。毎日の 生活や 仕事の なかで よく 使う 大切な 表現です。`
      : `今回は「${cleanTitle}」をテーマに、日本での 生活や 職場で 役立つ 表現を まとめて 聞いて みましょう。`;
  const openerVi =
    lesson.level === 'N5'
      ? `Hôm nay hãy cùng nghe bài văn chủ đề "${cleanTitle}". Đây là những mẫu câu quan trọng thường dùng hàng ngày.`
      : `Lần này hãy cùng luyện nghe bài văn trọn vẹn chủ đề "${cleanTitle}" rất hữu ích trong đời sống và công việc tại Nhật.`;

  const closingJp =
    lesson.order <= 25
      ? 'これからも 毎日 すこしずつ 声を 出して 練習しましょう。きっと 上手に なります。'
      : '自然な 表現を 何度も 聞いて 真似すれば、実際の 会話でも 自信を 持って 話せるように なります。';
  const closingVi =
    lesson.order <= 25
      ? 'Từ nay hãy cùng luyện đọc thành tiếng mỗi ngày một chút nhé. Chắc chắn bạn sẽ tiến bộ vượt bậc!'
      : 'Chỉ cần nghe và nhại lại nhiều lần những cách diễn đạt tự nhiên này, bạn sẽ tự tin giao tiếp ngoài đời thực.';

  const paragraphs: { jp: string; vi: string }[] = [
    { jp: openerJp, vi: openerVi },
  ];

  if (para1.length > 0) {
    paragraphs.push({
      jp: para1.map((e) => e.jp).join(' '),
      vi: para1.map((e) => e.vi).join(' '),
    });
  }
  if (para2.length > 0) {
    paragraphs.push({
      jp: para2.map((e) => e.jp).join(' '),
      vi: para2.map((e) => e.vi).join(' '),
    });
  }
  paragraphs.push({ jp: closingJp, vi: closingVi });

  return {
    titleJp: `第${lesson.order}課の 聴解エッセイ`,
    titleVi: `Bài văn nghe hiểu Bài ${String(lesson.order).padStart(2, '0')}: ${cleanTitle}`,
    topicTag: `Bài ${String(lesson.order).padStart(2, '0')} · ${lesson.level}`,
    paragraphs,
  };
}

function makeLine(
  speaker: string,
  gender: 'female' | 'male',
  jp: string,
  romaji: string,
  meaningVi: string,
): DialogueLineItem {
  return {
    speaker,
    gender,
    segments: [{ text: jp }],
    romaji,
    meaningVi,
  };
}

function detectGender(speaker: string): 'female' | 'male' {
  if (/Minh Anh|Sato|Karina|Maria|Mẹ|Nữ|Lan|Mai|Thảo|Lễ tân/i.test(speaker)) {
    return 'female';
  }
  return 'male';
}

export function buildExpandedDialogues(lesson: CurriculumLessonSeed): {
  primaryDialogue: DialogueLineItem[];
  scenes: DialogueScene[];
  passage: LessonPassage;
} {
  const baseLines: DialogueLineItem[] = (lesson.dialogue ?? []).map((line) => ({
    ...line,
    gender: line.gender ?? detectGender(line.speaker),
  }));

  const gList = lesson.grammar ?? [];
  const exAt = (gIdx: number, eIdx: number) =>
    gList[gIdx]?.examples?.[eIdx] ?? gList[0]?.examples?.[0];

  const ex0 = exAt(0, 0);
  const ex1 = exAt(1, 0);
  const ex2 = exAt(2, 0);
  const ex3 = exAt(3, 0);
  const ex4 = exAt(4, 0);
  const exAlt = exAt(0, 1) ?? exAt(1, 1);

  // Scene 1: Expanded primary dialogue (original lines + rich natural continuation)
  const scene1Lines: DialogueLineItem[] = [
    ...baseLines,
    ...(ex2
      ? [
          makeLine(
            'Minh Anh',
            'female',
            ex2.jp,
            '',
            ex2.vi,
          ),
        ]
      : []),
    ...(ex3
      ? [
          makeLine(
            'Tanaka',
            'male',
            `なるほど。${ex3.jp}`,
            '',
            `Ra vậy. ${ex3.vi}`,
          ),
        ]
      : []),
    makeLine(
      'Minh Anh',
      'female',
      '分かりました。ありがとうございます！',
      'Wakarimashita. Arigatou gozaimasu!',
      'Tôi hiểu rồi ạ. Xin cảm ơn rất nhiều!',
    ),
    makeLine(
      'Tanaka',
      'male',
      'どういたしまして。また いつでも 聞いて くださいね。',
      'Dou itashimashite. Mata itsudemo kiite kudasai ne.',
      'Không có chi. Lúc nào cứ hỏi tôi nữa nhé!',
    ),
  ];

  // Scene 2: Workplace / School Conversation applying Grammar #1, #2, #4
  const scene2Lines: DialogueLineItem[] = [
    makeLine(
      'Sato',
      'female',
      'おはようございます。きょうも いい 天気ですね。',
      'Ohayou gozaimasu. Kyou mo ii tenki desu ne.',
      'Chào buổi sáng. Hôm nay thời tiết cũng đẹp quá nhỉ.',
    ),
    makeLine(
      'Miller',
      'male',
      ex0 ? `ええ、そうですね。ところで、${ex0.jp}` : 'ええ、そうですね。よろしくお願いします。',
      '',
      ex0 ? `Vâng, đúng thế. Nhân tiện thì, ${ex0.vi}` : 'Vâng, đúng thế ạ.',
    ),
    makeLine(
      'Sato',
      'female',
      ex1 ? `そうなんですか。わたしも ${ex1.jp}` : 'そうなんですか。すごいですね。',
      '',
      ex1 ? `Ồ vậy à. Tôi cũng ${ex1.vi.toLowerCase()}` : 'Ồ vậy à, tuyệt quá!',
    ),
    ...(ex4
      ? [
          makeLine(
            'Miller',
            'male',
            ex4.jp,
            '',
            ex4.vi,
          ),
        ]
      : []),
    makeLine(
      'Sato',
      'female',
      'それは いいですね。あとで いっしょに 確認しましょう。',
      'Sore wa ii desu ne. Ato de issho ni kakunin shimashou.',
      'Hay quá nhỉ. Lát nữa chúng ta cùng kiểm tra lại nhé.',
    ),
  ];

  // Scene 3: Daily Life / Friendly Practice applying remaining vocabulary & grammar
  const v0 = lesson.vocabulary?.[0];
  const v1 = lesson.vocabulary?.[1];
  const scene3Lines: DialogueLineItem[] = [
    makeLine(
      'Karina',
      'female',
      'すみません、ちょっと いいですか。',
      'Sumimasen, chotto ii desu ka.',
      'Xin lỗi, cho mình hỏi chút được không?',
    ),
    makeLine(
      'Yamada',
      'male',
      'はい、なんですか。どうぞ。',
      'Hai, nan desu ka. Douzo.',
      'Vâng, chuyện gì vậy? Mời bạn nói.',
    ),
    makeLine(
      'Karina',
      'female',
      v0?.exampleJp || (exAlt ? exAlt.jp : `${gList[0]?.examples?.[0]?.jp ?? '日本語を 勉強します。'}`),
      '',
      v0?.exampleVi || (exAlt ? exAlt.vi : 'Tôi học tiếng Nhật.'),
    ),
    makeLine(
      'Yamada',
      'male',
      v1?.exampleJp || (ex2 ? ex2.jp : 'とても 便利ですよ。'),
      '',
      v1?.exampleVi || (ex2 ? ex2.vi : 'Rất tiện lợi đấy.'),
    ),
    makeLine(
      'Karina',
      'female',
      'ほんとうに 助かりました。きょうは ありがとう！',
      'Hontou ni tasukarimashita. Kyou wa arigatou!',
      'Thật sự giúp ích cho mình rất nhiều. Cảm ơn hôm nay nhé!',
    ),
  ];

  const scenes: DialogueScene[] = [
    {
      id: `l${lesson.order}-scene1`,
      title: 'Cảnh 1: Hội thoại chính trong bài',
      context: `Luyện nghe & nhại lại hội thoại trọng tâm Bài ${String(lesson.order).padStart(2, '0')}`,
      lines: scene1Lines,
    },
    {
      id: `l${lesson.order}-scene2`,
      title: 'Cảnh 2: Giao tiếp trường học & công sở',
      context: 'Ứng dụng trực tiếp các mẫu ngữ pháp quan trọng trong tình huống thực tế',
      lines: scene2Lines,
    },
    {
      id: `l${lesson.order}-scene3`,
      title: 'Cảnh 3: Đời sống hàng ngày cùng bạn bè',
      context: 'Thực hành từ vựng mới và phản xạ tự nhiên với người bản xứ',
      lines: scene3Lines,
    },
  ];

  return {
    primaryDialogue: scene1Lines,
    scenes,
    passage: buildPassageForLesson(lesson),
  };
}

