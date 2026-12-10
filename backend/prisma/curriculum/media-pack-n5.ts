import type { NaturalLessonMedia } from './media-pack-types';

export const NATURAL_MEDIA_N5: Record<number, NaturalLessonMedia> = {
  // ======================== BÀI 01 ========================
  1: {
    scenes: [
      {
        title: 'Cảnh 1: Làm quen ngày đầu nhập học',
        context: 'Minh Anh mới vào lớp tiếng Nhật và làm quen với bạn Tanaka ngồi bên cạnh',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はじめまして。わたしは ミンです。ベトナムじんです。',
            romaji: 'Hajimemashite. Watashi wa Min desu. Betonamujin desu.',
            vi: 'Rất vui được làm quen. Mình là Minh, người Việt Nam.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'はじめまして。たなかです。こちらこそ よろしく。',
            romaji: 'Hajimemashite. Tanaka desu. Kochira koso yoroshiku.',
            vi: 'Rất vui được gặp bạn. Mình là Tanaka. Rất mong được giúp đỡ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'たなかさんも さくらだいがくの がくせいですか。',
            romaji: 'Tanaka-san mo Sakura daigaku no gakusei desu ka.',
            vi: 'Tanaka cũng là sinh viên trường đại học Sakura à?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'いいえ、がくせいじゃ ありません。IMCの エンジニアです。',
            romaji: 'Iie, gakusei ja arimasen. IMC no enjinia desu.',
            vi: 'Không, mình không phải sinh viên. Mình là kỹ sư của công ty IMC.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ああ、そうなんですか！ すごいですね。',
            romaji: 'Aa, sou nan desu ka! Sugoi desu ne.',
            vi: 'Ồ, vậy à! Tuyệt quá nhỉ.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thăm đồng nghiệp mới tại văn phòng',
        context: 'Chị Sato giới thiệu một người thầy giáo cho anh Miller tại hành lang công ty',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'すみません、さとうさん。あのかたは どなたですか。',
            romaji: 'Sumimasen, Satou-san. Ano kata wa donata desu ka.',
            vi: 'Xin lỗi chị Sato. Vị kia là ai thế ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'あ、やまだせんせいですよ。にほんごの きょうしです。',
            romaji: 'A, Yamada-sensei desu yo. Nihongo no kyoushi desu.',
            vi: 'À, đó là thầy Yamada đấy. Thầy là giáo viên tiếng Nhật.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'やまだせんせいですか。おいくつですか。',
            romaji: 'Yamada-sensei desu ka. Oikutsu desu ka.',
            vi: 'Thầy Yamada ạ? Thầy bao nhiêu tuổi rồi ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'さんじゅうごさいです。とても やさしい せんせいですよ。',
            romaji: 'Sanjuugosai desu. Totemo yasashii sensei desu yo.',
            vi: 'Thầy 35 tuổi rồi. Thầy rất hiền đấy.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'そうですか。ありがとうございます。',
            romaji: 'Sou desu ka. Arigatou gozaimasu.',
            vi: 'Ra vậy ạ. Cảm ơn chị nhiều.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの じこしょうかい',
      titleVi: 'Bài văn: Giới thiệu bản thân & đồng nghiệp mới',
      paragraphs: [
        {
          jp: 'はじめまして。わたしは ミンです。ベトナムじんです。ことし 24さいです。',
          vi: 'Rất vui được làm quen. Tôi là Minh. Tôi là người Việt Nam. Năm nay tôi 24 tuổi.',
        },
        {
          jp: 'わたしは だいがくの がくせいじゃ ありません。IMCの エンジニアです。ミラーさんも IMCの エンジニアです。',
          vi: 'Tôi không phải sinh viên đại học. Tôi là kỹ sư của công ty IMC. Anh Miller cũng là kỹ sư công ty IMC.',
        },
        {
          jp: 'あのかたは たなかさんです。たなかさんも IMCの しゃいんです。これから どうぞ よろしく おねがいします。',
          vi: 'Vị kia là anh Tanaka. Anh Tanaka cũng là nhân viên công ty IMC. Từ nay xin hãy giúp đỡ tôi nhiều hơn.',
        },
      ],
    },
  },

  // ======================== BÀI 02 ========================
  2: {
    scenes: [
      {
        title: 'Cảnh 1: Nhận nhầm đồ trên bàn học',
        context: 'Lan và Kenji dọn dẹp bàn học và tìm lại đồ đạc để quên',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'あ、けんじさん、ちょっと すみません。',
            romaji: 'A, Kenji-san, chotto sumimasen.',
            vi: 'À, Kenji ơi, cho mình hỏi chút.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'はい、なんですか。',
            romaji: 'Hai, nan desu ka.',
            vi: 'Ừ, chuyện gì vậy?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'それは わたしの ボールペンですか、シャープペンシルですか。',
            romaji: 'Sore wa watashi no boorupen desu ka, shaapupenshiru desu ka.',
            vi: 'Cái trên tay bạn là bút bi hay bút chì bấm của mình vậy?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ああ、これは シャープペンシルですよ。ランさんのですか。',
            romaji: 'Aa, kore wa shaapupenshiru desu yo. Ran-san no desu ka.',
            vi: 'À, đây là bút chì bấm. Của Lan à?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'いいえ、ちがいます。わたしのは ノートと かぎです。',
            romaji: 'Iie, chigaimasu. Watashi no wa nooto to kagi desu.',
            vi: 'Không, không phải. Đồ của mình là quyển vở với chìa khóa cơ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'そうですか。じゃあ、その かぎは ランさんのですね。どうぞ。',
            romaji: 'Sou desu ka. Jaa, sono kagi wa Ran-san no desu ne. Douzo.',
            vi: 'Ồ vậy à. Vậy chiếc chìa khóa kia là của Lan đúng rồi. Của bạn đây.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi về quyển sách & quà lưu niệm',
        context: 'Minh Anh hỏi thầy Tanaka về quyển sách trên bàn giáo viên',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'せんせい、その ざっしは なんの ほんですか。',
            romaji: 'Sensei, sono zasshi wa nan no hon desu ka.',
            vi: 'Thầy ơi, quyển tạp chí đó là sách về chủ đề gì thế ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'これですか。カメラの ざっしですよ。',
            romaji: 'Kore desu ka. Kamera no zasshi desu yo.',
            vi: 'Quyển này hả? Là tạp chí về máy ảnh đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'へえ、おもしろそうですね。あれも せんせいの ほんですか。',
            romaji: 'Hee, omoshirosou desu ne. Are mo sensei no hon desu ka.',
            vi: 'Ồ, trông thú vị quá nhỉ. Quyển đằng kia cũng là sách của thầy ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'いいえ、そうじゃ ありません。あれは さとうさんの えいごの じしょです。',
            romaji: 'Iie, sou ja arimasen. Are wa Satou-san no eigo no jisho desu.',
            vi: 'Không, không phải đâu. Quyển đằng kia là từ điển tiếng Anh của cô Sato đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、そうなんですか。ありがとうございました。',
            romaji: 'A, sou nan desu ka. Arigatou gozaimashita.',
            vi: 'À, hóa ra là vậy ạ. Em cảm ơn thầy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'あたらしい つくえの うえ',
      titleVi: 'Bài văn: Góc bàn học nhỏ của tôi',
      paragraphs: [
        {
          jp: 'これは わたしの つくえです。その くろい かばんも わたしのです。',
          vi: 'Đây là chiếc bàn của tôi. Chiếc cặp màu đen kia cũng là của tôi.',
        },
        {
          jp: 'これは にほんごの じしょです。それも わたしのです。この ノートは ランさんの ノートです。',
          vi: 'Đây là từ điển tiếng Nhật. Quyển đó cũng là của tôi. Còn quyển vở này là vở của bạn Lan.',
        },
        {
          jp: 'あのかさは さとうさんのです。この ざっしは カメラの ほんです。とても いい ほんです。',
          vi: 'Chiếc ô đằng kia là của chị Sato. Quyển tạp chí này là sách về máy ảnh. Đó là một quyển sách rất hay.',
        },
      ],
    },
  },

  // ======================== BÀI 03 ========================
  3: {
    scenes: [
      {
        title: 'Cảnh 1: Hỏi đường trong tòa nhà bách hóa',
        context: 'Minh Anh tìm quầy bán giày và nhà vệ sinh trong trung tâm thương mại',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'すみません、おてあらいは どちらですか。',
            romaji: 'Sumimasen, otearai wa dochira desu ka.',
            vi: 'Xin lỗi, cho tôi hỏi nhà vệ sinh ở phía nào vậy ạ?',
          },
          {
            speaker: 'Nhân viên',
            gender: 'male',
            jp: 'あ、おてあらいですね。あちらです。エレベーターの そばです。',
            romaji: 'A, otearai desu ne. Achira desu. Erebeetaa no soba desu.',
            vi: 'À, nhà vệ sinh ạ. Ở phía đằng kia, ngay cạnh thang máy ạ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとうございます。くつうりばは さんがいですか。',
            romaji: 'Arigatou gozaimasu. Kutsu-uriba wa sangai desu ka.',
            vi: 'Cảm ơn anh. Quầy bán giày ở tầng 3 phải không ạ?',
          },
          {
            speaker: 'Nhân viên',
            gender: 'male',
            jp: 'いいえ、ちか いっかいです。',
            romaji: 'Iie, chika ikkai desu.',
            vi: 'Không ạ, ở tầng hầm 1 cơ ạ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ちか いっかいですね。わかりました！',
            romaji: 'Chika ikkai desu ne. Wakarimashita!',
            vi: 'Tầng hầm 1 ạ. Tôi hiểu rồi!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Xem giá và xuất xứ ở quầy rượu & cà vạt',
        context: 'Kenji hỏi giá chiếc cà vạt và chai rượu vang ở quầy hàng',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'すみません。この ネクタイは どこのですか。',
            romaji: 'Sumimasen. Kono nekutai wa doko no desu ka.',
            vi: 'Xin lỗi. Chiếc cà vạt này là hàng của nước nào thế ạ?',
          },
          {
            speaker: 'Nhân viên',
            gender: 'female',
            jp: 'それは イタリアのです。とても にんきですよ。',
            romaji: 'Sore wa Itaria no desu. Totemo ninki desu yo.',
            vi: 'Chiếc đó là hàng Ý ạ. Đang rất được ưa chuộng đấy ạ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'きれいですね。いくらですか。',
            romaji: 'Kirei desu ne. Ikura desu ka.',
            vi: 'Đẹp quá nhỉ. Giá bao nhiêu vậy ạ?',
          },
          {
            speaker: 'Nhân viên',
            gender: 'female',
            jp: 'さんぜん はっぴゃくえんです。',
            romaji: 'Sanzen happyakuen desu.',
            vi: '3.800 yên ạ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'そうですか。ちょっと みますね。ありがとう。',
            romaji: 'Sou desu ka. Chotto mimasu ne. Arigatou.',
            vi: 'Ồ vậy à. Để tôi xem thêm một chút nhé. Cảm ơn chị.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'IMCの かいしゃと デパート',
      titleVi: 'Bài văn: Giới thiệu văn phòng công ty IMC',
      paragraphs: [
        {
          jp: 'ここは わたしの かいしゃの うけつけです。ロビーは いっかいです。',
          vi: 'Đây là quầy lễ tân công ty tôi. Sảnh chính nằm ở tầng 1.',
        },
        {
          jp: 'しょくどうは ちか いっかいです。かいぎしつは さんがいです。わたしの じむしょは ごかいです。',
          vi: 'Nhà ăn ở tầng hầm 1. Phòng họp ở tầng 3. Văn phòng làm việc của tôi ở tầng 5.',
        },
        {
          jp: 'きょうは しごとです。この へやのとけいは にほんのです。ごせんえんです。',
          vi: 'Hôm nay là ngày làm việc. Chiếc đồng hồ trong phòng này là hàng Nhật. Giá 5.000 yên.',
        },
      ],
    },
  },

  // ======================== BÀI 04 ========================
  4: {
    scenes: [
      {
        title: 'Cảnh 1: Hỏi giờ làm việc & thói quen buổi sáng',
        context: 'Hai bạn đồng nghiệp trò chuyện vào giờ nghỉ giải lao sáng',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさん、きょうは ちょっと ねむそうですね。',
            romaji: 'Min-san, kyou wa chotto nemusou desu ne.',
            vi: 'Minh ơi, hôm nay trông bạn hơi buồn ngủ nhỉ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ええ、きのう 12じまで にほんごを べんきょうしました。',
            romaji: 'Ee, kinou juuniji made nihongo o benkyou shimashita.',
            vi: 'Ừ, hôm qua mình học tiếng Nhật tới tận 12 giờ đêm.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'それは たいへんですね！ まいあさ なんじに おきますか。',
            romaji: 'Sore wa taihen desu ne! Maiasa nanji ni okimasu ka.',
            vi: 'Vất vả quá nhỉ! Thế mỗi sáng bạn thức dậy lúc mấy giờ?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'いつも 6じはんに おきます。でも、にちようびは やすみですから、9じに おきます。',
            romaji: 'Itsumo rokujihan ni okimasu. Demo, nichiyoubi wa yasumi desu kara, kuji ni okimasu.',
            vi: 'Mình thường dậy lúc 6 giờ rưỡi. Nhưng Chủ nhật được nghỉ nên 9 giờ mới dậy.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'なるほど。いま なんじですか。',
            romaji: 'Naruhodo. Ima nanji desu ka.',
            vi: 'Ra vậy. Mà bây giờ mấy giờ rồi nhỉ?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '10じ15ふんです。あとで いっしょに コーヒーを のみませんか。',
            romaji: 'Juuji juugofun desu. Ato de issho ni koohii o nomimasen ka.',
            vi: '10 giờ 15 phút rồi. Lát nữa uống cà phê nhé?',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi giờ mở cửa bưu điện & ngân hàng',
        context: 'Anh Miller hỏi chị Sato giờ mở cửa ngân hàng gần công ty',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'すみません、さとうさん。ちかくの ぎんこうは なんじから なんじまでですか。',
            romaji: 'Sumimasen, Satou-san. Chikaku no ginkou wa nanji kara nanji made desu ka.',
            vi: 'Xin lỗi chị Sato, ngân hàng gần đây mở cửa từ mấy giờ đến mấy giờ ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ごぜん 9じから ごご 3じまでですよ。ひるやすみは ありません。',
            romaji: 'Gozen kuji kara gogo sanji made desu yo. Hiruyasumi wa arimasen.',
            vi: 'Từ 9 giờ sáng đến 3 giờ chiều đấy anh. Không nghỉ trưa đâu.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'どようびも あいていますか。',
            romaji: 'Doyoubi mo aite imasu ka.',
            vi: 'Thứ Bảy có mở cửa không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'いいえ、ぎんこうの やすみは どようびと にちようびです。',
            romaji: 'Iie, ginkou no yasumi wa doyoubi to nichiyoubi desu.',
            vi: 'Không ạ, ngày nghỉ của ngân hàng là thứ Bảy và Chủ Nhật.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'じゃあ、きょうの ごご 2じに いきます。たすかりました！',
            romaji: 'Jaa, kyou no gogo niji ni ikimasu. Tasukarimashita!',
            vi: 'Vậy 2 giờ chiều nay tôi sẽ qua luôn. May quá, cảm ơn chị!',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの まいにちの せいかつ',
      titleVi: 'Bài văn: Thời gian biểu một ngày của tôi',
      paragraphs: [
        {
          jp: 'わたしは まいあさ 6じに おきます。あさ コーヒーを のみます。それから かいしゃへ いきます。',
          vi: 'Mỗi sáng tôi dậy lúc 6 giờ. Buổi sáng tôi uống cà phê rồi đi làm.',
        },
        {
          jp: 'かいしゃは ごぜん 9じから ごご 5じまでです。ひるやすみは 12じから 1じまでです。',
          vi: 'Công ty làm việc từ 9 giờ sáng đến 5 giờ chiều. Giờ nghỉ trưa từ 12 giờ đến 1 giờ.',
        },
        {
          jp: 'きのうは 夜 8じまで はたらきました。とても つかれましたが、11じに ねました。',
          vi: 'Hôm qua tôi đã làm việc tới 8 giờ tối. Hơi mệt chút nhưng 11 giờ tôi đã đi ngủ.',
        },
      ],
    },
  },

  // ======================== BÀI 05 ========================
  5: {
    scenes: [
      {
        title: 'Cảnh 1: Lên kế hoạch đi chơi cuối tuần ở Kyoto',
        context: 'Tanaka rủ Minh Anh chia sẻ kế hoạch chuyến đi Kyoto',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'あした どようびですね。どこか いきますか。',
            romaji: 'Ashita doyoubi desu ne. Doko ka ikimasu ka.',
            vi: 'Mai là thứ Bảy rồi nhỉ. Bạn có đi đâu chơi không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、ともだちと きょうとへ いきます。',
            romaji: 'Hai, tomodachi to Kyouto e ikimasu.',
            vi: 'Có chứ, mình đi Kyoto cùng bạn.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'わあ、いいですね！ なんで いきますか。でんしゃですか。',
            romaji: 'Waa, ii desu ne! Nan de ikimasu ka. Densha desu ka.',
            vi: 'Oa, thích quá! Bạn đi bằng phương tiện gì? Tàu điện à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'いいえ、しんかんせんで いきます。あさ 7じの しんかんせんです。',
            romaji: 'Iie, shinkansen de ikimasu. Asa shichiji no shinkansen desu.',
            vi: 'Không, mình đi tàu siêu tốc Shinkansen chuyến 7 giờ sáng.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'はやいですね。たのしんで きてくださいね！',
            romaji: 'Hayai desu ne. Tanoshinde kite kudasai ne!',
            vi: 'Nhanh thật đấy. Chúc bạn đi chơi vui vẻ nhé!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thăm ngày đến Nhật & đường đi làm',
        context: 'Chị Sato trò chuyện cùng anh Miller về ngày sang Nhật và cách đi làm',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさんは いつ にほんへ きましたか。',
            romaji: 'Miraa-san wa itsu Nihon e kimashita ka.',
            vi: 'Anh Miller sang Nhật khi nào vậy ạ?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'きょねんの くがつに きました。ひとりで きましたよ。',
            romaji: 'Kyonen no kugatsu ni kimashita. Hitori de kimashita yo.',
            vi: 'Tôi đến vào tháng 9 năm ngoái. Tôi sang một mình đấy.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうなんですか。まいにち ちかてつで かいしゃへ きますか。',
            romaji: 'Sou nan desu ka. Mainichi chikatetsu de kaisha e kimasu ka.',
            vi: 'Ồ thế à. Mỗi ngày anh đi làm bằng tàu điện ngầm phải không?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ええ。いえから えきまでは じてんしゃで きます。たまに あるいて かえりますよ。',
            romaji: 'Ee. Ie kara eki made wa jitensha de kimasu. Tamani aruite kaerimasu yo.',
            vi: 'Vâng. Từ nhà ra ga thì tôi đạp xe, thỉnh thoảng trời mát tôi đi bộ về.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'けんこうに いいですね！',
            romaji: 'Kenkou ni ii desu ne!',
            vi: 'Tốt cho sức khỏe quá nhỉ!',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'きょうとへの りょこう',
      titleVi: 'Bài văn: Chuyến du lịch Kyoto tuần trước',
      paragraphs: [
        {
          jp: 'せんしゅうの にちようび、わたしは ともだちの ランさんと きょうとへ いきました。',
          vi: 'Chủ Nhật tuần trước, tôi đã đi Kyoto cùng người bạn tên Lan.',
        },
        {
          jp: 'とうきょうえきから しんかんせんで いきました。えきから あるいて おてらへ いきました。とても きれいでした。',
          vi: 'Chúng tôi đi tàu Shinkansen từ ga Tokyo. Sau đó từ ga đi bộ tới ngôi chùa cổ. Ngôi chùa rất đẹp.',
        },
        {
          jp: 'よる 8じごろ うちへ かえりました。らいげつは かぞくと おおさかへ いきます。',
          vi: 'Khoảng 8 giờ tối chúng tôi về nhà. Tháng sau tôi sẽ cùng gia đình đi Osaka.',
        },
      ],
    },
  },

  // ======================== BÀI 06 ========================
  6: {
    scenes: [
      {
        title: 'Cảnh 1: Rủ bạn ăn trưa cùng nhau',
        context: 'Giờ nghỉ trưa ở công ty, Kenji rủ Minh Anh ra quán gần ga',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'もう 12じですね。おなかが すきましたね。',
            romaji: 'Mou juuniji desu ne. Onaka ga sukimashita ne.',
            vi: '12 giờ rồi nhỉ. Đói bụng quá rồi.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、ほんとうですね。けんじさんは もう ひるごはんを たべましたか。',
            romaji: 'Hai, hontou desu ne. Kenji-san wa mou hirugohan o tabemashita ka.',
            vi: 'Vâng, đúng thật. Kenji đã ăn trưa chưa?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'まだです。いっしょに えきの まえの レストランで たべませんか。',
            romaji: 'Mada desu. Issho ni eki no mae no resutoran de tabemasen ka.',
            vi: 'Mình chưa ăn. Cùng đi ăn ở nhà hàng trước ga không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ええ、いいですね！ にくや やさいを たべましょう。',
            romaji: 'Ee, ii desu ne! Niku ya yasai o tabemashou.',
            vi: 'Ừ, hay quá! Mình cùng ăn thịt và rau đi.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いきましょう。あ、そのあと コーヒーも のみませんか。',
            romaji: 'Ikimashou. A, sono ato koohii mo nomimasen ka.',
            vi: 'Đi thôi. À, ăn xong uống thêm ly cà phê không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、ぜひ！',
            romaji: 'Hai, zehi!',
            vi: 'Ừ, nhất định rồi!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hẹn đi xem phim nhưng từ chối khéo',
        context: 'Lan rủ Karina cuối tuần đi chơi sau giờ học',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'かりなさん、こんしゅうの どようび なにを しますか。',
            romaji: 'Karina-san, konshuu no doyoubi nani o shimasu ka.',
            vi: 'Karina ơi, thứ Bảy tuần này bạn làm gì vậy?',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'あさ スーパーで やさいと くだものを かいます。ごごは ひまですよ。',
            romaji: 'Asa suupaa de yasai to kudamono o kaimasu. Gogo wa hima desu yo.',
            vi: 'Sáng mình đi siêu thị mua rau với hoa quả. Buổi chiều mình rảnh đấy.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'じゃあ、ごご いっしょに えいがを みませんか。',
            romaji: 'Jaa, gogo issho ni eiga o mimasen ka.',
            vi: 'Vậy buổi chiều cùng đi xem phim với mình không?',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'えっ、いいですね！ でも きょうの よるは しゅくだいを しますから、ちょっと…',
            romaji: 'E, ii desu ne! Demo kyou no yoru wa shukudai o shimasu kara, chotto...',
            vi: 'Ồ hay quá! Cơ mà tối nay mình làm bài tập về nhà nên không đi tối được...',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'だいじょうぶですよ。じゃあ、どようびの ごご 2じに えきで あいましょう！',
            romaji: 'Daijoubu desu yo. Jaa, doyoubi no gogo niji ni eki de aimashou!',
            vi: 'Không sao đâu. Vậy hẹn gặp ở ga lúc 2 giờ chiều thứ Bảy nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'しゅうまつの たのしい よてい',
      titleVi: 'Bài văn: Ngày cuối tuần thư giãn của tôi',
      paragraphs: [
        {
          jp: 'けさ わたしは あさごはんに パンと たまごを たべました。それから つめたい ぎゅうにゅうを のみました。',
          vi: 'Sáng nay tôi đã ăn sáng với bánh mì và trứng. Sau đó tôi uống sữa bò mát lạnh.',
        },
        {
          jp: 'きのうは としょかんで ほんを よみました。それから えきの ちかくの きっさてんで コーヒーを のみました。',
          vi: 'Hôm qua tôi đọc sách ở thư viện. Sau đó tôi ghé quán cà phê gần ga uống cà phê.',
        },
        {
          jp: 'あしたは こうえんで ともだちと テニスを します。よるは いっしょに ビールを のみましょう。',
          vi: 'Ngày mai tôi sẽ chơi tennis ở công viên cùng bạn. Tối thì tụi mình cùng uống bia thư giãn nhé.',
        },
      ],
    },
  },

  // ======================== BÀI 07 ========================
  7: {
    scenes: [
      {
        title: 'Cảnh 1: Tặng quà sinh nhật & trò chuyện về bữa ăn',
        context: 'Lan khen đồng hồ mới của Minh Anh và hỏi thăm bữa trưa',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'あ、ミンさん、その とけい すてきですね！ あたらしいですか。',
            romaji: 'A, Min-san, sono tokei suteki desu ne! Atarashii desu ka.',
            vi: 'Ồ Minh ơi, cái đồng hồ đó đẹp quá! Mới mua à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとうございます。たんじょうびに ははに もらいました。',
            romaji: 'Arigatou gozaimasu. Tanjoubi ni haha ni moraimashita.',
            vi: 'Cảm ơn cậu. Mình được mẹ tặng nhân dịp sinh nhật đấy.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'やさしい おかあさんですね。あ、もう ひるごはんを たべましたか。',
            romaji: 'Yasashii okaasan desu ne. A, mou hirugohan o tabemashita ka.',
            vi: 'Mẹ cậu tâm lý thật đấy. À, cậu ăn trưa chưa?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'いいえ、まだです。これから たべます。ランさんは？',
            romaji: 'Iie, mada desu. Kore kara tabemasu. Ran-san wa?',
            vi: 'Chưa, lát nữa mới ăn. Còn Lan?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'わたしは もう パンを たべましたよ。あとで レポートを パソコンで かきます。',
            romaji: 'Watashi wa mou pan o tabemashita yo. Ato de repooto o pasokon de kakimasu.',
            vi: 'Mình ăn bánh mì rồi. Lát nữa mình viết báo cáo trên máy tính.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Mượn đồ văn phòng & hỏi từ vựng tiếng Nhật',
        context: 'Anh Miller mượn đồ dùng văn phòng của chị Sato và hỏi cách nói tiếng Nhật',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'すみません、さとうさん。ちょっと ホッチキスを かしてくださいませんか。',
            romaji: 'Sumimasen, Satou-san. Chotto hocchikisu o kashite kudasaimasen ka.',
            vi: 'Xin lỗi chị Sato, cho tôi mượn cái dập ghim một chút được không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'はい、どうぞ。セロテープも いりますか。',
            romaji: 'Hai, douzo. Seroteepu mo irimasu ka.',
            vi: 'Vâng, của anh đây. Anh có cần cả băng dính không?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'いえ、ホッチキスだけで いいです。あ、「thank you」は にほんごで なんですか。',
            romaji: 'Ie, hocchikisu dake de ii desu. A, "thank you" wa nihongo de nan desu ka.',
            vi: 'Không, chỉ cái dập ghim là đủ rồi ạ. À, "thank you" trong tiếng Nhật nói thế nào chị nhỉ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '「ありがとう」ですよ。ていねいに いうと「ありがとうございます」です。',
            romaji: '"Arigatou" desu yo. Teinei ni iu to "arigatou gozaimasu" desu.',
            vi: 'Là "Arigatou" đấy ạ. Nói lịch sự hơn nữa là "Arigatou gozaimasu".',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ありがとうございます！ にほんごは さとうさんに ならいました。',
            romaji: 'Arigatou gozaimasu! Nihongo wa Satou-san ni naraimashita.',
            vi: 'Em cảm ơn chị! Tiếng Nhật em cũng học từ chị Sato nhiều đấy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'たんじょうびの プレゼント',
      titleVi: 'Bài văn: Quà sinh nhật & thói quen dùng đũa',
      paragraphs: [
        {
          jp: 'きょうは わたしの たんじょうびです。にほんの ともだちに きれいな シャツと はなを もらいました。',
          vi: 'Hôm nay là sinh nhật của tôi. Tôi đã nhận được chiếc áo sơ mi và bó hoa rất đẹp từ bạn Nhật.',
        },
        {
          jp: 'わたしは もう はしで にほんりょうりを たべます。スープは スプーンで のみますが、ケーキは フォークで たべます。',
          vi: 'Tôi đã ăn đồ Nhật bằng đũa rồi. Súp thì húp bằng thìa, còn bánh ngọt thì ăn bằng dĩa.',
        },
        {
          jp: 'よるは ケータイで ははに でんわを かけました。ちちにも メールを おくりました。とても うれしかったです。',
          vi: 'Buổi tối tôi gọi điện về cho mẹ bằng di động và gửi email cho bố nữa. Thực sự rất vui.',
        },
      ],
    },
  },

  // ======================== BÀI 08 ========================
  8: {
    scenes: [
      {
        title: 'Cảnh 1: Cảm nhận về quê hương & cuộc sống tại Nhật',
        context: 'Kenji hỏi thăm Minh Anh về Hà Nội và cảm nhận khi sống ở Nhật',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさんの くにの ハノイは どんな まちですか。',
            romaji: 'Min-san no kuni no Hanoi wa donna machi desu ka.',
            vi: 'Hà Nội quê bạn là thành phố như thế nào vậy Minh?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'とても にぎやかで、きれいな まちですよ。たべものも おいしいです。',
            romaji: 'Totemo nigiyaka de, kirei na machi desu yo. Tabemono mo oishii desu.',
            vi: 'Là một thành phố rất nhộn nhịp và xinh đẹp đấy. Đồ ăn cũng ngon nữa.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いいですね！ にほんの せいかつは どうですか。もう なれましたか。',
            romaji: 'Ii desu ne! Nihon no seikatsu wa dou desu ka. Mou naremashita ka.',
            vi: 'Tuyệt quá nhỉ! Cuộc sống ở Nhật thế nào? Bạn quen chưa?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、とても たのしいです。でも、にほんの たべものは すこし たかいですね。',
            romaji: 'Hai, totemo tanoshii desu. Demo, Nihon no tabemono wa sugoshi takai desu ne.',
            vi: 'Ừ, rất vui. Nhưng đồ ăn ở Nhật hơi đắt một chút nhỉ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'そうですね。えきの まえの スーパーは あまり たかくないですよ。',
            romaji: 'Sou desu ne. Eki no mae no suupaa wa amari takakunai desu yo.',
            vi: 'Đúng thế đấy. Siêu thị trước ga thì giá không đắt lắm đâu.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Nhận xét về thầy giáo & bài kiểm tra',
        context: 'Hai bạn sinh viên trao đổi sau giờ kiểm tra tiếng Nhật',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'おつかれさまでした！ きょうの テストは どうでしたか。',
            romaji: 'Otsukaresama deshita! Kyou no tesuto wa dou deshita ka.',
            vi: 'Vất vả rồi! Bài kiểm tra hôm nay thấy sao anh Miller?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ひらがなは かんたんでしたが、かんじは すこし むずかしかったです。',
            romaji: 'Hiragana wa kantan deshita ga, kanji wa sugoshi muzukashikatta desu.',
            vi: 'Hiragana thì dễ nhưng Kanji hơi khó một chút.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうですか。やまだせんせいは どんな ひとですか。',
            romaji: 'Sou desu ka. Yamada-sensei wa donna hito desu ka.',
            vi: 'Thế ạ. Thầy Yamada là người như thế nào vậy?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'とても しんせつな せんせいですよ。ハンサムですが、ちょっと きびしいです。',
            romaji: 'Totemo shinsetsu na sensei desu yo. Hansamu desu ga, chotto kibishii desu.',
            vi: 'Thầy rất tốt bụng đấy. Đẹp trai nhưng hơi nghiêm một chút.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'あはは、たしかに そうですね！',
            romaji: 'Ahaha, tashika ni sou desu ne!',
            vi: 'Haha, công nhận đúng thật!',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'ふじさんの まちと にほんの せいかつ',
      titleVi: 'Bài văn: Thị trấn dưới chân núi Phú Sĩ',
      paragraphs: [
        {
          jp: 'わたしの まちは とても しずかで、きれいな ところです。はるは さくらが きれいです。',
          vi: 'Thị trấn của tôi là một nơi rất yên tĩnh và xinh đẹp. Vào mùa xuân hoa anh đào rất rực rỡ.',
        },
        {
          jp: 'にほんの せいかつは いそがしいですが、とても おもしろいです。まちの ひとは みんな しんせつです。',
          vi: 'Cuộc sống ở Nhật tuy bận rộn nhưng rất thú vị. Mọi người trong thị trấn đều thân thiện.',
        },
        {
          jp: 'この へやは あたらしくないですが、えきから ちかくて べんりです。ちかくの フォーの おみせも やすいですよ。',
          vi: 'Căn phòng này không mới lắm nhưng gần ga và tiện lợi. Quán phở gần đây cũng rẻ nữa.',
        },
      ],
    },
  },

  // ======================== BÀI 09 ========================
  9: {
    scenes: [
      {
        title: 'Cảnh 1: Nói chuyện sở thích thể thao & âm nhạc',
        context: 'Tanaka và Minh Anh trò chuyện về sở thích cuối tuần',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミンさんは どんな スポーツが すきですか。',
            romaji: 'Min-san wa donna supootsu ga suki desu ka.',
            vi: 'Minh thích môn thể thao nào vậy?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'バドミントンと サッカーが すきです。でも、あまり じょうずじゃ ありません。',
            romaji: 'Badominton to sakkaa ga suki desu. Demo, amari jouzu ja arimasen.',
            vi: 'Mình thích cầu lông với bóng đá. Nhưng mình chơi không giỏi lắm đâu.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'そうですか。わたしも サッカーが だいすきですよ。おんがくは ききますか。',
            romaji: 'Sou desu ka. Watashi mo sakkaa ga daisuki desu yo. Ongaku wa kikimasu ka.',
            vi: 'Thế à. Mình cũng cực kỳ thích bóng đá. Bạn có hay nghe nhạc không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、よく J-POP を ききます。カラオケも すきですから、ときどき いきます。',
            romaji: 'Hai, yoku J-POP o kikimasu. Karaoke mo suki desu kara, tokidoki ikimasu.',
            vi: 'Có chứ, mình hay nghe nhạc J-POP. Vì thích karaoke nên thỉnh thoảng mình cũng đi.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'わあ、いいですね！ こんど いっしょに カラオケへ いきましょう。',
            romaji: 'Waa, ii desu ne! Kondo issho ni karaoke e ikimashou.',
            vi: 'Oa hay quá! Hôm nào rảnh cùng đi hát karaoke nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi lý do nghỉ học & học chữ tiếng Nhật',
        context: 'Cô Sato hỏi thăm Miller sau buổi học bị nghỉ',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、どうして きのう じゅぎょうを やすみましたか。',
            romaji: 'Miraa-san, doushite kinou jugyou o yasumimashita ka.',
            vi: 'Anh Miller, tại sao hôm qua anh nghỉ học thế?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ちょっと かぜを ひきましたから。でも、きょうは もう げんきですよ。',
            romaji: 'Chotto kaze o hikimashita kara. Demo, kyou wa mou genki desu yo.',
            vi: 'Tại tôi bị cảm nhẹ ạ. Nhưng hôm nay khỏe hẳn rồi.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'それは よかったですね。いま ひらがなと カタカナは わかりますか。',
            romaji: 'Sore wa yokatta desu ne. Ima hiragana to katakana wa wakarimasu ka.',
            vi: 'Thế thì tốt quá rồi. Hiện tại anh đã nắm được Hiragana và Katakana chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい、ひらがなは よく わかります。カタカナは だいたい わかります。かんじは まだ ぜんぜん わかりません。',
            romaji: 'Hai, hiragana wa yoku wakarimasu. Katakana wa daitai wakarimasu. Kanji wa mada zenzen wakarimasen.',
            vi: 'Vâng, Hiragana tôi hiểu rõ rồi. Katakana hiểu đại khái. Còn Kanji thì vẫn chưa biết gì ạ.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'だいじょうぶですよ。らいしゅうから いっしょに すこしずつ べんきょうしましょう。',
            romaji: 'Daijoubu desu yo. Raishuu kara issho ni sukoshizutsu benkyou shimashou.',
            vi: 'Không sao đâu ạ. Từ tuần sau mình cùng học từng chút một nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの すきな こと',
      titleVi: 'Bài văn: Sở thích & mục tiêu cuối tuần',
      paragraphs: [
        {
          jp: 'わたしは にほんの おんがくと アニメが すきです。ですから、まいにち すこしずつ にほんごを べんきょうします。',
          vi: 'Tôi thích âm nhạc và anime Nhật Bản. Vì vậy mỗi ngày tôi đều học tiếng Nhật từng chút một.',
        },
        {
          jp: 'ひらがなと カタカナは ぜんぶ わかりますが、かんじは まだ すこし むずかしいです。でも、だいじょうぶです。',
          vi: 'Hiragana và Katakana thì tôi biết hết rồi nhưng Kanji vẫn hơi khó một chút. Dù vậy không sao cả.',
        },
        {
          jp: 'こんしゅうの どようびは アルバイトが ありません。ともだちと コンサートの チケットを かいましたから、とても たのしみです。',
          vi: 'Thứ Bảy tuần này tôi không có ca làm thêm. Vì đã mua vé đi xem hòa nhạc cùng bạn nên tôi rất háo hức.',
        },
      ],
    },
  },

  // ======================== BÀI 10 ========================
  10: {
    scenes: [
      {
        title: 'Cảnh 1: Hỏi đường ra bưu điện & cây ATM',
        context: 'Minh Anh hỏi bạn chỉ vị trí bưu điện và cửa hàng tiện lợi gần khu nhà',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'すみません、この ちかくに ゆうびんきょくが ありますか。',
            romaji: 'Sumimasen, kono chikaku ni yuubinkyoku ga arimasu ka.',
            vi: 'Xin lỗi, gần khu này có bưu điện không bạn nhỉ?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'はい、ありますよ。えきの となりの ぎんこうと スーパーの あいだに あります。',
            romaji: 'Hai, arimasu yo. Eki no tonari no ginkou to suupaa no aida ni arimasu.',
            vi: 'Có đấy. Nó nằm giữa ngân hàng bên cạnh ga và siêu thị.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ポストも ゆうびんきょくの まえに ありますか。',
            romaji: 'Posuto mo yuubinkyoku no mae ni arimasu ka.',
            vi: 'Thế hòm thư cũng ở trước bưu điện à?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ええ、ドアの ひだりに あかい ポストが ありますよ。',
            romaji: 'Ee, doa no hidari ni akai posuto ga arimasu yo.',
            vi: 'Ừ, ở bên trái cửa ra vào có cái hòm thư màu đỏ đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わかりました。どうも ありがとう！',
            romaji: 'Wakarimashita. Doumo arigatou!',
            vi: 'Mình hiểu rồi. Cảm ơn cậu nhiều nhé!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Tìm đồ & chú mèo trong phòng',
        context: 'Karina qua phòng bạn chơi và tìm giúp bạn chiếc chìa khóa',
        lines: [
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'あれ？ やまださん、へやに かわいい ねこが いますね！',
            romaji: 'Are? Yamada-san, heya ni kawaii neko ga imasu ne!',
            vi: 'Ơ? Yamada ơi, trong phòng có chú mèo dễ thương thế nhỉ!',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'そうなんです。よく テーブルの したに いますよ。',
            romaji: 'Sou nan desu. Yoku teeburu no shita ni imasu yo.',
            vi: 'Đúng rồi đấy. Nó hay nằm ở dưới gầm bàn lắm.',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'ところで、かぎが ないですね。かばんの なかに ありますか。',
            romaji: 'Tokoro de, kagi ga nai desu ne. Kaban no naka ni arimasu ka.',
            vi: 'Mà hình như không thấy chìa khóa nhỉ. Có ở trong túi không?',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'いいえ、なにも ありません。あ、たなの うえの はこの なかに ありました！',
            romaji: 'Iie, nani mo arimasen. A, tana no ue no hako no naka ni arimashita!',
            vi: 'Không có gì cả. À, thấy rồi! Ở trong chiếc hộp trên kệ sách kia kìa!',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'よかったですね。じゃあ、そとの コンビニへ いきましょう。',
            romaji: 'Yokatta desu ne. Jaa, soto no konbini e ikimashou.',
            vi: 'May quá rồi. Vậy mình ra cửa hàng tiện lợi bên ngoài thôi.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの へやの なか',
      titleVi: 'Bài văn: Mô tả căn phòng nhỏ ấm cúng của tôi',
      paragraphs: [
        {
          jp: 'わたしの へやは アパートの にかいに あります。まどの ちかくに 大きい テーブルと ベッドが あります。',
          vi: 'Phòng của tôi nằm ở tầng 2 khu chung cư. Gần cửa sổ có một chiếc bàn lớn và chiếc giường.',
        },
        {
          jp: 'テーブルの うえに パソコンや ノートや かぞくの しゃしんなどが あります。たなの うえに れいぞうこの かぎが あります。',
          vi: 'Trên bàn có máy tính, vở, ảnh gia đình và vài món đồ nhỏ. Trên giá sách có chìa khóa tủ lạnh nhỏ.',
        },
        {
          jp: 'いすの したに しろい ねこが います。いえの ちかくに こうえんや コンビニや きっさてんなどが ありますから、とても べんりです。',
          vi: 'Dưới ghế có một chú mèo trắng. Gần nhà có công viên, cửa hàng tiện lợi, quán cà phê nên sinh hoạt vô cùng tiện.',
        },
      ],
    },
  },

  // ======================== BÀI 11 ========================
  11: {
    scenes: [
      {
        title: 'Cảnh 1: Mua hoa quả ở cửa hàng & hỏi thăm gia đình',
        context: 'Minh Anh đi mua trái cây ở tiệm gần ga và trò chuyện với bác bán hàng',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'すみません、この りんごを 4つ ください。',
            romaji: 'Sumimasen, kono ringo o yottsu kudasai.',
            vi: 'Bác ơi, cho cháu 4 quả táo này nhé.',
          },
          {
            speaker: 'Bác bán hàng',
            gender: 'male',
            jp: 'はい、りんごが 4つですね。みかんも 甘くて おいしいですよ。',
            romaji: 'Hai, ringo ga yottsu desu ne. Mikan mo amakute oishii desu yo.',
            vi: 'Ừ, 4 quả táo nhé. Quýt hôm nay cũng ngọt và ngon lắm đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'じゃあ、みかんも 3つ お願いします。全部で いくらですか。',
            romaji: 'Jaa, mikan mo mittsu onegaishimasu. Zenbu de ikura desu ka.',
            vi: 'Vậy cho cháu thêm 3 quả quýt nữa ạ. Tổng cộng bao nhiêu tiền ạ?',
          },
          {
            speaker: 'Bác bán hàng',
            gender: 'male',
            jp: 'ぜんぶで 850円です。おうちは 家族 何人ですか。',
            romaji: 'Zenbu de happyakugojuuen desu. Ouchi wa kazoku nannin desu ka.',
            vi: 'Tổng cộng 850 yên nhé. Nhà cháu có mấy người nhỉ?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ベトナムに 4人 います。わたしだけ 日本で 一人で 住んでいます。',
            romaji: 'Betonamu ni yonin imasu. Watashi dake Nihon de hitori de sunde imasu.',
            vi: 'Ở Việt Nam có 4 người ạ. Chỉ có mình cháu ở Nhật một mình thôi.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Chuyện công việc & gửi bưu kiện về nhà',
        context: 'Kenji và Minh Anh hỏi nhau về thời gian đi làm và tần suất về quê',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさんの いえから 会社まで どのくらい かかりますか。',
            romaji: 'Min-san no ie kara kaisha made donokurai kakarimasu ka.',
            vi: 'Từ nhà Minh đến công ty mất khoảng bao lâu vậy?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '電車で 30分ぐらい かかります。けんじさんは？',
            romaji: 'Densha de sanjuppun gurai kakarimasu. Kenji-san wa?',
            vi: 'Đi tàu điện mất chừng 30 phút. Còn Kenji?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ぼくは 自転車で 15分です。ところで、1年に 何回ぐらい ベトナムへ 帰りますか。',
            romaji: 'Boku wa jitensha de juugofun desu. Tokoro de, ichinen ni nankai gurai Betonamu e kaerimasu ka.',
            vi: 'Tớ đi xe đạp mất 15 phút. À mà 1 năm cậu về Việt Nam mấy lần?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '1年に 1回か 2回ぐらいです。飛行機で 5時間半かかりますから。',
            romaji: 'Ichinen ni ikkai ka nikai gurai desu. Hikouki de gojikanhan kakarimasu kara.',
            vi: '1 năm khoảng 1 đến 2 lần thôi. Tại đi máy bay mất tận 5 tiếng rưỡi cơ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'なるほど、たしかに ちょっと 遠いですね。',
            romaji: 'Naruhodo, tashika ni chotto tooi desu ne.',
            vi: 'Ra thế, công nhận cũng hơi xa thật.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本での 一年と 家族への 手紙',
      titleVi: 'Bài văn: Một năm tại Nhật & thói quen sinh hoạt',
      paragraphs: [
        {
          jp: 'わたしは 日本に 来てから もうすぐ 1年に なります。最初の 3か月は 生活に 慣れるのが 大変でした。',
          vi: 'Kể từ khi sang Nhật, tôi sắp tròn 1 năm rồi. Ba tháng đầu việc làm quen với cuộc sống khá vất vả.',
        },
        {
          jp: 'うちは ベトナムの 両親と 妹が 1人 います。わたしは 1か月に 2回ぐらい 家族に 電話を かけます。',
          vi: 'Nhà tôi có bố mẹ ở Việt Nam và 1 cô em gái. Mỗi tháng tôi gọi điện về cho gia đình khoảng 2 lần.',
        },
        {
          jp: '先週 デパートで シャツを 2枚 買いました。今週は アルバイトの 休みは 日曜日だけです。',
          vi: 'Tuần trước tôi mua 2 chiếc áo sơ mi ở trung tâm thương mại. Tuần này ngày nghỉ làm thêm của tôi chỉ có Chủ nhật thôi.',
        },
      ],
    },
  },

  // ======================== BÀI 12 ========================
  12: {
    scenes: [
      {
        title: 'Cảnh 1: So sánh mùa đẹp nhất ở Nhật & Việt Nam',
        context: 'Kenji và Minh Anh tám chuyện về thời tiết, lễ hội hôm qua và các mùa',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'きのうの お祭りは どうでしたか。',
            romaji: 'Kinou no omatsuri wa dou deshita ka.',
            vi: 'Lễ hội hôm qua thế nào Minh?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'とても にぎやかで 楽しかったですよ！ でも、ちょっと 暑かったです。',
            romaji: 'Totemo nigiyaka de tanoshikatta desu yo! Demo, chotto atsukatta desu.',
            vi: 'Náo nhiệt và vui lắm! Nhưng hơi nóng một chút.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'そうですよね。日本と ベトナムと どちらが 暑いですか。',
            romaji: 'Sou desu yo ne. Nihon to Betonamu to dochira ga atsui desu ka.',
            vi: 'Đúng thế nhỉ. Giữa Nhật Bản và Việt Nam, nơi nào nóng hơn?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ベトナムの ほうが ずっと 暑いです。日本の ほうが 涼しいですよ。',
            romaji: 'Betonamu no hou ga zutto atsui desu. Nihon no hou ga suzushii desu yo.',
            vi: 'Việt Nam nóng hơn nhiều. Ở Nhật mát hơn hẳn.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: '季節の 中で いつが 一番 好きですか。',
            romaji: 'Kisetsu no naka de itsu ga ichiban suki desu ka.',
            vi: 'Trong các mùa thì bạn thích lúc nào nhất?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'やっぱり 秋が 一番 好きです。食べ物も おいしいですから。',
            romaji: 'Yappari aki ga ichiban suki desu. Tabemono mo oishii desu kara.',
            vi: 'Quả nhiên mình thích mùa thu nhất. Đồ ăn mùa đó cũng ngon nữa.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi chọn phương tiện đi du lịch',
        context: 'Anh Miller và chị Sato bàn về chuyến đi Hokkaido tháng tới',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '来月 北海道へ 旅行に 行きます。電車と 飛行機と どちらが いいでしょうか。',
            romaji: 'Raigetsu Hokkaidou e ryokou ni ikimasu. Densha to hikouki to dochira ga ii deshou ka.',
            vi: 'Tháng sau tôi đi du lịch Hokkaido. Nên đi tàu hay máy bay thì tốt hơn nhỉ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '北海道は 遠いですから、飛行機の ほうが ずっと 速いですよ。',
            romaji: 'Hokkaidou wa tooi desu kara, hikouki no hou ga zutto hayai desu yo.',
            vi: 'Hokkaido xa lắm nên đi máy bay nhanh hơn nhiều đấy ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'たしかに。きょねんの 冬、北海道は とても 寒かったですね。',
            romaji: 'Tashika ni. Kyonen no fuyu, Hokkaidou wa totemo samukatta desu ne.',
            vi: 'Đúng thật. Mùa đông năm ngoái ở Hokkaido lạnh ghê gớm nhỉ.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ。でも、北海道の 食べ物の 中で ラーメンと すしが 一番 人気ですよ。',
            romaji: 'Ee. Demo, Hokkaidou no tabemono no naka de raamen to sushi ga ichiban ninki desu yo.',
            vi: 'Vâng. Nhưng trong các món ăn Hokkaido thì mì ramen và sushi nổi tiếng nhất đấy ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '楽しみです！ いい お土産を 買ってきますね。',
            romaji: 'Tanoshimi desu! Ii omiyage o katte kimasu ne.',
            vi: 'Háo hức quá! Tôi sẽ mua quà ngon về nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '去年の 夏休みと お気に入りの 季節',
      titleVi: 'Bài văn: Kỳ nghỉ hè năm ngoái & mùa yêu thích',
      paragraphs: [
        {
          jp: '去年の 夏休みは とても 楽しかったです。家族と 海へ 行きましたが、人は あまり 多くなかったです。',
          vi: 'Kỳ nghỉ hè năm ngoái thực sự rất vui. Tôi đi biển cùng gia đình mà người cũng không đông lắm.',
        },
        {
          jp: '夏は 春より 暑いですが、わたしは 日本の 夏祭りが 大好きです。東京より 京都の お祭りの ほうが 静かで すてきでした。',
          vi: 'Mùa hè nóng hơn mùa xuân nhưng tôi rất thích lễ hội mùa hè của Nhật. Lễ hội ở Kyoto trầm lắng và đẹp hơn ở Tokyo.',
        },
        {
          jp: '一年の 中で 10月が 一番 涼しくて 過ごしやすいと 思います。',
          vi: 'Trong cả năm, tôi thấy tháng 10 là mát mẻ và dễ chịu nhất.',
        },
      ],
    },
  },

  // ======================== BÀI 13 ========================
  13: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về dự định nghỉ hè & món đồ muốn mua',
        context: 'Lan và Minh Anh ngồi uống nước và chia sẻ dự định cuối tuần',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'もうすぐ 夏休みですね。ミンさんは 何を したいですか。',
            romaji: 'Mou sugu natsuyasumi desu ne. Min-san wa nani o shitai desu ka.',
            vi: 'Sắp nghỉ hè rồi nhỉ. Minh muốn làm gì thế?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わたしは 海へ 泳ぎに 行きたいです。あと、新しい カメラも ほしいです。',
            romaji: 'Watashi wa umi e oyogi ni ikitai desu. Ato, atarashii kamera mo hoshii desu.',
            vi: 'Mình muốn đi biển bơi lắm. Với lại cũng muốn có một chiếc máy ảnh mới nữa.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'いいですね！ きれいな 海の 写真を たくさん 撮りたいですね。',
            romaji: 'Ii desu ne! Kirei na umi no shashin o takusan toritai desu ne.',
            vi: 'Thích quá nhỉ! Tha hồ chụp thật nhiều ảnh biển đẹp.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい！ 今週の 土曜日、デパートへ カメラを 見に 行きませんか。',
            romaji: 'Hai! Konshuu no doyoubi, depaato e kamera o mi ni ikimasen ka.',
            vi: 'Ừ! Thứ Bảy tuần này cùng mình ra trung tâm thương mại xem máy ảnh không?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'いいですよ。ちょっと おなかも すきましたから、何か 食べに 行きましょうか。',
            romaji: 'Ii desu yo. Chotto onaka mo sukimashita kara, nani ka tabe ni ikimashou ka.',
            vi: 'Được đấy. Mà giờ cũng hơi đói rồi, hay mình đi ăn gì đó không?',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hẹn đón bạn ở sân bay',
        context: 'Thầy Tanaka hỏi kế hoạch cuối tuần của anh Miller',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミラーさん、明日の 午後 どこか 行きますか。',
            romaji: 'Miraa-san, ashita no gogo doko ka ikimasu ka.',
            vi: 'Anh Miller, chiều mai anh có đi đâu không?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ええ、空港へ 友達を 迎えに 行きます。アメリカから 来ます。',
            romaji: 'Ee, kuukou e tomodachi o mukae ni ikimasu. Amerika kara kimasu.',
            vi: 'Có ạ, tôi ra sân bay đón bạn. Bạn tôi từ Mỹ sang chơi.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'そうですか。久しぶりに 会えて うれしいですね。',
            romaji: 'Sou desu ka. Hisashiburi ni aete ureshii desu ne.',
            vi: 'Ồ vậy à. Lâu rồi mới gặp lại chắc vui lắm nhỉ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい！ 夜は 友達と すしを 食べに 行きたいです。どこか おすすめは ありますか。',
            romaji: 'Hai! Yoru wa tomodachi to sushi o tabe ni ikitai desu. Doko ka osusume wa arimasu ka.',
            vi: 'Vâng! Tối tôi muốn dẫn bạn đi ăn sushi. Thầy có chỗ nào hay gợi ý không ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '駅前の 「さくらすし」が おいしくて 安いですよ。',
            romaji: 'Ekimae no "Sakura Sushi" ga oishikute yasui desu yo.',
            vi: 'Quán Sakura Sushi trước ga vừa ngon lại vừa phải chăng đấy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '週末の 買い物と したい こと',
      titleVi: 'Bài văn: Dự định cuối tuần và mong muốn năm nay',
      paragraphs: [
        {
          jp: '今、とても 新しい パソコンが ほしいです。日本語の 勉強にも 仕事にも 使いたいです。',
          vi: 'Hiện tại tôi rất muốn có một chiếc máy tính mới. Tôi muốn dùng nó cho cả việc học tiếng Nhật lẫn công việc.',
        },
        {
          jp: '土曜日、友達と 秋葉原へ パソコンを 見に 行きます。それから、近くで おいしい カレーを 食べます。',
          vi: 'Thứ Bảy này tôi sẽ đi Akihabara cùng bạn để xem máy tính. Sau đó tụi tôi sẽ ăn món cà ri ngon gần đó.',
        },
        {
          jp: '来月は どこか 静かな 温泉へ ゆっくり 遊びに 行きたいです。',
          vi: 'Tháng sau tôi muốn đi nghỉ dưỡng ở một khu suối nước nóng yên tĩnh nào đó.',
        },
      ],
    },
  },

  // ======================== BÀI 14 ========================
  14: {
    scenes: [
      {
        title: 'Cảnh 1: Nhờ đồng nghiệp hướng dẫn & đề nghị giúp đỡ',
        context: 'Trời bắt đầu mưa lúc tan làm, Tanaka đề nghị giúp Minh Anh cầm đồ và che ô',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'あ、ミンさん、大変！ 外は 今 雨が 降っていますよ。',
            romaji: 'A, Min-san, taihen! Soto wa ima ame ga futte imasu yo.',
            vi: 'Ôi Minh ơi, gay rồi! Ngoài trời đang mưa đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'えっ、本当ですか？ きょう 傘を 忘れました…',
            romaji: 'E, hontou desu ka? Kyou kasa o wasuremashita...',
            vi: 'Ủa, thật sao? Hôm nay mình lại quên mang ô rồi...',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'だいじょうぶですよ。駅まで 一緒に 帰りましょう。荷物を 持ちましょうか。',
            romaji: 'Daijoubu desu yo. Eki made issho ni kaerimashou. Nimotsu o mochimashou ka.',
            vi: 'Không sao đâu. Cùng về ra ga đi. Để mình xách đồ giúp cho nhé?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'すみません、お願いします。ちょっと タクシーを 呼びますね。',
            romaji: 'Sumimasen, onegaishimasu. Chotto takushii o yobimasu ne.',
            vi: 'Cảm ơn cậu nhiều nhé. Đợi chút mình gọi taxi đã.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'はい。傘を 差して、ロビーで 待っていますね。',
            romaji: 'Hai. Kasa o sashite, robii de matte imasu ne.',
            vi: 'Ừ. Mình mở ô rồi đứng chờ sẵn ngoài sảnh nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi đường & điền giấy tờ ở văn phòng hành chính',
        context: 'Anh Miller điền đơn tại quầy thủ tục và nhờ nhân viên nói chậm',
        lines: [
          {
            speaker: 'Nhân viên',
            gender: 'female',
            jp: 'すみませんが、この 紙に お名前と 住所を 書いてください。',
            romaji: 'Sumimasen ga, kono kami ni onamae to juusho o kaite kudasai.',
            vi: 'Xin lỗi anh, vui lòng điền tên và địa chỉ vào tờ giấy này giúp tôi ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい、わかりました。ええと… すみません、もう少し ゆっくり 話してください。',
            romaji: 'Hai, wakarimashita. Eeto... sumimasen, mou sukoshi yukkuri hanashite kudasai.',
            vi: 'Vâng, tôi hiểu rồi. À mà... xin lỗi, chị nói chậm lại một chút giúp tôi nhé.',
          },
          {
            speaker: 'Nhân viên',
            gender: 'female',
            jp: '失礼しました。ボールペンで 書いてください。鉛筆は ちょっと…',
            romaji: 'Shitsurei shimashita. Boorupen de kaite kudasai. Enpitsu wa chotto...',
            vi: 'Xin lỗi anh nhé. Anh vui lòng viết bằng bút bi ạ, đừng dùng bút chì...',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、はい。ボールペンですね。コピーも しましょうか。',
            romaji: 'A, hai. Boorupen desu ne. Kopii mo shimashou ka.',
            vi: 'À vâng, bút bi ạ. Tôi có cần photo luôn không?',
          },
          {
            speaker: 'Nhân viên',
            gender: 'female',
            jp: 'いいえ、けっこうです。そのまま わたしに 渡してください。',
            romaji: 'Iie, kekkou desu. Sonomama watashi ni watashite kudasai.',
            vi: 'Không cần đâu ạ. Xong rồi anh cứ đưa thẳng cho tôi là được.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '雨の 日の お手伝い',
      titleVi: 'Bài văn: Ngày mưa bất chợt lúc tan làm',
      paragraphs: [
        {
          jp: 'きょうの 夕方、仕事が 終わった 時、外で 強い 雨が 降っていました。',
          vi: 'Chiều nay lúc tan làm, bên ngoài trời đang mưa rất to.',
        },
        {
          jp: 'わたしは 傘を 持って いませんでしたから、ロビーで ちょっと 困っていました。',
          vi: 'Vì không mang ô nên tôi đứng ở sảnh khá lúng túng.',
        },
        {
          jp: 'その時、同じ チームの 田中さんが 来て、「一緒に 駅まで 帰りましょうか」と 助けて くれました。おかげで とても 助かりました。',
          vi: 'Đúng lúc đó anh Tanaka cùng nhóm bước tới hỏi "Mình cùng đi bộ ra ga không?", rồi giúp tôi che ô. Nhờ vậy tôi được cứu một phen.',
        },
      ],
    },
  },

  // ======================== BÀI 15 ========================
  15: {
    scenes: [
      {
        title: 'Cảnh 1: Xin phép chụp ảnh & đọc quy định trong bảo tàng',
        context: 'Minh Anh tham quan bảo tàng mỹ thuật cùng bảo vệ và bạn',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わあ、この 絵 とても きれいですね！ ここで 写真を 撮っても いいですか。',
            romaji: 'Waa, kono e totemo kirei desu ne! Koko de shashin o totte mo ii desu ka.',
            vi: 'Oa bức tranh này đẹp quá! Mình chụp ảnh ở đây được không anh ơi?',
          },
          {
            speaker: 'Bảo vệ',
            gender: 'male',
            jp: 'すみませんが、展示室の 中では 写真を 撮っては いけません。',
            romaji: 'Sumimasen ga, tenjishitsu no naka de wa shashin o totte wa ikemasen.',
            vi: 'Xin lỗi bạn, trong phòng trưng bày không được phép chụp ảnh ạ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、そうでしたか。失礼しました！ カタログは もらっても いいですか。',
            romaji: 'A, sou deshita ka. Shitsurei shimashita! Katarogu wa moratte mo ii desu ka.',
            vi: 'À vậy ạ, xin lỗi anh nhiều! Thế cuốn giới thiệu này cháu lấy được không ạ?',
          },
          {
            speaker: 'Bảo vệ',
            gender: 'male',
            jp: 'ええ、どうぞ お持ちください。',
            romaji: 'Ee, douzo omochi kudasai.',
            vi: 'Vâng, bạn cứ cầm tự nhiên nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとうございます！',
            romaji: 'Arigatou gozaimasu!',
            vi: 'Cháu cảm ơn ạ!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thăm nơi ở & tình trạng gia đình đồng nghiệp',
        context: 'Chị Sato trò chuyện cùng anh Miller về cuộc sống hiện tại ở Nhật',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさんは 今 どこに 住んでいますか。',
            romaji: 'Miraa-san wa ima doko ni sunde imasu ka.',
            vi: 'Anh Miller hiện giờ đang sống ở đâu thế?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '大阪に 住んでいます。会社の 寮で みんなと 暮らしていますよ。',
            romaji: 'Oosaka ni sunde imasu. Kaisha no ryou de minna to kurashite imasu yo.',
            vi: 'Tôi đang sống ở Osaka. Tôi ở ký túc xá công ty cùng mọi người đấy.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうですか。ご家族も 一緒ですか。もう 結婚していますか。',
            romaji: 'Sou desu ka. Gokazoku mo issho desu ka. Mou kekkon shite imasu ka.',
            vi: 'Vậy à. Gia đình anh cũng sang đây chứ? Anh kết hôn chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'いいえ、まだ 結婚していません。両親は アメリカで 病院を 経営しています。',
            romaji: 'Iie, mada kekkon shite imasen. Ryoushin wa Amerika de byouin o keiei shite imasu.',
            vi: 'Chưa, tôi vẫn độc thân. Bố mẹ tôi vẫn đang điều hành phòng khám ở Mỹ.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'へえ、すごいですね！ ところで、駅の そばの パン屋を 知っていますか。',
            romaji: 'Hee, sugoi desu ne! Tokoro de, eki no soba no panya o shitte imasu ka.',
            vi: 'Ồ đỉnh quá! À nhân tiện anh có biết tiệm bánh mì cạnh ga không?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'いいえ、知りません。今度 教えてくださいね。',
            romaji: 'Iie, shirimasen. Kondo oshiete kudasai ne.',
            vi: 'Không, tôi chưa biết. Hôm nào chị chỉ giúp tôi nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの 家族と 今 している 仕事',
      titleVi: 'Bài văn: Gia đình & công việc hiện tại của tôi',
      paragraphs: [
        {
          jp: 'わたしは 今 東京の 近くで 一人で 住んでいます。会社では システムの エンジニアとして 働いています。',
          vi: 'Hiện tại tôi đang sống một mình ở vùng ven Tokyo. Ở công ty, tôi làm việc với vai trò kỹ sư hệ thống.',
        },
        {
          jp: '父と 母は ベトナムに 住んでいます。姉は もう 結婚していますが、兄は まだ 独身です。',
          vi: 'Bố mẹ tôi vẫn đang sống ở Việt Nam. Chị gái tôi đã kết hôn rồi, còn anh trai thì vẫn còn độc thân.',
        },
        {
          jp: '会社の 規則で、オフィスの中で タバコを 吸っては いけません。昼休みだけ 外の 決められた 場所で コーヒーを 飲みます。',
          vi: 'Theo nội quy công ty, không được hút thuốc bên trong văn phòng. Chỉ vào giờ nghỉ trưa mọi người mới ra khu vực bên ngoài uống cà phê.',
        },
      ],
    },
  },

  // ======================== BÀI 16 ========================
  16: {
    scenes: [
      {
        title: 'Cảnh 1: Kể về lịch trình buổi sáng & hỏi cách đi tàu',
        context: 'Kenji hỏi đường Minh Anh và trò chuyện về sinh hoạt sáng',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさん、きょうは 朝 早かったですね。何時に 起きましたか。',
            romaji: 'Min-san, kyou wa asa hayakatta desu ne. Nanji ni okimashita ka.',
            vi: 'Minh ơi, hôm nay dậy sớm ghê nhỉ. Sáng nay dậy lúc mấy giờ thế?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '6時に 起きて、シャワーを 浴びて、朝ごはんを 食べてから 出かけました。',
            romaji: 'Rokuji ni okite, shawaa o abite, asagohan o tabete kara dekakemashita.',
            vi: 'Mình dậy lúc 6 giờ, tắm vòi sen rồi ăn sáng xong mới ra khỏi nhà.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'えらいですね！ あ、ところで 新宿駅まで どうやって 行きますか。',
            romaji: 'Erai desu ne! A, tokoro de Shinjuku eki made douyatte ikimasu ka.',
            vi: 'Chăm quá đấy! À nhân tiện, đi đến ga Shinjuku thì đi thế nào nhỉ?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ここで 電車に 乗って、渋谷で 乗り換えて、三つ目で 降りますよ。',
            romaji: 'Koko de densha ni notte, Shibuya de norikaete, mittsume de orimasu yo.',
            vi: 'Lên tàu ở đây, chuyển tuyến ở Shibuya rồi xuống ở bến thứ 3 đấy.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'なるほど、簡単ですね！ ありがとう。',
            romaji: 'Naruhodo, kantan desu ne! Arigatou.',
            vi: 'Ra vậy, đơn giản quá nhỉ! Cảm ơn cậu.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Nhận diện người bạn mới qua ngoại hình & chọn đồ',
        context: 'Lan tìm chị Maria tại sảnh sân bay cùng anh Yamada',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'やまださん、マリアさんは どの 人ですか。',
            romaji: 'Yamada-san, Maria-san wa dono hito desu ka.',
            vi: 'Anh Yamada ơi, chị Maria là người nào trong số đó ạ?',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'あ、あちらの 女の 人ですよ。マリアさんは 背が 高くて、髪が 長いです。',
            romaji: 'A, achira no onna no hito desu yo. Maria-san wa se ga takakute, kami ga nagai desu.',
            vi: 'À, là cô gái phía đằng kia đấy. Maria dáng cao và tóc dài.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'とても 明るくて、きれいな 人ですね！ あ、あの スーツケースは どれが マリアさんのですか。',
            romaji: 'Totemo akarukute, kirei na hito desu ne! A, ano suutsukeesu wa dore ga Maria-san no desu ka.',
            vi: 'Trông cô ấy rạng rỡ và xinh quá! Mà trong mấy chiếc vali kia, cái nào là của chị ấy ạ?',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'あの 赤くて 小さい カバンですよ。一緒に 声を かけましょう。',
            romaji: 'Ano akakute chiisai kaban desu yo. Issho ni koe o kakemashou.',
            vi: 'Là cái túi nhỏ màu đỏ kia kìa. Mình lại bắt chuyện cùng nhau đi.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'はい、行きましょう！',
            romaji: 'Hai, ikimashou!',
            vi: 'Vâng, đi thôi anh!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '東京への 散歩と 街の 紹介',
      titleVi: 'Bài văn: Dạo phố cuối tuần & miêu tả người bạn thân',
      paragraphs: [
        {
          jp: '日曜日の 朝、わたしは 少し 遅く 起きて、おいしい コーヒーを 飲んでから 街へ 出かけます。',
          vi: 'Sáng Chủ nhật tôi dậy muộn một chút, pha một ly cà phê thơm rồi ra phố đi dạo.',
        },
        {
          jp: '駅で 電車に 乗って、公園の 近くで 降ります。東京は 人も 車も 多くて にぎやかですが、公園の 中は 緑が 多くて 静かです。',
          vi: 'Tôi lên tàu ở ga rồi xuống gần công viên. Tokyo đông người đông xe nhộn nhịp nhưng trong công viên thì nhiều cây xanh và thật yên tĩnh.',
        },
        {
          jp: '午後から、ベトナム人で 親切な 友達の ランさんと 喫茶店で おしゃべりしました。ランさんは 頭が よくて、話も とても おもしろいです。',
          vi: 'Buổi chiều tôi trò chuyện ở quán cà phê cùng Lan — một người bạn Việt Nam tốt bụng. Lan vừa thông minh lại nói chuyện rất có duyên.',
        },
      ],
    },
  },

  // ======================== BÀI 17 ========================
  17: {
    scenes: [
      {
        title: 'Cảnh 1: Đi khám bệnh & nghe dặn dò từ bác sĩ',
        context: 'Minh Anh bị cảm nhẹ nên đến phòng khám nghe bác sĩ hướng dẫn',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '先生、きのうから 少し のどが 痛いです。熱も あります。',
            romaji: 'Sensei, kinou kara sukoshi nodo ga itai desu. Netsu mo arimasu.',
            vi: 'Thưa bác sĩ, từ hôm qua cháu hơi đau họng và bị sốt ạ.',
          },
          {
            speaker: 'Bác sĩ',
            gender: 'male',
            jp: 'ちょっと かぜですね。この 薬を 3日間 飲んでください。',
            romaji: 'Chotto kaze desu ne. Kono kusuri o mikkakan nonde kudasai.',
            vi: 'Bị cảm nhẹ rồi nhé. Cháu uống thuốc này trong 3 ngày đi.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい。きょう お風呂に 入っても いいですか。',
            romaji: 'Hai. Kyou ofuro ni haitte mo ii desu ka.',
            vi: 'Vâng. Hôm nay cháu tắm bồn có được không ạ?',
          },
          {
            speaker: 'Bác sĩ',
            gender: 'male',
            jp: '熱が ありますから、きょうは お風呂に 入らないで くださいね。会社も 休んだ ほうが いいですよ。',
            romaji: 'Netsu ga arimasu kara, kyou wa ofuro ni hairanaide kudasai ne.',
            vi: 'Đang sốt nên hôm nay đừng tắm bồn nhé. Nên nghỉ làm giữ ấm một hôm.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わかりました。無理を しないで ゆっくり 休みます。',
            romaji: 'Wakarimashita. Muri o shinaide yukkuri yasumimasu.',
            vi: 'Cháu hiểu rồi ạ. Cháu sẽ không cố quá mà nghỉ ngơi cho lại sức.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Nhắc nhở nộp báo cáo đúng hạn ở công ty',
        context: 'Chị Sato dặn anh Miller về lịch nộp báo cáo tuần và ca làm thứ Bảy',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、今週の レポートは もう 終わりましたか。',
            romaji: 'Miraa-san, konshuu no repooto wa mou owarimashita ka.',
            vi: 'Anh Miller ơi, báo cáo tuần này anh làm xong chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、すみません、まだです。いつまでに 出さなければ なりませんか。',
            romaji: 'A, sumimasen, mada desu. Itsu made ni dasanakereba narimasen ka.',
            vi: 'Ôi xin lỗi chị, vẫn chưa xong. Phải nộp trước lúc nào ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '金曜日の 午後 5時までに 出してください。きょう中に 全部 書かなくても いいですよ。',
            romaji: 'Kinyoubi no gogo goji made ni dashite kudasai. Kyoujuu ni zenbu kakanakute mo ii desu yo.',
            vi: 'Trước 5 giờ chiều thứ Sáu nộp nhé. Hôm nay chưa cần viết hết luôn đâu.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ほっとしました。土曜日も 残業しなければ なりませんか。',
            romaji: 'Hotto shimashita. Doyoubi mo zangyou shinakereba narimasen ka.',
            vi: 'Nhẹ cả người. Thế thứ Bảy có phải làm thêm giờ không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'いいえ、来なくても いいです。週末は しっかり 休んでくださいね。',
            romaji: 'Iie, konakute mo ii desu. Shuumatsu wa shikkari yasunde kudasai ne.',
            vi: 'Không, không cần đến đâu. Cuối tuần cứ nghỉ ngơi thoải mái nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '健康と 仕事の ルール',
      titleVi: 'Bài văn: Giữ gìn sức khỏe và quy định văn phòng',
      paragraphs: [
        {
          jp: '先週、急な 仕事が あって 毎日 夜遅くまで 残業しなければ なりませんでした。少し 無理をしてしまいました。',
          vi: 'Tuần trước có việc gấp nên ngày nào tôi cũng phải tăng ca đến khuya. Tôi đã hơi làm quá sức một chút.',
        },
        {
          jp: 'お医者さんに「夜 遅くまで 働かないでください。薬は 毎日 飲んでくださいね」と 言われました。',
          vi: 'Bác sĩ nhắc tôi đừng thức làm việc quá khuya và nhớ uống thuốc đều mỗi ngày.',
        },
        {
          jp: '今週は 金曜日までに 大事な 資料を 出せば いいので、残業しなくても いい日に はやく うちへ 帰ります。健康が 一番 大切ですね。',
          vi: 'Tuần này chỉ cần nộp tài liệu quan trọng trước thứ Sáu nên những ngày không cần tăng ca tôi sẽ về nhà sớm. Sức khỏe vẫn là quan trọng nhất.',
        },
      ],
    },
  },

  // ======================== BÀI 18 ========================
  18: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về sở thích cá nhân & năng khiếu',
        context: 'Tanaka và Minh Anh trò chuyện về sở thích cuối tuần',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミンさんの 趣味は 何ですか。',
            romaji: 'Min-san no shumi wa nan desu ka.',
            vi: 'Sở thích của Minh là gì thế?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '写真を 撮ることです。休みの 日は よく 公園で 撮りますよ。',
            romaji: 'Shashin o toru koto desu. Yasumi no hi wa yoku kouen de torimasu yo.',
            vi: 'Là chụp ảnh đấy. Ngày nghỉ mình hay ra công viên chụp lắm.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'いいですね！ ピアノや ギターを 弾く ことも できますか。',
            romaji: 'Ii desu ne! Piano ya gitaa o hiku koto mo dekimasu ka.',
            vi: 'Hay quá nhỉ! Cậu có biết chơi đàn piano hay guitar không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ギターは すこし 弾けますが、ピアノは ぜんぜん できません。',
            romaji: 'Gitaa wa sukoshi hikemasu ga, piano wa zenzen dekimasen.',
            vi: 'Guitar thì chơi được chút xíu, chứ piano thì mù tịt luôn.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'へえ、ギターが できるなんて すてきですね！',
            romaji: 'Hee, gitaa ga dekiru nante suteki desu ne!',
            vi: 'Ồ, biết đánh guitar là ngầu lắm rồi đấy!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Thói quen trước khi đi ngủ & đặt vé máy bay',
        context: 'Sato và Miller trao đổi về việc học Kanji mỗi tối',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさんは 漢字を 覚えるのが 早いですね。毎日 練習していますか。',
            romaji: 'Miraa-san wa kanji o oboeru no ga hayai desu ne.',
            vi: 'Anh Miller nhớ Kanji nhanh thật đấy. Ngày nào anh cũng luyện tập à?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ええ。夜 寝る まえに、いつも 20分ぐらい 日記を 書きます。',
            romaji: 'Ee. Yoru neru mae ni, itsumo nijuppun gurai nikki o kakimasu.',
            vi: 'Vâng. Trước khi đi ngủ buổi tối, tôi luôn viết nhật ký khoảng 20 phút.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'すごい 習慣ですね！ もう 日本語の 新聞も 読む ことが できますか。',
            romaji: 'Sugoi shuukan desu ne! Mou nihongo no shinbun mo yomu koto ga dekimasu ka.',
            vi: 'Thói quen đỉnh quá! Thế anh đã đọc được báo tiếng Nhật chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '簡単な ニュースは 読めますが、長い 記事は なかなか 全部 読めません。',
            romaji: 'Kantan na nyuusu wa yomemasu ga, nagai kiji wa nakanaka zenbu yomemasen.',
            vi: 'Tin ngắn dễ thì đọc được, chứ bài báo dài thì mãi vẫn chưa đọc hết nổi.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'すぐ 読めるように なりますよ。ぜひ 日本の 小説にも 挑戦して みてください！',
            romaji: 'Sugu yomeru you ni narimasu yo. Zehi Nihon no shousetsu ni mo chousen shite mite kudasai!',
            vi: 'Rồi sẽ đọc được nhanh thôi ạ. Anh nhớ thử đọc cả tiểu thuyết Nhật xem sao nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの 趣味と 寝る まえの 時間',
      titleVi: 'Bài văn: Sở thích âm nhạc & thói quen buổi tối',
      paragraphs: [
        {
          jp: 'わたしの 趣味は 料理を 作る ことと 旅行の ブログを 読む ことです。',
          vi: 'Sở thích của tôi là nấu ăn và đọc các bài blog về du lịch.',
        },
        {
          jp: '今は インターネットで いつでも ホテルや 電車の 切符を 予約する ことが できるので、本当に 便利ですね。',
          vi: 'Bây giờ có thể đặt phòng khách sạn hay vé tàu mọi lúc qua mạng internet nên thực sự vô cùng tiện lợi.',
        },
        {
          jp: '毎日 食事の まえに 手を 洗い、寝る まえに 好きな 音楽を 少し 聴きます。そうすると ぐっすり 眠れます。',
          vi: 'Mỗi ngày trước bữa ăn tôi rửa tay, và trước lúc đi ngủ tôi nghe một bản nhạc mình thích để ngủ thật ngon.',
        },
      ],
    },
  },

  // ======================== BÀI 19 ========================
  19: {
    scenes: [
      {
        title: 'Cảnh 1: Kể về trải nghiệm du lịch & leo núi Phú Sĩ',
        context: 'Kenji và Minh Anh chia sẻ kinh nghiệm leo núi và những món ăn từng thử',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさんは 富士山に 登った ことが ありますか。',
            romaji: 'Min-san wa Fujisan ni nobotta koto ga arimasu ka.',
            vi: 'Minh đã từng leo núi Phú Sĩ bao giờ chưa?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、去年の 夏に 一度 登った ことが あります。頂上の 朝日は 最高でしたよ！',
            romaji: 'Hai, kyonen no natsu ni ichido nobotta koto ga arimasu.',
            vi: 'Rồi ạ, mùa hè năm ngoái mình leo một lần rồi. Bình minh trên đỉnh đẹp tuyệt vời luôn!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いいなあ！ ぼくは まだ 一度も 登った ことが ありません。大変でしたか。',
            romaji: 'Ii naa! Boku wa mada ichido mo nobotta koto ga arimasen. Taihen deshita ka.',
            vi: 'Sướng thế! Tớ còn chưa leo lần nào cả. Có vất vả lắm không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '途中の 山小屋で ちょっと 休んだり、写真を撮ったり しながら ゆっくり 歩きました。',
            romaji: 'Tochuu no yamagoya de chotto yasundari, shashin o tottari shinagara yukkuri arukimashita.',
            vi: 'Trên đường tụi mình vừa nghỉ chân ở nhà gỗ trên núi, vừa chụp ảnh nên cũng đi thong thả thôi.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: '聞いたら 登りたくなりました！ 今年の 夏、挑戦してみます。',
            romaji: 'Kiitara noboritaku narimashita! Kotoshi no natsu, chousen shite mimasu.',
            vi: 'Nghe kể mà muốn leo quá! Hè năm nay tớ cũng phải thử sức mới được.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Thói quen cuối tuần & sự thay đổi gần đây',
        context: 'Lan và chị Sato nói chuyện về việc luyện tập sức khỏe',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'さとうさん、最近 だんだん 暖かく なりましたね！',
            romaji: 'Satou-san, saikin dandan atatakaku narimashita ne!',
            vi: 'Chị Sato ơi, dạo này trời ấm dần lên rồi nhỉ!',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうですね。春が 来て、散歩するのも 気持ちよく なりました。',
            romaji: 'Sou desu ne. Haru ga kite, sanpo suru no mo kimochiyoku narimashita.',
            vi: 'Đúng thế. Mùa xuân về nên đi dạo cũng thoải mái hơn hẳn.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: '週末は いつも 何を していますか。',
            romaji: 'Shuumatsu wa itsumo nani o shite imasu ka.',
            vi: 'Cuối tuần chị thường làm gì thế ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '家で 本を 読んだり、公園を 走ったり しています。健康のために ダイエットも 始めました。',
            romaji: 'Ie de hon o yondari, kouen o hashittari shite imasu.',
            vi: 'Ở nhà đọc sách hoặc chạy bộ ở công viên. Để khỏe hơn nên chị cũng bắt đầu ăn kiêng nhẹ rồi.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'すごいですね！ わたしも 最近 料理が だんだん 上手に なりましたよ。',
            romaji: 'Sugoi desu ne! Watashi mo saikin ryouri ga dandan jouzu ni narimashita yo.',
            vi: 'Tuyệt quá! Dạo gần đây em nấu ăn cũng khéo dần lên rồi đấy chị ạ.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '去年の すてきな 思い出',
      titleVi: 'Bài văn: Những trải nghiệm khó quên từ năm ngoái',
      paragraphs: [
        {
          jp: 'わたしは 日本へ 来てから、いろいろ 新しい ことを 経験しました。京都で 着物を 着たり、北海道で スキーを したり しました。',
          vi: 'Từ khi sang Nhật, tôi đã có rất nhiều trải nghiệm mới mẻ: lúc thì mặc Kimono ở Kyoto, lúc lại đi trượt tuyết ở Hokkaido.',
        },
        {
          jp: '日本の 伝統文化の なかで、茶道を 体験した ことが 一番 心に 残っています。最初は 正座が 足が しびれて 大変でした。',
          vi: 'Trong các nét văn hóa truyền thống Nhật, trải nghiệm trà đạo là điều đọng lại sâu sắc nhất. Ban đầu ngồi quỳ chân tê cứng khá vất vả.',
        },
        {
          jp: 'でも、毎日 練習して 日本の 文化にも 日本語にも だんだん 慣れて 楽しく なりました。もっと いろいろな 場所へ 行ってみたいです。',
          vi: 'Thế nhưng nhờ rèn luyện mỗi ngày, tôi dần quen với văn hóa lẫn tiếng Nhật và thấy mọi thứ thật thú vị.',
        },
      ],
    },
  },

  // ======================== BÀI 20 ========================
  20: {
    scenes: [
      {
        title: 'Cảnh 1: Hai bạn thân rủ nhau đi ăn trưa thân mật (Thể thông thường)',
        context: 'Kenji và Minh Anh nói chuyện tự nhiên không kính ngữ với tư cách bạn bè thân thiết',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ねえ、ミンちゃん。きのうの 晩ごはん、何 食べた？',
            romaji: 'Nee, Min-chan. Kinou no bangohan, nani tabeta?',
            vi: 'Này Minh, tối qua ăn cơm món gì thế?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'きのうは 疲れてたから、コンビニの お弁当 買ったよ。けんじは 作った？',
            romaji: 'Kinou wa tsukareteta kara, konbini no obentou katta yo. Kenji wa tsukutta?',
            vi: 'Hôm qua mệt quá nên mua hộp cơm tiện lợi thôi. Kenji tự nấu à?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'うん、カレー 作ったんだ。ところで、あしたの テスト 勉強した？',
            romaji: 'Un, karee tsukutta nda. Tokoro de, ashita no tesuto benkyou shita?',
            vi: 'Ừ, tớ nấu cà ri. À mà bài kiểm tra ngày mai ôn chưa đấy?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ううん、まだ ぜんぜん してない！ やばいよね。いまから 図書館 行く？',
            romaji: 'Uun, mada zenzen shitenai! Yabai yo ne. Ima kara toshokan iku?',
            vi: 'Chưa, vẫn chưa học chữ nào luôn! Toang rồi nhỉ. Bây giờ ra thư viện luôn không?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いいよ！ ノート 持って行くから 駅前の 門で 待っててね。',
            romaji: 'Ii yo! Nooto motte iku kara ekimae no mon de mattete ne.',
            vi: 'Ok luôn! Tớ mang vở theo rồi đợi ở cổng trước ga nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thăm cuối tuần của người bạn thân lâu ngày',
        context: 'Yamada và Karina nói chuyện thân mật về kỳ nghỉ cuối tuần',
        lines: [
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'かりなちゃん、週末は 暇？ いっしょに カラオケ 行かない？',
            romaji: 'Karina-chan, shuumatsu wa hima? Issho ni karaoke ikanai?',
            vi: 'Karina, cuối tuần có rảnh không? Đi hát karaoke cùng không?',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'ごめん、土曜日は バイト なんだ。でも 日曜日は 暇だよ！',
            romaji: 'Gomen, doyoubi wa baito nanda. Demo nichiyoubi wa hima da yo!',
            vi: 'Xin lỗi nhé, thứ Bảy tớ phải đi làm thêm. Nhưng Chủ Nhật thì rảnh đấy!',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'ほんと？ じゃあ 日曜日に しようよ。天気も よさそうだし。',
            romaji: 'Honto? Jaa nichiyoubi ni shiyou yo. Tenki mo yosasou da shi.',
            vi: 'Thật á? Vậy chốt Chủ Nhật nha. Thời tiết hôm đó trông cũng đẹp nữa.',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'うん！ 新しい 駅ビルの お店も 気になってるんだよね。安くて おいしいって。',
            romaji: 'Un! Atarashii ekibiru no omise mo ki ni natteru nda yo ne.',
            vi: 'Ừ! Tớ cũng đang để ý mấy quán ở tòa nhà ga mới, nghe bảo vừa rẻ vừa ngon.',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: '了解！ じゃあ 昼ごろ 待ち合わせよう。楽しみにしてるね！',
            romaji: 'Ryoukai! Jaa hirugoro machiawaseyou. Tanoshimi ni shiteru ne!',
            vi: 'Rõ! Vậy tầm trưa hẹn gặp nhé. Hóng quá đi!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '友達との 楽しい 会話',
      titleVi: 'Bài văn: Sự khác biệt giữa văn nói lịch sự và thân mật',
      paragraphs: [
        {
          jp: '日本語には、ていねいな 「です・ます」の 言い方と、家族や 親しい 友達と 使う 「普通形」の 言い方が あります。',
          vi: 'Trong tiếng Nhật có cách nói lịch sự dùng đuôi desu/masu và cách nói thông thường dùng với người thân hoặc bạn bè thân thiết.',
        },
        {
          jp: '友達と 話す ときは、「食べる？」「行かない」「おいしかった！」のように 短くて 自然な 形を よく 使います。助詞の 「を」や 「は」を 省略する ことも 多いです。',
          vi: 'Khi trò chuyện với bạn bè, người Nhật thường nói ngắn gọn tự nhiên như "Ăn không?", "Không đi đâu", "Ngon lắm!" và hay lược bỏ trợ từ wo, wa.',
        },
        {
          jp: '相手との 距離に 合わせて 話し方を 変えられると、日本の 友達ともっと 仲良く なれますよ。',
          vi: 'Nếu biết điều chỉnh cách nói phù hợp với khoảng cách quan hệ, bạn sẽ nhanh chóng trở nên thân thiết với bạn bè Nhật hơn rất nhiều.',
        },
      ],
    },
  },

  // ======================== BÀI 21 ========================
  21: {
    scenes: [
      {
        title: 'Cảnh 1: Thảo luận ý kiến về việc học & cuộc sống ở Nhật',
        context: 'Tanaka và Minh Anh bàn luận về việc sống ở Tokyo và dự báo thời tiết',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミンさんは 東京の 生活に ついて どう 思いますか。',
            romaji: 'Min-san wa Toukyou no seikatsu ni tsuite dou omoimasu ka.',
            vi: 'Minh nghĩ sao về cuộc sống ở Tokyo?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'とても 便利ですが、家賃が 少し 高いと 思います。',
            romaji: 'Totemo benri desu ga, yachin ga sukoshi takai to omoimasu.',
            vi: 'Vô cùng tiện lợi đấy, nhưng mình thấy tiền thuê nhà hơi đắt một chút.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'わたしも そう 思います。あ、あしたの 天気は どうでしょう？ 晴れるでしょうか。',
            romaji: 'Watashi mo sou omoimasu. A, ashita no tenki wa dou deshou? Hareru deshou ka.',
            vi: 'Mình cũng nghĩ vậy. À, thời tiết ngày mai thế nào nhỉ? Trời có nắng không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'さっき ニュースで 天気の お姉さんが 「あしたは 午後から 暖かく なる」と 言っていましたよ。',
            romaji: 'Sakki nyuusu de tenki no oneesan ga "ashita wa gogo kara atatakaku naru" to itte imashita yo.',
            vi: 'Lúc nãy bản tin dự báo thời tiết có nói từ chiều mai trời sẽ ấm lên đấy.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '本当ですか！ じゃあ 花見も 楽しく なりそうですね。',
            romaji: 'Hontou desu ka! Jaa hanami mo tanoshiku narisou desu ne.',
            vi: 'Thật à! Vậy buổi ngắm hoa anh đào chắc sẽ vui lắm đây.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Nhờ đồng nghiệp chuyển lời & xác nhận thông tin họp',
        context: 'Chị Sato và anh Miller trao đổi trước cuộc họp buổi chiều',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、きょうの 会議は 3時から ですよね。',
            romaji: 'Miraa-san, kyou no kaigi wa sanji kara desu yo ne.',
            vi: 'Anh Miller ơi, cuộc họp hôm nay bắt đầu từ 3 giờ đúng không ạ?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'いえ、さっき 部長が 「会議は 3時半に 変える」と 言いましたよ。',
            romaji: 'Ie, sakki buchou ga "kaigi wa sanjihan ni kaeru" to iimashita yo.',
            vi: 'Không ạ, lúc nãy trưởng phòng bảo là "đổi cuộc họp sang 3 giờ rưỡi" đấy.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'えっ、そうなんですか！ 山田さんは もう 知っているでしょうか。',
            romaji: 'E, sou nan desu ka! Yamada-san wa mou shitte iru deshou ka.',
            vi: 'Ủa thế ạ! Không biết anh Yamada đã nắm được tin này chưa nhỉ?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'たぶん まだ 知らないと 思います。わたしが 今から メッセージを 送っておきますね。',
            romaji: 'Tabun mada shiranai to omoimasu.',
            vi: 'Chắc là anh ấy chưa biết đâu. Để bây giờ tôi nhắn tin báo anh ấy ngay.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ありがとうございます。助かります！',
            romaji: 'Arigatou gozaimasu. Tasukarimasu!',
            vi: 'Cảm ơn anh nhiều nhé. May quá!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本での 仕事に ついて 思う こと',
      titleVi: 'Bài văn: Suy nghĩ của tôi về công việc tại Nhật',
      paragraphs: [
        {
          jp: '日本へ 来てから、日本の 働き方に ついて いろいろ 考える ように なりました。時間厳守と チームワークが とても 大切だと 思います。',
          vi: 'Từ khi sang Nhật, tôi bắt đầu suy nghĩ nhiều hơn về cách làm việc ở đây. Tôi thấy sự đúng giờ và tinh thần đồng đội cực kỳ quan trọng.',
        },
        {
          jp: '先輩は いつも 「ミスを した 時は、すぐ 正直に 報告する ほうが いい」と 言います。わたしも 本当に そう 思います。',
          vi: 'Tiền bối luôn dặn tôi rằng lúc làm sai thì nên báo cáo thẳng thắn ngay lập tức. Tôi cũng hoàn toàn đồng tình.',
        },
        {
          jp: '最初は 少し 厳しいと 思いましたが、慣れると お互いに 安心して 仕事が できる いい ルールでしょうね。',
          vi: 'Ban đầu tưởng hơi khắt khe, nhưng quen rồi thì đó chính là quy tắc tốt giúp mọi người yên tâm phối hợp với nhau nhỉ.',
        },
      ],
    },
  },

  // ======================== BÀI 22 ========================
  22: {
    scenes: [
      {
        title: 'Cảnh 1: Nhận diện người quen qua trang phục & đồ dùng',
        context: 'Kenji và Minh Anh nhìn ảnh chụp nhóm bạn trong tiệc công ty',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'これ、先週の パーティーの 写真だよ。わあ、みんな いい 笑顔だね！',
            romaji: 'Kore, senshuu no paatii no shashin da yo. Waa, minna ii egao da ne!',
            vi: 'Đây là ảnh bữa tiệc tuần trước nè. Oa mọi người cười tươi quá!',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '本当だ！ あの 青い ジャケットを 着て、めがねを かけている 人は だれですか。',
            romaji: 'Hontou da! Ano aoi jaketto o kite, megane o kakete iru hito wa dare desu ka.',
            vi: 'Thật luôn! Mà người đang mặc áo khoác xanh và đeo kính kia là ai thế?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ああ、あの人は 先月 ベトナムから 来た ワットさんだよ。',
            romaji: 'Aa, ano hito wa sengetsu Betonamu kara kita Watto-san da yo.',
            vi: 'À, anh đó là Watt mới từ Việt Nam sang tháng trước đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'へえ、そうなんだ！ ワットさんが 持っている カメラも すてきですね。',
            romaji: 'Hee, sou nanda! Watto-san ga motte iru kamera mo suteki desu ne.',
            vi: 'Ồ thế à! Chiếc máy ảnh anh Watt đang cầm trông cũng xịn quá nhỉ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'うん、お父さんに もらった カメラなんだって。',
            romaji: 'Un, otousan ni moratta kamera nandatte.',
            vi: 'Ừ, nghe bảo là máy ảnh được bố tặng đấy.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi lịch trống để hẹn đi ăn tối',
        context: 'Sato rủ Miller cuối tuần đi thăm nhà mới của sếp',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、今度 部長が 引っ越した 新しい 家へ 遊びに 行きませんか。',
            romaji: 'Miraa-san, kondo buchou ga hikkoshita atarashii ie e asobi ni ikimasen ka.',
            vi: 'Anh Miller, hôm nào cùng sang chơi nhà mới mà trưởng phòng mới chuyển tới không?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'いいですね！ でも 今週は ちょっと 忙しくて、行く 時間が ないんです…',
            romaji: 'Ii desu ne! Demo konshuu wa chotto isogashikute, iku jikan ga nai ndesu...',
            vi: 'Tuyệt quá! Nhưng tuần này tôi hơi bận, không có thời gian đi mất rồi...',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '来週は どうですか。土曜日なら みんな 時間があると 思いますよ。',
            romaji: 'Raishuu wa dou desu ka. Doyoubi nara minna jikan ga aru to omoimasu yo.',
            vi: 'Thế tuần sau thì sao ạ? Nếu vào thứ Bảy chắc mọi người đều rảnh đấy.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '来週の 土曜日は 何も 用事が ありません！ お土産に 母が 送ってくれた ワインを 持って行きます。',
            romaji: 'Raishuu no doyoubi wa nani mo youji ga arimasen!',
            vi: 'Thứ Bảy tuần sau tôi không có việc bận nào cả! Tôi sẽ mang chai rượu vang mẹ gửi sang làm quà.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'まあ、きっと 部長も 喜びますね！ 楽しみましょう。',
            romaji: 'Maa, kitto buchou mo yorokobimasu ne! Tanoshimimashou.',
            vi: 'Ôi, trưởng phòng chắc chắn sẽ vui lắm đây! Cùng mong chờ nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしが 今 探している アパート',
      titleVi: 'Bài văn: Căn hộ lý tưởng tôi đang tìm kiếm',
      paragraphs: [
        {
          jp: '来月 契約が 終わるので、今 新しい 部屋を 探しています。条件は いくつか あります。',
          vi: 'Tháng sau hết hợp đồng rồi nên hiện giờ tôi đang tìm phòng mới. Tôi có một vài tiêu chí nho nhỏ.',
        },
        {
          jp: '駅まで 歩いて 10分以内で 行けて、近くに 安い スーパーが ある 部屋が いいです。南向きで 日当たりが よくて、大きな 窓が ついている 部屋なら 最高です。',
          vi: 'Tốt nhất là phòng đi bộ chưa đầy 10 phút tới ga, gần một siêu thị giá rẻ. Nếu hướng Nam đón nắng tốt và có cửa sổ rộng thì quá tuyệt vời.',
        },
        {
          jp: 'きのう 不動産屋さんが 紹介してくれた 部屋は とても きれいでしたが、ペットを 飼う ことが できないので、もう少し 他の 部屋も 見てみる つもりです。',
          vi: 'Căn phòng bác môi giới giới thiệu hôm qua rất đẹp nhưng lại không nuôi thú cưng được, nên tôi định đi xem thêm vài nơi nữa.',
        },
      ],
    },
  },

  // ======================== BÀI 23 ========================
  23: {
    scenes: [
      {
        title: 'Cảnh 1: Chia sẻ thói quen lúc buồn / lúc rảnh & chỉ đường',
        context: 'Tanaka và Minh Anh trò chuyện trên đường đi bộ ra quán ăn',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミンさんは ストレスが たまった とき、何を しますか。',
            romaji: 'Min-san wa sutoresu ga tamatta toki, nani o shimasu ka.',
            vi: 'Lúc bị căng thẳng mệt mỏi thì Minh thường làm gì?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '好きな 音楽を 聴いたり、友達と 話したり します。おなかが すいた ときは 甘い ものを 食べます！',
            romaji: 'Suki na ongaku o kiitari, tomodachi to hanashitari shimasu.',
            vi: 'Mình nghe nhạc hoặc tán gẫu với bạn. Còn lúc đói là phải ăn đồ ngọt ngay!',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'はは、わかります！ あ、この 先の 店が おすすめですよ。ここから すぐです。',
            romaji: 'Haha, wakarimasu! A, kono saki no mise ga osusume desu yo. Koko kara sugu desu.',
            vi: 'Haha, hiểu quá luôn! À quán phía trước là quán ruột của mình đấy. Ngay gần đây thôi.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'どうやって 行くんですか。',
            romaji: 'Douyatte iku ndesu ka.',
            vi: 'Đi lối nào thế ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'あの 橋を 渡って まっすぐ 行くと、右に 本屋が あります。その 隣ですよ。',
            romaji: 'Ano hashi o watatte massugu iku to, migi ni honya ga arimasu. Sono tonari desu yo.',
            vi: 'Băng qua cây cầu kia rồi đi thẳng sẽ thấy tiệm sách bên phải, quán nằm ngay sát bên cạnh luôn.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hướng dẫn sử dụng máy bán vé tự động',
        context: 'Nhân viên nhà ga hướng dẫn anh Miller cách mua vé tàu',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'すみません、この 切符の 買い方が よく わからないんですが…',
            romaji: 'Sumimasen, kono kippu no kaikata ga yoku wakaranai ndesu ga...',
            vi: 'Xin lỗi anh, tôi không rõ cách mua vé ở máy này lắm...',
          },
          {
            speaker: 'Nhân viên',
            gender: 'male',
            jp: 'はい、お手伝いしますよ。まず お金を 入れて、行先の ボタンを 押してください。',
            romaji: 'Hai, otetsudai shimasu yo. Mazu okane o irete, ikisaki no botan o oshite kudasai.',
            vi: 'Vâng, để tôi giúp anh. Trước tiên anh bỏ tiền vào rồi bấm nút chọn ga đến nhé.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'この 青い ボタンを 押すと、切符が 出ますか。',
            romaji: 'Kono aoi botan o osu to, kippu ga demasu ka.',
            vi: 'Hễ bấm nút màu xanh này là vé sẽ nhả ra ạ?',
          },
          {
            speaker: 'Nhân viên',
            gender: 'male',
            jp: 'そうです。お釣りが ある ときは 切符と 一緒に 下から 出てきますよ。',
            romaji: 'Sou desu. Otsuri ga aru toki wa kippu to issho ni shita kara detekimasu yo.',
            vi: 'Đúng rồi ạ. Khi nào có tiền thừa thì nó sẽ ra cùng với vé ở khe bên dưới.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、出ました！ ありがとう ございました。',
            romaji: 'A, demashita! Arigatou gozaimashita.',
            vi: 'À, ra rồi! Cảm ơn anh nhiều lắm ạ.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本へ 来た ときの 気持ち',
      titleVi: 'Bài văn: Kỷ niệm lần đầu sang Nhật & lời khuyên cho người mới',
      paragraphs: [
        {
          jp: '初めて 日本へ 来た とき、言葉も わからないし 友達も 少なくて、少し 不安でした。',
          vi: 'Hồi mới sang Nhật lần đầu, tiếng chưa rành mà bạn bè cũng ít nên tôi khá lo lắng.',
        },
        {
          jp: '道に 迷った ときは いつも 駅員さんや 近くの 人に 聞きました。日本の 人は 地図を 見ながら ていねいに 教えてくれました。',
          vi: 'Những lúc bị lạc đường, tôi toàn hỏi nhân viên nhà ga hoặc người qua đường. Người Nhật vừa nhìn bản đồ vừa chỉ đường rất tận tình.',
        },
        {
          jp: 'この 町を 歩いて 一つ目の 交差点を 右へ 曲がると、すてきな カフェが あります。元気がない ときは よく そこで 休みます。',
          vi: 'Đi dọc phố này rồi rẽ phải ở ngã tư đầu tiên là gặp ngay một quán cà phê xinh xắn. Khi nào mệt mỏi tôi hay ghé vào đó nghỉ chân.',
        },
      ],
    },
  },

  // ======================== BÀI 24 ========================
  24: {
    scenes: [
      {
        title: 'Cảnh 1: Cảm ơn đồng nghiệp đã giúp chuyển nhà',
        context: 'Minh Anh kể lại với Lan chuyện mọi người giúp đỡ khi dọn sang phòng mới',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'ミンさん、きのう 引っ越し 無事に 終わった？ 大変だったでしょう。',
            romaji: 'Min-san, kinou hikkoshi buji ni owatta? Taihen datta deshou.',
            vi: 'Minh ơi, hôm qua chuyển nhà xong xuôi hết chứ? Chắc vất vả lắm nhỉ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、おかげさまで！ 田中さんが 車で 荷物を 運んで くれたんだよ。',
            romaji: 'Un, okagesama de! Tanaka-san ga kuruma de nimotsu o hakonde kureta nda yo.',
            vi: 'Ừ may nhờ mọi người hết đấy! Anh Tanaka lái xe chở đồ giúp mình luôn cơ.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'わあ、親切だね！ さとうさんも 来て くれたの？',
            romaji: 'Waa, shinsetsu da ne! Satou-san mo kite kureta no?',
            vi: 'Oa tốt bụng thế! Chị Sato cũng qua phụ à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、掃除を手伝って くれて、晩ごはんまで 作って くれました！ お礼に ベトナムの コーヒーを あげました。',
            romaji: 'Hai, souji o tetsudatte kurete, bangohan made tsukutte kuremashita!',
            vi: 'Ừ, chị ấy phụ dọn phòng xong còn nấu cho cả bữa tối nữa! Đáp lễ mình đã biếu chị ấy cà phê Việt Nam.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'すてきな 仲間が いっぱい いて よかったね。',
            romaji: 'Suteki na nakama gaippai ite yokatta ne.',
            vi: 'Có nhiều bạn tốt bên cạnh như vậy thật đáng quý quá.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Sửa lỗi tiếng Nhật & giúp bạn chuẩn bị thuyết trình',
        context: 'Miller nhờ chị Sato xem giúp bài phát biểu tiếng Nhật cho buổi họp lớn',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'さとうさん、すみません。明日の スピーチの 原稿を 見て くれませんか。',
            romaji: 'Satou-san, sumimasen. Ashita no supiichi no genkou o mite kuremasen ka.',
            vi: 'Chị Sato ơi, xin lỗi nhờ chị xem giúp tôi bản thảo bài phát biểu ngày mai được không?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ、いいですよ。さあ、ここに 見せてください。',
            romaji: 'Ee, ii desu yo. Saa, koko ni misete kudasai.',
            vi: 'Vâng, được chứ ạ. Đâu, anh đưa đây tôi xem giúp cho.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ありがとうございます。部長にも さっき 漢字の 読み方を 教えて もらいました。',
            romaji: 'Arigatou gozaimasu. Buchou ni mo sakki kanji no yomikata o oshiete moraimashita.',
            vi: 'Cảm ơn chị. Lúc nãy tôi cũng vừa được trưởng phòng chỉ cho cách đọc mấy chữ Kanji khó rồi.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'よく 書けていますよ！ この 一文だけ 少し 直しましょうか。',
            romaji: 'Yoku kakete imasu yo! Kono ichibun dake sukoshi naoshimashou ka.',
            vi: 'Anh viết tốt lắm đấy! Chỉ sửa nhẹ lại câu này một xíu cho mượt hơn nhé.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'わあ、本当だ。直して くれて すごく 分かりやすく なりました！',
            romaji: 'Waa, hontou da. Naoshite kurete sugoku wakariyasuku narimashita!',
            vi: 'Ồ đúng thật. Chị sửa giúp xong nghe trôi chảy hẳn ra!',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'みんなの やさしさに 感謝',
      titleVi: 'Bài văn: Biết ơn những người bạn tại Nhật',
      paragraphs: [
        {
          jp: 'わたしが 日本の 生活に 慣れる まで、周りの いろいろな 人が 助けて くれました。',
          vi: 'Cho đến khi quen dần với cuộc sống ở Nhật, rất nhiều người xung quanh đã tận tình giúp đỡ tôi.',
        },
        {
          jp: '風邪を ひいた ときには 隣の 部屋の 友達が おかゆを 作って 持ってきて くれました。日本人の 同僚には 仕事の 日本語を 何度も 教えて もらいました。',
          vi: 'Lúc bị cảm, bạn cùng tầng đã nấu cháo mang sang tận cửa. Đồng nghiệp Nhật cũng kiên nhẫn dạy tôi tiếng Nhật công sở rất nhiều lần.',
        },
        {
          jp: '今度は わたしが 後輩の ベトナム人たちに 分からない ことを 教えて あげたいと 思っています。',
          vi: 'Lần này tôi muốn trở thành người giúp đỡ lại các bạn đàn em Việt Nam mới sang những điều họ chưa rõ.',
        },
      ],
    },
  },

  // ======================== BÀI 25 ========================
  25: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về dự định tương lai & kế hoạch mưa nắng',
        context: 'Buổi tiệc chia tay ngắn trước khi kết thúc chặng Sơ cấp 1 N5',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'あした みんなと バーベキューですね！ でも もし 雨が 降ったら どうしますか。',
            romaji: 'Ashita minna to baabekyuu desu ne! Demo moshi ame ga futtara dou shimasu ka.',
            vi: 'Mai cả nhóm đi tiệc nướng rồi nhỉ! Mà nếu lỡ trời mưa thì tính sao đây?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '雨が 降っても、屋根が ある 公園だから 大丈夫ですよ。でも 晴れたら いいですね！',
            romaji: 'Ame ga futte mo, yane ga aru kouen dakara daijoubu desu yo. Demo haretara ii desu ne!',
            vi: 'Cho dù trời có mưa thì công viên đó có mái che nên vẫn ổn áp. Cơ mà nắng đẹp thì vẫn thích hơn!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'そうだね。ところで、ミンさんは 大学を 出たら どうする つもり？',
            romaji: 'Sou da ne. Tokoro de, Min-san wa daigaku o detara dou suru tsumori?',
            vi: 'Đúng thế. À nhân tiện Minh tốt nghiệp đại học xong tính làm gì tiếp?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '日本の IT企業で 働きたいです。N4も 合格したら もっと 自信が つきますね。',
            romaji: 'Nihon no IT kigyou de hatarakitai desu.',
            vi: 'Mình muốn làm việc tại công ty IT Nhật Bản. Nếu đỗ thêm N4 nữa chắc sẽ tự tin hơn nhiều.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いくら 漢字が 難しくても、ミンさんなら 絶対 合格できるよ。応援してるね！',
            romaji: 'Ikura kanji ga muzukashikute mo, Min-san nara zettai goukaku dekiru yo.',
            vi: 'Cho dù Kanji có khó thế nào thì Minh chắc chắn vẫn đỗ thôi. Tớ luôn cổ vũ cậu!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Lời chúc tạm biệt & tri ân đồng nghiệp',
        context: 'Miller chia tay đội dự án về nước nghỉ phép dài',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'みなさん、半年間 本当に お世話に なりました。',
            romaji: 'Minasan, hantoshikan hontou ni osewa ni narimashita.',
            vi: 'Mọi người ơi, nửa năm qua thật sự cảm ơn mọi người đã giúp đỡ tôi rất nhiều.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '寂しく なりますね。国へ 帰ったら、また 日本の ことも 思い出して くださいね。',
            romaji: 'Sabishiku narimasu ne. Kuni e kaettara, mata Nihon no koto mo omoidashite kudasai ne.',
            vi: 'Sẽ nhớ anh lắm đây. Về nước rồi anh nhớ giữ liên lạc và nhớ về Nhật Bản nhé.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'もちろんです！ 仕事が 落ち着いたら、来年 また みなさん に 会いに 来ます。',
            romaji: 'Mochiron desu! Shigoto ga ochitsuitara, rainen mata minasan ni ai ni kimasu.',
            vi: 'Chắc chắn rồi ạ! Khi nào công việc ổn thỏa, sang năm tôi sẽ quay lại thăm mọi người.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'お体に 気をつけて。空港に 着いたら、メッセージ くださいね！',
            romaji: 'Okarada ni ki o tsukete. Kuukou ni tsuitara, messeeji kudasai ne!',
            vi: 'Giữ gìn sức khỏe nhé anh. Đến sân bay thì nhắn tin cho tụi em hay nha!',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい、ありがとうございます。みなさんも お元気で！',
            romaji: 'Hai, arigatou gozaimasu. Minasan mo ogenki de!',
            vi: 'Vâng, cảm ơn tất cả mọi người. Chúc mọi người luôn mạnh khỏe nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '初級前半の まとめと これからの 目標',
      titleVi: 'Bài văn: Kết thúc chặng N5 & mục tiêu sắp tới',
      paragraphs: [
        {
          jp: 'きょうで 初級前半（N5レベル）の 25課が 終わります。最初は ひらがなさえ 読めなかったのに、今は 日常会話が できるように なりました。',
          vi: 'Hôm nay chúng ta đã hoàn thành trọn vẹn 25 bài Sơ cấp 1 (N5). Nhớ ngày đầu ngay cả Hiragana cũng chưa đọc nổi, giờ đã có thể giao tiếp hàng ngày rồi.',
        },
        {
          jp: '日本語の 勉強は いくら 難しくても、毎日 すこしずつ 続ければ 必ず 分かる ように なります。',
          vi: 'Việc học tiếng Nhật dù có khó khăn đến đâu, chỉ cần duy trì mỗi ngày một ít thì chắc chắn sẽ hiểu và nói trôi chảy.',
        },
        {
          jp: 'もし わからない ことが あったら、いつでも また 前の 課に 戻って 復習して ください。さあ、次の N4（26課）へ 進みましょう！',
          vi: 'Nếu còn chỗ nào chưa chắc, đừng ngại quay lại ôn nhanh các bài trước. Nào, giờ hãy sẵn sàng bước vào chặng đường N4 từ Bài 26 nhé!',
        },
      ],
    },
  },
};

