import type { NaturalLessonMedia } from './media-pack-types';

export const NATURAL_MEDIA_N4: Record<number, NaturalLessonMedia> = {
  // ======================== BÀI 26 ========================
  26: {
    scenes: [
      {
        title: 'Cảnh 1: Xin lời khuyên khi máy in công ty gặp sự cố',
        context: 'Minh Anh hỏi nhờ anh Tanaka vì máy in bị kẹt giấy',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、田中さん、すみません。今 ちょっと よろしいですか。',
            romaji: 'A, Tanaka-san, sumimasen. Ima chotto yoroshii desu ka.',
            vi: 'À anh Tanaka ơi, xin lỗi anh. Bây giờ anh có rảnh một chút không ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'はい、どうしたんですか。なんだか 困っている ようですね。',
            romaji: 'Hai, doushita ndesu ka.',
            vi: 'Ừ, có chuyện gì thế? Trông em có vẻ đang bối rối nhỉ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'コピー機の 調子が おかしいんです。紙が 詰まって しまって、動かなく なったんです。',
            romaji: 'Kopiiki no choushi ga okashii ndesu.',
            vi: 'Máy photo tự dưng dở chứng anh ạ. Giấy bị kẹt xong đứng im luôn rồi.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ああ、この 横の カバーを 開けて みてください。一緒に 直しましょう。',
            romaji: 'Aa, kono yoko no kabaa o akete mite kudasai.',
            vi: 'À, thử mở cái nắp bên hông này xem nào. Để anh sửa cùng cho.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとうございます！ 助かります。あと、日本語の スピーチ大会も どう 練習したら いいでしょうか。',
            romaji: 'Arigatou gozaimasu!',
            vi: 'Em cảm ơn anh nhiều! Mà hội thi hùng biện tiếng Nhật sắp tới, em nên luyện thế nào thì ổn anh nhỉ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '録音して 自分で 聞いて みるのが 一番 おすすめですよ。よかったら、原稿 チェックして いただけませんか、って 佐藤さんに 頼むと いいですよ。',
            vi: 'Thu âm rồi tự nghe lại là hiệu quả nhất đấy. Nhờ thêm chị Sato xem qua giúp bài viết nữa là yên tâm.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi lý do mang nhiều hành lý tại ga',
        context: 'Chị Sato bắt gặp anh Miller đang xách túi to ở sảnh ga',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、大きな 荷物ですね。どこかへ 旅行に 行くんですか。',
            vi: 'Anh Miller mang hành lý to thế. Anh chuẩn bị đi du lịch ở đâu à?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ええ、きょうの 午後から 3日間 大阪へ 出張なんです。',
            vi: 'Vâng, từ chiều nay tôi đi công tác ở Osaka 3 ngày đấy.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうですか！ 駅まで お送りしましょうか。雨が 降りそうですし。',
            vi: 'Ồ thế ạ! Trông trời sắp mưa rồi, anh đi cẩn thận nhé.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、もう タクシーを 呼んだので 大丈夫です。すみませんが、留守の あいだ この 書類を お願いして いただけませんか。',
            vi: 'À, tôi gọi taxi rồi nên không sao ạ. Xin lỗi trong lúc tôi đi vắng, chị giữ giúp tập hồ sơ này được không?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'はい、承知しました。気をつけて いってらっしゃい！',
            vi: 'Vâng, tôi rõ rồi ạ. Anh đi công tác thuận lợi nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本での ゴミ出しと 生活相談',
      titleVi: 'Bài văn: Nhờ giải đáp quy định phân loại rác tại Nhật',
      paragraphs: [
        {
          jp: '新しい マンションに 引っ越した ばかりの とき、ゴミの 出し方が よく 分からなくて 困っていたんです。',
          vi: 'Hồi mới chuyển sang chung cư mới, tôi từng rất lúng túng vì không rõ cách đổ rác ở đây.',
        },
        {
          jp: '管理人さんに 「燃えるゴミは どこに 出したら いいですか」と 相談すると、親切に 曜日ごとの ルールを 教えて くれました。',
          vi: 'Khi hỏi bác quản lý xem nên vứt rác đốt được ở đâu, bác đã chỉ dẫn rất tận tình quy định từng thứ trong tuần.',
        },
        {
          jp: 'わからない ことが あるときは、遠慮しないで 周りの 人に 聞くのが 一番ですね。',
          vi: 'Quả nhiên lúc không biết điều gì thì cứ mạnh dạn hỏi người xung quanh là cách tốt nhất.',
        },
      ],
    },
  },

  // ======================== BÀI 27 ========================
  27: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về những kỹ năng làm được bằng tiếng Nhật',
        context: 'Kenji ngạc nhiên khi thấy Minh Anh đọc tin tức tiếng Nhật',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさん、もう 日本の 新聞が 読めるんですね！ すごいなあ。',
            vi: 'Minh đã đọc được cả báo Nhật rồi cơ à! Đỉnh quá vậy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'いえいえ、まだ 簡単な 記事しか 読めませんよ。難しい 漢字は まだ ちょっと…',
            vi: 'Đâu có, mình mới đọc được tin đơn giản thôi. Mấy chữ Kanji khó vẫn chưa đọc nổi.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いや、十分 すごいですよ！ この 部屋からも 富士山が 見えますか。',
            vi: 'Không, thế là siêu rồi! Mà từ phòng này có nhìn thấy núi Phú Sĩ không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ええ、晴れた 日は きれいに 見えますよ！ 週末には 花火も 見られます。',
            vi: 'Có chứ, hôm nào trời quang là nhìn thấy rõ nét lắm! Cuối tuần còn xem được cả pháo hoa nữa.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'わあ、最高の ロケーションですね！',
            vi: 'Oa, vị trí phòng đẹp hết chỗ chê luôn!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Phân biệt khả năng nghe tự nhiên và đặt vé bảo tàng',
        context: 'Sato và Miller trao đổi về triển lãm công nghệ mới mở',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'さとうさん、先週 できた 美術館には もう 行きましたか。',
            vi: 'Chị Sato đã tới bảo tàng mới mở tuần trước chưa?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'はい、とても すてきでしたよ。ロビーでは やさしい クラシック音楽が 聞こえて、落ち着きます。',
            vi: 'Rồi ạ, tuyệt lắm anh. Ở sảnh còn nghe văng vẳng tiếng nhạc cổ điển dịu nhẹ rất thư thái.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '夜の ライトアップは 何時まで 見られますか。',
            vi: 'Buổi tối đèn chiếu sáng xem được đến mấy giờ thế chị?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '金曜と 土曜しか 見られませんが、夜 9時まで 開いていますよ。電話で 予約も できます。',
            vi: 'Chỉ xem được vào thứ Sáu và thứ Bảy thôi nhưng mở tới tận 9 giờ tối đấy. Gọi điện đặt trước cũng được.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'わかりました！ 今度の 金曜日に 予約してみます。',
            vi: 'Tôi hiểu rồi! Thứ Sáu tới tôi sẽ đặt thử xem.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'できる ことが 増えた 喜び',
      titleVi: 'Bài văn: Niềm vui khi khả năng giao tiếp ngày một tiến bộ',
      paragraphs: [
        {
          jp: '日本へ 来た ばかりの ころは、電話で 自分の 名前を 言う ことしか できませんでした。',
          vi: 'Hồi mới chân ướt chân ráo sang Nhật, gọi điện thoại tôi chỉ biết nói đúng tên mình.',
        },
        {
          jp: 'でも、毎日 会話の 練習を 続けたら、今では 店員さんの 説明も だいたい 聞き取れる ように なりました。',
          vi: 'Nhờ kiên trì luyện nói mỗi ngày, giờ tôi đã nghe hiểu được đại khái lời giải thích của nhân viên cửa hàng.',
        },
        {
          jp: '休みの 日は ベランダから きれいな 山が 見え、小鳥の 声も 聞こえます。こんな 日常が とても 好きです。',
          vi: 'Ngày nghỉ đứng ngoài ban công nhìn thấy núi non rõ mồn một, tai nghe tiếng chim hót ríu rít, cảm giác bình yên vô cùng.',
        },
      ],
    },
  },

  // ======================== BÀI 28 ========================
  28: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về thói quen học và chọn quán quen',
        context: 'Hai bạn trò chuyện ở quán cà phê yêu thích gần nhà ga',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミンさんは この 喫茶店に よく 来るんですか。',
            vi: 'Minh hay ghé quán cà phê này lắm à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ええ。ここは コーヒーも おいしいし、店員さんも 親切だし、よく ここで 勉強しています。',
            vi: 'Ừ. Ở đây cà phê vừa ngon, nhân viên lại thân thiện nên mình hay ngồi học bài lắm.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'たしかに 落ち着きますね。音楽を 聞きながら 勉強するんですか。',
            vi: 'Công nhận không gian dễ chịu thật. Cậu thường vừa nghe nhạc vừa học à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、小さい 音で 音楽を 聞きながら ノートを まとめます。たまに 散歩しながら 単語を 覚える ことも ありますよ。',
            vi: 'Ừ, mở nhạc nhỏ nhỏ rồi tóm tắt vào vở. Thỉnh thoảng mình còn vừa đi dạo vừa nhẩm từ vựng nữa.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'へえ、いい 勉強法ですね！ ぼくも 真似してみようかな。',
            vi: 'Ồ, cách học hay quá đấy! Chắc tớ cũng thử học theo xem sao.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi về khu phố & công việc hiện tại',
        context: 'Miller chia sẻ lý do chọn khu căn hộ hiện tại với chị Sato',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさんは いつも お昼に ご自身で 作った お弁当を 食べていますね。',
            vi: 'Anh Miller ngày nào trưa cũng ăn cơm hộp tự nấu nhỉ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ええ、健康にも いいし、節約にも なるし、毎朝 ニュースを 見ながら 作っていますよ。',
            vi: 'Vâng, vừa tốt cho sức khỏe lại vừa tiết kiệm nữa nên sáng nào tôi cũng vừa xem tin tức vừa nấu đấy.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '本当に まめですね！ 今住んでいる 街は どうですか。',
            vi: 'Chăm chỉ thật đấy! Khu phố anh đang sống thế nào?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '駅も 近いし、スーパーも 夜遅くまで 開いているし、すごく 暮らしやすいです。',
            vi: 'Vừa gần ga lại có siêu thị mở khuya, sống thoải mái lắm chị ạ.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'それは 何よりですね。今度 おすすめの お店 教えてくださいね。',
            vi: 'Thế thì còn gì bằng. Hôm nào chỉ em mấy quán ngon khu đó nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'わたしの 住んでいる 街の 魅力',
      titleVi: 'Bài văn: Sức hút của khu phố tôi đang sống',
      paragraphs: [
        {
          jp: 'わたしが 今 住んでいる 街は、緑も 多いし 交通も 便利だし、とても 住みやすい ところです。',
          vi: 'Khu phố tôi đang sống vừa nhiều cây xanh, giao thông lại thuận tiện nên cực kỳ dễ sống.',
        },
        {
          jp: '休みの 日の 朝は、好きな 音楽を 聞きながら 部屋の 掃除を します。そのあと 近所の 商店街を ゆっくり 歩きます。',
          vi: 'Sáng ngày nghỉ tôi vừa nghe bản nhạc yêu thích vừa dọn phòng. Xong xuôi tôi thong thả đi dạo khu chợ gần nhà.',
        },
        {
          jp: '商店街の 人は みんな 元気で 優しいので、いつも 会話が 楽しいです。わたしは この 街で ずっと 働いていきたいと 思っています。',
          vi: 'Mọi người ở khu phố mua sắm ai nấy đều cởi mở dễ mến nên lúc nào trò chuyện cũng vui. Tôi muốn gắn bó làm việc ở khu vực này lâu dài.',
        },
      ],
    },
  },

  // ======================== BÀI 29 ========================
  29: {
    scenes: [
      {
        title: 'Cảnh 1: Sự cố quên đồ trên tàu & trạng thái cửa hàng',
        context: 'Minh Anh hớt hải kể với Kenji chuyện bỏ quên ví lúc sáng',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'あれ、ミンさん、朝から どうしたの？ 顔色が ちょっと 悪いよ。',
            vi: 'Ủa Minh, sáng ra có chuyện gì vậy? Sắc mặt trông tái thế.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '大変なの！ 電車の 中に 定期券を 忘れて しまったんです…',
            vi: 'Toang rồi Kenji ơi! Sáng nay mình lỡ để quên vé tháng trên tàu điện mất rồi...',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ええっ！ それは 焦るね。すぐ 駅員さんに 連絡した？',
            vi: 'Hả?! Cuống thật đấy. Đã báo nhân viên nhà ga ngay chưa?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、すぐ 窓口で 聞いて みたよ。そしたら もう 次の 駅で 見つかって いました！',
            vi: 'Ừ mình ra quầy hỏi ngay rồi. Thế mà ở ga tiếp theo đã tìm thấy luôn rồi đấy!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'さすが 日本だね！ 見つかって 本当に よかった。帰りに 一緒に 取りに 行こうか。',
            vi: 'Đúng là Nhật Bản có khác! Tìm lại được là mừng quá rồi. Chiều về tớ đi lấy cùng cậu nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Kiểm tra văn phòng trước khi ra về',
        context: 'Anh Miller và chị Sato kiểm tra khóa cửa, máy lạnh trước giờ về',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、きょうの 資料作り もう 終わりましたか。',
            vi: 'Anh Miller ơi, tài liệu hôm nay anh làm xong hết chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい、さっき 全部 印刷して しまいましたよ。あとは 帰る だけです。',
            vi: 'Vâng, lúc nãy tôi in xong xuôi hết rồi ạ. Giờ chỉ việc đi về thôi.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '早いですね！ あ、ちょっと 待って。会議室の 窓が まだ 開いていますね。',
            vi: 'Nhanh thế! À khoan đã, cửa sổ phòng họp hình như vẫn đang mở kìa.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '本当だ。電気も ついた ままですよ。わたしが 閉めて 消して きますね。',
            vi: 'Đúng thật, đèn vẫn đang bật nguyên nữa. Để tôi vào đóng cửa và tắt điện ngay.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ありがとうございます。鍵も かかっているか 見てくださいね！',
            vi: 'Cảm ơn anh nhiều. Anh nhớ kiểm tra luôn xem cửa sau đã khóa chưa nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '電車での 忘れ物と 安心した 瞬間',
      titleVi: 'Bài văn: Sự cố bỏ quên đồ trên tàu ở Tokyo',
      paragraphs: [
        {
          jp: '先週の 火曜日、会社へ 行く 途中で 大事な かばんを 電車の 網棚に 忘れて しまいました。',
          vi: 'Thứ Ba tuần trước, trên đường đi làm tôi lỡ bỏ quên chiếc túi quan trọng trên giá để đồ của tàu điện.',
        },
        {
          jp: '中に パソコンも 財布も 入っていた ので、気づいた ときは 本当に まっ青に なりました。',
          vi: 'Trong túi có cả máy tính lẫn ví tiền nên lúc phát hiện ra mặt tôi cắt không còn giọt máu.',
        },
        {
          jp: '急いで 終点の 駅へ 電話したら、親切な 乗客が すでに 駅長室に 届けて くれて いました。日本は 落し物が 戻ってくる 素晴らしい 国だと 実感しました。',
          vi: 'Gọi gấp cho ga cuối thì hay tin có hành khách tốt bụng đã nhặt nộp lại phòng trực ban từ lúc nào rồi. Tôi thực sự cảm phục sự tử tế ở đất nước này.',
        },
      ],
    },
  },

  // ======================== BÀI 30 ========================
  30: {
    scenes: [
      {
        title: 'Cảnh 1: Chuẩn bị phòng họp cho đối tác quan trọng',
        context: 'Chị Sato và Minh Anh kiểm tra danh sách chuẩn bị trước giờ họp',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミンさん、もうすぐ お客様が いらっしゃいますね。会議室の 準備は どうですか。',
            vi: 'Minh ơi, khách sắp tới rồi nhỉ. Phòng họp chuẩn bị tới đâu rồi em?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい、テーブルの 上に もう 資料が 並べて あります。お茶も いつでも 出せるように して あります。',
            vi: 'Dạ trên bàn đã xếp sẵn tài liệu hết rồi ạ. Trà cũng pha sẵn chờ khách đến là mời luôn.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'さすが！ 黒板には きょうの スケジュールも 書いて ありますか。',
            vi: 'Chu đáo quá! Thế lịch trình hôm nay đã ghi lên bảng chưa em?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、すみません、まだ 書いて いません！ 今 すぐ 書いて おきますね。',
            vi: 'Ôi em xin lỗi, vẫn chưa viết ạ! Để em chạy vào viết sẵn ngay bây giờ.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'お願いね。終わったら いったん イスも 元に 戻して おきましょうね。',
            vi: 'Nhờ em nhé. Xong việc nhớ xếp lại ghế về chỗ cũ cho gọn nha.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Chuẩn bị đồ đạc cho chuyến du lịch xa',
        context: 'Tanaka và Miller trao đổi kinh nghiệm chuẩn bị đi du lịch',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ミラーさん、来週の 出張の 準備は もう 進んでいますか。',
            vi: 'Anh Miller, việc chuẩn bị cho chuyến công tác tuần sau xong xuôi chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい、新幹線の チケットは もう 予約して おきました。ホテルも 確認済みです。',
            vi: 'Rồi ạ, vé Shinkansen tôi đã đặt sẵn trước rồi. Khách sạn cũng xác nhận xong hết.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ばっちりですね。あそこの ガイドブックも わたしの 机に 置いて ありますから、持って行って ください。',
            vi: 'Chắc chắn quá rồi. Trên bàn tôi có để sẵn cuốn cẩm nang chỗ đó đấy, anh cầm theo đọc nhé.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ありがとうございます！ あと、名刺が 少なく なったので 補充して おきます。',
            vi: 'Cảm ơn anh nhiều! À danh thiếp gần hết rồi nên tôi đi lấy thêm sẵn vào hộp luôn.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'それは 大事ですね。いい 仕事に なりますように！',
            vi: 'Cẩn thận thế là đúng đấy. Chúc chuyến đi thành công tốt đẹp!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '旅行 まえの 楽しい 準備',
      titleVi: 'Bài văn: Chuẩn bị chu đáo trước mỗi chuyến đi xa',
      paragraphs: [
        {
          jp: 'わたしは 旅行に 行く まえに、いつも 早めに 準備を して おきます。壁に 旅行の 予定表も 貼って あります。',
          vi: 'Trước mỗi chuyến du lịch, tôi luôn có thói quen chuẩn bị mọi thứ từ sớm. Trên tường phòng tôi còn dán sẵn bảng lịch trình nữa.',
        },
        {
          jp: 'まず 行きたい お店や 観光地を 調べて おいて、インターネットで ホテルの 予約も 済ませて おきます。',
          vi: 'Trước hết tôi tra sẵn mấy quán ngon và điểm tham quan, rồi đặt trước khách sạn qua mạng cho yên tâm.',
        },
        {
          jp: '旅行から 帰ったら、撮った 写真を パソコンの フォルダに 整理して おきます。こう すれば、いつでも 楽しい 思い出を 見返せますね。',
          vi: 'Đi chơi về rồi tôi lại cất xếp gọn gàng ảnh chụp vào thư mục máy tính. Làm vậy lúc nào cũng mở xem lại kỷ niệm thật dễ dàng.',
        },
      ],
    },
  },

  // ======================== BÀI 31 ========================
  31: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về dự định sau khi tốt nghiệp',
        context: 'Hai bạn sinh viên uống trà và tâm sự về dự định năm tới',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさん、卒業した あと どう する つもり？',
            vi: 'Minh ơi, sau khi tốt nghiệp cậu dự định làm gì thế?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'できれば 日本の 会社に 就職しようと 思っているんだ。そのために 今 面接の 練習を してるよ。',
            vi: 'Nếu được mình đang tính xin vào làm ở công ty Nhật luôn. Vì thế dạo này mình đang luyện phỏng vấn đấy.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'いいね！ きっと いい 会社に 入れるよ。夏休みは 国へ 帰る 予定？',
            vi: 'Tuyệt đấy! Chắc chắn cậu sẽ vào được công ty tốt thôi. Thế nghỉ hè có lịch về nước không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ううん、今年は 帰らない つもりだよ。8月に インターンシップに 参加する 予定なんだ。',
            vi: 'Không, năm nay mình định không về đâu. Tháng 8 có lịch tham gia kỳ thực tập rồi.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'すごい 計画だね！ 休憩しようよ、今度 ラーメンでも 食べに 行こう。',
            vi: 'Kế hoạch chỉn chu ghê! Khi nào rảnh đi ăn mì ramen xả hơi nha.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Lịch trình công tác của công ty tháng tới',
        context: 'Anh Miller và chị Sato kiểm tra kế hoạch công tác và kỳ thi',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、来月の 展示会は 予定どおり 金曜日から 始まりますか。',
            vi: 'Anh Miller, hội chợ triển lãm tháng tới vẫn khai mạc vào thứ Sáu theo đúng lịch trình chứ ạ?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'はい、10日から 3日間 開かれる 予定です。わたしも 2日目まで 会場に 行く つもりです。',
            vi: 'Vâng, dự kiến diễn ra 3 ngày từ mùng 10. Tôi cũng định có mặt ở hội trường hết ngày thứ 2.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '新しい パンフレットは もう 完成しましたか。',
            vi: 'Tập giới thiệu sản phẩm mới đã hoàn thiện hết chưa anh?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'まだ 最後の 確認が 終わって いません。あしたの 朝 一番で チェックしようと 思っています。',
            vi: 'Vẫn chưa duyệt xong bước cuối cùng chị ạ. Sáng mai vào việc tôi định kiểm tra đầu tiên luôn.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '了解です。わたしも お手伝いしますね！',
            vi: 'Em rõ rồi. Có gì em phụ một tay luôn nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '来年の 計画と わたしの 夢',
      titleVi: 'Bài văn: Kế hoạch năm tới & ước mơ nghề nghiệp',
      paragraphs: [
        {
          jp: 'あと 半年で 日本語学校を 卒業します。卒業後は 日本の 専門学校で ITと デザインを もっと 勉強しようと 思っています。',
          vi: 'Chỉ còn nửa năm nữa thôi là tôi tốt nghiệp trường Nhật ngữ rồi. Sau khi tốt nghiệp, tôi định học sâu hơn về IT và thiết kế ở trường chuyên môn Nhật.',
        },
        {
          jp: '来月の 初めに 大切な 入学試験が ある 予定です。今は 遊ばないで、毎日 2時間ずつ 過去問題を 解く つもりです。',
          vi: 'Đầu tháng tới dự kiến có kỳ thi đầu vào rất quan trọng. Hiện tại tôi dự tính không la cà chơi bời mà dành mỗi ngày 2 tiếng giải đề năm trước.',
        },
        {
          jp: '将来は 日本と ベトナムを つなぐ プロジェクトで 活躍したいです。その 日まで 諦めずに 頑張って いこうと思います。',
          vi: 'Tương lai tôi muốn làm cầu nối trong các dự án hợp tác giữa Nhật Bản và Việt Nam. Cho tới ngày đó tôi quyết tâm không bỏ cuộc.',
        },
      ],
    },
  },

  // ======================== BÀI 32 ========================
  32: {
    scenes: [
      {
        title: 'Cảnh 1: Cho lời khuyên khi bạn bị cảm lạnh & dự báo thời tiết',
        context: 'Lan thấy Minh Anh hắt hơi liên tục nên khuyên giữ sức khỏe',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'ミンさん、さっきから せきが 出てるよ。大丈夫？ 熱は ない？',
            vi: 'Minh ơi, nãy giờ thấy ho suốt thế. Ổn không? Có sốt không đấy?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、熱は ないんだけど、ちょっと だるいかも しれない。',
            vi: 'Ừ không sốt đâu nhưng người hơi uể oải một chút.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'きょうは 早く 帰って 寝た ほうが いいよ。夜更かしは しない ほうが いい。',
            vi: 'Hôm nay về sớm nghỉ ngơi đi thì hơn. Đừng có thức khuya nữa đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとう。そうするよ。午後から 雪が 降る でしょうね。寒く なってきた。',
            vi: 'Cảm ơn Lan nhé. Mình cũng định thế. Chiều nay chắc có tuyết rơi đấy, bắt đầu lạnh buốt rồi.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'もしかしたら 電車が 遅れるかも しれないから、早めに 出ようね！',
            vi: 'Không chừng tàu điện còn bị trễ nữa đấy, thu dọn về sớm thôi nào!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Suy đoán nguyên nhân sự việc & hỏi chọn dịch vụ',
        context: 'Tanaka và Miller bàn chuyện giao thông buổi sáng & cách chọn laptop',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'きょうの 朝、駅前が すごく 混んで いましたね。何か あったんでしょうか。',
            vi: 'Sáng nay khu vực trước ga đông nghẹt luôn anh nhỉ. Không biết có chuyện gì thế?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ああ、近所で マラソン大会が あって 道路が 通行止めに なったかも しれませんね。',
            vi: 'À, có lẽ gần đây tổ chức giải chạy marathon nên đường bị chặn tạm thời đấy.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'なるほど。ところで、会社用の 新しい パソコンは どれを 選んだら いいでしょう。',
            vi: 'Ra vậy. Nhân tiện máy tính mới cho văn phòng nên chọn dòng nào ổn anh nhỉ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '10万円で 十分 いい モデルが 買える でしょう。軽くて 電池が 長持ちする タイプを 選んだ ほうが いいですよ。',
            vi: 'Tầm 10 man yên chắc chắn mua được mẫu xịn rồi. Nên chọn loại nhẹ mà pin trâu một chút cho tiện mang đi lại.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'そうですね！ その 条件で 探してみます。',
            vi: 'Hợp lý đấy ạ! Để tôi tìm thử theo tiêu chí đó.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '冬の 天気と 体調管理',
      titleVi: 'Bài văn: Dự báo thời tiết mùa đông & lời khuyên sức khỏe',
      paragraphs: [
        {
          jp: '天気予報に よると、あしたの 朝は きょうより ずっと 寒く なる でしょう。もしかしたら、山沿いでは 初雪が 降るかも しれません。',
          vi: 'Theo dự báo thời tiết, sáng mai trời sẽ rét hơn hôm nay rất nhiều. Không chừng vùng ven núi còn có tuyết đầu mùa.',
        },
        {
          jp: 'こういう 季節は 風邪を ひきやすいので、無理して 薄着を しない ほうが いいです。外へ 出るときは 温かい マフラーを 巻いた ほうが 安心です。',
          vi: 'Vào thời điểm này rất dễ cảm lạnh nên không nên mặc mỏng phong phanh. Ra đường cứ quấn thêm khăn ấm cho chắc chắn.',
        },
        {
          jp: '手洗いと うがいを 毎日 続ければ、きっと 元気に 冬を 乗り越えられる でしょう。',
          vi: 'Chỉ cần duy trì rửa tay và súc họng mỗi ngày, chắc chắn chúng ta sẽ vượt qua mùa đông thật khỏe mạnh.',
        },
      ],
    },
  },

  // ======================== BÀI 33 ========================
  33: {
    scenes: [
      {
        title: 'Cảnh 1: Đọc biển báo công cộng & hỏi nghĩa chữ Kanji',
        context: 'Minh Anh hỏi bạn Tanaka ý nghĩa mấy biển báo ngoài công viên',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '田中さん、あそこに 「立入禁止」と 書いて ありますね。あれは 何と 読むんですか。',
            vi: 'Anh Tanaka ơi, đằng kia có ghi biển 「立入禁止」 kìa. Chữ đó đọc thế nào và nghĩa là gì ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ああ、あれは 「たちいりきんし」と 読みます。「中に 入るな」と いう 意味ですよ。工事中で 危ないからです。',
            vi: 'À, chữ đó đọc là "tachiiri kinshi". Nghĩa là "Cấm không được bước vào trong" đấy, vì đang thi công nguy hiểm.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'なるほど！ じゃあ、あっちの 青い 「押す」と いう マークは？',
            vi: 'Ra thế! Thế ký hiệu màu xanh 「押す」 kia thì sao ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '「おす」ですよ。ドアを 「引くな、押せ」って ことですね。',
            vi: 'Là "osu" đấy. Nghĩa là "đừng kéo, hãy đẩy cửa vào" ấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '短い 漢字だけで いろいろな 意味が 分かるんですね。おもしろい！',
            vi: 'Chỉ vài chữ Kanji ngắn mà truyền tải được bao nhiêu thông điệp. Thú vị thật!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Truyền đạt lời nhắn của sếp ở văn phòng',
        context: 'Chị Sato báo lại lời dặn của trưởng phòng cho anh Miller',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、さっき 部長から お電話が ありましたよ。',
            vi: 'Anh Miller ơi, lúc nãy trưởng phòng vừa gọi điện tới đấy ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、そうですか。すみません、席を 外していて… 何と おっしゃって いましたか。',
            vi: 'Ồ thế ạ. Xin lỗi lúc nãy tôi rời bàn một lát... Sếp nói gì thế chị?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '「きょうの 午後 4時までに 見積書を 送れ」と 言って いました。あと「無理するな」とも おっしゃっていましたよ。',
            vi: 'Sếp bảo "Gửi bảng báo giá trước 4 giờ chiều hôm nay", và cũng nhắn thêm "Đừng cố quá sức nhé" nữa ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'わかりました！ あとで 部長に 確認した と 伝えて いただけませんか。',
            vi: 'Tôi rõ rồi ạ! Lát nữa chị nhắn giúp sếp là tôi đã nắm thông tin rồi được không?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'もちろんです。頑張ってくださいね！',
            vi: 'Tất nhiên rồi ạ. Anh cố lên nhé!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本の 街で よく 見る 標識',
      titleVi: 'Bài văn: Những biển báo ngắn gọn thường thấy trên phố Nhật',
      paragraphs: [
        {
          jp: '日本の 駅や 道路を 歩くと、短い 漢字で 書かれた 標識が たくさん あります。',
          vi: 'Đi bộ quanh ga tàu hay đường phố Nhật Bản, ta sẽ thấy rất nhiều biển báo được viết cực kỳ súc tích bằng chữ Kanji.',
        },
        {
          jp: '例えば、「止まれ」は 「ここで 止まりなさい」と いう 命令形です。「駐車禁止」は 「ここに 車を 止めるな」と いう 意味です。',
          vi: 'Ví dụ chữ 「止まれ」 chính là dạng mệnh lệnh "Hãy dừng lại tại đây". Còn 「駐車禁止」 nghĩa là "Cấm đỗ xe ở đây".',
        },
        {
          jp: 'これらの 表現を 覚えると、街の ルールが 一目で 分かる ように なり、生活が もっと 安全に なります。',
          vi: 'Khi ghi nhớ được các cụm chữ này, bạn sẽ hiểu ngay quy định nơi công cộng chỉ trong nháy mắt và sinh hoạt an toàn hơn nhiều.',
        },
      ],
    },
  },

  // ======================== BÀI 34 ========================
  34: {
    scenes: [
      {
        title: 'Cảnh 1: Nấu món ăn Nhật đúng theo hướng dẫn',
        context: 'Chị Sato chỉ Minh Anh cách làm cơm nắm và pha trà xanh',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'さとうさん、おいしい 日本茶を いれる コツって ありますか。',
            vi: 'Chị Sato ơi, có bí quyết nào để pha trà Nhật thật ngon không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'はい、とても 簡単ですよ。まず お湯を 少し 冷ました あとで 茶葉を 入れて ください。',
            vi: 'Có chứ, đơn giản lắm. Trước hết để nước sôi nguội bớt rồi hãy cho lá trà vào nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、熱湯の ままじゃ ダメなんですね！',
            vi: 'À, không được đổ trực tiếp nước đang sôi sùng sục đúng không chị!',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうです。急須の 説明書の とおりに 1分ほど 待って みてください。甘みが 出ますよ。',
            vi: 'Đúng rồi. Em cứ chờ khoảng 1 phút đúng theo hướng dẫn trên ấm trà xem, vị ngọt thanh sẽ ra ngay.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わあ、すごく いい 香り！ 砂糖を 入れないで 飲むのが おいしいですね。',
            vi: 'Oa, thơm nức luôn! Uống không bỏ đường thế này đúng là ngon tuyệt!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Lắp ráp kệ sách mới mua',
        context: 'Kenji và Yamada cùng lắp chiếc kệ sách đặt mua online',
        lines: [
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'けんじ、この 本棚 部品が 多くて 難しそうだね。',
            vi: 'Kenji này, cái kệ sách này nhiều linh kiện trông khó lắp phết nhỉ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: '焦らないで、図の とおりに 一つずつ 組み立てよう。まず 番号を 確認した あとで ネジを 締めよう。',
            vi: 'Bình tĩnh nào, cứ lắp từng mảnh một đúng theo hình vẽ đi. Kiểm tra số thứ tự xong rồi mới vặn ốc nhé.',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'オッケー。ドライバーを 使わないで 手だけで 締められる ところも あるんだね。',
            vi: 'Ok. Hóa ra cũng có chỗ vặn bằng tay mà không cần dùng tua vít nhỉ.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: '本当だ。ほら、僕が 今 やった とおりに この 板を はめてみて。',
            vi: 'Thật luôn. Đây nè, cậu thử lắp tấm gỗ này y hệt như cách tớ vừa làm đi.',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'おお、ぴったり はまった！ 思ったより 早く できそうだね。',
            vi: 'Ồ khít vừa in luôn! Có vẻ sẽ xong nhanh hơn tưởng tượng đấy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '初めての 和食作り',
      titleVi: 'Bài văn: Lần đầu tự nấu món ăn Nhật theo công thức',
      paragraphs: [
        {
          jp: 'きのう、日本の カレーを 作る ために レシピを 見ながら 料理しました。',
          vi: 'Hôm qua tôi vừa xem công thức vừa tự nấu món cà ri Nhật.',
        },
        {
          jp: 'まず 動画を 見た あとで、レシピに 書いてある とおりに 野菜を 切って 炒めました。いつもは にんじんを 入れるんですが、きのうは 入れないで 作ってみました。',
          vi: 'Đầu tiên sau khi xem hết video hướng dẫn, tôi thái và xào rau củ y hệt như ghi trong công thức. Bình thường hay cho cà rốt nhưng hôm qua tôi thử nấu không bỏ cà rốt.',
        },
        {
          jp: '手順の とおりに 作ったら、初めて なのに びっくりする ほど おいしく できました。次は お好み焼きにも 挑戦したいです。',
          vi: 'Làm đúng theo từng bước chỉ dẫn nên tuy là lần đầu mà ngon đến ngạc nhiên. Lần tới tôi muốn thử làm món bánh xèo Okonomiyaki xem sao.',
        },
      ],
    },
  },

  // ======================== BÀI 35 ========================
  35: {
    scenes: [
      {
        title: 'Cảnh 1: Hỏi lời khuyên về du lịch hoa anh đào',
        context: 'Minh Anh hỏi thầy Tanaka thời điểm đẹp nhất đi ngắm hoa ở Kyoto',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '先生、桜の 季節に 京都へ 行きたいんですが、いつ 行けば いいですか。',
            vi: 'Thầy ơi, em muốn đi Kyoto vào mùa hoa anh đào thì đi tầm nào là đẹp nhất ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '京都なら、3月の 終わりか 4月の 初めが 一番 きれいですよ。',
            vi: 'Nếu là Kyoto thì tầm cuối tháng 3 hoặc đầu tháng 4 là rực rỡ nhất đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'でも、その 時期は 人が 多そうですね。',
            vi: 'Nhưng mùa đó chắc đông đúc lắm thầy nhỉ.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ええ。でも 朝 早く 起きて 行けば、静かに ゆっくり 見られますよ。ホテルは 予約が 早ければ 早いほど 安くなります。',
            vi: 'Ừ. Nhưng nếu chịu khó dậy sớm đi từ sáng tinh mơ thì ngắm thư thái yên tĩnh lắm. Đặt khách sạn càng sớm thì giá càng rẻ đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わかりました！ きょうのうちに 調べて 予約してみます。',
            vi: 'Em rõ rồi ạ! Tối nay về em tìm đặt thử luôn.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Trao đổi về hiệu quả việc học ngôn ngữ',
        context: 'Hai người bạn chia sẻ kinh nghiệm luyện nghe tiếng Nhật',
        lines: [
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'やまださん、英語の 勉強は どう？ 上達した？',
            vi: 'Yamada ơi, việc học tiếng Anh sao rồi? Lên trình chưa?',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'うーん、単語を 覚えれば 覚えるほど 楽しく なるよ。でも 会話は まだ 緊張するな。',
            vi: 'Ừm, công nhận càng nhớ nhiều từ vựng càng thấy hứng thú hơn. Cơ mà lúc giao tiếp vẫn hơi run.',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: '英会話なら、毎週 金曜日に 駅前で 交流会が あるよ。一緒に 参加してみない？',
            vi: 'Nếu muốn luyện nói tiếng Anh thì thứ Sáu hàng tuần trước ga có câu lạc bộ giao lưu đấy. Tham gia chung không?',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: '本当？ 初心者でも 大丈夫なら、ぜひ 行ってみたい！',
            vi: 'Thật á? Nếu người mới bắt đầu cũng tham gia được thì nhất định tớ muốn đi thử!',
          },
          {
            speaker: 'Karina',
            gender: 'female',
            jp: 'もちろん！ みんな 優しいから 安心だよ。',
            vi: 'Chắc chắn rồi! Mọi người thân thiện lắm nên yên tâm nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '上達すれば するほど 楽しく なる',
      titleVi: 'Bài văn: Càng rèn luyện càng thấy thú vị',
      paragraphs: [
        {
          jp: '外国語でも スポーツでも、最初は なかなか うまく いかない ものです。しかし 毎日 続けて いれば、必ず 変化が 現れます。',
          vi: 'Dù là ngoại ngữ hay thể thao, ban đầu lúc nào cũng chật vật khó thành thục. Nhưng chỉ cần kiên trì mỗi ngày, chắc chắn thay đổi tích cực sẽ xuất hiện.',
        },
        {
          jp: '使えば 使うほど 自然な 言い方が 身に つきますし、間違いを 恐れなければ 会話の チャンスも 増えます。',
          vi: 'Càng dùng nhiều thì cách nói tự nhiên càng ngấm vào mình, và nếu không sợ mắc lỗi thì cơ hội giao tiếp cũng tăng lên rõ rệt.',
        },
        {
          jp: '日本の 友達を 作りたい なら、地域の イベントに 顔を出して みるのが おすすめです。',
          vi: 'Nếu muốn kết bạn với người Nhật, bạn nên thử tham gia các sự kiện cộng đồng tại địa phương xem sao.',
        },
      ],
    },
  },

  // ======================== BÀI 36 ========================
  36: {
    scenes: [
      {
        title: 'Cảnh 1: Nỗ lực cải thiện sức khỏe và thói quen ăn uống',
        context: 'Sato hỏi thăm thói quen sinh hoạt mới rất điều độ của anh Miller',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、最近 すごく 健康そうに なりましたね！ 何か 特別な ことを してるんですか。',
            vi: 'Anh Miller dạo này trông khỏe khoắn hẳn ra nhỉ! Anh có bí quyết gì đặc biệt thế?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '実は 先月から、毎朝 30分 歩くように しているんです。夜も 甘い 物を 食べないように しています。',
            vi: 'Thật ra từ tháng trước tôi cố gắng duy trì thói quen đi bộ 30 phút mỗi sáng, tối cũng kiêng đồ ngọt luôn.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'すごい！ だから 顔色が いいんですね。日本語の ほうは どうですか。',
            vi: 'Siêu thế! Thảo nào sắc mặt rạng rỡ hẳn. Thế còn tiếng Nhật dạo này sao rồi anh?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'おかげで、日本の ドラマも 字幕なしで だいたい 分かるように なりましたよ！',
            vi: 'Nhờ kiên trì nên giờ xem phim Nhật không cần phụ đề tôi cũng hiểu được kha khá rồi đấy!',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'わあ、本当に 素晴らしい 進歩ですね！',
            vi: 'Oa, tiến bộ vượt bậc thật sự luôn ấy ạ!',
          },
        ],
      },
      {
        title: 'Cảnh 2: Ngồi bàn đầu & dặn dò nhắc nhở trong lớp học',
        context: 'Kenji và Minh Anh ngồi cùng trong phòng hội thảo đông người',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'きょうは 会場が 広いですね。前の 席に 座りましょうか。',
            vi: 'Hôm nay hội trường rộng ghê nhỉ. Mình lên ngồi hàng ghế đầu nhé?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'そうだね。先生の 声が よく 聞こえるように、なるべく 前へ 行こう。',
            vi: 'Ừ đúng rồi. Lên sát phía trước để nghe rõ giọng thầy giảng nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、忘れ物を しないように、最後に 机の 周りも チェックしようね。',
            vi: 'À nhớ chú ý đừng để quên đồ lúc ra về nhé.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'オッケー。そういえば、ミンさんも 最近 パソコンでの タイピングが すごく 速く なったね。',
            vi: 'Ok luôn. Mà công nhận dạo này Minh gõ máy tính bằng tiếng Nhật nhanh hẳn lên rồi đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ほんと？ 毎日 少しずつ メモを 取るように しているからかな。',
            vi: 'Thật hả? Chắc tại ngày nào mình cũng cố gắng ghi chú bằng tiếng Nhật một ít đấy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '毎日の 小さな 習慣',
      titleVi: 'Bài văn: Sức mạnh của những thói quen nhỏ mỗi ngày',
      paragraphs: [
        {
          jp: '以前、わたしは 電車が 遅れるたびに イライラして、朝ごはんも 食べずに 会社へ 走って いました。',
          vi: 'Trước đây, tôi thường xuyên vội vã bỏ cả bữa sáng để chạy cho kịp tàu đi làm.',
        },
        {
          jp: 'そこで 半年前から、夜 11時までには 布団に 入るように しました。そして 朝 15分 早く 起きられる ように 目覚ましを セットしています。',
          vi: 'Vì thế nửa năm nay tôi tập thói quen lên giường đi ngủ trước 11 giờ tối, và đặt báo thức để dậy sớm được hơn 15 phút.',
        },
        {
          jp: '今では ゆっくり 新聞を 読んだり お茶を 飲んだり できるように なり、毎日の 生活に 余裕が 生まれました。',
          vi: 'Giờ đây tôi đã có thể thong thả đọc báo nhâm nhi trà sáng, cuộc sống trở nên thư thái hơn rất nhiều.',
        },
      ],
    },
  },

  // ======================== BÀI 37 ========================
  37: {
    scenes: [
      {
        title: 'Cảnh 1: Tâm sự chuyện bị ướt mưa & được sếp khen',
        context: 'Yamada kể chuyện buổi sáng đi làm gặp xui xẻo nhẹ nhưng lại được tin vui',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'やまださん、今朝 スーツが 少し 濡れて いませんでしたか。',
            vi: 'Anh Yamada ơi, sáng nay áo vest của anh hơi bị ướt đúng không ạ?',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'いやあ、参ったよ！ 駅を 出た ところで にわか雨に 降られて しまったんだ。',
            vi: 'Ôi khổ quá đi! Vừa bước ra khỏi ga thì gặp ngay trận mưa rào bất chợt.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'それは 大変でしたね… 風邪 ひかないで くださいね。',
            vi: 'Khổ thân anh quá... Cẩn thận kẻo cảm lạnh đấy ạ.',
          },
          {
            speaker: 'Yamada',
            gender: 'male',
            jp: 'ありがとう。でも その あと いい ことも あったよ！ 先週の 企画書が 部長に ほめられたんだ。',
            vi: 'Cảm ơn em. Nhưng sau đó lại có chuyện vui bù lại nhé! Bản kế hoạch tuần trước vừa được trưởng phòng khen nức nở luôn.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わあ、おめでとう ございます！ 頑張って 作った かいが ありましたね。',
            vi: 'Oa, chúc mừng anh nhiều! Bao công sức thức làm coi như xứng đáng quá rồi.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Tham quan di tích lịch sử & kiến trúc Nhật',
        context: 'Sato giới thiệu với Miller về ngôi chùa cổ khi đi tham quan cùng công ty',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'わあ、すごく 立派な お寺ですね！ いつごろ 建てられたんですか。',
            vi: 'Oa ngôi chùa này trang nghiêm quá! Nó được xây từ khoảng bao giờ thế chị?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '約 400年前に 建てられたと 言われて います。何度も 修理されて 大切に 守られて きました。',
            vi: 'Nghe nói được xây từ khoảng 400 năm trước đấy anh. Dù qua nhiều lần trùng tu nhưng vẫn được giữ gìn rất cẩn thận.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'すごい 歴史ですね。あ、ここで 使われている 木材も 特別なんですか。',
            vi: 'Bề dày lịch sử đáng nể thật. À loại gỗ được dùng ở đây cũng đặc biệt lắm hả chị?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ、日本の 伝統的な 大工さんに よって 釘を 一本も 使わずに 作られた そうですよ。',
            vi: 'Vâng, nghe kể do các nghệ nhân mộc truyền thống Nhật dựng lên mà không dùng lấy một chiếc đinh nào đâu.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '信じられない 技術ですね！ 世界中の 人に 注目される わけですね。',
            vi: 'Kỹ thuật siêu phàm thật! Thảo nào được du khách khắp thế giới ngưỡng mộ đến vậy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '世界中で 愛される 日本の アニメと 技術',
      titleVi: 'Bài văn: Sức lan tỏa toàn cầu của văn hóa & sản phẩm Nhật',
      paragraphs: [
        {
          jp: '日本の 伝統工芸や アニメーションは、今や 世界中の 多くの 国へ 輸出され、たくさんの 人々に 親しまれています。',
          vi: 'Đồ thủ công truyền thống và hoạt hình Nhật Bản ngày nay được xuất khẩu tới vô số quốc gia và được đông đảo công chúng yêu mến.',
        },
        {
          jp: '有名な 漫画家の 先生に よって 生み出された 作品は、何十もの 言語に 翻訳されて 読まれて います。',
          vi: 'Những tác phẩm do các họa sĩ manga nổi tiếng sáng tác đều được dịch sang hàng chục thứ tiếng để độc giả toàn cầu thưởng thức.',
        },
        {
          jp: 'また 国際会議や 文化祭も 各地で 開かれて おり、人と 人が つながる すてきな 場に なっています。',
          vi: 'Bên cạnh đó, các hội nghị quốc tế và ngày hội giao lưu văn hóa cũng liên tục được tổ chức khắp nơi, trở thành cầu nối tuyệt vời giữa mọi người.',
        },
      ],
    },
  },

  // ======================== BÀI 38 ========================
  38: {
    scenes: [
      {
        title: 'Cảnh 1: Nói chuyện sở thích & kỷ niệm hay quên',
        context: 'Kenji và Minh Anh tám chuyện trên đường đi tập thể thao',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさんは 本当に 料理を 作るのが 上手だね。きょうの お弁当も おいしそう！',
            vi: 'Minh đúng là khéo tay nấu ăn thật đấy. Hộp cơm hôm nay trông ngon mắt quá!',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとう。休みの 日に 新しい レシピを 試すのが 好きなんです。あ、しまった！',
            vi: 'Cảm ơn cậu. Cuối tuần mình thích mày mò thử công thức mới lắm. Ối, chết rồi!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'どうしたの？ 何か 忘れた？',
            vi: 'Sao thế? Lại quên gì à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、きょう 図書館に 本を 返すのを すっかり 忘れて た！',
            vi: 'Ừ, sáng nay mình quên béng mất việc phải mang sách trả cho thư viện!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'あはは、まだ 午後も 開いてるから 昼休みに 一緒に 出しに 行こう。',
            vi: 'Haha, buổi chiều vẫn mở cửa mà, tí giờ nghỉ trưa bọn mình cùng qua trả luôn.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thông tin mới & nhấn mạnh điểm quan trọng',
        context: 'Lan kể cho chị Sato nghe tin vui về quán ăn Việt Nam mới khai trương',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'さとうさん、先週 駅の 南口に ベトナム料理の 店が できたのを 知っていますか。',
            vi: 'Chị Sato ơi, chị có biết tuần trước ở cửa nam nhà ga mới mở một quán ăn Việt Nam không?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'えっ、本当ですか！ 知らなかったわ。バインミーも 食べられるのかしら。',
            vi: 'Ủa thật á em! Chị chưa biết luôn ấy. Ở đó có bán cả bánh mì không nhỉ?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'はい、本場の 味ですよ！ お店を 開いたのは わたしの 大学の 先輩なんです。',
            vi: 'Có chứ ạ, chuẩn vị quê hương luôn! Người mở quán chính là tiền bối cùng trường đại học với em đấy.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'まあ、すてき！ 日本で 自分のお店の夢を かなえるのは すごい 努力ですよね。今度 ランチに 連れてってね！',
            vi: 'Tuyệt vời quá! Ở Nhật mà tự tay thực hiện ước mơ mở quán riêng hẳn là nỗ lực phi thường. Hôm nào dẫn chị qua ăn trưa nhé!',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'ぜひ！ 今週の 金曜日なんて どうですか。',
            vi: 'Nhất định ạ! Hay thứ Sáu tuần này luôn nhé chị.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '子どもの ころ 住んでいた 街',
      titleVi: 'Bài văn: Nơi tôi lớn lên và niềm đam mê ngoại ngữ',
      paragraphs: [
        {
          jp: 'わたしが 子どもの ころ よく 遊んだのは、実家の 近くに あった 小さな 公園でした。',
          vi: 'Nơi hồi nhỏ tôi thường xuyên vui chơi chính là một công viên nhỏ nằm gần nhà bố mẹ.',
        },
        {
          jp: '昔は 外で 虫を 捕ったり 木に 登ったり するのが 大好きでした。夕方 暗くなるまで 遊んで、よく 晩ごはんの 時間を 忘れた ものです。',
          vi: 'Ngày xưa tôi cực kỳ thích chạy ngoài sân bắt côn trùng và trèo cây. Chơi đến sập tối nhiều khi quên cả giờ về ăn cơm.',
        },
        {
          jp: '今は 大人に なって 日本語を 教える 仕事を して います。人に 分かりやすく 説明するのは 難しいですが、とても やりがいが あります。',
          vi: 'Giờ lớn lên, tôi làm công việc giảng dạy tiếng Nhật. Giải thích sao cho học viên dễ hiểu tuy không dễ nhưng lại mang tới vô vàn niềm vui.',
        },
      ],
    },
  },

  // ======================== BÀI 39 ========================
  39: {
    scenes: [
      {
        title: 'Cảnh 1: Kể lý do đi làm muộn vì kẹt tàu & bão',
        context: 'Miller hớt hải đến văn phòng xin lỗi chị Sato vì sự cố tàu hỏa',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'おはようございます！ 遅れて 本当に すみません。',
            vi: 'Chào buổi sáng chị! Thật sự xin lỗi chị vì tôi đến muộn ạ.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '大丈夫ですよ、ミラーさん。さっき 台風で 電車が 止まったって ニュースで 見ましたよ。',
            vi: 'Không sao đâu anh Miller. Lúc nãy tôi cũng xem tin thấy báo tàu dừng chạy do bão rồi.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'そうなんです。途中の 駅で 30分も 待たされて しまって、大変でした。',
            vi: 'Đúng thế ạ. Giữa đường tôi bị kẹt chờ ở ga trung chuyển tới tận 30 phút liền, vất vả quá.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'それは お疲れさまでした。ほら、あたたかい お茶を 入れましたので どうぞ 飲んで 落ち着いて ください。',
            vi: 'Vất vả cho anh rồi. Đây, tôi pha sẵn tách trà nóng, anh uống chút cho bình tĩnh lại nhé.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'わあ、ありがとうございます！ 朝から みんなに 気遣って もらえて うれしいです。',
            vi: 'Ôi cảm ơn chị nhiều quá! Sáng ra mà được mọi người quan tâm thế này tôi thấy ấm lòng hẳn.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Tâm sự cảm xúc sau kỳ thi & báo tin vui',
        context: 'Minh Anh khoe với bạn kết quả kỳ thi năng lực tiếng Nhật vừa nhận được',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'けんじさん！ さっき JLPTの 結果が 出ましたよ！',
            vi: 'Kenji ơi! Lúc nãy vừa có kết quả thi JLPT rồi đấy!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'えっ、どうだった？！ 緊張するね！',
            vi: 'Ủa, sao rồi?! Hồi hộp quá đi!',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '無事に 合格して、うれしくて 涙が 出そうでした！',
            vi: 'Mình đỗ rồi, mừng đến mức suýt rơi nước mắt luôn ấy!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'わあ、おめでとう！ 毎日 遅くまで 頑張っていた から、絶対に 大丈夫だと 思って いました。',
            vi: 'Oa, chúc mừng cậu nha! Ngày nào cũng thấy cậu thức khuya ôn bài nên tớ tin chắc kiểu gì cũng đỗ mà.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '最初は 敬語が 難しくて 途中で 諦めそうに なったんです。でも けんじさんが 励まして くれた ので 続けられました！',
            vi: 'Ban đầu kính ngữ khó quá nên giữa chừng suýt nản đấy. Nhờ có Kenji động viên nên mình mới theo tới cùng được!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '忘れられない 大雨の 日',
      titleVi: 'Bài văn: Một ngày mưa bão đáng nhớ tại ga Tokyo',
      paragraphs: [
        {
          jp: '先月の こと、強い 台風が 近づいた ので、朝から 雨も 風も とても 強かったんです。',
          vi: 'Chuyện tháng trước, do có bão mạnh áp sát nên từ sáng sớm mưa gió đã rất dữ dội.',
        },
        {
          jp: '会社へ 行く 途中で 急に 電車が 遅れて、大事な 打ち合わせに 間に合うか どうか とても 心配に なりました。',
          vi: 'Đang giữa đường tới công ty thì tàu bất ngờ trễ chuyến khiến tôi vô cùng lo lắng không biết có kịp buổi họp quan trọng không.',
        },
        {
          jp: 'でも すぐ 上司に 事情を 連絡した ので、時間を 少し ずらして もらえました。問題が 無事に 解決できて 本当に 安心しました。',
          vi: 'May sao tôi nhắn báo tình hình ngay cho cấp trên nên được dời lịch lùi lại một chút. Vấn đề giải quyết ổn thỏa làm tôi thở phào nhẹ nhõm.',
        },
      ],
    },
  },

  // ======================== BÀI 40 ========================
  40: {
    scenes: [
      {
        title: 'Cảnh 1: Kiểm tra lịch chuyến đi & thử món mới',
        context: 'Sato và Miller chuẩn bị hành lý và thử kiểm tra lại thông tin đặt vé',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、さっき 送った 新幹線の 時間、確認しましたか。',
            vi: 'Anh Miller đã kiểm tra lại giờ tàu Shinkansen tôi vừa gửi chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、すみません、何番線から 出るか まだ 調べて いないんです。',
            vi: 'À xin lỗi chị, tôi vẫn chưa kịp tra xem tàu xuất phát từ sân ga số mấy nữa.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'じゃあ 一緒に スマホの アプリで 見て みましょう。あと、駅弁も 何を 買うか 迷いますね。',
            vi: 'Vậy để cùng mở ứng dụng trên điện thoại xem thử nhé. À, cơm hộp ekiben cũng phân vân không biết chọn món gì nhỉ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'この 地方の 名物の 牛タン弁当が おいしいかどうか、きょう ぜひ 食べて みます！',
            vi: 'Hôm nay nhất định tôi phải mua ăn thử xem hộp cơm lưỡi bò đặc sản vùng này có ngon như lời đồn không!',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'いいですね！ 感想を また 教えて くださいね。',
            vi: 'Hay quá! Ăn xong nhớ kể cảm nhận lại nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Thử mặc Yukata lần đầu trong lễ hội',
        context: 'Minh Anh rủ Lan đi thử trang phục truyền thống trước ngày hội pháo hoa',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ランさん、今度の 花火大会に 浴衣を 着て みる？',
            vi: 'Lan ơi, lễ hội pháo hoa sắp tới cậu có muốn mặc thử Yukata không?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'わあ、着て みたい！ でも 自分で うまく 着られるか どうか 心配だなあ。',
            vi: 'Oa thích quá, muốn thử lắm! Cơ mà tớ hơi lo không biết tự mình có mặc nổi không nữa.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '大丈夫、レンタルのお店に 予約して あるから。お店が 何時に 開くか 電話で 聞いて みるね。',
            vi: 'Yên tâm, tớ đặt lịch ở tiệm cho thuê rồi. Để tớ gọi điện hỏi xem mấy giờ tiệm mở cửa.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'ありがとう！ どの 色が 一番 似合うか、みんなで 選びたいね。',
            vi: 'Cảm ơn Minh nha! Đến đó cùng chọn xem màu nào hợp nhất nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、楽しみだね！',
            vi: 'Ừ, háo hức ghê!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '新しい 挑戦と 発見',
      titleVi: 'Bài văn: Thử sức điều mới mẻ luôn mang lại niềm vui',
      paragraphs: [
        {
          jp: '今まで やった ことが ない ことは、最初「自分に できるか どうか」と 不安に なりがちです。',
          vi: 'Với những việc trước nay chưa từng làm, ban đầu ai cũng dễ băn khoăn tự hỏi không biết mình có làm nổi hay không.',
        },
        {
          jp: 'でも、まず 一歩 踏み出して やって みれば、思ったより ずっと 楽しい 発見が ある ものです。',
          vi: 'Nhưng chỉ cần mạnh dạn bước qua rào cản và thử làm xem sao, bạn sẽ nhận ra rất nhiều điều thú vị bất ngờ.',
        },
        {
          jp: 'たとえば 先週 わたしは 日本の 生け花を 体験して みました。先生の 話を 聞きながら 花を 飾ると、心が すごく 落ち着くことが わかりました。',
          vi: 'Chẳng hạn tuần trước tôi đã thử trải nghiệm nghệ thuật cắm hoa Ikebana. Vừa nghe cô giáo giảng vừa tự tay bài trí từng nhành hoa giúp tâm trí bình an lạ thường.',
        },
      ],
    },
  },

  // ======================== BÀI 41 ========================
  41: {
    scenes: [
      {
        title: 'Cảnh 1: Cảm ơn món quà & sự hướng dẫn của cấp trên',
        context: 'Minh Anh trò chuyện với trưởng phòng Tanaka sau khi nhận quà công tác',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '部長、きのうは おいしい お菓子を いただき、本当に ありがとう ございました。',
            vi: 'Thưa trưởng phòng, hôm qua nhận được món bánh ngon từ anh, em xin chân thành cảm ơn ạ.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'いやあ、ちょうど 京都へ 出張だった のでね。チームのみんなと 食べて ください。',
            vi: 'Ôi có gì đâu, tiện đợt công tác Kyoto ấy mà. Em chia mọi người trong nhóm cùng thưởng thức nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい！ あ、先ほど 部長が 送って くださった 資料も 拝見しました。すごく 分かりやすかったです。',
            vi: 'Vâng ạ! À lúc nãy em cũng đã đọc tập tài liệu mà trưởng phòng gửi giúp rồi ạ. Rất dễ hiểu luôn.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'よかった。もし 分からない 部分が あったら、いつでも 声を かけて くださいね。',
            vi: 'Tốt quá. Nếu có phần nào chưa rõ cứ gọi anh bất cứ lúc nào nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとうございます。あとで 課長にも この 結果を 見て いただけますか と 頼んで みます。',
            vi: 'Em cảm ơn anh. Lát nữa em sẽ qua xin phép nhờ tổ trưởng xem qua kết quả này giúp em luôn ạ.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Chăm sóc vật nuôi & cây cối ở nhà',
        context: 'Sato và Lan trò chuyện về việc chăm sóc thú cưng và em nhỏ',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'さとうさんは 家で ペットを 飼って いますか。',
            vi: 'Chị Sato ở nhà có nuôi thú cưng không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ、かわいい 犬が 一匹 いますよ。毎朝 散歩に 連れて 行って、おやつを やります。',
            vi: 'Có chứ, chị nuôi một chú cún dễ thương lắm. Sáng nào cũng dắt ra ngoài đi dạo rồi cho ăn bánh thưởng.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'わあ、いいですね！ ベランダの お花も すごく きれいですね。',
            vi: 'Oa thích thế! Mấy chậu hoa ngoài ban công chị trồng cũng nở rực rỡ quá.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ありがとう。毎日 子どもと 一緒に 水を やって 育てて いるんです。こんど 苗を 少し お分けしますね。',
            vi: 'Cảm ơn em. Ngày nào chị cũng tưới cây chăm cùng con nhỏ đấy. Hôm nào chị chiết tặng em mấy cây giống nhé.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: '本当ですか！ ぜひ お願いします。',
            vi: 'Thật ạ! Chị nhớ để dành cho em xin nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'お世話に なった 上司と 先輩たち',
      titleVi: 'Bài văn: Sự nâng đỡ tận tình của cấp trên nơi công sở',
      paragraphs: [
        {
          jp: '日本の 会社に 入って 一番 うれしかったのは、周りの 上司や 先輩が 本当に 親切だった ことです。',
          vi: 'Điều khiến tôi vui nhất khi vào làm tại công ty Nhật là cấp trên và các anh chị đi trước đều vô cùng tận tâm.',
        },
        {
          jp: '入社した ばかりの ころ、部長が ビジネスマナーを ていねいに 教えて くださいました。また 先輩にも メールの 書き方を 直して いただきました。',
          vi: 'Những ngày đầu mới vào, trưởng phòng đã trực tiếp chỉ dạy tôi phép lịch sự nơi công sở. Các tiền bối cũng nhiệt tình sửa giúp từng câu chữ trong email.',
        },
        {
          jp: '目上の 人と 話すときは 「いただく・くださる」を 正しく 使って、感謝の 気持ちを しっかり 伝えるように して います。',
          vi: 'Khi giao tiếp với người lớn tuổi hơn hay cấp trên, tôi luôn chú ý dùng chuẩn hai từ "itadaku / kudasaru" để bày tỏ trọn vẹn lòng biết ơn.',
        },
      ],
    },
  },

  // ======================== BÀI 42 ========================
  42: {
    scenes: [
      {
        title: 'Cảnh 1: Nói về mục tiêu tiết kiệm & công dụng đồ dùng',
        context: 'Kenji hỏi Minh Anh lý do dạo này chăm chỉ tiết kiệm',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ミンさん、最近 コンビニで お菓子を あまり 買わなく なったね。何か 目標でも あるの？',
            vi: 'Minh ơi, dạo này thấy ít mua đồ ăn vặt ở cửa hàng tiện lợi hẳn nha. Có mục tiêu gì lớn à?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、実は 来年 自分の 店を 出す ために 貯金しているんだ。',
            vi: 'Ừ thật ra năm sau mình muốn mở một cửa hàng nhỏ nên đang cố gắng tiết kiệm tiền đấy.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'へえ、すごい 夢だね！ その 家計簿アプリも 使いやすそうだね。',
            vi: 'Ồ ước mơ hoành tráng ghê! Cái ứng dụng quản lý chi tiêu kia trông cũng tiện phết nhỉ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'これ、毎日の 出費を 計算するのに とても 便利だよ。パソコンの 練習にも 使ってるんだ。',
            vi: 'Cái này cực kỳ tiện để tính toán thu chi hàng ngày luôn. Mình dùng cả trên máy tính cho dễ theo dõi.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'なるほどね！ 夢の ために 無理しすぎない 程度に 頑張ってね。',
            vi: 'Ra thế! Cố gắng vì ước mơ nhưng nhớ đừng kham khổ quá sức nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Phân bổ thời gian làm việc hiệu quả',
        context: 'Sato và Miller trao đổi về dụng cụ mới hỗ trợ công việc nhóm',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'さとうさん、この 大きな ハサミは 何に 使うんですか。',
            vi: 'Chị Sato ơi, chiếc kéo to này dùng để làm gì thế ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'それは 段ボールを 切るのに 使います。安全で とても 切りやすいんですよ。',
            vi: 'Cái đó dùng để cắt thùng carton đấy anh. An toàn mà lại sắc bén lắm.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '便利ですね！ あのう、大阪から 東京まで 新幹線で 行くのに どのくらい かかりますか。',
            vi: 'Tiện ghê! À chị ơi, đi từ Osaka về Tokyo bằng Shinkansen mất khoảng bao nhiêu lâu ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'だいたい 2時間半ぐらい ですね。出張費用を 抑える ために、早割チケットを 買う 社員も 多いです。',
            vi: 'Tầm 2 tiếng rưỡi anh ạ. Để tiết kiệm chi phí công tác, nhiều nhân viên hay đặt vé ưu đãi sớm.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'いい アイデアですね！ 次回は わたしも そう します。',
            vi: 'Ý hay quá ạ! Lần sau tôi cũng sẽ đặt như vậy.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '将来の 夢と 毎日の 工夫',
      titleVi: 'Bài văn: Mục tiêu tương lai & công cụ hỗ trợ thông minh',
      paragraphs: [
        {
          jp: 'わたしは 将来、国際的な プロジェクトの マネージャーに なる ために、今 ビジネス日本語と 経済を 学んでいます。',
          vi: 'Để tương lai trở thành quản lý dự án quốc tế, hiện tại tôi đang trau dồi cả tiếng Nhật thương mại lẫn kiến thức kinh tế.',
        },
        {
          jp: '新しい 語彙を 覚えるのに 一番 役立つのは、通勤時間を有効に 使う ことです。音声カードを 聞くと 20分で 30個も 復習できます。',
          vi: 'Công cụ hữu ích nhất để nhớ từ vựng mới là tận dụng quãng thời gian ngồi tàu đi làm. Nghe thẻ âm thanh chỉ 20 phút là ôn được tận 30 từ.',
        },
        {
          jp: '自分の 目標や 家族の ために、きょうの 1時間、1時間を 大切に 積み重ねて いきたいと 思います。',
          vi: 'Vì mục tiêu bản thân và gia đình, tôi muốn trân trọng tích lũy từng giờ một ngay từ hôm nay.',
        },
      ],
    },
  },

  // ======================== BÀI 43 ========================
  43: {
    scenes: [
      {
        title: 'Cảnh 1: Nhìn mây đen đoán sắp mưa & ra ngoài một chút',
        context: 'Lan thấy bầu trời tối sầm lại trước giờ nghỉ trưa',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'あれ、空が 急に 暗く なってきたね。今にも 雨が 降りそう！',
            vi: 'Ủa bầu trời tự dưng tối sầm lại kìa. Trông cứ như sắp mưa đến nơi rồi!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ほんとだ！ 折りたたみ傘を 持ってきて おいて よかった。',
            vi: 'Thật luôn! Hên quá sáng nay tớ mang sẵn ô gấp theo rồi.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'あ、ちょっと 郵便局へ ハガキを 出して きます。すぐ 戻りますね。',
            vi: 'À đợi chút, tớ chạy ra bưu điện gửi tấm bưu thiếp rồi quay lại ngay nhé.',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: '急いで 行きなよ！ 傘も 貸してあげるから 持って行きな。',
            vi: 'Đi nhanh lên đấy! Cầm ô của tớ đi cho chắc ăn.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'ありがとう、優しいね！ じゃあ 10分後に また ここでね。',
            vi: 'Cảm ơn cậu, tâm lý quá đi! Vậy 10 phút nữa gặp lại ở đây nha.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Chọn bánh ngon nhìn hấp dẫn ở tiệm bánh',
        context: 'Sato và Minh Anh dạo quanh tiệm bánh ngọt mới mở',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わあ、この イチゴの ケーキ、すごく おいしそうですね！',
            vi: 'Oa chiếc bánh dâu tây này trông hấp dẫn quá chị ơi!',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '本当ね！ 甘そうで ふわっとして 見えるわ。コーヒーも 買って 帰りましょうか。',
            vi: 'Đúng thế! Trông vừa ngọt ngào lại vừa mềm xốp nữa chứ. Mua thêm cà phê mang về văn phòng nhé?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい！ あ、さっき 隣の テーブルの カップが 落ちそうに なって びっくりしましたね。',
            vi: 'Vâng ạ! À lúc nãy cái ly bàn bên cạnh suýt rơi xuống đất làm em giật cả mình.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '危なかったね。でも お店が とても 楽しそうな 雰囲気で 気に入ったわ。',
            vi: 'Nguy hiểm thật đấy. Cơ mà không khí quán này trông vui vẻ ấm cúng nên chị rất thích.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わたしちょっと お手洗いに 行って きますね。そのあと お会計しましょう。',
            vi: 'Em đi rửa tay một lát rồi quay lại thanh toán luôn chị nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '季節の 変わり目と 散歩',
      titleVi: 'Bài văn: Cảm nhận vẻ đẹp giao mùa qua từng góc phố',
      paragraphs: [
        {
          jp: 'きょうは 朝から 気持ちよさそうな 青空が 広がっていた ので、カメラを 持って 近所を 歩いて みました。',
          vi: 'Sáng nay bầu trời xanh trong trông thật dễ chịu nên tôi mang theo máy ảnh đi dạo quanh khu nhà.',
        },
        {
          jp: '公園の 桜の つぼみが 膨らんで、もうすぐ きれいな 花が 咲きそうです。ベンチで 楽しそうに おしゃべりしている お年寄りも たくさん いました。',
          vi: 'Những nụ hoa anh đào trong công viên đã căng tròn, trông cứ như sắp bung nở rực rỡ đến nơi. Trên ghế đá có rất nhiều cụ già đang trò chuyện rôm rả.',
        },
        {
          jp: '途中で すてきな パン屋さんを 見つけたので、家族への お土産を 買って 帰ってきました。',
          vi: 'Dọc đường bắt gặp một tiệm bánh thơm phức nên tôi mua chút quà mang về cho cả nhà.',
        },
      ],
    },
  },

  // ======================== BÀI 44 ========================
  44: {
    scenes: [
      {
        title: 'Cảnh 1: Gọi món ở quán ăn & phàn nàn đồ ăn cay quá',
        context: 'Kenji và Minh Anh đi ăn tối ở quán Thái mới mở',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ねえ けんじ、メニュー 決まった？ どれに する？',
            vi: 'Này Kenji, chọn xong món chưa? Cậu chọn món nào thế?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'うーん、ぼくは グリーンカレーに するよ。ミンさんは？',
            vi: 'Ừm, tớ chọn cà ri xanh nhé. Còn Minh?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わたしは パッタイに しようかな。あ、これ 食べやすくて おいしい！ けんじのは どう？',
            vi: 'Mình chắc chọn Pad Thái. Ôi món này dễ ăn mà ngon ghê! Món của Kenji thế nào?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'うわっ、ちょっと 辛すぎるよ！ 水、水…！ でも くせに なる 味だね。',
            vi: 'Ối, cay xé lưỡi luôn! Nước, cho tớ xin nước...! Cơ mà vị cuốn thật sự.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あはは！ あまり 食べすぎないでね。デザートは アイスで 辛さを やわらげよう。',
            vi: 'Haha! Đừng ăn cố quá đấy. Tráng miệng ăn kem cho dịu cay nha.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Thảo luận mua đồ dùng thiết thực & sửa giao diện',
        context: 'Miller và chị Sato đánh giá mẫu giày mới & tài liệu hướng dẫn',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、新しい 社内マニュアル 読んで みましたか。',
            vi: 'Anh Miller đã đọc thử sổ tay hướng dẫn nội bộ mới chưa?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ええ。イラストが 多くて とても 見やすく なりましたね！ 前の ものは 専門用語が 多すぎて 分かりにくかったんです。',
            vi: 'Rồi ạ. Nhiều hình minh họa nên dễ nhìn hơn hẳn! Bản cũ toàn thuật ngữ chuyên môn dài dòng quá nên hơi khó hiểu.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'そうですよね。新入社員にも 伝わりやすい ように、文章を 短く したんです。',
            vi: 'Đúng thế ạ. Để nhân viên mới cũng nắm nhanh nên nhóm soạn đã rút câu chữ ngắn gọn lại đấy.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '会議の 資料も この スタイルに しましょうか。もっと 効率よく なると思います。',
            vi: 'Tài liệu cuộc họp chúng ta cũng chuyển sang phong cách này luôn nhé? Chắc chắn sẽ hiệu quả hơn nhiều.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '賛成です！ さっそく 明日から 始めてみましょう。',
            vi: 'Em tán thành ạ! Triển khai ngay từ ngày mai luôn anh nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'ちょうどいい バランスを 見つける',
      titleVi: 'Bài văn: Tìm sự cân bằng vừa đủ trong cuộc sống',
      paragraphs: [
        {
          jp: '日本での 仕事は やりがいが ありますが、ときどき 頑張りすぎて しまう ことが あります。',
          vi: 'Công việc ở Nhật mang lại nhiều động lực nhưng thỉnh thoảng tôi hay vô tình làm quá sức.',
        },
        {
          jp: '以前、夜遅くまで 働きすぎて 体調を 崩した ことが ありました。それ以来、残業が 増えすぎないように 工夫しています。',
          vi: 'Trước đây có dạo tăng ca khuya quá nhiều khiến sức khỏe suy giảm hẳn. Từ đó tôi học cách sắp xếp công việc không để quá tải.',
        },
        {
          jp: '休みの 日は 部屋の ライトを 少し 暗く して、好きな お茶に して リラックスします。わかりやすい 目標を 立てると、毎日が ずっと 心地よくなりますね。',
          vi: 'Ngày nghỉ tôi hạ nhẹ ánh đèn phòng, chọn tách trà thơm để thư giãn. Khi đặt mục tiêu rõ ràng vừa sức, mỗi ngày trôi qua nhẹ nhàng hơn nhiều.',
        },
      ],
    },
  },

  // ======================== BÀI 45 ========================
  45: {
    scenes: [
      {
        title: 'Cảnh 1: Hướng dẫn phòng cháy & xử lý tình huống khẩn cấp',
        context: 'Cán bộ quản lý ký túc xá hướng dẫn cách xử lý khi có động đất hoặc cháy nổ',
        lines: [
          {
            speaker: 'Quản lý',
            gender: 'male',
            jp: 'みなさん、きょうは 大切な 安全ルールの 確認を します。',
            vi: 'Chào mọi người, hôm nay chúng ta sẽ nhắc lại quy định an toàn quan trọng.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'はい！ もし 夜に 強い 地震が 起きた 場合は、まず 何を したら いいですか。',
            vi: 'Vâng ạ! Nếu ban đêm lỡ xảy ra động đất mạnh thì trước tiên cần làm gì ạ?',
          },
          {
            speaker: 'Quản lý',
            gender: 'male',
            jp: '揺れが 収まるまで 机の 下に 隠れて 頭を 守って ください。そして 避難する 場合は、エレベーターは 使わないで ください。',
            vi: 'Hãy chui xuống gầm bàn che đầu cho tới khi hết rung lắc. Và khi sơ tán tuyệt đối không dùng thang máy nhé.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わかりました。火災警報器が 鳴った 場合は すぐ 119番ですね。',
            vi: 'Em rõ rồi ạ. Còn trong trường hợp chuông báo cháy kêu thì gọi ngay số 119 đúng không ạ?',
          },
          {
            speaker: 'Quản lý',
            gender: 'male',
            jp: 'そのとおりです！ 普段から 非常口の 場所を 確かめて おいて くださいね。',
            vi: 'Chính xác! Bình thường mọi người cũng nhớ kiểm tra trước vị trí lối thoát hiểm nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Tiếc nuối khi sự việc trái với mong đợi',
        context: 'Lan than thở với Kenji vì mua vé xem hòa nhạc nhưng trời mưa tầm tã',
        lines: [
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'あれ、ランさん。きのうの コンサート 楽しかった？',
            vi: 'Ủa Lan, buổi hòa nhạc hôm qua đi vui không?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'それが さ、せっかく 高い チケットを 買ったのに、急な 台風で 中止に なっちゃったんだよ…',
            vi: 'Chán lắm cơ, mất công mua vé đắt đỏ thế mà đùng cái dính bão nên hủy mất tiêu luôn...',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ええっ、それは 本当に 残念だったね！ 楽しみにしてた のに。',
            vi: 'Hả, thế thì tiếc hùi hụi thật sự luôn ấy! Bao nhiêu công mong chờ thế mà.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'うん、しかも 朝から 何時間も 並んだのに 帰る しか なかったよ。でも 来月 振り替え公演が あるって！',
            vi: 'Ừ, đã thế từ sáng xếp hàng mấy tiếng đồng hồ xong đành ngậm ngùi về không. Cơ mà nghe bảo tháng sau có suất diễn bù đấy!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'よかったじゃん！ 今度は 晴れると いいね。',
            vi: 'May quá còn gì! Lần tới hy vọng trời nắng ráo đẹp đẽ nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本での 防災知識と 日常の 気配り',
      titleVi: 'Bài văn: Kỹ năng ứng phó thiên tai và những chuyện ngoài dự tính',
      paragraphs: [
        {
          jp: '日本は 自然が 美しい 国ですが、地震や 台風も 多いです。そのため、いざという 場合に 備える ことが とても 大切です。',
          vi: 'Nhật Bản có thiên nhiên tuyệt đẹp nhưng cũng hay gặp động đất và bão. Vì vậy chuẩn bị sẵn sàng cho các tình huống khẩn cấp là cực kỳ quan trọng.',
        },
        {
          jp: 'たとえば、停電した 場合は 懐中電灯が 役立ちますし、電車が 止まった 場合は 歩ける 靴が あると 安心です。',
          vi: 'Chẳng hạn trường hợp mất điện thì đèn pin phát huy tác dụng ngay, hay nếu tàu ngừng chạy thì có đôi giày dễ đi bộ sẽ yên tâm hơn hẳn.',
        },
        {
          jp: '天気予報では 「晴れ」と 言って いたのに 突然 雨が 降る ことも ありますから、小さな 傘を かばんに 入れて おくと 便利ですよ。',
          vi: 'Có những hôm dự báo nói nắng ráo thế mà trời lại đổ mưa bất chợt, nên cứ bỏ sẵn một chiếc ô nhỏ trong cặp là tiện nhất.',
        },
      ],
    },
  },

  // ======================== BÀI 46 ========================
  46: {
    scenes: [
      {
        title: 'Cảnh 1: Đúng lúc chuẩn bị ra ngoài thì khách/bạn gọi',
        context: 'Miller gọi cho Tanaka đúng lúc chuẩn bị rời văn phòng đi ăn trưa',
        lines: [
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'もしもし、田中です。ミラーさん、今 どこに いますか。',
            vi: 'Alô Tanaka nghe đây. Anh Miller hiện giờ đang ở đâu thế?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'すみません、今 ちょうど 家を 出た ところです。これから 駅へ 向かう ところです。',
            vi: 'Xin lỗi anh, tôi vừa bước chân ra khỏi cửa tức thì xong. Bây giờ đang chuẩn bị đi ra ga đây ạ.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'あ、それなら 間に合いますね。特急電車なら 20分で 着く はずですよ。',
            vi: 'À vậy thì kịp giờ đấy. Đi tàu tốc hành chắc chắn tầm 20 phút là tới nơi thôi.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'わかりました。でも 山田さんは もう 会議室に 着いていますか。',
            vi: 'Tôi rõ rồi. Thế anh Yamada đã có mặt ở phòng họp chưa ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'きょうは 休みですから、山田さんが 会社に 来ている はずが ありませんよ。あとで 合流しましょう。',
            vi: 'Hôm nay anh ấy xin nghỉ nên không đời nào lại có mặt ở công ty đâu. Lát gặp nhau sau nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Tâm sự với người vừa mới sang Nhật',
        context: 'Minh Anh trò chuyện với bạn mới vào công ty tuần trước',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ランさん、焼き立ての パンが ちょうど 今 焼けた ところですよ！ 食べませんか。',
            vi: 'Lan ơi, bánh mì mới vừa nướng xong nóng hổi tức thì đây nè! Ăn không cậu?',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'わあ、ありがとう！ いい におい。ところで、新しい 職場には もう 慣れましたか。',
            vi: 'Oa cảm ơn Minh! Thơm nức mũi luôn. Mà cậu đã quen với chỗ làm mới chưa?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'わたし、先月 ここに 入社した ばかり なんです。まだ 覚える ことが たくさん ありますよ。',
            vi: 'Mình cũng mới vào công ty tháng trước thôi à. Vẫn còn nhiều thứ phải học lắm.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'えっ、そうなんだ！ でも すごく 落ち着いて 見えるから、もう 半年ぐらい 経っている ものだと 思いました。',
            vi: 'Ủa vậy hả! Thấy cậu chững chạc tự tin quá nên mình tưởng phải làm cả nửa năm rồi chứ.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'みんな 優しいから、すぐ 馴染める はずですよ。一緒に 頑張りましょう！',
            vi: 'Mọi người ở đây thân thiện nên chắc chắn cậu cũng sẽ hòa nhập nhanh thôi. Cùng cố gắng nha!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '日本に 来た ばかりの ころ',
      titleVi: 'Bài văn: Cảm giác mới mẻ trong những ngày đầu đi làm',
      paragraphs: [
        {
          jp: 'きょうの 午前中、ずっと 待っていた 宅配便が やっと 届いた ところです。中は 両親からの 荷物でした。',
          vi: 'Sáng nay, kiện hàng chuyển phát nhanh tôi trông ngóng bấy lâu vừa mới được giao tới tận cửa. Bên trong là đồ gia đình gửi sang.',
        },
        {
          jp: 'わたしは 先月 新しい アパートに 引っ越した ばかりなので、まだ 部屋に 何もない ところも あります。',
          vi: 'Vì tôi vừa mới chuyển tới căn hộ mới hồi tháng trước nên nhiều góc trong phòng vẫn còn hơi trống trải.',
        },
        {
          jp: '母が 送ってくれた 調味料が あるので、これから 晩ごはんを 作る ところです。きっと 懐かしい ふるさとと同じ 味が する はずです。',
          vi: 'Có gia vị mẹ gửi sang rồi nên bây giờ tôi đang chuẩn bị nấu bữa tối ngay đây. Chắc chắn hương vị sẽ thân thuộc hệt như ở quê nhà.',
        },
      ],
    },
  },

  // ======================== BÀI 47 ========================
  47: {
    scenes: [
      {
        title: 'Cảnh 1: Trao đổi thông tin thời tiết nghe được trên đài & cảm quan',
        context: 'Chị Sato và anh Miller bàn về tin dự báo thời tiết và quán ăn cạnh nhà ga',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ミラーさん、今朝の ニュース 見ましたか。天気予報に よると、来週から 桜が 満開に なる そうですよ！',
            vi: 'Anh Miller sáng nay có xem thời sự không? Theo dự báo thời tiết, nghe nói từ tuần sau hoa anh đào nở rộ rồi đấy!',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '本当ですか！ どうりで きょうは 少し 暖かい わけですね。春らしい 陽気に なった ようです。',
            vi: 'Thật à chị! Thảo nào hôm nay thấy thời tiết ấm áp hẳn lên. Có vẻ không khí mùa xuân đã về thật rồi.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ。あ、どこかから すごく いい においが しませんか。',
            vi: 'Vâng. Ơ mà anh có ngửi thấy mùi gì thơm phức thoang thoảng từ đâu không?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '本当だ、焼きたての パンの においが しますね！ 新しい お店が オープンした ようですよ。',
            vi: 'Đúng thật, có mùi bánh mì mới nướng đấy! Hình như có tiệm bánh mới khai trương ở gần đây.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'お昼休みに のぞいて みましょうか。',
            vi: 'Giờ nghỉ trưa tụi mình ghé qua ngó thử xem sao nhé.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thăm sức khỏe bạn & nghe kể chuyện đi du học',
        context: 'Minh Anh hỏi thăm Kenji khi thấy giọng bạn hơi khàn',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'けんじさん、なんだか 元気が なさそうですね。熱でも あるんですか。',
            vi: 'Kenji ơi, trông cậu hôm nay hơi mệt mỏi nhỉ. Có bị sốt không đấy?',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'うん、どうやら 軽い 風邪を ひいた みたいなんだ。声が 変な 音が するでしょう？',
            vi: 'Ừ, hình như tớ dính cảm nhẹ rồi. Nghe giọng cũng khàn khàn đúng không?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'うん、ちょっと かれてるね。先生の 話に よると、今 インフルエンザが はやって いる そうですよ。気をつけて！',
            vi: 'Ừ hơi khàn thật đấy. Nghe cô giáo nói dạo này dịch cúm đang bùng phát nữa, cậu nhớ cẩn thận nha!',
          },
          {
            speaker: 'Kenji',
            gender: 'male',
            jp: 'ありがとう。きょうは おいしい しょうが湯でも 飲んで 早く 休むよ。',
            vi: 'Cảm ơn Minh. Hôm nay về uống ly trà gừng nóng xong đi ngủ sớm luôn.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'それが 一番！ お大事にね。',
            vi: 'Thế là chuẩn nhất rồi! Giữ gìn sức khỏe nhé.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '春の 訪れと 町の うわさ',
      titleVi: 'Bài văn: Đón gió xuân và những câu chuyện nhỏ quanh khu phố',
      paragraphs: [
        {
          jp: 'テレビの ニュースに よると、今年の 春は 例年より 一週間ほど 早く 来る そうです。',
          vi: 'Theo bản tin truyền hình, nghe nói mùa xuân năm nay tới sớm hơn mọi năm khoảng một tuần.',
        },
        {
          jp: 'きょう 外を 歩いて みると、あちこちから 小鳥の 楽しそうな 声が 聞こえ、花の やさしい においも しました。',
          vi: 'Hôm nay bước ra ngoài đi dạo, tôi nghe thấy tiếng chim hót ríu rít khắp nơi và thoang thoảng mùi hoa thơm dịu nhẹ.',
        },
        {
          jp: '隣の 教室に 新しい 留学生が 来た ようです。とても 話しやすい 人の ようだから、今度 声を かけて みようと 思います。',
          vi: 'Hình như lớp bên cạnh vừa có một bạn du học sinh mới tới. Trông bạn ấy có vẻ rất cởi mở dễ gần, hôm nào tôi sẽ qua làm quen thử xem.',
        },
      ],
    },
  },

  // ======================== BÀI 48 ========================
  48: {
    scenes: [
      {
        title: 'Cảnh 1: Xin phép sếp cho nghỉ sớm hoặc tham gia dự án',
        context: 'Minh Anh xin phép trưởng phòng Tanaka cho nhận nhiệm vụ mới',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '部長、今 お時間 よろしいでしょうか。',
            vi: 'Thưa trưởng phòng, hiện tại anh có chút thời gian không ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'はい、いいですよ。どう しましたか。',
            vi: 'Ừ được chứ. Có chuyện gì thế Minh?',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '来月の 新人研修の 進行役を、ぜひ わたしに やらせて いただけませんか。',
            vi: 'Vai trò điều phối viên buổi tập huấn nhân sự mới tháng sau, anh cho phép em thử sức đảm nhận được không ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'おお、積極的で いいですね！ ぜひ ミンさんに お願いしましょう。いい 経験に なりますよ。',
            vi: 'Ồ, tinh thần chủ động rất đáng khen! Giao cho em là quá chuẩn rồi, sẽ là trải nghiệm cực kỳ tốt đấy.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'ありがとう ございます！ 期待に 応えられる よう 頑張りますので、楽しみに して いて ください。',
            vi: 'Em xin cảm ơn anh rất nhiều! Em sẽ cố gắng hết sức để không phụ kỳ vọng của anh.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Tâm sự chuyện nuôi dạy con cái & công việc gia đình',
        context: 'Lan và chị Sato nói chuyện về cách bố mẹ Nhật rèn con tính tự lập',
        lines: [
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'さとうさんの お子さん、いつも 自分で かばんを 片付けて えらいですね！',
            vi: 'Bé nhà chị Sato lúc nào cũng tự tay dọn cặp sách ngăn nắp, ngoan thật đấy ạ!',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'いえいえ、小さい ころから 「自分の ことは 自分で しなさい」と 言って、手伝わせて いたんです。',
            vi: 'Ôi có gì đâu, từ bé chị hay nhắc con tự lo việc của mình rồi cho làm phụ việc nhà cùng bố mẹ đấy.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'すてきな 教育ですね。習い事も 何か させて いますか。',
            vi: 'Cách giáo dục hay quá chị ạ. Chị có cho bé đi học thêm môn năng khiếu nào không?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '子どもが 「やりたい」と 言った ピアノを 自由に 習わせて います。無理やり やらせる より ずっと 楽しい みたいですよ。',
            vi: 'Bé bảo thích học đàn piano nên chị cho bé học thoải mái theo ý thích. Như vậy bé vui hơn hẳn so với bị ép học.',
          },
          {
            speaker: 'Lan',
            gender: 'female',
            jp: 'なるほど、わたしも 自分の 妹に 好きな ことを させて あげたいな。',
            vi: 'Ra vậy ạ, sau này em cũng muốn để em gái mình được tự do theo đuổi điều nó thích.',
          },
        ],
      },
    ],
    passage: {
      titleJp: 'チャンスを つかむ 一歩',
      titleVi: 'Bài văn: Chủ động xin cơ hội thử sức trong công việc',
      paragraphs: [
        {
          jp: '先週の ミーティングで、わたしは 思い切って 「新しい 企画の プレゼンを わたしに させて いただけませんか」と 上司に お願いして みました。',
          vi: 'Trong buổi họp tuần trước, tôi đã lấy hết can đảm đề xuất với sếp cho phép mình phụ trách phần thuyết trình ý tưởng mới.',
        },
        {
          jp: '最初は 少し 緊張して いましたが、上司は 笑顔で 「もちろんだよ、しっかり 準備して みよう」と 任せて くれました。',
          vi: 'Lúc đầu cũng hơi run một chút, nhưng sếp mỉm cười bảo "Tất nhiên rồi, em cứ chuẩn bị thật kỹ nhé" và tin tưởng giao phó.',
        },
        {
          jp: '先輩にも 練習に 付き合って もらって います。本番の 日を わたし 自身も とても 楽しみに しています。',
          vi: 'Các anh chị tiền bối cũng nhiệt tình tập dượt cùng tôi. Bản thân tôi đang rất háo hức chờ đến ngày thuyết trình chính thức.',
        },
      ],
    },
  },

  // ======================== BÀI 49 ========================
  49: {
    scenes: [
      {
        title: 'Cảnh 1: Tiếp đón khách hàng & giáo sư bằng Tôn kính ngữ',
        context: 'Chị Sato và Minh Anh đón tiếp giáo sư khách mời tại sảnh công ty',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'あ、佐藤さん。山田教授が もう 到着なさいましたか。',
            vi: 'Chị Sato ơi, giáo sư Yamada đã tới nơi chưa ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ、今 ロビーで お待ちに なって いらっしゃいますよ。さあ、ご案内しましょう。',
            vi: 'Rồi em ạ, thầy đang ngồi chờ ở dưới sảnh đấy. Nào mình xuống đón thầy thôi.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '山田先生、こんにちは！ 本日は ようこそ お越し くださいました。お飲み物は 何を 召し上がりますか。',
            vi: 'Em chào giáo sư Yamada ạ! Hôm nay rất hân hạnh được đón thầy ghé thăm. Xin hỏi thầy muốn dùng đồ uống gì ạ?',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'ありがとう。では、温かい 日本茶を いただきましょうか。',
            vi: 'Cảm ơn hai bạn. Vậy cho tôi xin một tách trà Nhật ấm nhé.',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'かしこまりました。こちらの 会議室を ご利用 ください。社長も もうすぐ いらっしゃいます。',
            vi: 'Vâng em xin phép chuẩn bị ngay ạ. Mời thầy vào phòng họp bên này. Giám đốc cũng sắp qua ngay bây giờ ạ.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Hỏi thăm lịch trình của sếp trang trọng',
        context: 'Miller hỏi thư ký về lịch công tác ngày mai của giám đốc',
        lines: [
          {
            speaker: 'Miller',
            gender: 'male',
            jp: '佐藤さん、社長は きょう 午後も 会社に いらっしゃいますか。',
            vi: 'Chị Sato ơi, chiều nay giám đốc có ở văn phòng không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'いいえ、1時から お客様と お食事なさる ので、夕方 4時ごろ お戻りに なる 予定です。',
            vi: 'Không anh ạ, từ 1 giờ giám đốc có hẹn dùng bữa với đối tác nên dự kiến tầm 4 giờ chiều mới quay lại.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'そうですか。きょうの 報告書は もう ご覧に なりましたか。',
            vi: 'Vậy ạ. Không biết giám đốc đã xem bản báo cáo hôm nay chưa chị nhỉ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'ええ、午前中に もう お読みに なりましたよ。「よく できている」と おっしゃって いました。',
            vi: 'Rồi đấy anh, sáng nay sếp đọc xong hết rồi. Sếp còn khen "Làm tốt lắm" nữa đấy ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'ほっとしました！ では、お戻りに なったら 挨拶に 伺います。',
            vi: 'Nhẹ cả người! Vậy lát sếp về tôi sẽ qua chào hỏi báo cáo thêm.',
          },
        ],
      },
    ],
    passage: {
      titleJp: '大切な お客様を お迎えする 礼儀',
      titleVi: 'Bài văn: Phép lịch sự tôn kính khi đón tiếp khách quý',
      paragraphs: [
        {
          jp: '日本の ビジネスでは、上司や お客様の 行動を 表すときに 「尊敬語」を 使う のが 基本の マナーです。',
          vi: 'Trong môi trường công sở Nhật Bản, việc sử dụng Tôn kính ngữ khi nói về hành động của cấp trên hay khách hàng là phép lịch sự căn bản.',
        },
        {
          jp: 'たとえば、お客様が 「来る」ときは 「いらっしゃる」または 「お越しに なる」と言い、「見る」ときは 「ご覧に なる」と 表現します。',
          vi: 'Ví dụ khi khách hàng "đến", ta dùng "irassharu" hoặc "okoshi ni naru"; khi "xem", ta dùng "goran ni naru".',
        },
        {
          jp: 'また、案内する 際には 「こちらへ どうぞ」「この パンフレットを お持ち ください」のように 「お〜ください」を 使うと、とても 品の ある 印象に なります。',
          vi: 'Ngoài ra khi hướng dẫn khách, dùng mẫu "o + V(bỏ masu) + kudasai" sẽ tạo ấn tượng vô cùng nhã nhặn và chuyên nghiệp.',
        },
      ],
    },
  },

  // ======================== BÀI 50 ========================
  50: {
    scenes: [
      {
        title: 'Cảnh 1: Báo cáo công việc và chào hỏi đối tác bằng Khiêm nhường ngữ',
        context: 'Minh Anh tự giới thiệu khi gọi điện trao đổi với khách hàng lớn',
        lines: [
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'いつも お世話に なって おります。IMC株式会社の ミンと 申します。',
            vi: 'Xin chào quý công ty, tôi là Minh đến từ công ty cổ phần IMC ạ.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: 'あ、ミンさん、こんにちは。先ほど 資料を 拝見いたしました。',
            vi: 'À chào Minh. Lúc nãy tôi vừa xem qua tập tài liệu bạn gửi rồi.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: '恐れ入ります。明日の 午前 10時に そちらへ 参ります ので、よろしく お願い いたします。',
            vi: 'Dạ cảm ơn ngài đã xem giúp ạ. Sáng mai lúc 10 giờ tôi xin phép qua quý công ty, rất mong nhận được sự đón tiếp ạ.',
          },
          {
            speaker: 'Tanaka',
            gender: 'male',
            jp: '承知いたしました。担当の 佐藤も お待ちして おります。',
            vi: 'Tôi rõ rồi. Cô Sato phụ trách cũng sẽ chờ đón bạn.',
          },
          {
            speaker: 'Minh Anh',
            gender: 'female',
            jp: 'では、きょうの 午後 確認メールを お送り いたします。失礼 いたします。',
            vi: 'Vâng, chiều nay tôi xin phép gửi lại email xác nhận ạ. Xin phép chào ngài.',
          },
        ],
      },
      {
        title: 'Cảnh 2: Đón khách tại cửa hàng & hoàn thành toàn bộ giáo trình N4',
        context: 'Chị Sato thực hành phối hợp Tôn kính ngữ – Khiêm nhường ngữ khi phục vụ anh Miller',
        lines: [
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'いらっしゃいませ！ きょうは 何を お探しで いらっしゃいますか。',
            vi: 'Xin kính chào quý khách! Hôm nay quý khách đang tìm sản phẩm gì ạ?',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'あ、ギフト用の お茶を 探して いるんですが、おすすめを 教えて いただけますか。',
            vi: 'À tôi đang tìm hộp trà làm quà biếu, chị giới thiệu giúp tôi loại nào phù hợp được không ạ?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: '承知いたしました。よろしければ こちらを ご案内 いたします。お手洗いも すぐ 左手に ございます。',
            vi: 'Dạ vâng, để tôi xin phép hướng dẫn quý khách sang quầy bên này ạ. Nhà vệ sinh cũng ở ngay phía tay trái ạ.',
          },
          {
            speaker: 'Miller',
            gender: 'male',
            jp: 'とても きれいな 店ですね！ ぜひ これに します。包装を お願い できますか。',
            vi: 'Cửa hàng đẹp thật đấy! Tôi chọn hộp này nhé. Chị gói quà giúp tôi được không?',
          },
          {
            speaker: 'Sato',
            gender: 'female',
            jp: 'はい、ただいま きれいに お包み いたします。少々 お待ち くださいませ！',
            vi: 'Dạ vâng, tôi xin phép gói cẩn thận ngay bây giờ. Xin quý khách vui lòng chờ một lát ạ!',
          },
        ],
      },
    ],
    passage: {
      titleJp: '初級 50課の ゴールと 敬語の 心',
      titleVi: 'Bài văn: Hoàn thành chặng đường 50 bài Minna & tinh thần Kính ngữ',
      paragraphs: [
        {
          jp: 'ついに 初級の 50課を すべて 学び 終えました！ 敬語は 一見 難しく 見えますが、一番 大事なのは 相手を 思いやる 気持ちです。',
          vi: 'Cuối cùng chúng ta đã chinh phục trọn vẹn cả 50 bài Sơ cấp! Kính ngữ thoạt nhìn có vẻ khó nhớ, nhưng cốt lõi quan trọng nhất vẫn là tấm lòng tôn trọng người đối diện.',
        },
        {
          jp: '自分が 動くときは 「参ります」「いたします」「拝見します」などの 謙譲語を 使い、相手の ことは 尊敬語で 高めます。',
          vi: 'Khi nói về hành động của bản thân, ta hạ mình bằng Khiêm nhường ngữ như "mairimasu", "itashimasu", "haiken shimasu"; còn với đối phương thì dùng Tôn kính ngữ.',
        },
        {
          jp: 'ここまで 積み上げて きた N5・N4の 基礎を 自信に 変えて、次の N3（51課）の 世界へ 一歩 踏み出しましょう！',
          vi: 'Hãy biến nền tảng N5–N4 vững chắc bạn đã xây dựng thành sự tự tin để bước vào thế giới Trung cấp N3 từ Bài 51 nhé!',
        },
      ],
    },
  },
};

