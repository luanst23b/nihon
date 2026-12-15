import { ExerciseType } from '@prisma/client';
import type { LessonGrammarTransform } from './canonical-n5-grammar';

function makeChoices(
  prompt: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  hint?: string,
) {
  return {
    type: ExerciseType.CHOICE,
    prompt,
    hint,
    options,
    correctAnswer,
    explanation,
  };
}

export const CANONICAL_N4_GRAMMAR_TRANSFORMS: Record<
  number,
  LessonGrammarTransform
> = {
  // B26: Tách んです (Động từ/Aい vs Danh từ/Aな なんです) -> 6 mẫu
  26: {
    replace: [
      {
        targetPatternIncludes: '[Thể thông thường] + んです',
        items: [
          {
            pattern: '[V / A-い Thể thông thường] + んです (Giải thích / Hỏi lý do)',
            meaningVi: 'Vì là... đấy / Là do... ạ (Dạng nhấn mạnh giải thích tình huống)',
            structure: '[Động từ / Tính từ い Thể thông thường] + んです / んですか',
            explanation:
              'Trong tiếng Nhật giao tiếp, thêm んです (dạng trang trọng hơn trong văn viết là のです) sau thể thông thường của Động từ và Tính từ đuôi い giúp câu nói mang sắc thái giải thích nguyên nhân, lý do hoặc tạo sự gắn kết cảm xúc với bối cảnh trước đó.',
            examples: [
              {
                jp: 'どうして 遅れたんですか。— 電車が 来なかったんです。',
                vi: 'Sao bạn lại đến muộn thế? — Là tại tàu điện không tới ạ.',
              },
              {
                jp: '日本語の ニュースを 読みたいんですが、いい サイトは ありませんか。',
                vi: 'Tôi muốn đọc tin tức tiếng Nhật, không biết có trang nào hay không ạ?',
              },
            ],
            exercises: [
              makeChoices(
                'Chia đúng dạng trước んです: 「あした 友だちと 旅行に（　）んです。」',
                ['行く', '行きます', '行って', '行くだ'],
                '行く',
                'Động từ đứng trước んです bắt buộc đưa về Thể thông thường (行く).',
              ),
              makeChoices(
                'Thể hiện lý do bằng tính từ đuôi い quá khứ: 「きのう 熱が あって、とても（　）んです。」',
                ['つらかった', 'つらいです', 'つらくて', 'つらいだった'],
                'つらかった',
                'Tính từ đuôi い quá khứ thể thông thường là ～かった + んです.',
              ),
            ],
          },
          {
            pattern: '[Danh từ / Tính từ な] + なんです (Quy tắc đổi だ → な trước んです)',
            meaningVi: 'Vì là [Danh từ / Tính từ な] đấy ạ',
            structure: '[Danh từ / A-な (bỏ だ)] + な + んです  (Phủ định: ～じゃないんです / Quá khứ: ～だったんです)',
            explanation:
              'Đây là lỗi hay gặp nhất ở Bài 26: trước んです, Danh từ và Tính từ đuôi な ở thì hiện tại khẳng định KHÔNG dùng だ mà phải đổi だ thành な rồi mới gắn んです (ví dụ: 病気なんです, 暇なんです). Chỉ ở phủ định (じゃない) và quá khứ (だった) mới giữ dạng thông thường bình thường.',
            examples: [
              {
                jp: 'きょうは 会社が 休みなんです。だから 家に います。',
                vi: 'Hôm nay công ty được nghỉ đấy ạ. Nên tôi mới ở nhà.',
              },
              {
                jp: '大阪弁が 上手ですね。— 大阪に 住んでいたことが あるんですが、出身は 東京なんです。',
                vi: 'Bạn nói giọng Osaka giỏi thế! — Tại tôi từng sống ở Osaka, chứ quê gốc là Tokyo đấy.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn cách kết nối ĐÚNG với Danh từ: 「あした 姉の 結婚式（　）。」',
                ['なんです', 'だんです', 'のです', 'ですんです'],
                'なんです',
                'Danh từ thì hiện tại khẳng định đổi だ thành な trước んです.',
              ),
              makeChoices(
                'Câu nào chia ĐÚNG tính từ đuôi な ở hiện tại khẳng định trước んです?',
                [
                  'ここは とても 静かなんです。',
                  'ここは とても 静かだんです。',
                  'ここは とても 静かんです。',
                  'ここは とても 静かにんです。',
                ],
                'ここは とても 静かなんです。',
                'Tính từ đuôi な đổi だ -> な trước んです -> 静かなんです.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B27: Bổ sung mẫu 6 phân biệt N しか + Vません vs N だけ
  27: {
    add: [
      {
        pattern: 'N しか + Vません vs N だけ (Phân biệt sắc thái ít ỏi "chỉ")',
        meaningVi: 'Phân biệt giữa "chỉ có ~ thôi" khách quan (だけ) và "chỉ ~ chẳng còn gì hơn" mang cảm xúc ít ỏi (しか)',
        structure: '[N] だけ + Khẳng định / Phủ định  vs  [N] しか + BẮT BUỘC Phủ định (～ません / ～ない)',
        explanation:
          'Cả hai đều dịch là "chỉ", nhưng khác hoàn toàn cấu trúc và sắc thái:\n• だけ đi với câu KHẲNG ĐỊNH mang tính trung tính ("chỉ nghỉ Chủ nhật").\n• しか BẮT BUỘC đi với ĐỘNG TỪ PHỦ ĐỊNH và nhấn mạnh cảm giác ÍT ỎI, THIẾU THỐN hơn mức mong đợi ("trong ví chỉ còn vỏn vẹn 500 yên thôi").',
        examples: [
          {
            jp: 'ひらがなしか 書けません。(Chữ khác không viết được, chỉ viết được mỗi Hiragana thôi)',
            vi: 'Tôi chỉ viết được mỗi chữ Hiragana thôi (sắc thái hạn chế).',
          },
          {
            jp: '漢字も 書けますが、きょうは ひらがなだけ 書きます。',
            vi: 'Chữ Hán cũng viết được nhưng hôm nay tôi chỉ viết Hiragana thôi (chủ đích).',
          },
        ],
        exercises: [
          makeChoices(
            'Điền từ thích hợp với động từ phủ định: 「英語が 少し（　）話せません。」',
            ['しか', 'だけ', 'ほど', 'ばかり'],
            'しか',
            'Đuôi câu chia phủ định (話せません) nên đi với しか để diễn tả "chỉ nói được một chút thôi".',
          ),
          makeChoices(
            'Câu nào diễn tả ĐÚNG nghĩa "Trong phòng chỉ có 1 cái bàn"?',
            [
              '部屋に 机が 一つしか ありません。',
              '部屋に 机が 一つしか あります。',
              '部屋に 机しか 一つ あります。',
              '部屋に 机は 一つだけ いません。',
            ],
            '部屋に 机が 一つしか ありません。',
            'しか luôn bắt buộc kết thúc bằng thể phủ định (ありません).',
          ),
        ],
      },
    ],
  },

  // B28: Tách それに & それで thành 2 mẫu độc lập -> 6 mẫu
  28: {
    replace: [
      {
        targetPatternIncludes: 'それに / それで',
        items: [
          {
            pattern: 'それに (Hơn nữa, thêm vào đó — bổ sung ý đồng chiều)',
            meaningVi: 'Hơn nữa, ngoài ra lại còn... (tăng thêm ưu điểm hoặc khuyết điểm cùng hướng)',
            structure: '[Câu 1 nhận xét / tính chất]。それに、[Câu 2 cùng chiều đánh giá]。',
            explanation:
              'Liên từ それに đặt đầu câu sau dùng để bổ sung thêm một lý do hoặc đặc điểm CÙNG CHIỀU đánh giá với câu trước đó (đã tốt lại còn tốt hơn, hoặc đã tệ lại càng tệ thêm), thường nối tiếp sau các câu liệt kê ～し、～し.',
            examples: [
              {
                jp: 'この 店は 値段も 安いです。それに、店員も 親切です。',
                vi: 'Cửa hàng này giá cũng rẻ. Hơn nữa, nhân viên lại còn thân thiện nữa.',
              },
              {
                jp: '仕事も 忙しいし、それに 給料も 安いんです。',
                vi: 'Công việc vừa bận, hơn nữa lương lại còn thấp.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền liên từ bổ sung thêm ưu điểm: 「日本語は 楽しいし、（　）文化も 面白いです。」',
                ['それに', 'それで', 'しかし', 'でも'],
                'それに',
                'Thêm một ý đồng chiều tích cực dùng それに ("Hơn nữa...").',
              ),
              makeChoices(
                'Chọn câu dùng ĐÚNG それに:',
                [
                  '駅にも 近いし、それに 静かな 町です。',
                  '雨が 降った。それに、家で 寝ます。',
                  '高いです。それに、買いませんでした。',
                  '寒いし、それに 暑いです。',
                ],
                '駅にも 近いし、それに 静かな 町です。',
                'それに nối hai nhận xét cùng chiều đánh giá (tốt + tốt hoặc xấu + xấu).',
              ),
            ],
          },
          {
            pattern: 'それで (Vì vậy nên — dẫn hệ quả tự nhiên từ ～し)',
            meaningVi: 'Bởi thế cho nên... / Vì lẽ đó mà... (Kết nối nguyên nhân và kết quả thực tế)',
            structure: '[Câu nêu nhiều nguyên nhân với ～し]。それで、[Câu kết quả đã xảy ra]。',
            explanation:
              'Khác với それに (liệt kê thêm), liên từ それで mở đầu cho kết quả hoặc quyết định tự nhiên nảy sinh từ những lý do vừa trình bày trước đó ("Đã vừa rẻ lại ngon, thế nên lúc nào cũng đông khách"). Không dùng それで cho mệnh lệnh hay rủ rê.',
            examples: [
              {
                jp: 'この パン屋は 味も いいし、値段も 安いです。それで、いつも 込んでいます。',
                vi: 'Tiệm bánh này vị vừa ngon giá lại rẻ. Vì thế nên lúc nào cũng đông khách.',
              },
              {
                jp: '頭も 痛いし、熱も あります。それで、きょうは 会社を 休みました。',
                vi: 'Vừa đau đầu lại vừa bị sốt. Bởi vậy nên hôm nay tôi đã xin nghỉ làm.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu kết quả: 「バスも 来ないし、時間も ありません。（　）、タクシーで 行きました。」',
                ['それで', 'それに', '例えば', 'ところで'],
                'それで',
                'Dẫn ra hành động kết quả tự nhiên từ các nguyên nhân trên -> dùng それで.',
              ),
              makeChoices(
                'Sự khác nhau cơ bản giữa それに và それで là:',
                [
                  'それに bổ sung thêm lý do cùng chiều; それで dẫn ra hệ quả của lý do đó',
                  'それに dẫn ra kết quả; それで dùng để chuyển chủ đề',
                  'Hai từ hoàn toàn giống nhau dùng thay thế cho nhau ở mọi câu',
                  'それで chỉ đứng ở giữa mệnh đề chứ không đứng đầu câu',
                ],
                'それに bổ sung thêm lý do cùng chiều; それで dẫn ra hệ quả của lý do đó',
                'Nắm chắc cặp それに (thêm vào đó) vs それで (vì vậy nên) là trọng tâm Bài 28.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B29: Tách 2 nghĩa kinh điển của Vてしまいます (Hoàn tất trọn vẹn vs Lỡ mất/Tiếc nuối) -> 6 mẫu
  29: {
    replace: [
      {
        targetPatternIncludes: 'Vて しまいます / Vて しまいました',
        items: [
          {
            pattern: 'Vて しまいます / Vて しまいました (Hoàn tất trọn vẹn việc gì đó)',
            meaningVi: 'Làm xong hết hoàn toàn / Xử lý dứt điểm việc gì rồi',
            structure: '[Động từ có chủ ý thể て] + しまいます / しまいました',
            explanation:
              'Nghĩa thứ nhất của Vて しまいます là diễn tả một hành động có chủ ý được làm TỪ ĐẦU ĐẾN CUỐI, HOÀN TẤT SẠCH SẼ 100% (đọc hết cả cuốn sách dày, làm xong toàn bộ bài tập, ăn sạch đĩa cơm). Trong văn nói thân mật, てしまう hay rút gọn thành ちゃう.',
            examples: [
              {
                jp: '図書館から 借りた 小説を 全部 読んでしまいました。',
                vi: 'Tôi đã đọc xong trọn vẹn cuốn tiểu thuyết mượn từ thư viện rồi.',
              },
              {
                jp: 'あした 試験が あるので、きょう中に 復習してしまいます。',
                vi: 'Mai thi rồi nên trong hôm nay tôi sẽ ôn cho xong hết luôn.',
              },
            ],
            exercises: [
              makeChoices(
                'Diễn tả "Tôi đã làm xong sạch bài tập tối nay rồi": 「宿題は 全部（　）。」',
                ['やってしまいました', 'やっておきました', 'やってみました', 'やってきました'],
                'やってしまいました',
                'Dùng Vてしまいました để nhấn mạnh việc hoàn tất 100% hành động.',
              ),
              makeChoices(
                'Dạng ý định hoàn thành nốt công việc trước khi về: 「あと 少しですから、やって（　）。」',
                ['しまいましょう', 'おりましょう', 'おきましょう', 'みましょう'],
                'しまいましょう',
                'Vて しまいましょう thể hiện quyết tâm làm cho dứt điểm hoàn toàn.',
              ),
            ],
          },
          {
            pattern: 'Vて しまいました (Lỡ làm, tiếc nuối sự cố ngoài ý muốn)',
            meaningVi: 'Lỡ tay làm... mất rồi / Trót... mất tiêu (Cảm giác hối tiếc, bối rối)',
            structure: '[Động từ sự cố / ngoài ý muốn thể て] + しまいました',
            explanation:
              'Nghĩa thứ hai cực kỳ phổ biến trong đời sống là diễn đạt sự TIẾC NUỐI, BỐI RỐI khi trót lỡ làm việc gì ngoài ý muốn hoặc gặp rủi ro đáng tiếc (đánh rơi ví, để quên ô trên tàu, làm vỡ cốc, đi nhầm chuyến tàu). Không nói câu này với thái độ hờ hững.',
            examples: [
              {
                jp: '電車の 中に 傘を 忘れてしまいました。',
                vi: 'Tôi lỡ bỏ quên chiếc ô trên tàu điện mất rồi.',
              },
              {
                jp: '大切な コップを 落として 割ってしまいました。',
                vi: 'Tôi lỡ tay làm rơi vỡ mất chiếc cốc quý rồi.',
              },
            ],
            exercises: [
              makeChoices(
                'Bày tỏ sự tiếc nuối khi đi nhầm nhà ga: 「降りる 駅を（　）。」',
                ['間違えてしまいました', '間違えておきました', '間違えてありました', '間違えてみました'],
                '間違えてしまいました',
                'Sự cố đáng tiếc ngoài ý muốn dùng Vてしまいました.',
              ),
              makeChoices(
                'Câu nào thể hiện sắc thái TIẾC NUỐI rõ nhất?',
                [
                  '財布を どこかに 落としてしまいました。',
                  '机の上に ペンが 置いてあります。',
                  '旅行の まえに 切符を 買っておきます。',
                  '窓が しっかり 閉まっています。',
                ],
                '財布を どこかに 落としてしまいました。',
                '落としてしまいました diễn tả sự cố đánh mất ví đầy tiếc nuối.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B30: Bổ sung mẫu 2 nhấn mạnh vị trí đồ vật bày sẵn [Vật] は [Nơi] に Vてあります -> 6 mẫu
  30: {
    add: [
      {
        pattern: '[Vật] は [Nơi chốn] に Vて あります (Nhấn mạnh vị trí đồ vật được bày sẵn)',
        meaningVi: 'Đồ vật N đang được đặt / treo / cất ở vị trí nào đó',
        structure: '[Đồ vật N] + は + [Nơi chốn] + に + [Ngoại động từ thể て] + あります',
        explanation:
          'Khác với [Nơi] に [Vật] が Vてあります (nêu sự hiện diện của vật tại nơi đó), khi đưa ĐỒ VẬT lên đầu làm chủ đề với trợ từ は, người nói muốn trả lời cho câu hỏi "Cái đó đang được cất / dán / đặt ở đâu vậy?" — nhấn mạnh VỊ TRÍ cụ thể của món đồ do ai đó đã sắp xếp sẵn.',
        examples: [
          {
            jp: 'ハサミは どこですか。— 一番 上の 引き出しに しまってあります。',
            vi: 'Cái kéo đâu rồi nhỉ? — Được cất sẵn trong ngăn kéo trên cùng đấy.',
          },
          {
            jp: '明日の 予定表は 壁に 貼ってあります。',
            vi: 'Bảng lịch trình ngày mai đã được dán sẵn trên tường rồi.',
          },
        ],
        exercises: [
          makeChoices(
            'Trả lời câu hỏi "Sách hướng dẫn đang để ở đâu?": 「案内書は 受付に（　）。」',
            ['置いてあります', '置いています', '置いておきます', '置いてしまいます'],
            '置いてあります',
            'Tả kết quả trạng thái vật được ai đặt sẵn tại một nơi cố định dùng Vてあります.',
          ),
          makeChoices(
            'Chọn trợ từ thích hợp khi hỏi vị trí: 「パスポート（　）どこに しまってありますか。」',
            ['は', 'を', 'へ', 'で'],
            'は',
            'Khi lấy đồ vật làm chủ đề để hỏi vị trí đặt cất, dùng trợ từ は.',
          ),
        ],
      },
    ],
  },

  // B31: Bổ sung mẫu 6 phân biệt ～ようと思っています vs ～つもりです vs ～予定です -> 6 mẫu
  31: {
    add: [
      {
        pattern: 'Phân biệt ～ようと思っています vs ～つもりです vs ～予定です',
        meaningVi: 'So sánh 3 mức độ chắc chắn khi nói về ý định & kế hoạch tương lai',
        structure: 'V(ý định) と思っています (Nung nấu ý hướng) < Vる つもりです (Quyết tâm cá nhân) < Vる/Nの 予定です (Lịch cố định)',
        explanation:
          'Ba mẫu tương lai ở Bài 31 xếp theo độ chắc chắn tăng dần:\n• ～ようと思っています: Dự định trong tâm trí (đang suy nghĩ/tính thế, linh hoạt nhất, dùng được ngôi 3).\n• ～つもりです: Ý định cá nhân đã quyết khá dứt khoát ("tôi nhất định dự định sẽ...").\n• ～予定です: Lịch trình/kế hoạch khách quan đã ấn định ngày giờ (vé, lịch công ty, lễ cưới) — đi được với Danh từ + の 予定です.',
        examples: [
          {
            jp: '夏休みに 海へ 行こうと 思っていますが、まだ 決めていません。',
            vi: 'Tôi đang nghĩ hè này sẽ đi biển, nhưng vẫn chưa chốt hẳn.',
          },
          {
            jp: '来月 １５日に 本社へ 出張する 予定です。',
            vi: 'Theo lịch trình ngày 15 tháng sau tôi sẽ đi công tác trụ sở chính.',
          },
        ],
        exercises: [
          makeChoices(
            'Khi nói về "lịch trình chuyến bay cất cánh lúc 9 giờ" (đã ấn định sẵn), dùng mẫu nào chuẩn nhất?',
            ['出発する 予定です', '出発しよう 予定です', '出発つもり 予定です', '出発する と思っています'],
            '出発する 予定です',
            'Kế hoạch lịch trình đã lên lịch cố định dùng Vる 予定です.',
          ),
          makeChoices(
            'Mẫu nào KHÔNG đi trực tiếp được với [Danh từ + の]?',
            ['つもりです / ようと思っています', '予定です', 'まえに', 'あとで'],
            'つもりです / ようと思っています',
            'Chỉ có 予定です đi được với [Danh từ + の 予定です] (ví dụ: 出張の予定です).',
          ),
        ],
      },
    ],
  },

  // B32: Tách でしょう & かもしれません thành 2 mẫu riêng -> 6 mẫu
  32: {
    replace: [
      {
        targetPatternIncludes: '[Thể thông thường (bỏ だ)] + でしょう / かもしれません',
        items: [
          {
            pattern: '[Thể thông thường (bỏ だ)] + でしょう (Suy đoán có căn cứ ~70–80%)',
            meaningVi: 'Chắc là ～ / Có lẽ sẽ ～ (Khả năng xảy ra cao có cơ sở)',
            structure: '[V / A-い / A-な(bỏ だ) / N(bỏ だ) Thể thông thường] + でしょう',
            explanation:
              'Dùng khi người nói suy đoán một việc tương đối chắc chắn (~70–80%) dựa trên thông tin hoặc bằng chứng khách quan (xem dự báo thời tiết, thấy học chăm). Chú ý cực kỳ quan trọng: Tính từ đuôi な và Danh từ ở thì hiện tại BỎ だ trước でしょう (晴れでしょう, KHÔNG nói 晴れだでしょう).',
            examples: [
              {
                jp: '天気予報によると、明日は 晴れる でしょう。',
                vi: 'Theo dự báo thời tiết thì ngày mai trời chắc sẽ nắng.',
              },
              {
                jp: 'たくさん 勉強したから、テストは 大丈夫 でしょう。',
                vi: 'Học nhiều thế rồi thì bài kiểm tra chắc là ổn thôi.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu suy đoán với Danh từ: 「今夜は 星が 見えて、明日も いい（　）でしょう。」',
                ['天気', '天気だ', '天気な', '天気の'],
                '天気',
                'Danh từ ở hiện tại khẳng định đứng trực tiếp trước でしょう, bỏ だ.',
              ),
              makeChoices(
                'Suy đoán tự nhiên: 「風が 強いから、午後から（　）でしょう。」',
                ['涼しく なる', '涼しく なります', '涼しく なって', '涼しく なるだ'],
                '涼しく なる',
                'Động từ đứng trước でしょう luôn giữ nguyên Thể thông thường.',
              ),
            ],
          },
          {
            pattern: '[Thể thông thường (bỏ だ)] + かもしれません (Khả năng không chắc chắn ~30–50%)',
            meaningVi: 'Có thể là ～ / Biết đâu chừng ～',
            structure: '[V / A-い / A-な(bỏ だ) / N(bỏ だ) Thể thông thường] + かもしれません',
            explanation:
              'Diễn đạt phỏng đoán mang tính khả năng (~30–50%), thường dùng để cảnh báo rủi ro hoặc nói giảm nói tránh ("Biết đâu mai trời lại mưa", "Có khi bị cảm rồi cũng nên"). Tương tự でしょう, Danh từ và Tính từ な BỎ だ ở hiện tại khẳng định trước かもしれません.',
            examples: [
              {
                jp: '雲が 出てきましたね。午後 雨が 降るかも しれません。',
                vi: 'Mây kéo đến rồi nhỉ. Chiều có khi trời lại mưa cũng nên.',
              },
              {
                jp: 'のどが 痛いので、風邪かも しれません。',
                vi: 'Đau họng quá nên có thể tôi bị cảm lạnh rồi.',
              },
            ],
            exercises: [
              makeChoices(
                'Suy đoán với Tính từ な: 「日曜日は お客さんが 多くて、（　）かもしれません。」',
                ['にぎやか', 'にぎやかだ', 'にぎやかな', 'にぎやかに'],
                'にぎやか',
                'Tính từ đuôi な bỏ だ đứng trước かもしれません.',
              ),
              makeChoices(
                'Khi kết hợp với phó từ もしかしたら, đuôi câu thường dùng là:',
                ['かもしれません', 'でしょう', 'にちがいない', 'てください'],
                'かもしれません',
                'もしかしたら (Biết đâu chừng) luôn kết cặp tự nhiên với かもしれません.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B33: Tách Thể mệnh lệnh (命令形) & Thể cấm chỉ (Vる + な) -> 6 mẫu
  33: {
    replace: [
      {
        targetPatternIncludes: 'Thể mệnh lệnh (命令形) & Thể cấm chỉ (Vる + な)',
        items: [
          {
            pattern: 'Thể mệnh lệnh (命令形) — Quy tắc chia 3 nhóm & Ngữ cảnh sử dụng',
            meaningVi: 'Hãy làm ngay đi! (Mệnh lệnh trực tiếp, khẩn cấp hoặc cổ vũ)',
            structure: 'Nhóm 1: hàng い → hàng え  |  Nhóm 2: bỏ ます + ろ  |  Nhóm 3: します→しろ, 来ます→こい',
            explanation:
              'Thể mệnh lệnh có âm điệu rất mạnh và ngắn gọn, chủ yếu xuất hiện trong:\n• Tình huống khẩn cấp cứu hỏa/động đất (逃げろ: Chạy mau!), biển báo giao thông (止まれ: Dừng lại!).\n• Cổ vũ thể thao (走れ: Chạy đi!, 頑張れ: Cố lên!).\n• Cấp trên/cha mẹ nghiêm khắc hoặc hội thoại thân mật nam giới — KHÔNG dùng khi giao tiếp lịch sự hằng ngày.',
            examples: [
              {
                jp: '火事だ！早く 外へ 逃げろ！',
                vi: 'Cháy rồi! Chạy nhanh ra ngoài ngay!',
              },
              {
                jp: '交差点に「止まれ」と 書いてあります。',
                vi: 'Ở ngã tư có ghi chữ "Dừng lại" (Tomare).',
              },
            ],
            exercises: [
              makeChoices(
                'Chia Thể mệnh lệnh của 急ぎます (Nhóm 1) và 逃げます (Nhóm 2):',
                ['急げ・逃げろ', '急ぎろ・逃げれ', '急ぐ・逃げる', '急ご・逃げよ'],
                '急げ・逃げろ',
                'Nhóm 1 đổi âm cuối sang cột え (ぎ→げ); Nhóm 2 bỏ ます thêm ろ.',
              ),
              makeChoices(
                'Thể mệnh lệnh đúng của động từ 来ます (đến) là:',
                ['こい', 'きろ', 'くれ', 'くるろ'],
                'こい',
                'Động từ bất quy tắc Nhóm 3: 来ます -> こい, します -> しろ.',
              ),
            ],
          },
          {
            pattern: 'Thể cấm chỉ (Vる + な) — Mệnh lệnh cấm đột ngột / biển báo',
            meaningVi: 'Cấm làm V! / Đừng có làm thế!',
            structure: '[Động từ Thể từ điển Vる] + な',
            explanation:
              'Tạo cực dễ bằng cách lấy ĐỘNG TỪ THỂ TỪ ĐIỂN (Vる) cộng thẳng thêm な (không bao giờ dùng thể て hay thể ます). Giống Thể mệnh lệnh, Vる + な xuất hiện ở biển cảnh báo ("Cấm sờ!", "Cấm vào!"), tình huống ngăn nguy hiểm tức thì hoặc khẩu ngữ thân mật giữa nam giới.',
            examples: [
              {
                jp: '危ないから、この 機械に 触るな！',
                vi: 'Nguy hiểm đấy, cấm chạm vào máy này!',
              },
              {
                jp: 'あきらめるな！最後まで がんばれ！',
                vi: 'Đừng bỏ cuộc! Cố lên đến cuối cùng nhé!',
              },
            ],
            exercises: [
              makeChoices(
                'Biến "Đừng ném rác!" (投げます) thành Thể cấm chỉ ngắn gọn:',
                ['投げるな', '投げろな', '投げないな', '投げてな'],
                '投げるな',
                'Thể cấm chỉ luôn lấy Thể từ điển (投げる) + な.',
              ),
              makeChoices(
                'Chọn câu đúng để cấm tức thì "Đừng vào khu vực này!":',
                ['ここに 入るな！', 'ここに 入りな！', 'ここに 入らないな！', 'ここに 入ってな！'],
                'ここに 入るな！',
                'Vào là 入ります -> thể từ điển 入る + な -> 入るな.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B34: Bổ sung mẫu 6: Nどおりに & V1て V2 vs V1ないで V2 -> 6 mẫu
  34: {
    add: [
      {
        pattern: 'Nどおりに & V1て V2 vs V1ないで V2 (Biến thể どおり và trạng thái đi kèm)',
        meaningVi: 'Theo đúng như N (予定どおり) / Phân biệt làm kèm V1 và không làm V1',
        structure: '[Danh từ] + どおりに  |  [V1て, V2] (Có trạng thái V1) vs [V1ないで, V2] (Không làm V1 mà làm V2)',
        explanation:
          '1) Khi danh từ ghép trực tiếp với 通り không qua trợ từ の, âm と biến thành ど (通り đọc là どおり): 予定どおり (đúng như dự định), 説明書どおり (đúng theo hướng dẫn).\n2) Phân biệt trạng thái thực hiện V2: V1て V2 ("mang/đội/bật V1 rồi làm V2") đối lập với V1ないで V2 ("không mang/không làm V1 mà làm V2").',
        examples: [
          {
            jp: '電車は 予定どおり １０時に 到着しました。',
            vi: 'Đoàn tàu đã tới nơi đúng theo lịch trình lúc 10 giờ.',
          },
          {
            jp: 'メガネを かけないで 新聞が 読めますか。— いいえ、かけて 読みます。',
            vi: 'Không đeo kính bạn có đọc được báo không? — Không, tôi phải đeo vào mới đọc.',
          },
        ],
        exercises: [
          makeChoices(
            'Cách đọc biến âm khi ghép trực tiếp vào danh từ 予定（よてい）＋通り:',
            ['よていどおり', 'よていとおり', 'よていのどおり', 'よていだおり'],
            'よていどおり',
            'Ghép trực tiếp sau danh từ không có の thì đọc biến âm là ～どおり.',
          ),
          makeChoices(
            'Điền dạng đúng "Đi học mà không ăn sáng": 「朝ご飯を（　）学校へ 行きました。」',
            ['食べないで', '食べなくて', '食べずにいます', '食べて'],
            '食べないで',
            'Diễn tả trạng thái không thực hiện hành động phụ để làm V2 dùng V1ないで.',
          ),
        ],
      },
    ],
  },

  // B35: Bổ sung mẫu 6: Tổng hợp phân biệt điều kiện ～ば vs ～たら vs ～と -> 6 mẫu
  35: {
    add: [
      {
        pattern: 'Tổng hợp ～ば vs ～たら vs ～と (Bẫy câu điều kiện JLPT N4)',
        meaningVi: 'Phân biệt cách chọn mẫu câu điều kiện đúng ngữ cảnh & ý chí vế sau',
        structure: 'Vば (Giả thiết chung / Lời khuyên) | Vたら (Điều kiện cụ thể / Mệnh lệnh) | Vと (Tất yếu — Cấm ý chí)',
        explanation:
          'Ba mẫu điều kiện dễ nhầm nhất toàn bộ trình độ Sơ cấp:\n1) ～と (Bài 23): Kéo theo kết quả TỰ ĐỘNG / QUY LUẬT TỰ NHIÊN — Vế sau TUYỆT ĐỐI KHÔNG chứa ý chí (～たい, ～ましょう, ～てください).\n2) ～ば (Bài 35): Điều kiện suy luận logic, châm ngôn hoặc xin lời khuyên (どうすればいいですか). Với cùng một chủ ngữ động từ hành động có ý chí, vế sau thường tránh dùng mệnh lệnh trừ động từ trạng thái (あれば, できたら).\n3) ～たら (Bài 25): Đa năng nhất, dùng thoải mái với câu rủ rê, nhờ vả hoặc sự kiện diễn ra theo thứ tự thời gian cụ thể.',
        examples: [
          {
            jp: 'この ボタンを押すと、お釣りが 出ます。(Hệ quả máy móc tất yếu -> と)',
            vi: 'Nhấn nút này thì tiền thừa tự khắc rơi ra.',
          },
          {
            jp: '駅に 着いたら、電話して ください。(Vế sau là nhờ vả -> Dùng たら, KHÔNG dùng と)',
            vi: 'Khi đến ga thì hãy gọi điện cho tôi nhé.',
          },
        ],
        exercises: [
          makeChoices(
            'Chọn mẫu SAI ngữ pháp (vì vế sau có nhờ vả ～てください): 「うちに 帰る（　）、連絡してください。」',
            ['と', 'たら', 'あとで', 'まえに'],
            'と',
            'Vế sau câu với ～と tuyệt đối không được chứa mệnh lệnh, rủ rê hay nhờ vả (～てください).',
          ),
          makeChoices(
            'Câu hỏi xin lời khuyên tự nhiên nhất: 「日本語が 上手に なりたいんですが、どう（　）いいですか。」',
            ['すれば', 'すると', 'するなら', 'しろ'],
            'すれば',
            'Cụm cố định xin lời khuyên là [Từ để hỏi] + Vば いいですか (どうすれば / どこで買えば).',
          ),
        ],
      },
    ],
  },

  // B36: Bổ sung mẫu 6: Phân biệt ようになります vs ようにしています -> 6 mẫu
  36: {
    add: [
      {
        pattern: 'ようになります vs ようにしています (Biến đổi tự nhiên vs Nỗ lực thói quen)',
        meaningVi: 'Phân biệt giữa "dần có thể/thay đổi trạng thái" với "cố gắng duy trì thói quen"',
        structure: '[V khả năng / Vる / Vない] + ようになります (Biến chuyển)  vs  [Vる / Vない] + ようにしています (Nỗ lực bản thân)',
        explanation:
          'Đây là câu hỏi "bẫy tủ" trong kỳ thi JLPT N4:\n• ～ようになります: Diễn tả một sự BIẾN ĐỔI KHÁCH QUAN về khả năng hoặc thói quen hình thành dần từ trạng thái cũ sang mới (từ chỗ chưa làm được -> nay làm được; trẻ em lớn lên).\n• ～ようにしています: Diễn tả SỰ CỐ GẮNG CHỦ ĐỘNG, CÓ Ý THỨC của người nói để duy trì một thói quen tốt (hằng ngày cố gắng ăn nhiều rau, cố không thức khuya).',
        examples: [
          {
            jp: '毎日 練習して、やっと 漢字が 読めるように なりました。',
            vi: 'Nhờ tập mỗi ngày mà cuối cùng tôi đã đọc được chữ Hán (Biến đổi khả năng -> なります).',
          },
          {
            jp: '健康のために 毎日 野菜を 食べるように しています。',
            vi: 'Vì sức khỏe nên mỗi ngày tôi đều cố gắng ăn rau (Ý thức duy trì thói quen -> しています).',
          },
        ],
        exercises: [
          makeChoices(
            'Chọn đúng dạng: 「来日から １年 経って、やっと 日本語が 話せる（　）。」',
            ['ように なりました', 'ように しています', 'ように してください', 'ように しました'],
            'ように なりました',
            'Sự thay đổi năng lực từ không biết sang nói được dùng ～ようになりました.',
          ),
          makeChoices(
            'Chọn đúng dạng cho ý thức giữ gìn thói quen tốt mỗi ngày: 「太らないように、甘い物は 食べない（　）。」',
            ['ように しています', 'ように なります', 'ことに なりました', 'ように なりました'],
            'ように しています',
            'Bản thân chủ động tự rèn luyện và giữ nếp sinh hoạt tốt dùng Vる/Vない ようにしています.',
          ),
        ],
      },
    ],
  },

  // B37: Bổ sung mẫu 1 (Nền tảng): Quy tắc chia Thể bị động (受身形) cho 3 nhóm động từ -> 6 mẫu
  37: {
    add: [
      {
        pattern: 'Quy tắc chia Thể bị động (受身形) cho 3 nhóm động từ',
        meaningVi: 'Cách chuyển động từ sang Thể bị động để diễn đạt "được / bị ~"',
        structure: 'Nhóm 1: hàng い → hàng あ(い→わ) + れる  |  Nhóm 2: bỏ ます + られる  |  Nhóm 3: します→される, 来ます→こられる',
        explanation:
          'Nắm vững quy tắc chia Thể bị động là bước nền bắt buộc trước khi ghép câu:\n• Nhóm 1: đổi nguyên âm い trước ます về âm あ (Chú ý い→わ) rồi cộng れる (書きます→書かれる, 褒めます nhầm? Cẩn thận phân biệt nhóm!). Động từ sau khi chia sang られる / れる lại chia y hệt động từ NHÓM 2 (hiện tại れます, quá khứ れました).\n• Nhóm 2: bỏ ます gắn thẳng られる (褒めます→褒められる, 育てます→育てられる).\n• Nhóm 3: します → される; 来ます → こられる.',
        examples: [
          {
            jp: '呼びます → 呼ばれる  |  使います → 使われる  |  褒めます → 褒められる',
            vi: 'Được gọi | Được sử dụng | Được khen (Nhóm 1 & Nhóm 2)',
          },
          {
            jp: '招待します → 招待される  |  来ます → こられる',
            vi: 'Được mời | Bị (ai đó) tới (Nhóm 3)',
          },
        ],
        exercises: [
          makeChoices(
            'Chuyển động từ Nhóm 1 頼みます (nhờ) và Nhóm 2 褒めます (khen) sang Thể bị động:',
            ['頼まれる・褒められる', '頼みられる・褒まれる', '頼まられる・褒めれる', '頼むれる・褒めるれる'],
            '頼まれる・褒められる',
            'Nhóm 1 hàng あ + れる (頼まれる); Nhóm 2 bỏ ます + られる (褒められる).',
          ),
          makeChoices(
            'Dạng bị động của động từ 使います (dùng) và 来ます (đến) là:',
            ['使われる・こられる', '使あれる・きられる', '使いられる・こられる', '使われる・くれる'],
            '使われる・こられる',
            '使います kết thúc い -> わ (使われる); 来ます bất quy tắc -> こられる.',
          ),
        ],
      },
    ],
  },

  // B38: Tách Vる の は [Tính từ] です vs Vる の が [好き/上手...] です -> 6 mẫu
  38: {
    replace: [
      {
        targetPatternIncludes: 'Vる の は [Tính từ] です / Vる の が 好き・上手です',
        items: [
          {
            pattern: 'Vる の は [Tính từ] です (Đánh giá tính chất hành động)',
            meaningVi: 'Việc làm V thì (thú vị / khó / tốn thời gian / tốt cho sức khỏe)',
            structure: '[Động từ thể từ điển Vる / Vない] + の は + [Tính từ / Danh từ] + です',
            explanation:
              'Khi biến cả cụm động từ thành CHỦ ĐỀ câu để nêu nhận xét, đánh giá chung (Việc trồng hoa rất vui / Việc dậy sớm thật khó), gắn の để danh từ hóa rồi đặt trợ từ は.',
            examples: [
              {
                jp: '花を 育てるのは とても 楽しい です。',
                vi: 'Việc trồng và chăm hoa rất thú vị.',
              },
              {
                jp: '朝 早く 起きるのは 体に いい です。',
                vi: 'Việc dậy sớm vào buổi sáng rất tốt cho cơ thể.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu nhận xét: 「重い 荷物を 一人で（　）は 大変です。」',
                ['運ぶの', '運んでの', '運びの', '運ぶことな'],
                '運ぶの',
                'Trước の để danh từ hóa phải chia động từ về Thể thông thường (Vる).',
              ),
              makeChoices(
                'Chọn trợ từ đúng sau の khi đánh giá tính chất: 「漢字を 覚えるの（　）難しいです。」',
                ['は', 'を', 'に', 'へ'],
                'は',
                'Nhận xét tính chất của hành động dùng chủ đề のは + [Tính từ] です.',
              ),
            ],
          },
          {
            pattern: 'Vる の が 好き / 上手 / 下手 / 速いです (Sở thích & Năng lực hành động)',
            meaningVi: 'Thích / Ghét / Giỏi / Kém việc làm V',
            structure: '[Chủ ngữ] は + [Vる + の] + が + 好き / 嫌い / 上手 / 下手 / 速い / 遅い + です',
            explanation:
              'Các tính từ chỉ SỞ THÍCH (好き, 嫌い, 大好き) và NĂNG LỰC (上手, 下手, 速い, 遅い) luôn yêu cầu trợ từ が ở phía trước (như đã học ở Bài 9). Do đó khi ghép một động từ đã danh từ hóa bằng の vào trước chúng, BẮT BUỘC dùng のが chứ không dùng のは.',
            examples: [
              {
                jp: 'わたしは 料理を 作るのが 大好き です。',
                vi: 'Tôi rất thích việc nấu nướng.',
              },
              {
                jp: '田中さんは 絵を 描くのが とても 上手 です。',
                vi: 'Anh Tanaka vẽ tranh rất giỏi.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ đúng đi với 好きです: 「友達と 旅行する（　）好きです。」',
                ['のが', 'のは', 'のを', 'のに'],
                'のが',
                'Trước tính từ chỉ sở thích/năng lực (好き/上手/下手) luôn dùng trợ từ が -> のが.',
              ),
              makeChoices(
                'Chọn câu ĐÚNG nghĩa "Anh ấy gõ máy tính rất nhanh":',
                [
                  '彼は パソコンを 打つのが 速いです。',
                  '彼は パソコンを 打つのに 速いです。',
                  '彼は パソコンを 打ってが 速いです。',
                  '彼は パソコンを 打ったが 速いです。',
                ],
                '彼は パソコンを 打つのが 速いです。',
                'Động từ thể từ điển Vる + のが 速いです.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B39: Bổ sung mẫu 6: Phân biệt ので vs から -> 6 mẫu
  39: {
    add: [
      {
        pattern: 'ので vs から (Phân biệt lý do khách quan lịch sự và chủ quan)',
        meaningVi: 'So sánh cách nêu lý do dùng ので (mềm mại, khách quan) và から (nhấn mạnh chủ quan)',
        structure: '[V/Aい/Aな+な/N+な] + ので (Lý do lịch sự / Xin phép)  vs  [Câu] + から (Lý do cá nhân / Phỏng đoán)',
        explanation:
          'Cả hai đều có nghĩa "Vì... nên...". Tuy nhiên:\n• ので nêu nguyên nhân một cách KHÁCH QUAN, nhẹ nhàng và LỊCH SỰ — luôn được ưu tiên khi giải thích lý do xin phép (muộn học, về sớm, từ chối nhờ vả). Với Danh từ & Tính từ な phải gắn な trước ので (雨なので).\n• から mang sắc thái CHỦ QUAN cao, khẳng định nguyên nhân mạnh hơn hoặc thường dùng khi vế sau là câu mệnh lệnh, suy đoán, lời khuyên (～ましょう, ～てください, ～でしょう).',
        examples: [
          {
            jp: '熱が あるので、午後は 早退させて いただけませんか。(Xin phép lịch sự -> Dùng ので)',
            vi: 'Vì em bị sốt nên chiều nay cho em xin phép về sớm được không ạ?',
          },
          {
            jp: '危ないから、すぐ 逃げろ！(Cảnh báo, mệnh lệnh chủ quan -> Dùng から)',
            vi: 'Nguy hiểm đấy, mau chạy thoát ngay đi!',
          },
        ],
        exercises: [
          makeChoices(
            'Khi xin lỗi sếp giải thích lý do đến muộn lịch sự: 「事故で 電車が（　）、遅刻してしまいました。」',
            ['止まったので', '止まるだので', '止まったからよ', '止まったのに'],
            '止まったので',
            'Trong ngữ cảnh xin lỗi/giải thích lý do lịch sự với cấp trên, ưu tiên ので.',
          ),
          makeChoices(
            'Chọn hình thức kết nối ĐÚNG với Danh từ trước ので: 「きょうは（　）、道が 込んでいます。」',
            ['雨なので', '雨だので', '雨ので', '雨でので'],
            '雨なので',
            'Danh từ và Tính từ な ở thì hiện tại khẳng định luôn thêm な trước ので.',
          ),
        ],
      },
    ],
  },

  // B40: Bổ sung mẫu 6: Các động từ thường đi với câu hỏi lồng -> 6 mẫu
  40: {
    add: [
      {
        pattern: 'Động từ đi kèm Câu hỏi lồng (知っています・わかります・調べます・確かめます)',
        meaningVi: 'Vận dụng thành thạo câu hỏi lồng vào nhóm động từ nhận thức, kiểm tra và truyền đạt',
        structure: '[Mệnh đề ...か / かどうか] + 知っていますか / わかりますか / 忘れました / 調べてみます / 確かめます',
        explanation:
          'Trong tiếng Nhật N4, câu hỏi lồng (...か hoặc ...かどうか) đứng làm tân ngữ trực tiếp mà KHÔNG thêm を (ví dụ: わかりますか, KHÔNG viết かを わかりますか). Các động từ đi kèm chuẩn mực nhất gồm nhóm nhận thức (知っています, わかります, 覚えています, 忘れました), nhóm kiểm chứng (調べます, 数えます, 測ります, 確かめます) và nhóm hỏi đáp (聞きます, 教えてください).',
        examples: [
          {
            jp: '荷物の 重さが ２０キロ 以内か どうか 測って 確かめます。',
            vi: 'Tôi cân kiểm tra lại xem trọng lượng hành lý có trong vòng 20 kg hay không.',
          },
          {
            jp: '先生は いつ 出張に いらっしゃるか ご存じですか。',
            vi: 'Anh có biết khi nào thầy giáo đi công tác không ạ?',
          },
        ],
        exercises: [
          makeChoices(
            'Chọn câu ghép ĐÚNG (không thừa trợ từ を sau か):',
            [
              '駅まで どのくらい かかるか 調べます。',
              '駅まで どのくらい かかるかを 調べます。',
              '駅まで どのくらい かかりますか 調べます。',
              '駅まで どのくらい かかるどうか 調べます。',
            ],
            '駅まで どのくらい かかるか 調べます。',
            'Sau ～か / ～かどうか nối thẳng với động từ mà không dùng thêm を.',
          ),
          makeChoices(
            'Câu nào dùng ĐÚNG cặp か vs かどうか (khi đã có từ nghi vấn なに)?',
            [
              '箱の 中に 何が 入っているか 数えます。',
              '箱の 中に 何が 入っているかどうか 数えます。',
              '箱の 中に 何が 入っていますか 数えます。',
              '箱の 中に 何だか 数えます。',
            ],
            '箱の 中に 何が 入っているか 数えます。',
            'Đã có từ nghi vấn (何, いつ, どこ, だれ) thì CHỈ dùng か, tuyệt đối không dùng かどうか.',
          ),
        ],
      },
    ],
  },

  // B41: Tách Vて いただきます & Vて くださいます -> 6 mẫu
  41: {
    replace: [
      {
        targetPatternIncludes: 'Vて いただきます / Vて くださいます',
        items: [
          {
            pattern: 'Vて いただきます (Khiêm nhường nhận / nhờ người trên làm giúp)',
            meaningVi: 'Tôi được (hoặc xin nhờ) người bề trên làm giúp việc gì đó',
            structure: '[Người nhận: Tôi] は + [Người trên: Thầy / Sếp / Khách] に + Vて いただきます',
            explanation:
              'Là dạng nâng cấp kính trọng của Vて もらいます (Bài 24). Dùng khi chủ ngữ (わたし) nhận được sự chỉ bảo, sửa chữa, giúp đỡ từ cấp trên, thầy cô hoặc người đáng kính với lòng biết ơn sâu sắc.',
            examples: [
              {
                jp: '私は 部長に 計画書を 直して いただきました。',
                vi: 'Tôi đã được trưởng phòng chỉnh sửa bản kế hoạch giúp cho.',
              },
              {
                jp: '先生に 美しい 日本語の 発音を 教えて いただきました。',
                vi: 'Tôi được thầy giáo tận tình dạy cho phát âm tiếng Nhật chuẩn.',
              },
            ],
            exercises: [
              makeChoices(
                'Khi kể "Tôi được giám đốc dẫn đi ăn tối" (chủ ngữ là Tôi): 「私は 社長に ご飯へ 連れて行って（　）。」',
                ['いただきました', 'くださいました', 'さしあげました', 'やりました'],
                'いただきました',
                'Tôi là người nhận ân huệ từ giám đốc -> dùng Vて いただきました.',
              ),
              makeChoices(
                'Chọn trợ từ đứng sau 先生 trong "私は 先生（　）文法の 本を 貸して いただきました。":',
                ['に', 'が', 'を', 'へ'],
                'に',
                'Người bề trên đã giúp mình trong mẫu Vて いただきます đi với trợ từ に.',
              ),
            ],
          },
          {
            pattern: 'Vて くださいます (Người trên chủ động làm giúp cho mình)',
            meaningVi: 'Thầy cô / Sếp / Người đáng kính (thân tình, nhiệt tình) làm giúp điều gì cho tôi',
            structure: '[Người trên: Thầy / Sếp] が / は + (わたしに) + Vて くださいます',
            explanation:
              'Là dạng nâng cấp tôn kính của Vて くれます (Bài 24). Khi đặt người trên làm CHỦ NGỮ của câu hành động hướng về phía mình ("Thầy giáo đã viết giúp tôi thư giới thiệu"), bắt buộc dùng Vて くださいます để thể hiện sự trân trọng.',
            examples: [
              {
                jp: '田中先生が 私に 分かりやすく 説明して くださいました。',
                vi: 'Thầy Tanaka đã tận tâm giải thích rất dễ hiểu cho tôi.',
              },
              {
                jp: '部長が 新しい 仕事を 紹介して くださいました。',
                vi: 'Trưởng phòng đã giới thiệu cho tôi công việc mới.',
              },
            ],
            exercises: [
              makeChoices(
                'Khi chủ ngữ là 先生 ("Thầy đã kiểm tra bài giúp tôi"): 「先生が テストを 見て（　）。」',
                ['くださいました', 'いただきました', 'あげました', 'やりました'],
                'くださいました',
                'Thầy giáo (người trên) làm chủ ngữ thực hiện việc giúp mình -> Vて くださいます.',
              ),
              makeChoices(
                'Phân biệt ～ていただきました và ～てくださいました: Điểm khác nhau mấu chốt là gì?',
                [
                  'いただきます lấy TÔI (người nhận) làm chủ ngữ; くださいます lấy NGƯỜI TRÊN (người cho) làm chủ ngữ',
                  'くださいます dùng khi nói về người nhỏ tuổi hơn mình',
                  'いただきました dùng với động vật và cây cối',
                  'Hai cấu trúc luôn đi chung trong một động từ',
                ],
                'いただきます lấy TÔI (người nhận) làm chủ ngữ; くださいます lấy NGƯỜI TRÊN (người cho) làm chủ ngữ',
                'Xác định xem ai đứng trước は/が để chọn đúng chiều của hành động cho–nhận.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B42: Tách Vる ために & N の ために -> 6 mẫu
  42: {
    replace: [
      {
        targetPatternIncludes: 'Vる ために / N の ために',
        items: [
          {
            pattern: 'Vる ために (Làm V2 nhằm mục đích thực hiện V1)',
            meaningVi: 'Để làm V1 thì tôi thực hiện hành động V2',
            structure: '[Động từ ý chí Thể từ điển Vる] + ために、[Động từ hành động có chủ ý V2]',
            explanation:
              'Diễn tả mục đích lớn lao hoặc mục tiêu có chủ ý rõ ràng. Lưu ý 2 nguyên tắc khắt khe:\n1) Động từ đứng trước ために phải là động từ mang Ý CHÍ (bởi vậy không nói わかるために hay 話せるために — thay vào đó phải dùng ように của Bài 36!).\n2) Chủ ngữ ở hai vế bắt buộc phải GIỐNG NHAU.',
            examples: [
              {
                jp: '弁護士に なるために、毎日 法律を 勉強しています。',
                vi: 'Để trở thành luật sư, mỗi ngày tôi đều học luật.',
              },
              {
                jp: '自分の 店を 持つために、一生懸命 貯金しています。',
                vi: 'Để mở cửa hàng của riêng mình, tôi đang dốc sức tiết kiệm tiền.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn động từ hợp lệ đứng trước ために ("Để mua nhà"): 「家を（　）ために、ローンを 組みました。」',
                ['買う', '買える', '買って', '買った'],
                '買う',
                'Trước ために dùng Thể từ điển động từ có ý chí (買う).',
              ),
              makeChoices(
                'Câu nào DÙNG SAI ために (vì dùng động từ khả năng phi ý chí)?',
                [
                  '日本語が 話せるために、毎日 練習します。',
                  '日本へ 留学するために、貯金しています。',
                  '会社に 入るために、面接の 準備をします。',
                  '試験に 合格するために、毎日 復習します。',
                ],
                '日本語が 話せるために、毎日 練習します。',
                'Trước động từ khả năng (話せる) phải dùng ように (Bài 36), KHÔNG dùng ために.',
              ),
            ],
          },
          {
            pattern: 'N の ために (Vì lợi ích / Mục tiêu vì danh từ N)',
            meaningVi: 'Vì N (vì gia đình, vì sức khỏe, vì hòa bình thế giới)',
            structure: '[Danh từ N] + の + ために、[Mệnh đề hành động]',
            explanation:
              'Khi ghép trực tiếp một Danh từ trước ために, bắt buộc thêm trợ từ の ở giữa. Mẫu câu mang sắc thái trang trọng, ý nghĩa "vì lợi ích của ai đó / vì mục đích phục vụ danh từ nào đó" (học vì tương lai, làm việc vì gia đình, tiết kiệm vì du lịch).',
            examples: [
              {
                jp: '家族の ために、毎日 一生懸命 働いています。',
                vi: 'Vì gia đình nên ngày nào tôi cũng chăm chỉ làm việc.',
              },
              {
                jp: '健康の ために、毎朝 ３０分 ジョギングをします。',
                vi: 'Vì sức khỏe mỗi sáng tôi chạy bộ 30 phút.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ nối Danh từ với ために: 「将来の（　）ために、今から 貯金します。」',
                ['の', 'な', 'に', 'を'],
                'の',
                'Sau danh từ luôn thêm の trước ために -> [Danh từ] + の + ために.',
              ),
              makeChoices(
                'Dịch đúng "Hoạt động vì hòa bình thế giới":',
                [
                  '世界の 平和の ために 活動しています。',
                  '世界の 平和な ために 活動しています。',
                  '世界の 平和ために 活動しています。',
                  '世界の 平和ように 活動しています。',
                ],
                '世界の 平和の ために 活動しています。',
                '平和 là danh từ nên gắn の rồi mới nối sang ために.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B43: Tách Tính từ + そうです & Ngoại lệ いい/ない -> 6 mẫu
  43: {
    replace: [
      {
        targetPatternIncludes: '[V bỏ ます] + そうです / [A-い bỏ い / A-な] + そうです',
        items: [
          {
            pattern: 'A-い(bỏ い) / A-な + そうです (Trông có vẻ như tính chất)',
            meaningVi: 'Trông có vẻ (ngon / đắt / khỏe / vui / đơn giản) qua cảm nhận trực quan',
            structure: 'A-い(bỏ い) + そうです  |  A-な(bỏ だ) + そうです',
            explanation:
              'Dùng khi người nói ĐÁNH GIÁ BỀ NGOÀI bằng thị giác hoặc ấn tượng ban đầu chứ chưa kiểm chứng trực tiếp (nhìn đĩa bánh trông có vẻ ngon chứ chưa ăn, nhìn anh chàng trông có vẻ hiền). Tính từ đuôi い bỏ い, Tính từ đuôi な giữ gốc cộng そうです.',
            examples: [
              {
                jp: 'この ケーキ、とても おいしそうですね。',
                vi: 'Chiếc bánh kem này trông có vẻ ngon quá nhỉ!',
              },
              {
                jp: '田中さんは 真面目そうな 人だから 安心です。',
                vi: 'Anh Tanaka là người trông có vẻ nghiêm túc nên tôi yên tâm.',
              },
            ],
            exercises: [
              makeChoices(
                'Nói "Cuốn sách này trông có vẻ khó": 「この 本は（　）ですね。」',
                ['難しそう', '難しいそう', '難しくてそう', '難しかっそう'],
                '難しそう',
                'Tính từ đuôi い bỏ い rồi cộng そうです -> 難しそう.',
              ),
              makeChoices(
                'Chọn dạng đúng với Tính từ な 暇 (rảnh): 「あした 彼は（　）ですよ。」',
                ['暇そう', '暇なそう', '暇だそう', '暇にそう'],
                '暇そう',
                'Tính từ đuôi な bỏ な/だ trước そうです.',
              ),
            ],
          },
          {
            pattern: 'いい → よさそうです / ない → なさそうです (2 ngoại lệ đặc biệt hay ra thi)',
            meaningVi: 'Trông có vẻ tốt / Trông có vẻ không có',
            structure: 'いい → よさそうです  |  ない / ～くない → なさそうです / ～くなさそうです',
            explanation:
              'Hai ngoại lệ BẮT BUỘC PHẢI THUỘC trong đề JLPT N4: khi thêm そうです vào sau いい và ない (hoặc đuôi phủ định ～ない), phải chèn âm さ vào giữa thành よさそうです và なさそうです (tuyệt đối KHÔNG nói いそう hay なくそう).',
            examples: [
              {
                jp: 'この カメラは 軽くて 使い勝手が よさそうですね。',
                vi: 'Chiếc máy ảnh này nhẹ và trông có vẻ dễ dùng nhỉ.',
              },
              {
                jp: 'きょうは 時間も なさそうだし、あしたに しましょう。',
                vi: 'Hôm nay xem chừng cũng không có thời gian rồi, để mai đi nhé.',
              },
            ],
            exercises: [
              makeChoices(
                'Chuyển "センスが いい" (gu tốt) sang dạng "trông có vẻ tốt": 「センスが（　）。」',
                ['よさそうです', 'いいそうです', 'いさそうです', 'よいそうです'],
                'よさそうです',
                'Tính từ いい luôn biến thành よさそうです khi phỏng đoán bề ngoài.',
              ),
              makeChoices(
                'Chuyển "お金が ない" sang dạng "trông có vẻ không có": 「今は あまり お金が（　）。」',
                ['なさそうです', 'ないそうです', 'なくそうです', 'ないさそうです'],
                'なさそうです',
                'ない chuyển thành なさそうです (chèn さ vào trước そうです).',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B44: Tách N に します (Quyết định chọn) & A-く(に) します (Làm thay đổi) -> 6 mẫu
  44: {
    replace: [
      {
        targetPatternIncludes: 'N に します / A-く(に) します',
        items: [
          {
            pattern: 'N に します (Quyết định lựa chọn N)',
            meaningVi: 'Tôi chọn / quyết định lấy N (gọi món, đặt phòng, chốt lịch)',
            structure: '[Danh từ lựa chọn N] + に + します / しました',
            explanation:
              'Dùng rất nhiều trong đời sống hằng ngày tại Nhật khi đứng trước nhiều phương án (thực đơn nhà hàng, phòng khách sạn, kiểu tóc, thời gian họp) và chốt chọn một đáp án bằng câu gọn: ～に します ("Tôi chọn suất cơm cá", "Ta đặt phòng đơn nhé").',
            examples: [
              {
                jp: '何に なさいますか。— 私は コーヒーに します。',
                vi: 'Quý khách dùng gì ạ? — Tôi chọn cà phê.',
              },
              {
                jp: '会議の 日は 来週の 水曜日に しましょう。',
                vi: 'Ngày họp mình chốt sang thứ Tư tuần sau nhé.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn trợ từ đúng khi gọi món tại quán ăn: 「昼ご飯は うどん（　）します。」',
                ['に', 'を', 'へ', 'が'],
                'に',
                'Mẫu quyết định lựa chọn dùng [Danh từ] + に します.',
              ),
              makeChoices(
                'Dịch tự nhiên "Chuyến du lịch lần này mình chọn phòng đôi 2 giường nhé":',
                [
                  'ホテルの 部屋は ツインに しましょう。',
                  'ホテルの 部屋を ツインで しましょう。',
                  'ホテルの 部屋は ツインに なりましょう。',
                  'ホテルの 部屋が ツインに します。',
                ],
                'ホテルの 部屋は ツインに しましょう。',
                'Quyết định chọn loại phòng dùng ～に します/しましょう.',
              ),
            ],
          },
          {
            pattern: 'A-く / A-な + に します (Thay đổi trạng thái có chủ ý)',
            meaningVi: 'Làm cho trở nên (nhỏ hơn / ngắn hơn / gọn gàng / an toàn hơn)',
            structure: 'A-い(bỏ い) + く します  |  A-な + に します',
            explanation:
              'Khác với なります (Bài 19 — tự nhiên trở nên), ～く します / ～に します mang nghĩa con người CHỦ ĐỘNG tác động làm thay đổi kích thước, mức độ hay tính chất của một vật (vặn nhỏ âm lượng, cắt ngắn tóc, làm sạch phòng, hạ giá).',
            examples: [
              {
                jp: 'ちょっと 暑いですから、部屋の エアコンを もう少し 低く します。',
                vi: 'Hơi nóng nên tôi chỉnh nhiệt độ điều hòa thấp xuống chút nữa.',
              },
              {
                jp: 'お客さんが 来る前に 玄関を 綺麗に しておきます。',
                vi: 'Trước khi khách đến tôi dọn lối vào cho sạch sẽ gọn gàng.',
              },
            ],
            exercises: [
              makeChoices(
                'Chia đúng "Cắt tóc ngắn đi chút": 「髪を もう少し（　）して ください。」',
                ['短く', '短い', '短いに', '短くに'],
                '短く',
                'Tính từ đuôi い đổi thành ～く trước します (短くします).',
              ),
              makeChoices(
                'Chia đúng với tính từ な 静か ("Làm phòng yên tĩnh"): 「部屋を（　）してください。」',
                ['静かに', '静かく', '静かだ', '静かな'],
                '静かに',
                'Tính từ đuôi な thêm に trước します (静かにします).',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B45: Bổ sung mẫu 6: Phân biệt 場合は vs とき -> 6 mẫu
  45: {
    add: [
      {
        pattern: '場合は vs とき (Phân biệt tình huống dự phòng với mốc thời điểm)',
        meaningVi: 'Khi nào dùng 場合は (trường hợp giả định quy trình) và khi nào dùng とき (lúc sự việc xảy ra)',
        structure: '[Sự cố / Tình huống ít xảy ra] + 場合は (Nội quy, hướng dẫn)  vs  [Mốc thời gian / Thói quen] + とき',
        explanation:
          'Dù đều dịch là "khi / trong trường hợp":\n• 場合は nhấn mạnh MỘT TÌNH HUỐNG GIẢ ĐỊNH ĐẶC BIỆT (ví dụ: hỏng máy, gặp tai nạn, hỏa hoạn, hủy vé, vắng mặt) đi kèm cách xử lý quy định sẵn — không dùng cho hành động chắc chắn lặp lại hằng ngày.\n• とき (Bài 23) dùng linh hoạt cho cả việc hằng ngày ("lúc ăn cơm", "lúc về nhà", "hồi còn nhỏ").',
        examples: [
          {
            jp: '火事の 場合は、エレベーターを 使わないで ください。(Tình huống khẩn cấp -> 場合は)',
            vi: 'Trong trường hợp xảy ra hỏa hoạn, xin đừng sử dụng thang máy.',
          },
          {
            jp: '朝 うちを 出る とき、「行ってきます」と 言います。(Thói quen mỗi ngày -> とき)',
            vi: 'Buổi sáng lúc ra khỏi nhà, tôi nói "Tôi đi đây".',
          },
        ],
        exercises: [
          makeChoices(
            'Trong hướng dẫn phòng cháy: 「地震が（　）、すぐ 机の 下に 隠れてください。」',
            ['起きた 場合は', '起きるときは 毎日', '起きた ので', '起きても いい'],
            '起きた 場合は',
            'Tình huống khẩn cấp giả định kèm phương án xử lý dùng Vた 場合は.',
          ),
          makeChoices(
            'Câu nào dùng SAI 場合は (vì là thói quen lặp lại thường ngày)?',
            [
              '毎朝 歯を 磨く 場合は、水を 出します。',
              'パスポートを なくした 場合は、大使館へ 行ってください。',
              '約束に 遅れる 場合は、必ず 連絡してください。',
              '雨が 強い 場合は、運動会は 中止です。',
            ],
            '毎朝 歯を 磨く 場合は、水を 出します。',
            'Thói quen lặp đi lặp lại hằng ngày dùng とき, không dùng 場合は.',
          ),
        ],
      },
    ],
  },

  // B46: Tách Vる/Vている ところです & Vた ところです (cùng 3 mốc của ところ) -> 6 mẫu
  46: {
    replace: [
      {
        targetPatternIncludes: 'Vる / Vている / Vた + ところです',
        items: [
          {
            pattern: 'Vる ところです / Vている ところです (Sắp sửa làm / Đang làm giữa chừng)',
            meaningVi: 'Ngay lúc sắp bắt đầu làm V / Đúng lúc đang làm V',
            structure: 'これから Vる ところです (Sắp sửa)  |  今 Vている ところです (Đang trong quá trình làm)',
            explanation:
              'ところ ghép với động từ chia ngay tiến trình hành động theo sát đồng hồ:\n• Vる ところです (hay đi với これから): Đúng ngay khoảnh khắc sắp sửa bắt đầu (chuẩn bị ăn cơm, sắp khởi hành).\n• Vている ところです (hay đi với 今): Đang ở giữa chừng thực hiện ngay giây phút hiện tại (đang gõ dữ liệu, đang sửa máy).',
            examples: [
              {
                jp: 'バスは これから 出発する ところです。今なら 間に合いますよ。',
                vi: 'Xe buýt sắp sửa khởi hành ngay bây giờ rồi. Lúc này vẫn kịp đấy.',
              },
              {
                jp: 'すみません、今 お客さんに 説明している ところです。',
                vi: 'Xin lỗi, đúng lúc này tôi đang giải thích cho khách hàng.',
              },
            ],
            exercises: [
              makeChoices(
                'Đáp lời khi bạn hỏi "Cậu ăn cơm chưa?", bạn đang cầm đũa chuẩn bị ăn:',
                [
                  'いいえ、ちょうど これから 食べる ところです。',
                  'はい、たった今 食べます ところです。',
                  'いいえ、食べている はずです。',
                  'はい、食べる ばかりです。',
                ],
                'いいえ、ちょうど これから 食べる ところです。',
                'Sắp sửa bắt đầu thực hiện hành động dùng Vる ところです.',
              ),
              makeChoices(
                'Khi nhân viên đang sửa điều hòa giữa chừng: 「今 エアコンを（　）ところです。」',
                ['修理している', '修理する', '修理した', '修理しよう'],
                '修理している',
                'Hành động đang diễn ra ở giữa tiến trình dùng Vている ところです.',
              ),
            ],
          },
          {
            pattern: 'Vた ところです (Vừa mới làm xong tức thì ngay vài phút trước)',
            meaningVi: 'Vừa mới làm xong V ngay tức thì lúc nãy',
            structure: '(たった今) + [Động từ thể た] + ところです',
            explanation:
              'Diễn tả hành động VỪA MỚI CHẤM DỨT NGAY TRƯỚC THỜI ĐIỂM NÓI (thường mới chỉ vài giây đến vài phút), hay đi cùng phó từ ちょうど (vừa đúng lúc) hoặc たった今 (vừa mới tức thì xong). Nhấn mạnh thời gian thực tế rất ngắn.',
            examples: [
              {
                jp: '兄は たった今 空港から 帰ってきた ところです。',
                vi: 'Anh trai tôi vừa mới từ sân bay về tới nhà ngay tức thì.',
              },
              {
                jp: 'パンは ちょうど 今 焼けた ところですから、まだ 熱いですよ。',
                vi: 'Bánh mì vừa đúng lúc mới nướng xong tức thì nên vẫn còn nóng hổi đấy.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền phó từ khớp tự nhiên với Vた ところです: 「（　）駅に 着いた ところです。」',
                ['たった今', 'まだ', 'いつか', '半年まえに'],
                'たった今',
                'Vた ところです đi cùng たった今 để nhấn mạnh hành động vừa xảy ra ngay tức thì.',
              ),
              makeChoices(
                'Khách hàng gọi hỏi đơn hàng vừa đặt: 「さっき お店を（　）ところですので、もうすぐ 着きます。」',
                ['出た', '出る', '出て', '出ない'],
                '出た',
                'Xe giao hàng vừa rời cửa hàng tức thì -> Động từ thể た + ところです.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B47: Bổ sung mẫu 6 phân biệt ～そうです (Nghe nói) vs ～ようです (Phỏng đoán cảm quan) -> 6 mẫu
  47: {
    add: [
      {
        pattern: '～そうです (Nghe nói) vs ～ようです (Hình như là — Suy đoán cá nhân)',
        meaningVi: 'Phân biệt giữa truyền đạt thông tin từ nguồn tin (そうです) và suy đoán qua giác quan (ようです)',
        structure: '[Nguồn tin] によると ～そうです (Độ tin cậy nguồn ngoài)  vs  [Hiện tượng thấy/nghe/ngửi] + ～ようです (Cảm nhận chủ quan)',
        explanation:
          'Ở Bài 47, người học rất dễ dùng lẫn ～そうです và ～ようです vì cùng gắn Thể thông thường!\n• ～そうです (Nghe nói): CHỈ truyền đạt thông tin gián tiếp mình đọc/nghe từ ai đó (báo, TV, người bạn kể) mà bản thân KHÔNG tự chứng kiến hoặc tự đoán. Cấm dùng ～による ở cuối câu ～ようです.\n• ～ようです (Hình như): Bản thân người nói TỰ SUY ĐOÁN dựa trên bằng chứng nhìn thấy, nghe thấy, ngửi thấy ngay trước mắt ("Ngoài sân ẩm ướt -> hình như đêm qua mưa"). Chú ý N の ようです / Aな な ようです!',
        examples: [
          {
            jp: '天気予報によると、あしたは 雪が 降る そうです。(Tin từ đài -> そうです)',
            vi: 'Theo dự báo thời tiết thì nghe nói ngày mai tuyết sẽ rơi.',
          },
          {
            jp: '外で みんな 傘を さしているから、雨が 降っている ようです。(Tự quan sát suy ra -> ようです)',
            vi: 'Thấy ngoài kia mọi người đang che ô nên hình như trời đang mưa đấy.',
          },
        ],
        exercises: [
          makeChoices(
            'Điền đúng với vế có によると: 「友だちの 話によると、あの レストランは いつも（　）。」',
            ['込んでいる そうです', '込んでいる ようです', '込み そうです', '込むの ようです'],
            '込んでいる そうです',
            'Khi trích dẫn nguồn tin qua [Nguồi]によると..., luôn dùng mẫu nghe nói ～そうです.',
          ),
          makeChoices(
            'Khi bạn tự nhìn thấy mặt đường ướt sũng rồi tự đoán: 「ゆうべ 雨が 降った（　）。」',
            ['ようです', 'そうです', 'と 言います', 'は ようです'],
            'ようです',
            'Tự mình quan sát chứng cứ hiện trường rồi phán đoán dùng ～ようです.',
          ),
        ],
      },
    ],
  },

  // B48: Tách Quy tắc chia Thể sai khiến & Trợ từ に vs を -> 6 mẫu
  48: {
    replace: [
      {
        targetPatternIncludes: 'Quy tắc chia Thể sai khiến (使役形) & Trợ từ に vs を',
        items: [
          {
            pattern: 'Quy tắc chia Thể sai khiến (使役形) cho 3 nhóm động từ',
            meaningVi: 'Cách chuyển động từ sang thể Sai khiến "bắt làm / cho phép làm"',
            structure: 'Nhóm 1: hàng い → hàng あ(い→わ) + せる  |  Nhóm 2: bỏ ます + させる  |  Nhóm 3: します→させる, 来ます→こさせる',
            explanation:
              'Sau khi chia sang đuôi せる / させる, mọi động từ sai khiến đều trở thành ĐỘNG TỪ NHÓM 2 (hiện tại せます / させます, thể て せて / させて). Rất hay nhầm ở bước Nhóm 1 vs Nhóm 2: Nhóm 1 dùng せる (行かせる, 買わせる, 休ませる), còn Nhóm 2 dùng させる (食べさせる, 見させる, 覚えさせる).',
            examples: [
              {
                jp: '行きます → 行かせる  |  書きます → 書かせる  |  食べます → 食べさせる',
                vi: 'Cho/Bắt đi | Bắt viết | Cho/Bắt ăn',
              },
              {
                jp: '手伝います → 手伝わせる  |  留学します → 留学させる  |  来ます → こさせる',
                vi: 'Nhờ phụ giúp | Cho du học | Bảo đến',
              },
            ],
            exercises: [
              makeChoices(
                'Chuyển Nhóm 1 休みます và Nhóm 2 覚えます sang Thể sai khiến:',
                ['休ませる・覚えさせる', '休みさせる・覚えれる', '休まさせる・覚えさせる', '休むせる・覚えるせる'],
                '休ませる・覚えさせる',
                'Nhóm 1 hàng あ + せる (休ませる); Nhóm 2 bỏ ます + させる (覚えさせる).',
              ),
              makeChoices(
                'Dạng Sai khiến của 来ます (Nhóm 3) là:',
                ['こさせる', 'きさせる', 'こられる', 'くれる'],
                'こさせる',
                'Động từ Nhóm 3 bất quy tắc: 来ます -> こさせる.',
              ),
            ],
          },
          {
            pattern: 'Trợ từ に (Ngoại động từ) vs を (Tự động từ) trong Thể sai khiến',
            meaningVi: 'Chọn đúng trợ từ đứng sau người bị bắt / được cho phép làm hành động',
            structure: 'Tự động từ (Đi, về, nghỉ): [Người] を + V(sai khiến)  |  Ngoại động từ (Đã có を): [Người] に + [Vật] を + V(sai khiến)',
            explanation:
              'Đây là quy tắc vàng tránh lỗi trùng hai chữ を trong tiếng Nhật:\n• Nếu là TỰ ĐỘNG TỪ (không có tân ngữ を, ví dụ: 行きます, 帰ります, 休みます), người được sai khiến đi với trợ từ を (子どもを 公園へ 行かせます).\n• Nếu là NGOẠI ĐỘNG TỪ (đã có tân ngữ ～を ở trong câu, ví dụ: 宿題を します, 野菜を 食べます), người bị bắt phải chuyển sang trợ từ に để không lặp hai chữ を (子どもに 野菜を 食べさせます).',
            examples: [
              {
                jp: '熱が ある 社員を 早く 帰らせました。(帰る là tự động từ -> 社員を)',
                vi: 'Tôi đã cho nhân viên bị sốt về sớm.',
              },
              {
                jp: '先生は 学生に 自分の 意見を 書かせました。(意見を書く có tân ngữ を -> 学生に)',
                vi: 'Thầy giáo bảo học sinh viết ra ý kiến của bản thân.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ đúng cho người thực hiện với NGOẠI động từ: 「母は 弟（　）部屋の 掃除を させました。」',
                ['に', 'を', 'が', 'で'],
                'に',
                'Trong câu đã có tân ngữ 部屋の掃除を nên người làm bắt buộc dùng に.',
              ),
              makeChoices(
                'Điền trợ từ đúng với TỰ động từ: 「両親は 私（　）日本へ 留学させて くれました。」',
                ['を', 'が', 'へ', 'で'],
                'を',
                '留学します là tự động từ không có tân ngữ を, nên đối tượng được cho phép dùng を (hoặc に nhấn mạnh nhưng を chuẩn Sơ cấp).',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B49: Tách Kính ngữ của Vています & お～ください -> 6 mẫu
  49: {
    replace: [
      {
        targetPatternIncludes: 'Kính ngữ của Vています',
        items: [
          {
            pattern: 'Kính ngữ của Vています (～て いらっしゃいます / お[N]です)',
            meaningVi: 'Ai đó (khách, thầy, sếp) đang thực hiện hành động hoặc đang ở trạng thái nào đó',
            structure: '[Động từ thể て] + いらっしゃいます  |  お + [Động từ bỏ ます / Danh từ] + です',
            explanation:
              'Để nói tôn kính cho hành động đang diễn ra hoặc trạng thái nghề nghiệp/nơi ở (Vています ở dạng lịch sự thường), chỉ cần thay います bằng いらっしゃいます: 読んでいらっしゃいます (đang đọc), 住んでいらっしゃいます (đang sống). Ngoài ra nói vị trí/công việc cực ngắn bằng お勤めです.',
            examples: [
              {
                jp: '田中先生は 横浜に 住んで いらっしゃいます。',
                vi: 'Thầy Tanaka hiện đang sinh sống tại Yokohama.',
              },
              {
                jp: '社長は もう 資料を お読みに なって いらっしゃいます。',
                vi: 'Giám đốc hiện đang đọc tài liệu rồi ạ.',
              },
            ],
            exercises: [
              makeChoices(
                'Đổi "先生は 本を 読んでいます" sang dạng Tôn kính ngữ chuẩn:',
                ['先生は 本を 読んでいらっしゃいます。', '先生は 本を 読んでおります。', '先生は 本を 読んでいたします。', '先生は 本を お読みします。'],
                '先生は 本を 読んでいらっしゃいます。',
                'Tôn kính ngữ của ～ています là ～ていらっしゃいます (không nhầm sang おります là khiêm nhường).',
              ),
              makeChoices(
                'Hỏi xem anh ấy đang làm ở công ty nào (kính trọng): 「どちらに（　）ですか。」',
                ['お勤め', 'ご勤め', '勤め', 'お勤めて'],
                'お勤め',
                'Từ gốc thuần Nhật 勤めます dùng tiền tố お + [V bỏ ます] -> お勤めです.',
              ),
            ],
          },
          {
            pattern: 'Mời mọc tôn kính: お [V bỏ ます] ください / ご [N] ください',
            meaningVi: 'Xin mời quý khách vui lòng làm ~ ạ (Trang trọng hơn Vて ください nhiều)',
            structure: 'お + [V(Nhóm 1, 2 bỏ ます)] + ください  |  ご + [Hán tự 2 âm Hán] + ください',
            explanation:
              'Là mẫu câu chuẩn mực dùng tiếp đón khách hàng, thông báo trên tàu điện hoặc chỉ dẫn sự kiện (Xin mời ngồi, xin vui lòng đợi một lát, xin quý khách chú ý). Nhớ quy tắc vàng: Từ thuần Nhật dùng お (お待ちください, お座りください); Danh động từ gốc Hán 2 chữ dùng ご (ご注意ください, ご確認・ご利用ください).',
            examples: [
              {
                jp: 'お客様、どうぞ こちらの いすに お掛け ください。',
                vi: 'Xin mời quý khách vui lòng ngồi xuống ghế bên này ạ.',
              },
              {
                jp: '足元に 十分 ご注意 ください。',
                vi: 'Xin quý khách lưu ý cẩn thận bước chân.',
              },
            ],
            exercises: [
              makeChoices(
                'Thay "少し 待ってください" bằng câu tiếp khách chuyên nghiệp:',
                ['少々 お待ち ください。', '少々 ご待ち ください。', '少々 お待って ください。', '少々 待ちて ください。'],
                '少々 お待ち ください。',
                'Động từ 待ちます bỏ ます dùng tiền tố お + 待ち + ください.',
              ),
              makeChoices(
                'Với danh động từ gốc Hán 利用します (sử dụng), biển hướng dẫn trang trọng viết là:',
                ['ご利用 ください', 'お利用 ください', 'ご利用します', 'ご利用になさって'],
                'ご利用 ください',
                'Từ Hán-Nhật hai âm (利用, 注意, 確認, 連絡) luôn đi với tiền tố ご.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B50: Tách ～て おります & ございます / ～でございます -> 6 mẫu
  50: {
    replace: [
      {
        targetPatternIncludes: '～て おります / ～て ございます',
        items: [
          {
            pattern: '～て おります (Khiêm nhường ngữ của ～ています)',
            meaningVi: 'Tôi / Chúng tôi hiện đang... (Hạ mình khi báo cáo trạng thái, nơi ở, công việc)',
            structure: '[Động từ thể て] + おります (Hoặc đang làm điều gì cho công ty/bản thân)',
            explanation:
              'Trái ngược với ～ていらっしゃいます (dành cho đối phương/sếp ở Bài 49), khi nói về bản thân, gia đình hoặc công ty MÌNH đang làm gì hay đang ở trạng thái gì trước khách hàng/cấp trên, ta đổi います thành おります (住んでおります, 知っております → 存じております).',
            examples: [
              {
                jp: 'わたくしは 東京の 支店に 勤めて おります。',
                vi: 'Tôi hiện đang công tác tại chi nhánh Tokyo ạ.',
              },
              {
                jp: 'お電話、お待ちして おります。',
                vi: 'Chúng tôi luôn mong chờ điện thoại của quý khách ạ.',
              },
            ],
            exercises: [
              makeChoices(
                'Giới thiệu nơi ở của bản thân một cách khiêm nhường với đối tác: 「大阪に（　）。」',
                ['住んでおります', '住んでいらっしゃいます', '住んでいますます', 'お住みになります'],
                '住んでおります',
                'Khi nói về bản thân mình (chủ ngữ là Tôi), dùng Khiêm nhường ngữ ～て おります.',
              ),
              makeChoices(
                'Điền kết thúc câu khi nói "Tôi có biết tên của ngài ấy" (khiêm nhường): 「お名前は よく（　）。」',
                ['存じております', 'ご存じです', '知っていらっしゃいます', 'お存じになります'],
                '存じております',
                'Khiêm nhường của 知っています là 存じております; còn ご存じです là Tôn kính dùng cho người khác.',
              ),
            ],
          },
          {
            pattern: 'ございます / ～でございます (Thể lịch sự trang trọng 丁寧語)',
            meaningVi: 'Có ạ / Là ạ (Cách nói cực kỳ lịch sự dùng tiếp khách, phát thanh, MC)',
            structure: 'あります → ございます  |  [Danh từ] です → [Danh từ] で ございます',
            explanation:
              'Đây là dạng lịch sự hóa bản thân câu nói (丁寧語 Teineigo) dùng nâng tầm sự trang nhã trong dịch vụ khách hàng, sân bay, lễ tân và phỏng vấn công ty: あります đổi thành ございます, còn です đổi thành でございます. Không phân biệt hành động trên dưới, chủ yếu khiến câu nói sang trọng và lịch thiệp.',
            examples: [
              {
                jp: 'お手洗いは あちらに ございます。',
                vi: 'Nhà vệ sinh nằm ở phía đằng kia ạ.',
              },
              {
                jp: 'お待たせいたしました。こちらが カタログで ございます。',
                vi: 'Xin lỗi đã để quý khách đợi. Đây là cuốn catalog ạ.',
              },
            ],
            exercises: [
              makeChoices(
                'Nhân viên cửa hàng giới thiệu quầy thanh toán: 「レジは １階で（　）。」',
                ['ございます', 'おります', 'いらっしゃいます', 'いたします'],
                'ございます',
                'Trong dịch vụ tiếp khách, です đổi trang trọng thành で ございます.',
              ),
              makeChoices(
                'Trả lời lịch sự cho khách câu "Có bãi đỗ xe ở đằng sau ạ": 「後ろに 駐車場が（　）。」',
                ['ございます', 'で ございます', 'いらっしゃいます', '参ります'],
                'ございます',
                'Động từ あります (có) chuyển trang trọng thành ございます (không dùng thêm で).',
              ),
            ],
          },
        ],
      },
    ],
  },
};

