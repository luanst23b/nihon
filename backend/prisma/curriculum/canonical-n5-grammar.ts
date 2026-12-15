import { ExerciseType } from '@prisma/client';
import type { GrammarSeedItem } from './types';

export interface LessonGrammarTransform {
  /**
   * Exact (or normalized) patterns from existing lesson grammar to replace in-place
   * with clean, non-merged items (keeping remaining items untouched).
   */
  replace?: {
    targetPatternIncludes: string;
    items: GrammarSeedItem[];
  }[];
  /** Additional pattern(s) appended when splitting isn't needed */
  add?: GrammarSeedItem[];
}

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

export const CANONICAL_N5_GRAMMAR_TRANSFORMS: Record<
  number,
  LessonGrammarTransform
> = {
  // B01: Tách N1 も N2 です & N1 の N2 thành 2 mẫu rõ ràng -> 6 mẫu
  1: {
    replace: [
      {
        targetPatternIncludes: 'N1 も N2 です / N1 の N2',
        items: [
          {
            pattern: 'N1 も N2 です',
            meaningVi: 'N1 cũng là N2 (Diễn tả sự tương đồng)',
            structure: '[Chủ ngữ mới N1] + も + [Thông tin N2 giống câu trước] + です',
            explanation:
              'Trợ từ も (cũng) thay thế hoàn toàn cho trợ từ chủ đề は khi người hoặc vật được nhắc đến mang cùng một tính chất, nghề nghiệp hoặc quốc tịch với đối tượng ở câu ngay trước đó. Không bao giờ viết はも chung với nhau.',
            examples: [
              {
                jp: 'わたしは 会社員 です。ミラーさんも 会社員 です。',
                vi: 'Tôi là nhân viên công ty. Anh Miller cũng là nhân viên công ty.',
              },
              {
                jp: 'サントスさんは ブラジル人 です。マリアさんも ブラジル人 です。',
                vi: 'Anh Santos là người Brazil. Chị Maria cũng là người Brazil.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ đúng: 「サントスさんは 学生です。マリアさん（　）学生です。」',
                ['も', 'は', 'の', 'を'],
                'も',
                'Khi lặp lại thông tin giống chủ ngữ trước đó, dùng trợ từ も thay cho は.',
              ),
              makeChoices(
                'Câu nào dùng ĐÚNG trợ từ "cũng"?',
                [
                  'わたしも ベトナム人 です。',
                  'わたしはも ベトナム人 です。',
                  'わたしの ベトナム人 です。',
                  'わたしを ベトナム人 です。',
                ],
                'わたしも ベトナム人 です。',
                'Trợ từ も thay thế hoàn toàn trợ từ は, không đứng chung thành はも.',
              ),
            ],
          },
          {
            pattern: 'N1 の N2',
            meaningVi: 'N2 của N1 / N2 thuộc tổ chức N1',
            structure: '[Tổ chức / Công ty / Trường học N1] + の + [Chức danh / Người N2]',
            explanation:
              'Trợ từ の đứng giữa hai danh từ để xác định danh từ sau (N2) thuộc về hoặc trực thuộc danh từ trước (N1). Trong Bài 1, N1 thường là tên công ty, trường đại học hoặc bệnh viện còn N2 là nghề nghiệp (社員, 学生, 先生...).',
            examples: [
              {
                jp: 'ミラーさんは IMCの 社員 です。',
                vi: 'Anh Miller là nhân viên của công ty IMC.',
              },
              {
                jp: 'ランさんは さくら大学の 学生 です。',
                vi: 'Bạn Lan là sinh viên của trường đại học Sakura.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn trợ từ nối tên tổ chức và nghề nghiệp: 「グプタさんは 東京病院（　）医者です。」',
                ['の', 'は', 'も', 'と'],
                'の',
                'の nối 2 danh từ để chỉ người (医者) trực thuộc nơi nào (病院).',
              ),
              makeChoices(
                'Cụm nào dịch đúng nghĩa "Nhân viên công ty điện Power"?',
                [
                  'パワー電気の 社員',
                  '社員の パワー電気',
                  'パワー電気は 社員',
                  'パワー電気も 社員',
                ],
                'パワー電気の 社員',
                'Danh từ sở hữu/tổ chức đứng trước の, danh từ chính đứng sau の.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B02: Tách S1ですか、S2ですか khỏi そうですか -> 6 mẫu
  2: {
    replace: [
      {
        targetPatternIncludes: 'S1ですか、S2ですか',
        items: [
          {
            pattern: 'S1ですか、S2ですか (Câu hỏi lựa chọn A hay B)',
            meaningVi: 'Là S1 hay là S2 vậy?',
            structure: '[Danh từ / Mệnh đề 1] ですか、[Danh từ / Mệnh đề 2] ですか',
            explanation:
              'Khi người hỏi đưa ra hai khả năng để chọn một, ta nối hai câu nghi vấn ですか bằng dấu phẩy (、). Khác với câu hỏi Yes/No, câu trả lời KHÔNG bắt đầu bằng はい hay いいえ mà trả lời thẳng đáp án được chọn.',
            examples: [
              {
                jp: 'これは「１」ですか、「７」ですか。—「７」です。',
                vi: 'Đây là số 1 hay số 7 vậy? — Là số 7 ạ.',
              },
              {
                jp: 'それは 日本語の 新聞ですか、英語の 新聞ですか。— 日本語の 新聞です。',
                vi: 'Đó là báo tiếng Nhật hay báo tiếng Anh? — Là báo tiếng Nhật.',
              },
            ],
            exercises: [
              makeChoices(
                'Trả lời đúng cho câu hỏi "これは ボールペンですか、シャープペンシルですか":',
                ['ボールペンです。', 'はい、そうです。', 'いいえ、ちがいます。', 'はい、ボールペンです。'],
                'ボールペンです。',
                'Câu hỏi lựa chọn A hay B trả lời thẳng phương án chọn, không mở đầu bằng はい/いいえ.',
              ),
              makeChoices(
                'Điền từ đúng: 「それは 手帳ですか、（　）ですか。」',
                ['名刺', '名刺も', '名刺の', '名刺を'],
                '名刺',
                'Cấu trúc lựa chọn nối trực tiếp hai danh từ bằng ～ですか、～ですか.',
              ),
            ],
          },
          {
            pattern: 'そうですか & N1は 何の N2 ですか (Phản hồi thông tin & Hỏi lĩnh vực)',
            meaningVi: 'Ồ, thế à! / N1 là N2 về lĩnh vực gì?',
            structure: 'そうですか。  |  [Chủ ngữ] は + 何（なん）の + [Danh từ] + ですか',
            explanation:
              '1) そうですか (xuống giọng ở cuối) là câu cảm thán rất tự nhiên dùng khi tiếp nhận một thông tin mới từ người nói ("À, vậy à / Ra thế").\n2) 何（なん）の + N dùng hỏi về chủ đề, nội dung bên trong của sách, tạp chí, đĩa CD... (N là sách gì / về cái gì?).',
            examples: [
              {
                jp: 'これは 何の 本 ですか。— コンピューターの 本 です。',
                vi: 'Đây là sách gì vậy? — Là sách về máy tính.',
              },
              {
                jp: 'あの 人は 英語の 先生 です。— あ、そうですか。',
                vi: 'Người kia là giáo viên tiếng Anh đấy. — À, thế à!',
              },
            ],
            exercises: [
              makeChoices(
                'Hỏi xem quyển tạp chí là tạp chí về chủ đề gì:',
                ['何の 雑誌 ですか。', 'だれの 雑誌 ですか。', 'どれの 雑誌 ですか。', 'なにの 雑誌 ですか。'],
                '何の 雑誌 ですか。',
                'Trước trợ từ の luôn đọc 何 là なん -> 何の (của cái gì / về chủ đề gì).',
              ),
              makeChoices(
                'Phản hồi lịch sự khi mới biết đồng nghiệp tên là Miller:',
                ['あ、そうですか。', 'いいえ、ちがいます。', 'はい、どれですか。', 'わたしのです。'],
                'あ、そうですか。',
                'そうですか dùng để bày tỏ sự xác nhận/hiểu thông tin vừa nghe.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B03: Bổ sung mẫu thứ 6: お国は どちらですか / 何階ですか
  3: {
    add: [
      {
        pattern: 'お国は どちらですか / 何階ですか (Hỏi quê quán, công ty & số tầng)',
        meaningVi: 'Quý quốc là nước nào / Ở tầng mấy ạ?',
        structure: 'お国（おくに）/ 会社 / 学校 + は + どちらですか  |  ～は + 何階（なんがい）ですか',
        explanation:
          'Trong tiếng Nhật hiện đại, どちら không chỉ hỏi phương hướng mà còn là đại từ lịch sự chuẩn mực để hỏi tên ĐẤT NƯỚC (お国), tên CÔNG TY (会社) hay TRƯỜNG HỌC (大学) của đối phương — không dùng だれ hay なに. Khi hỏi số tầng trong tòa nhà, dùng 何階（なんがい）, chú ý biến âm 1階 (いっかい), 3階 (さんがい), 6階 (ろっかい), 8階 (はっかい).',
        examples: [
          {
            jp: 'お国は どちらですか。— ベトナムです。',
            vi: 'Đất nước của anh/chị ở đâu ạ? — Tôi đến từ Việt Nam.',
          },
          {
            jp: '靴売り場は 何階ですか。— 地下一階（ちかいっかい）です。',
            vi: 'Quầy bán giày ở tầng mấy ạ? — Ở tầng hầm B1 ạ.',
          },
        ],
        exercises: [
          makeChoices(
            'Hỏi lịch sự tên công ty đối tác đang làm việc: 「会社は（　）ですか。」',
            ['どちら', 'だれ', 'いくら', 'いくつ'],
            'どちら',
            'Hỏi tên tổ chức, công ty, trường học hoặc quê hương dùng どちらですか.',
          ),
          makeChoices(
            'Cách đọc chuẩn của tầng 3 (３階) là:',
            ['さんがい', 'さんかい', 'みっかい', 'ざんかい'],
            'さんがい',
            'Số tầng 3階 biến âm thành さんがい và từ hỏi 何階 đọc là なんがい.',
          ),
        ],
      },
    ],
  },

  // B04: Tách N1 と N2 & ～ね thành 2 mẫu riêng -> 6 mẫu
  4: {
    replace: [
      {
        targetPatternIncludes: 'N1 と N2',
        items: [
          {
            pattern: 'N1 と N2 (Nối hai danh từ)',
            meaningVi: 'N1 và N2 (Liệt kê đầy đủ hai danh từ)',
            structure: '[Danh từ 1] + と + [Danh từ 2]',
            explanation:
              'Trợ từ と nối hai hoặc nhiều DANH TỪ với nhau với nghĩa "và" (liệt kê trọn vẹn). Lưu ý cực kỳ quan trọng: と CHỈ nối danh từ (thứ Bảy và Chủ nhật), TUYỆT ĐỐI không dùng と để nối hai mệnh đề hoặc hai động từ (không viết 起きます と 食べます).',
            examples: [
              {
                jp: '銀行の 休みは 土曜日と 日曜日 です。',
                vi: 'Ngày nghỉ của ngân hàng là thứ Bảy và Chủ nhật.',
              },
              {
                jp: 'パンと 卵を 食べます。',
                vi: 'Tôi ăn bánh mì và trứng.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ nối 2 danh từ chỉ ngày trong tuần: 「月曜日（　）水曜日に 勉強します。」',
                ['と', 'から', 'を', 'へ'],
                'と',
                'Dùng trợ từ と để nối hai danh từ ngang hàng với nghĩa "và".',
              ),
              makeChoices(
                'Câu nào dùng SAI trợ từ と?',
                [
                  '６時に 起きますと 働きます。',
                  '朝と 晩に 日本語を 勉強します。',
                  'ミラーさんと サントスさんは 会社員です。',
                  '土曜日と 日曜日に 休みます。',
                ],
                '６時に 起きますと 働きます。',
                'Không dùng と để nối hai động từ chia đuôi ます.',
              ),
            ],
          },
          {
            pattern: '～ね (Trợ từ cuối câu xác nhận, đồng cảm)',
            meaningVi: '～ nhỉ / ～ đấy nhé (Tìm sự đồng thuận từ người nghe)',
            structure: '[Câu hoàn chỉnh] + ね',
            explanation:
              'Đặt trợ từ ね ở cuối câu thể hiện sự cảm thông, nhẹ nhàng hoặc mong muốn xác nhận lại một thông tin để người nghe đồng ý cùng mình (tương đương "...nhỉ / ...đúng không ạ"). Có thể lặp lại số điện thoại bằng ～ですね để xác nhận không nghe nhầm.',
            examples: [
              {
                jp: '毎日 十時まで 働きます。— 大変 ですね。',
                vi: 'Mỗi ngày tôi làm việc đến tận 10 giờ. — Vất vả nhỉ!',
              },
              {
                jp: '電話番号は ３４５の １２３４ ですね。',
                vi: 'Số điện thoại là 345-1234 phải không ạ?',
              },
            ],
            exercises: [
              makeChoices(
                'Bạn kể học bài từ 6 giờ sáng, muốn chia sẻ cảm thông tự nhiên nhất:',
                ['朝 早いですね。', '朝 早いですよ。', '朝 早いですを。', '朝 早いですに。'],
                '朝 早いですね。',
                'Dùng ね cuối câu để bày tỏ sự đồng cảm với người nghe.',
              ),
              makeChoices(
                'Khẳng định lại mốc giờ vừa nghe từ bạn để tránh nhầm: 「会議は ９時半（　）。」',
                ['ですね', 'ですかね', 'をね', 'にね'],
                'ですね',
                'ですね gắn cuối câu để xác nhận nhẹ nhàng điều vừa tiếp nhận.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B05: Tách 歩いて vs 何で & ～よ -> 6 mẫu
  5: {
    replace: [
      {
        targetPatternIncludes: '歩いて (Đi bộ)',
        items: [
          {
            pattern: '歩いて vs 何（なん）で (Đi bộ không dùng で & Hỏi phương tiện)',
            meaningVi: 'Đi bộ đến ~ / Đi bằng phương tiện gì?',
            structure: '歩いて + 行きます / 来ます / 帰ります  |  何（なん）で + 行きますか',
            explanation:
              'Khi hỏi đi bằng phương tiện gì, dùng từ nghi vấn 何（なん）で ("bằng gì"). Khi đi bằng tàu/xe có công cụ mới gắn trợ từ で (電車で). Riêng "đi bộ" dùng phó từ 歩いて đứng trực tiếp trước động từ, TUYỆT ĐỐI KHÔNG thêm で sau 歩いて.',
            examples: [
              {
                jp: '何（なん）で 京都へ 行きますか。— 新幹線で 行きます。',
                vi: 'Bạn đi Kyoto bằng gì? — Tôi đi bằng tàu Shinkansen.',
              },
              {
                jp: '駅から うちまで 歩いて 帰ります。',
                vi: 'Tôi đi bộ từ nhà ga về nhà.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn câu đúng ngữ pháp cho "Tôi đi bộ đến trường":',
                [
                  '歩いて 学校へ 行きます。',
                  '歩いてで 学校へ 行きます。',
                  '歩きで 学校へ 行きます。',
                  '歩いてへ 学校へ 行きます。',
                ],
                '歩いて 学校へ 行きます。',
                '歩いて là thể trạng thái phó từ chỉ cách đi bộ nên không dùng kèm trợ từ で.',
              ),
              makeChoices(
                'Hỏi bạn đi làm bằng phương tiện gì:',
                ['何（なん）で 会社へ 行きますか。', 'どこで 会社へ 行きますか。', 'いつで 会社へ 行きますか。', 'だれで 会社へ 行きますか。'],
                '何（なん）で 会社へ 行きますか。',
                'Dùng 何で (nande) để hỏi về phương tiện di chuyển.',
              ),
            ],
          },
          {
            pattern: '～よ (Trợ từ cuối câu nhấn mạnh thông tin mới)',
            meaningVi: '～ đấy / ～ nhé (Thông báo điều người nghe chưa biết)',
            structure: '[Câu hoàn chỉnh] + よ',
            explanation:
              'Trái với ね (đồng cảm điều cả hai đã biết), trợ từ よ đặt ở cuối câu khi người nói muốn cung cấp một thông tin mới mà đối phương chưa biết, nhắc nhở nhẹ hoặc nhấn mạnh sự khẳng định của mình ("Đấy là tàu thường đấy nhé!").',
            examples: [
              {
                jp: 'この 電車は 京都へ 行きますか。— いいえ、次の 普通電車ですよ。',
                vi: 'Tàu này đi Kyoto phải không ạ? — Không, tàu thường tiếp theo cơ đấy.',
              },
              {
                jp: 'きょうは 日曜日ですから、銀行は 休みですよ。',
                vi: 'Hôm nay là Chủ nhật nên ngân hàng nghỉ đấy nhé.',
              },
            ],
            exercises: [
              makeChoices(
                'Thông báo cho bạn biết "Sân ga số 5 ở kia kìa" (thông tin bạn chưa biết):',
                ['５番線は あそこですよ。', '５番線は あそこですを。', '５番線は あそこですに。', '５番線は あそこですは。'],
                '５番線は あそこですよ。',
                'Dùng よ ở cuối câu để thông báo hoặc nhắc nhở thông tin mới.',
              ),
              makeChoices(
                'Phân biệt ～ね và ～よ: Muốn báo cho đồng nghiệp "Ngày mai được nghỉ đấy" ta dùng:',
                ['あしたは 休みですよ。', 'あしたは 休みですねか。', 'あしたは 休みですかを。', 'あしたは 休みですに。'],
                'あしたは 休みですよ。',
                'Thông tin mới đối với người nghe sử dụng đuôi よ.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B06: Tách 何（なに）vs 何（なん） & Đáp lại lời mời -> 6 mẫu
  6: {
    replace: [
      {
        targetPatternIncludes: '何（なに） vs 何（なん）',
        items: [
          {
            pattern: '何（なに） vs 何（なん） (Phân biệt cách đọc なに và なん)',
            meaningVi: 'Khi nào đọc là なに, khi nào đọc là なん?',
            structure: '何（なに） + を / が / も  |  何（なん） + です / の / [Số đếm さい・じ・ぷん]',
            explanation:
              'Chữ 何 đều mang nghĩa "cái gì / mấy", nhưng cách đọc phụ thuộc vào âm đứng ngay sau nó:\n• Đọc là なん khi đứng trước âm hàng t/d/n (です, ですか, の) hoặc kết hợp với đơn vị đếm (何時 なんじ, 何歳 なんさい, 何階 なんがい).\n• Đọc là なに trong các trường hợp còn lại, đặc biệt trước trợ từ を, が, も (何を なにを, 何が なにが).',
            examples: [
              {
                jp: 'あした 何（なに）を しますか。— サッカーを します。',
                vi: 'Ngày mai bạn sẽ làm gì? — Tôi sẽ chơi bóng đá.',
              },
              {
                jp: 'これは 何（なん）の 本ですか。— 日本語の 本です。',
                vi: 'Đây là sách về cái gì vậy? — Là sách tiếng Nhật.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn cách đọc ĐÚNG cho 「何を 飲みますか。」',
                ['なにを のみますか', 'なんを のみますか', 'どれを のみますか', 'いつを のみますか'],
                'なにを のみますか',
                'Chữ 何 đứng trước trợ từ を luôn đọc là なに.',
              ),
              makeChoices(
                'Chọn cách đọc ĐÚNG cho 「それは 何ですか。」',
                ['なんですか', 'なにですか', 'なでですか', 'だですか'],
                'なんですか',
                'Chữ 何 đứng trước です luôn đọc biến âm thành なん.',
              ),
            ],
          },
          {
            pattern: 'Đáp lại lời mời (ええ、いいですね / すみません、ちょっと…)',
            meaningVi: 'Cách đồng ý hoặc từ chối lịch sự lời rủ rê Vませんか',
            structure: 'Đồng ý: ええ、いいですね / ええ、Vましょう  |  Từ chối khéo: すみません、ちょっと…',
            explanation:
              'Người Nhật rất ít nói thẳng いいえ khi từ chối lời mời Vませんか. Khi đồng ý vui vẻ, nói ええ、いいですね hoặc ええ、いきましょう. Khi muốn từ chối lịch sự, dùng すみません、ちょっと… (Xin lỗi, hơi bất tiện một chút...) kèm lý do hoặc bỏ lửng, không dùng いいえ một cách cộc lốc.',
            examples: [
              {
                jp: 'いっしょに お茶を 飲みませんか。— ええ、いいですね。',
                vi: 'Cùng uống trà với mình không? — Ừ, hay đấy nhỉ.',
              },
              {
                jp: '土曜日 映画を 見ませんか。— すみません、土曜日は ちょっと 用事が ありますから…。',
                vi: 'Thứ Bảy đi xem phim không? — Xin lỗi, thứ Bảy mình hơi có chút việc bận nên...',
              },
            ],
            exercises: [
              makeChoices(
                'Cách từ chối lịch sự nhất khi được đồng nghiệp rủ đi uống bia mà bạn bận:',
                [
                  'すみません、きょうは ちょっと…。',
                  'いいえ、飲みません。',
                  'ちがいます、帰りません。',
                  'わたしは ビールが 嫌いです。',
                ],
                'すみません、きょうは ちょっと…。',
                'すみません、ちょっと… là cách từ chối lịch sự đặc trưng của người Nhật.',
              ),
              makeChoices(
                'Khi hào hứng đồng ý lời mời "いっしょに 昼ご飯を 食べませんか", bạn đáp:',
                ['ええ、いいですね。食べましょう。', 'すみません、ちょっと。', 'いいえ、まだです。', 'わかりません。'],
                'ええ、いいですね。食べましょう。',
                'ええ、いいですね kết hợp Vましょう thể hiện sự đồng thuận tích cực.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B07: Tách Chiều cho đi (あげます/貸します/教えます) & Chiều nhận về (もらいます/借ります/習います) -> 6 mẫu
  7: {
    replace: [
      {
        targetPatternIncludes: 'あげます / ',
        items: [
          {
            pattern: '[Người nhận] に N を あげます / 貸します / 教えます',
            meaningVi: 'Cho / Tặng / Cho mượn / Dạy cái gì cho ai đó',
            structure: '[Người nhận] + に + [Đồ vật/Kiến thức] + を + あげます / 貸します / 教えます',
            explanation:
              'Nhóm động từ hành động hướng từ MÌNH ra NGƯỜI KHÁC (tặng quà, cho mượn đồ, chỉ dạy kiến thức). Người tiếp nhận ở đây luôn đi kèm trợ từ に. Lưu ý không dùng あげます với người thân lạ hay trực tiếp lên người quá bề trên theo cách nói suồng sã.',
            examples: [
              {
                jp: 'わたしは 母に 花を あげました。',
                vi: 'Tôi đã tặng hoa cho mẹ.',
              },
              {
                jp: '山田さんに ノートを 貸しました。',
                vi: 'Tôi đã cho anh Yamada mượn vở.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu "Tôi dạy tiếng Việt cho bạn": 「わたしは 友だちに 日本語（　）教えます → 友だち（　）ベトナム語を 教えます。」',
                ['に', 'から', 'を', 'で'],
                'に',
                'Người tiếp nhận hành động dạy/cho/cho mượn dùng trợ từ に.',
              ),
              makeChoices(
                'Động từ nào diễn tả chiều TỪ MÌNH cho người khác mượn?',
                ['貸します (かします)', '借ります (かります)', 'もらいます', '習います (ならいます)'],
                '貸します (かします)',
                '貸します là cho mượn; 借ります là mình đi mượn từ người khác.',
              ),
            ],
          },
          {
            pattern: '[Người cho] に N を もらいます / 借ります / 習います',
            meaningVi: 'Nhận / Mượn / Học cái gì từ ai đó',
            structure: '[Người cho/Thầy/Bạn] + に + [Đồ vật/Kiến thức] + を + もらいます / 借ります / 習います',
            explanation:
              'Nhóm động từ hướng ngược từ NGƯỜI KHÁC về phía MÌNH (nhận quà, mượn đồ, học hỏi). Người đứng phía nguồn cung cấp cho mình cũng đi với trợ từ に (ví dụ: 先生に 習います: học từ thầy giáo).',
            examples: [
              {
                jp: 'わたしは 先生に 本を もらいました。',
                vi: 'Tôi đã nhận được quyển sách từ thầy giáo.',
              },
              {
                jp: 'マリアさんに 消しゴムを 借りました。',
                vi: 'Tôi đã mượn cục tẩy của chị Maria.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn động từ đúng: 「誕生日に 家族に プレゼントを（　）。」',
                ['もらいました', 'あげました', '貸しました', '教えました'],
                'もらいました',
                'Mình nhận quà vào ngày sinh nhật từ gia đình -> dùng もらいました.',
              ),
              makeChoices(
                'Dịch sang tiếng Nhật câu "Tôi học tiếng Nhật từ cô Sato":',
                [
                  'さとう先生に 日本語を 習います。',
                  'さとう先生に 日本語を 教えます。',
                  'さとう先生を 日本語に 習います。',
                  'さとう先生で 日本語を 習います。',
                ],
                'さとう先生に 日本語を 習います。',
                'Học từ ai dùng [Người] + に + ～を 習います.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B08: Tách とても / あまり〜ない & N1 は どんな N2 ですか -> 6 mẫu
  8: {
    replace: [
      {
        targetPatternIncludes: 'とても / あまり〜ない',
        items: [
          {
            pattern: 'とても / あまり～ません (Phó từ mức độ với tính từ)',
            meaningVi: 'Rất ～ / Không ～ lắm',
            structure: 'とても + [Tính từ khẳng định]  |  あまり + [Tính từ phủ định くない / じゃありません]',
            explanation:
              'とても đứng trước tính từ thể khẳng định mang nghĩa "rất". Ngược lại, あまり BẮT BUỘC đi kèm tính từ chia sang thể phủ định (...くないです / ...じゃありません) mang nghĩa "không ... lắm". Tuyệt đối không dùng あまり đi với câu khẳng định.',
            examples: [
              {
                jp: '日本の 生活は とても 楽しい です。',
                vi: 'Cuộc sống ở Nhật rất vui.',
              },
              {
                jp: 'この 映画は あまり 面白くない です。',
                vi: 'Bộ phim này không hay lắm.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu: 「この 部屋は あまり（　）。」',
                ['広くないです', '広いです', '広いじゃないです', '広いでした'],
                '広くないです',
                'Phó từ あまり luôn đi với thể phủ định. Tính từ い đổi sang ～くないです.',
              ),
              makeChoices(
                'Điền phó từ thích hợp: 「東京は（　）にぎやかな 町です。」',
                ['とても', 'あまり', 'ぜんぜん', 'まだ'],
                'とても',
                'Câu khẳng định tích cực sử dụng phó từ mức độ とても (rất).',
              ),
            ],
          },
          {
            pattern: 'N1 は どんな N2 ですか (Hỏi tính chất, miêu tả chi tiết)',
            meaningVi: 'N1 là một N2 như thế nào?',
            structure: '[Chủ thể N1] + は + どんな + [Phân loại N2] + ですか',
            explanation:
              'Khác với どうですか (hỏi cảm nhận chung), どんな luôn đứng trực tiếp trước một Danh từ (N2) để yêu cầu người nghe dùng tính từ miêu tả đặc điểm, tính chất của chủ thể đó (ví dụ: どんな 町ですか — là thành phố như thế nào?).',
            examples: [
              {
                jp: '奈良は どんな 町 ですか。— 静かな 町 です。',
                vi: 'Nara là thành phố như thế nào? — Là thành phố yên tĩnh.',
              },
              {
                jp: 'ワット先生は どんな 人 ですか。— 親切な 人 です。',
                vi: 'Thầy Watt là người thế nào? — Là người rất tốt bụng.',
              },
            ],
            exercises: [
              makeChoices(
                'Hỏi xem núi Phú Sĩ là ngọn núi như thế nào: 「富士山は（　）山 ですか。」',
                ['どんな', 'どう', 'どれ', 'どこ'],
                'どんな',
                'Trước danh từ 山 dùng どんな; dùng どう khi đứng trực tiếp trước ですか.',
              ),
              makeChoices(
                'Câu trả lời đúng nhất cho "奈良は どんな 町 ですか":',
                ['古くて 静かな 町 です。', 'はい、町 です。', '奈良は どうですか。', 'あそこ です。'],
                '古くて 静かな 町 です。',
                'Trả lời cho どんな + N bằng tính từ miêu tả bổ nghĩa cho danh từ đó.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B09: Tách 好き/嫌い/上手/下手 & あります/わかります -> 6 mẫu
  9: {
    replace: [
      {
        targetPatternIncludes: 'N が 好きです / 上手です',
        items: [
          {
            pattern: 'N が 好きです / 嫌いです / 上手です / 下手です',
            meaningVi: 'Thích / Ghét / Giỏi / Kém cái gì đó',
            structure: '[Người] は + [Danh từ chỉ đối tượng] + が + 好き / 嫌い / 上手 / 下手 + です',
            explanation:
              'Các tính từ đuôi な chỉ cảm xúc (好き thích, 嫌い ghét) và đánh giá năng lực kỹ năng (上手 giỏi, 下手 kém) luôn dùng trợ từ が đánh dấu đối tượng — KHÔNG dùng を. Lưu ý văn hóa: tránh tự nhận mình 上手 hoặc nói thẳng với đối phương bạn là 下手 (dùng あまり上手じゃありません để lịch sự).',
            examples: [
              {
                jp: 'わたしは 日本料理が 好き です。',
                vi: 'Tôi thích món ăn Nhật Bản.',
              },
              {
                jp: 'マリアさんは ダンスが とても 上手 です。',
                vi: 'Chị Maria khiêu vũ rất giỏi.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn trợ từ đúng: 「わたしは 野球（　）好き じゃありません。」',
                ['が', 'を', 'で', 'へ'],
                'が',
                '好き / 嫌い / 上手 / 下手 luôn đi với trợ từ が.',
              ),
              makeChoices(
                'Cách nói khiêm tốn tự nhiên khi muốn bảo "Tôi hát không giỏi":',
                [
                  '歌は あまり 上手じゃありません。',
                  'わたしは 歌が とても 上手です。',
                  '歌を 下手です。',
                  'わたしは 歌を 好きです。',
                ],
                '歌は あまり 上手じゃありません。',
                'Không nên tự khen mình 上手; nói phủ định nhẹ あまり上手じゃありません sẽ tinh tế hơn.',
              ),
            ],
          },
          {
            pattern: 'N が あります / わかります (Sở hữu & Năng lực hiểu)',
            meaningVi: 'Có (tài sản, thời gian, lịch hẹn) / Hiểu (ngôn ngữ, vấn đề)',
            structure: '[Người] は + [Danh từ] + が + あります / わかります',
            explanation:
              'Hai động từ biểu thị trạng thái sở hữu (あります: có tiền, có thời gian, có cuộc hẹn) và mức độ tiếp nhận hiểu biết (わかります: hiểu tiếng Nhật, hiểu chữ Hán) không diễn tả tác động vật lý lên tân ngữ, nên bắt buộc dùng trợ từ が trước động từ — không dùng を.',
            examples: [
              {
                jp: 'わたしは 日本語が 少し わかります。',
                vi: 'Tôi hiểu một chút tiếng Nhật.',
              },
              {
                jp: 'あした 友達と 約束が あります。',
                vi: 'Ngày mai tôi có cuộc hẹn với bạn.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ đúng: 「細かい お金（　）ありませんから、ここで 両替します。」',
                ['が', 'を', 'に', 'へ'],
                'が',
                'Động từ あります (có) luôn đánh dấu đối tượng bằng trợ từ が.',
              ),
              makeChoices(
                'Chọn câu đúng ngữ pháp:',
                [
                  'ひらがなが よく わかります。',
                  'ひらがなを よく わかります。',
                  'ひらがなで よく わかります。',
                  'ひらがなへ よく わかります。',
                ],
                'ひらがなが よく わかります。',
                'わかります luôn đi với trợ từ が thay cho を.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B10: Bổ sung mẫu 4 (Vị trí giữa N1 と N2 の あいだに) -> 6 mẫu
  10: {
    add: [
      {
        pattern: 'N1 と N2 の あいだに (Vị trí "ở giữa" 2 đối tượng)',
        meaningVi: 'Ở giữa N1 và N2 có đối tượng nào đó',
        structure: '[Vật / Địa điểm N1] と [Vật / Địa điểm N2] の あいだ（間）に [Đối tượng N3] が あります / います',
        explanation:
          'Từ chỉ vị trí あいだ (ở giữa) là điểm ngữ pháp hay bị sai nhất ở Bài 10 vì nó đòi hỏi HAI mốc hai bên nối với nhau bằng trợ từ と rồi mới cộng の あいだに. Ví dụ: giữa ngân hàng và siêu thị là [銀行と スーパーの あいだに]. Không thể nói mỗi 銀行の あいだ.',
        examples: [
          {
            jp: '本屋は 花屋と スーパーの あいだに あります。',
            vi: 'Hiệu sách nằm ở giữa tiệm hoa và siêu thị.',
          },
          {
            jp: 'お兄さんと お姉さんの あいだに 弟が います。',
            vi: 'Ở giữa anh trai và chị gái có em trai.',
          },
        ],
        exercises: [
          makeChoices(
            'Hoàn thành câu "Ở giữa hộp và quyển sách": 「箱（　）本の あいだに 鍵が あります。」',
            ['と', 'や', 'の', 'も'],
            'と',
            'Để chỉ khoảng giữa hai vật A và B luôn dùng công thức A と B の あいだ.',
          ),
          makeChoices(
            'Dịch đúng "Giữa công viên và nhà ga có quán cà phê":',
            [
              '公園と 駅の あいだに 喫茶店が あります。',
              '公園の あいだに 喫茶店が あります。',
              '公園と 駅で 喫茶店が います。',
              '公園や 駅の あいだを 喫茶店が あります。',
            ],
            '公園と 駅の あいだに 喫茶店が あります。',
            'Quán cà phê là công trình vật thể nên dùng あります cùng trợ từ と…の あいだに.',
          ),
        ],
      },
    ],
  },

  // B11: Tách Khoảng thời gian + Vます & ～だけ -> 6 mẫu
  11: {
    replace: [
      {
        targetPatternIncludes: 'Khoảng thời gian + Vます / だけ',
        items: [
          {
            pattern: 'Khoảng thời gian + Vます (Suốt khoảng thời gian, không dùng に)',
            meaningVi: 'Làm hành động gì đó suốt trong khoảng thời gian bao lâu',
            structure: '[Số + Đơn vị: ～時間 / ～週間 / ～か月 / ～年] + Vます (KHÔNG thêm に)',
            explanation:
              'Khác hoàn toàn với MỐC THỜI GIAN có に (ở Bài 4: ６時に 起きます), KHOẢNG THỜI GIAN (2 tiếng ２時間, 1 tuần １週間, 6 tháng ６か月, 3 năm ３年) đứng trực tiếp trước động từ và TUYỆT ĐỐI KHÔNG gắn に phía sau. Hỏi về độ dài thời gian dùng どのくらい.',
            examples: [
              {
                jp: 'わたしは 日本で １年間 会社を 働きます → 日本に １年 います。',
                vi: 'Tôi ở Nhật Bản 1 năm.',
              },
              {
                jp: '国で ２か月 日本語を 勉強しました。',
                vi: 'Ở quê nhà tôi đã học tiếng Nhật suốt 2 tháng.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn câu đúng ngữ pháp cho "Tôi học mỗi ngày 2 tiếng":',
                [
                  '毎日 ２時間 勉強します。',
                  '毎日 ２時間に 勉強します。',
                  '毎日 ２時間を 勉強します。',
                  '毎日 ２時 勉強します。',
                ],
                '毎日 ２時間 勉強します。',
                'Khoảng thời gian ２時間 không gắn に trước động từ.',
              ),
              makeChoices(
                'Từ nghi vấn dùng để hỏi "mất bao lâu / trong bao lâu" là:',
                ['どのくらい', 'なんじ', 'いくつ', 'いくら'],
                'どのくらい',
                'どのくらい dùng hỏi khoảng thời gian hoặc độ dài công việc.',
              ),
            ],
          },
          {
            pattern: '[Danh từ / Lượng từ] + だけ (Chỉ ~)',
            meaningVi: 'Chỉ có từng ấy / Duy nhất ~',
            structure: '[Danh từ / Lượng từ] + だけ + です / Vます',
            explanation:
              'Trợ từ だけ gắn ngay sau danh từ hoặc số lượng từ để giới hạn phạm vi với nghĩa "chỉ..." (chỉ có 1 cái, chỉ nghỉ Chủ nhật, chỉ ở đây thôi). だけ đi được với cả câu khẳng định lẫn phủ định, khác với しか (sẽ học ở N4 bắt buộc đi với phủ định).',
            examples: [
              {
                jp: '私の 会社は 日曜日だけ 休みです。',
                vi: 'Công ty tôi chỉ nghỉ duy nhất Chủ nhật.',
              },
              {
                jp: 'かばんに ノートが 一冊だけ あります。',
                vi: 'Trong cặp chỉ có đúng 1 quyển vở thôi.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ mang nghĩa "chỉ có": 「クラスに 男の 学生は 一人（　）います。」',
                ['だけ', 'しか', 'ごろ', 'くらい'],
                'だけ',
                'Trước động từ khẳng định います, dùng だけ (chỉ có).',
              ),
              makeChoices(
                'Đặt câu "Tôi chỉ ngủ 5 tiếng":',
                [
                  '５時間だけ 寝ます。',
                  '５時間しか 寝ます。',
                  '５時間ごろ 寝ます。',
                  '５時間ぐらい 寝ません。',
                ],
                '５時間だけ 寝ます。',
                'だけ kết hợp trực tiếp với câu khẳng định để giới hạn số lượng.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B12: Tách N1 は N2 より Aです & A と B と どちらが Aですか -> 6 mẫu
  12: {
    replace: [
      {
        targetPatternIncludes: 'N1 は N2 より Aです / A と B と どちらが Aですか',
        items: [
          {
            pattern: 'N1 は N2 より Aです (So sánh hơn)',
            meaningVi: 'N1 thì (tính chất A) hơn N2',
            structure: '[Đối tượng được đánh giá N1] + は + [Mốc so sánh N2] + より + [Tính từ] + です',
            explanation:
              'Để so sánh tính chất của N1 trội hơn so với N2, dùng trợ từ より đặt ngay sau đối tượng làm mốc (N2). Nếu muốn nhấn mạnh sự chênh lệch vượt trội ("hơn hẳn"), thêm phó từ ずっと ngay trước tính từ (ví dụ: 飛行機は 電車より ずっと 速いです).',
            examples: [
              {
                jp: '飛行機は 電車より 速い です。',
                vi: 'Máy bay nhanh hơn tàu điện.',
              },
              {
                jp: '東京は わたしの 国より ずっと 寒い です。',
                vi: 'Tokyo lạnh hơn hẳn nước tôi.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu so sánh hơn: 「この 車は あの 車（　）高い です。」',
                ['より', 'ほど', 'と', 'から'],
                'より',
                'Trợ từ より đứng sau đối tượng bị so sánh để tạo câu so sánh hơn.',
              ),
              makeChoices(
                'Thêm phó từ nào để diễn đạt "hơn hẳn, vượt xa"?',
                ['ずっと', 'もっと', 'ぜんぜん', 'とても'],
                'ずっと',
                'ずっと đặt trước tính từ trong câu có より nhấn mạnh sự chênh lệch lớn.',
              ),
            ],
          },
          {
            pattern: 'A と B と どちらが Aですか (Hỏi lựa chọn giữa 2 đối tượng)',
            meaningVi: 'Giữa A và B thì cái nào A hơn?',
            structure: '[A] と [B] と どちらが [Tính từ] ですか  |  Trả lời: [A / B] のほうが [Tính từ] です',
            explanation:
              'Khi đặt câu hỏi so sánh CHỈ GIỮA HAI đối tượng A và B, dùng cặp nối [A] と [B] と どちらが.... Trả lời chọn một bên dùng [Đối tượng chọn] のほうが ...です; nếu cả hai ngang nhau dùng どちらも ...です.',
            examples: [
              {
                jp: 'サッカーと 野球と どちらが 面白いですか。— サッカーのほうが 面白いです。',
                vi: 'Giữa bóng đá và bóng chày môn nào thú vị hơn? — Bóng đá thú vị hơn.',
              },
              {
                jp: 'おすしと てんぷらと どちらが 好きですか。— どちらも 好きです。',
                vi: 'Bạn thích sushi hay tempura hơn? — Cả hai tôi đều thích.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền từ còn thiếu: 「春と 秋と（　）が 涼しいですか。」',
                ['どちら', 'どれ', 'なに', 'だれ'],
                'どちら',
                'So sánh giữa 2 sự vật dùng どちら; từ 3 trở lên mới dùng どれ/どれが.',
              ),
              makeChoices(
                'Chọn cách trả lời chuẩn: 「飛行機の（　）速い です。」',
                ['ほうが', 'よりが', 'ことが', 'ものが'],
                'ほうが',
                'Mẫu câu đáp lại lựa chọn giữa A và B luôn dùng [A] のほうが.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B13: Tách N が ほしいです & Vたいです -> 6 mẫu
  13: {
    replace: [
      {
        targetPatternIncludes: 'N が ほしいです / Vたいです',
        items: [
          {
            pattern: 'N が ほしいです (Muốn sở hữu danh từ)',
            meaningVi: 'Tôi muốn có một món đồ / điều gì đó',
            structure: '[Danh từ] + が + ほしい です (Phủ định: ほしくない です / Quá khứ: ほしかった です)',
            explanation:
              'ほしい là tính từ đuôi い diễn tả mong muốn SỞ HỮU một danh từ cụ thể (xe hơi, máy ảnh, thời gian, bạn bè). Đối tượng mong muốn đánh dấu bằng trợ từ が. Cũng dùng để hỏi mong muốn của người nghe (何が ほしいですか), nhưng không dùng trực tiếp nói mong muốn của ngôi thứ 3.',
            examples: [
              {
                jp: 'いま 一番 ほしい 物は 何ですか。— 新しい パソコンが ほしい です。',
                vi: 'Thứ bạn muốn nhất lúc này là gì? — Tôi muốn có một cái máy tính mới.',
              },
              {
                jp: 'お金は たくさん ありますが、今は 時間が ほしい です。',
                vi: 'Tiền thì có nhiều nhưng giờ tôi muốn có thời gian.',
              },
            ],
            exercises: [
              makeChoices(
                'Chia đúng thể phủ định của ほしい (không muốn có):',
                ['ほしくないです', 'ほしいじゃありません', 'ほしません', 'ほしいないです'],
                'ほしくないです',
                'ほしい là tính từ đuôi い nên đổi sang phủ định bằng cách bỏ い thêm くないです.',
              ),
              makeChoices(
                'Điền trợ từ đúng: 「誕生日ですから、新しい カメラ（　）ほしい です。」',
                ['が', 'を', 'へ', 'で'],
                'が',
                'Tính từ ほしい dùng trợ từ が đánh dấu vật muốn sở hữu.',
              ),
            ],
          },
          {
            pattern: 'V(bỏ ます) + たいです (Muốn làm hành động gì)',
            meaningVi: 'Tôi muốn thực hiện hành động V',
            structure: '[Động từ bỏ ます] + たい です (Tân ngữ dùng を hoặc が)',
            explanation:
              'Để nói bản thân muốn LÀM một hành động (muốn đi, muốn ăn, muốn mua), bỏ đuôi ます của động từ rồi gắn たいです. Sau khi gắn たい, cụm động từ chia ngữ pháp hệt như một TÍNH TỪ ĐUÔI い (phủ định: ～たくないです; quá khứ: ～たかったです).',
            examples: [
              {
                jp: '冬休みに 北海道へ 行きたい です。',
                vi: 'Kỳ nghỉ đông tôi muốn đi Hokkaido.',
              },
              {
                jp: 'きょうは 疲れたから、何も 食べたくない です。',
                vi: 'Hôm nay mệt rồi nên tôi không muốn ăn gì cả.',
              },
            ],
            exercises: [
              makeChoices(
                'Chia "muốn uống" từ 飲みます sang mẫu ～たい:',
                ['飲みたいです', '飲むたいです', '飲んでたいです', '飲まないたいです'],
                '飲みたいです',
                'Bỏ ます của 飲みます còn 飲み rồi ghép たいです -> 飲みたいです.',
              ),
              makeChoices(
                'Thể phủ định quá khứ của 行きたい (đã không muốn đi) là:',
                ['行きたくなかったです', '行きませんでした', '行きたくないでした', '行きたかったじゃないです'],
                '行きたくなかったです',
                'Vたい chia giống tính từ đuôi い: たくない -> たくなかったです.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B14: Tách N が V (Hiện tượng tự nhiên) & すみませんが / Vてくださいませんか -> 6 mẫu
  14: {
    replace: [
      {
        targetPatternIncludes: 'N が V (Hiện tượng tự nhiên)',
        items: [
          {
            pattern: 'N が V (Hiện tượng tự nhiên: 雨が降っています)',
            meaningVi: 'Tả hiện tượng thời tiết, thiên nhiên hoặc sự việc tự diễn ra trước mắt',
            structure: '[Chủ thể tự nhiên: 雨 / 雪 / 風] + が + 降っています / 吹いています',
            explanation:
              'Khi miêu tả hiện tượng tự nhiên xảy ra trước mắt (trời đang mưa, tuyết đang rơi, gió thổi) hoặc thông báo sự cố mới đập vào mắt (đèn sáng/tắt, máy hỏng), chủ thể không dùng は mà dùng trợ từ が vì đây là thông tin mới quan sát thấy.',
            examples: [
              {
                jp: '外は 今 激しい 雨が 降っています。',
                vi: 'Ngoài trời bây giờ đang mưa to đấy.',
              },
              {
                jp: '冬に なると、北海道は よく 雪が 降ります。',
                vi: 'Sang đông ở Hokkaido thường có tuyết rơi.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ miêu tả thời tiết hiện tại: 「あ、雪（　）降っていますよ！」',
                ['が', 'を', 'に', 'で'],
                'が',
                'Hiện tượng tự nhiên xảy ra ngay trước mắt đánh dấu chủ thể bằng trợ từ が.',
              ),
              makeChoices(
                'Chia dạng "Trời đang mưa": 「今 雨が（　）。」',
                ['降っています', '降ります', '降ってください', '降りましょう'],
                '降っています',
                'Dùng Vています để tả hiện tượng tự nhiên đang diễn ra tại thời điểm nói.',
              ),
            ],
          },
          {
            pattern: 'すみませんが / Vて くださいませんか (Mở đầu lịch sự khi nhờ vả)',
            meaningVi: 'Xin lỗi nhưng... / Anh chị có thể vui lòng làm giúp tôi được không?',
            structure: 'すみませんが、+ [Câu nhờ vả]  |  Vて くださいませんか',
            explanation:
              'Trong tiếng Nhật, nếu nhờ người lạ hoặc cấp trên mà dùng mỗi Vて ください thì nghe giống mệnh lệnh nhẹ. Khi thêm cụm đệm mở đầu すみませんが、... (Xin lỗi làm phiền chút, nhưng...) hoặc nâng đuôi lên thành Vて くださいませんか sẽ giúp lời nhờ lịch sự và tế nhị hơn nhiều.',
            examples: [
              {
                jp: 'すみませんが、塩を 取って ください。',
                vi: 'Xin lỗi làm phiền chút, bạn lấy giúp tôi lọ muối với.',
              },
              {
                jp: 'すみませんが、もっと ゆっくり 話してくださいませんか。',
                vi: 'Xin lỗi nhưng anh/chị có thể nói chậm hơn một chút được không ạ?',
              },
            ],
            exercises: [
              makeChoices(
                'Mở đầu lịch sự trước khi nhờ người lạ chỉ đường trên phố:',
                ['すみませんが、駅の 道を 教えてください。', '駅の 道を 教えろ。', 'すみませんから、教えてください。', '駅は どこだよ。'],
                'すみませんが、駅の 道を 教えてください。',
                'Dùng すみませんが làm lời dẫn trước câu nhờ vả Vて ください.',
              ),
              makeChoices(
                'Tại sao ít dùng trơn Vてください trực tiếp với sếp hoặc người lạ?',
                [
                  'Vì nghe hơi giống sai bảo trực tiếp, thiếu sự mở đầu tế nhị',
                  'Vì Vてください là thể cấm đoán',
                  'Vì Vてください chỉ dùng cho quá khứ',
                  'Vì Vてください không dùng với động từ nhóm 2',
                ],
                'Vì nghe hơi giống sai bảo trực tiếp, thiếu sự mở đầu tế nhị',
                'Luôn ưu tiên đệm すみませんが hoặc chuyển sang ～ませんか / いただけませんか.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B15: Tách Vて もいいですか & Vて はいけません -> 6 mẫu
  15: {
    replace: [
      {
        targetPatternIncludes: 'Vて もいいですか / Vて はいけません',
        items: [
          {
            pattern: 'Vて もいいですか (Xin phép làm gì)',
            meaningVi: 'Tôi làm hành động V có được không ạ?',
            structure: '[Động từ thể て] + も いいですか (Trả lời đồng ý: はい、いいですよ / Vても いいです)',
            explanation:
              'Dùng để xin phép lịch sự xem mình có được phép thực hiện một hành động tại không gian chung hay không (chụp ảnh, mở cửa, dùng bút, ngồi vào ghế). Khi cho phép người khác, nói gọn ええ、いいですよ hoặc はい、Vても いいです.',
            examples: [
              {
                jp: 'ここに 車を 止めても いいですか。— はい、いいですよ。',
                vi: 'Tôi đỗ xe ở đây có được không ạ? — Vâng, được ạ.',
              },
              {
                jp: 'この カタログを もらっても いいですか。— ええ、どうぞ。',
                vi: 'Tôi xin quyển catalog này mang về được không? — Vâng, xin mời.',
              },
            ],
            exercises: [
              makeChoices(
                'Xin phép được chụp ảnh trong bảo tàng: 「ここで 写真を（　）いいですか。」',
                ['撮っても', '撮っては', '撮ると', '撮らないで'],
                '撮っても',
                'Xin phép làm gì dùng mẫu Vて + も いいですか.',
              ),
              makeChoices(
                'Đáp lại khi cho phép bạn dùng máy tính của mình:',
                ['ええ、いいですよ。使ってください。', 'いいえ、使ってはいけません。', '使わなければなりません。', '使いました。'],
                'ええ、いいですよ。使ってください。',
                'Đồng ý lời xin phép dùng ええ、いいですよ hoặc Vても いいです.',
              ),
            ],
          },
          {
            pattern: 'Vて はいけません (Cấm đoán không được làm)',
            meaningVi: 'Không được phép làm V (Quy định, nội quy cấm)',
            structure: '[Động từ thể て] + は いけません',
            explanation:
              'Biểu thị sự cấm đoán mạnh dựa theo luật lệ, quy tắc chung hoặc lệnh của bác sĩ/giáo viên ("Cấm không được hút thuốc, không được vào đây"). Chú ý trợ từ は ở đây đọc là "wa". Khi từ chối lời xin phép Vても いいですか bằng phép lịch sự, người Nhật thường nói mềm đi thành すみません、ちょっと….',
            examples: [
              {
                jp: 'ここは 禁煙ですから、たばこを 吸っては いけません。',
                vi: 'Ở đây cấm hút thuốc nên không được phép hút thuốc.',
              },
              {
                jp: '美術館の 中で 写真（しゃしん）を 撮っては いけません。',
                vi: 'Bên trong bảo tàng không được phép chụp ảnh.',
              },
            ],
            exercises: [
              makeChoices(
                'Viết nội quy "Không được bước vào phòng này": 「この 部屋に（　）。」',
                ['入ってはいけません', '入ってもいいです', '入らなければなりません', '入ってください'],
                '入ってはいけません',
                'Mẫu câu cấm đoán không được phép làm là Vて はいけません.',
              ),
              makeChoices(
                'Bệnh nhân hỏi bác sĩ "Tối nay tôi tắm bồn được không?", bác sĩ cấm thì nói:',
                ['いいえ、お風呂に 入っては いけません。', 'いいえ、入っても いいです。', 'はい、入りません。', 'お風呂を 浴びてみます。'],
                'いいえ、お風呂に 入っては いけません。',
                'Bác sĩ hoặc quy tắc y tế đưa ra lệnh cấm dùng Vて はいけません.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B16: Tách V1て、V2て、V3ます & V1て から V2 -> 6 mẫu
  16: {
    replace: [
      {
        targetPatternIncludes: 'V1て、V2て、V3ます / V1て から V2',
        items: [
          {
            pattern: 'V1て、V2て、V3ます (Nối chuỗi hành động liên tiếp)',
            meaningVi: 'Làm V1 rồi làm V2, sau đó làm V3',
            structure: '[Động từ 1 thể て]、[Động từ 2 thể て]、[Động từ 3 chia thì cuối câu]',
            explanation:
              'Khi kể lại chuỗi nhiều hành động diễn ra lần lượt theo trật tự thời gian trong ngày hoặc các bước đi lại, các động từ đứng trước chuyển về Thể て, còn thì của toàn bộ câu (quá khứ ました hay hiện tại ます) được quyết định duy nhất ở ĐỘNG TỪ CUỐI CÙNG.',
            examples: [
              {
                jp: '朝 ジョギングをして、シャワーを 浴びて、会社へ 行きます。',
                vi: 'Sáng tôi chạy bộ, tắm vòi sen rồi đi làm.',
              },
              {
                jp: 'きのう 友達に 会って、食事をして、映画を 見ました。',
                vi: 'Hôm qua tôi gặp bạn, đi ăn rồi đi xem phim.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành chuỗi hành động quá khứ hôm qua: 「図書館へ 行って、本を（　）、うちへ 帰りました。」',
                ['借りて', '借ります', '借りました', '借りる'],
                '借りて',
                'Các động từ liệt kê ở giữa câu luôn để ở thể て; thì quá khứ chia ở động từ cuối (帰りました).',
              ),
              makeChoices(
                'Chủ thể của chuỗi hành động V1て、V2て、V3ます thường là:',
                ['Cùng một chủ ngữ thực hiện liên tiếp', 'Hai người khác nhau hoàn toàn', 'Chỉ dùng trong câu phủ định', 'Không bao giờ chỉ thứ tự thời gian'],
                'Cùng một chủ ngữ thực hiện liên tiếp',
                'Chuỗi V1て、V2て diễn tả mạch hành động nối tiếp của cùng chủ thể.',
              ),
            ],
          },
          {
            pattern: 'V1て から V2 (Sau khi hoàn tất V1 rồi mới làm V2)',
            meaningVi: 'Sau khi làm xong V1 thì làm V2',
            structure: '[Động từ 1 thể て] + から、[Động từ 2] (Thường chỉ ghép tối đa 1 cặp hành động)',
            explanation:
              'Khác với chuỗi V1て、V2て liệt kê thông thường, V1て から V2 nhấn mạnh hành động V1 phải ĐƯỢC HOÀN TẤT HẲN rồi mới tiến hành sang V2. Đặc biệt lưu ý: trong một câu chỉ dùng từ から MỘT lần giữa 2 hành động liên quan chặt chẽ (làm xong việc này mới sang việc tiếp theo).',
            examples: [
              {
                jp: '仕事を 終わってから、飲みに行きませんか。',
                vi: 'Sau khi làm xong việc mình đi uống gì đó nhé?',
              },
              {
                jp: '日本の 大学を 出てから、国の 会社で 働きます。',
                vi: 'Sau khi tốt nghiệp đại học ở Nhật tôi sẽ làm việc ở công ty quê nhà.',
              },
            ],
            exercises: [
              makeChoices(
                'Nói đúng "Sau khi rửa tay thì ăn cơm": 「手を（　）から、ご飯を 食べます。」',
                ['洗って', '洗います', '洗った', '洗う'],
                '洗って',
                'Trước から chỉ thứ tự trước sau dùng động từ ở Thể て (洗って).',
              ),
              makeChoices(
                'Sự khác nhau giữa [V1て、V2] và [V1てから、V2] là:',
                [
                  'V1てから nhấn mạnh việc V1 phải xong hẳn mới bắt đầu V2',
                  'V1てから dùng để nối danh từ với tính từ',
                  'V1てから nghĩa là "trước khi làm V1"',
                  'Hai cấu trúc không dùng được với thì quá khứ',
                ],
                'V1てから nhấn mạnh việc V1 phải xong hẳn mới bắt đầu V2',
                'てから đặt trọng tâm vào điều kiện hoàn thành bước 1 trước bước 2.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B17: Tách Quy tắc chia Thể ない & Vない でください -> 6 mẫu
  17: {
    replace: [
      {
        targetPatternIncludes: 'Quy tắc thể ない & Vない でください',
        items: [
          {
            pattern: 'Quy tắc chia Thể ない (Nhóm 1, 2, 3)',
            meaningVi: 'Cách chuyển động từ thể ます sang thể phủ định ngắn Vない',
            structure: 'Nhóm 1: hàng い → hàng あ (Chú ý い→わ) + ない  |  Nhóm 2: bỏ ます + ない  |  Nhóm 3: します→しない, きます→こない',
            explanation:
              'Thể ない là gốc chia của nhiều cấu trúc N5–N4 (ないでください, なければなりません, なくてもいい). Ba bẫy kinh điển cần nhớ ngay:\n1) Động từ Nhóm 1 kết thúc bằng い (買います・会います・言います) đổi thành わ chứ KHÔNG thành あ (買わない, KHÔNG phải 買あない).\n2) あります phủ định trực tiếp là ない (không có あらない).\n3) 来ます (きます) đổi âm thành こない (kế âm o).',
            examples: [
              {
                jp: '書きます → 書かない  |  買います → 買わない  |  待ちます → 待たない',
                vi: 'Không viết | Không mua | Không chờ (Nhóm 1)',
              },
              {
                jp: '食べます → 食べない  |  見ます → 見ない  |  来ます → こない  |  します → しない',
                vi: 'Nhóm 2 và 2 động từ bất quy tắc Nhóm 3',
              },
            ],
            exercises: [
              makeChoices(
                'Chuyển động từ 買います (mua) sang thể ない đúng:',
                ['買わない', '買あない', '買いない', '買らない'],
                '買わない',
                'Động từ Nhóm 1 kết thúc bằng い đứng trước ます đổi thành わ rồi thêm ない.',
              ),
              makeChoices(
                'Thể ない đúng của 来ます (đến) và 浴びます (tắm) lần lượt là:',
                ['こない・浴びない', 'きない・浴びらない', 'こない・浴びらない', 'くない・浴びない'],
                'こない・浴びない',
                '来ます (Nhóm 3) -> こない; 浴びます (Nhóm 2 đặc biệt) -> 浴びない.',
              ),
            ],
          },
          {
            pattern: 'Vない でください (Yêu cầu đừng làm gì)',
            meaningVi: 'Xin đừng / Đừng làm hành động V nhé',
            structure: '[Động từ thể ない] + で ください',
            explanation:
              'Ngược lại với Vて ください (Hãy làm), Vない でください dùng để yêu cầu, khuyên nhủ hoặc nhắc nhở người nghe KHÔNG NÊN hoặc ĐỪNG làm việc gì đó một cách lịch sự (Đừng quên thẻ, đừng chụp ảnh, đừng làm quá sức).',
            examples: [
              {
                jp: '危ないですから、ここに 入らないで ください。',
                vi: 'Vì nguy hiểm nên xin đừng vào đây.',
              },
              {
                jp: 'どうぞ ご心配しないで ください。',
                vi: 'Xin đừng lo lắng quá nhé.',
              },
            ],
            exercises: [
              makeChoices(
                'Nhắc bạn "Đừng quên hộ chiếu nhé": 「パスポートを（　）ください。」',
                ['忘れないで', '忘れてないで', '忘れなくて', '忘れるないで'],
                '忘れないで',
                '忘れます thuộc Nhóm 2 nên thể ない là 忘れない, ghép thêm でください.',
              ),
              makeChoices(
                'Dịch sang tiếng Nhật câu "Đừng chạm vào nút đó":',
                [
                  'その ボタンに 触らないで ください。',
                  'その ボタンに 触らなくて ください。',
                  'その ボタンに 触れない ください。',
                  'その ボタンに 触りないで ください。',
                ],
                'その ボタンに 触らないで ください。',
                '触ります thuộc Nhóm 1 -> 触らない + でください.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B18: Tách なかなか ～ない & ぜひ -> 6 mẫu
  18: {
    replace: [
      {
        targetPatternIncludes: 'なかなか ～ない / ぜひ',
        items: [
          {
            pattern: 'なかなか ～ない (Mãi mà không)',
            meaningVi: 'Mãi mà chẳng thể ~ / Khó mà ~ được như mong đợi',
            structure: 'なかなか + [Động từ chia PHỦ ĐỊNH: Vません / Vことができません]',
            explanation:
              'Khác với nghĩa "khá là" ở câu khẳng định trung cấp, ở N5 なかなか đi với ĐỘNG TỪ PHỦ ĐỊNH (đặc biệt là thể khả năng phủ định ことができません) biểu thị sự việc không dễ dàng đạt được như kỳ vọng dù bản thân đã thử hoặc chờ đợi ("mãi mà không tới / mãi mà không nhớ được").',
            examples: [
              {
                jp: '日本では なかなか 馬を 見ることが できません。',
                vi: 'Ở Nhật Bản khó mà nhìn thấy ngựa được (ít khi thấy).',
              },
              {
                jp: 'バスが なかなか 来ませんね。',
                vi: 'Xe buýt mãi mà chưa tới nhỉ.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu với なかなか: 「漢字は 難しいから、なかなか（　）。」',
                ['覚えられません', '覚えます', '覚えました', '覚えたいです'],
                '覚えられません',
                'なかなか trong cấu trúc này luôn đi kèm động từ phủ định.',
              ),
              makeChoices(
                'Nghĩa chính xác của câu "なかなか 予約が できません":',
                ['Mãi mà không đặt trước được', 'Chắc chắn đặt trước rất dễ', 'Đã đặt trước xong xuôi rồi', 'Không thích đặt trước'],
                'Mãi mà không đặt trước được',
                'なかなか + Phủ định diễn đạt việc khó đạt được như mong muốn.',
              ),
            ],
          },
          {
            pattern: 'ぜひ (Nhất định — đi với Vたい / Vてください)',
            meaningVi: 'Nhất định / Rất mong được ~',
            structure: 'ぜひ + [Vたい です / Vて ください / Vましょう]',
            explanation:
              'Phó từ ぜひ dùng để nhấn mạnh tâm nguyện thiết tha của người nói ("nhất định muốn làm gì") hoặc lời mời chân thành ("nhất định hãy đến nhé"). Chú ý: ぜひ CHỈ đi với câu mong muốn (～たい), câu mời/nhờ (～てください / ～ませんか), KHÔNG dùng với câu trần thuật sự thật khách quan như きっと.',
            examples: [
              {
                jp: 'ぜひ いつか 日本へ 留学したい です。',
                vi: 'Nhất định một ngày nào đó tôi muốn đi du học Nhật.',
              },
              {
                jp: '今度 ぜひ わたしの うちへ 遊びに 来てください。',
                vi: 'Lần tới nhất định hãy đến nhà mình chơi nhé.',
              },
            ],
            exercises: [
              makeChoices(
                'Câu nào dùng ĐÚNG phó từ ぜひ?',
                [
                  'ぜひ 北海道へ 行きたい です。',
                  'あしたは ぜひ 雨が 降ります。',
                  'きのう ぜひ 図書館へ 行きました。',
                  'テストは ぜひ 難しい でしょう。',
                ],
                'ぜひ 北海道へ 行きたい です。',
                'ぜひ đi kèm mẫu mong muốn (~たい), lời khuyên/nhờ (~てください) hoặc rủ rê.',
              ),
              makeChoices(
                'Điền phó từ nhấn mạnh lời mời: 「おいしいですから、（　）食べてみてください。」',
                ['ぜひ', 'ぜんぜん', 'あまり', 'なかなか'],
                'ぜひ',
                'Dùng ぜひ để nhấn mạnh sự mời mọc chân thành.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B19: Bổ sung mẫu 6: Phân biệt Vたことがあります vs Vました & 一度も～ない
  19: {
    add: [
      {
        pattern: 'Vた ことがあります vs Vました & 一度も～ない (Kinh nghiệm vs Quá khứ đơn)',
        meaningVi: 'Phân biệt "Đã từng trải nghiệm" với "Đã làm tại thời điểm xác định"',
        structure: 'Vた ことがあります (Không gắn mốc cụ thể gần) | 一度も Vたことがありません (Chưa bao giờ)',
        explanation:
          'Rất nhiều học viên nhầm giữa Vた ことがあります ("đã từng có trải nghiệm đó trong đời") và Vました ("đã làm vào một thời điểm cụ thể như hôm qua, tuần trước"). Vた ことがあります thường đi với 一度 (1 lần), 何回も (nhiều lần) hoặc 一度も～ありません (chưa từng bao giờ). Không nói "Hôm qua tôi đã từng ăn sushi" (きのう 食べたことがあります → SAI).',
        examples: [
          {
            jp: '富士山に 登ったことが ありますか。— いいえ、一度も ありません。',
            vi: 'Bạn đã từng leo núi Phú Sĩ bao giờ chưa? — Chưa, chưa lần nào cả.',
          },
          {
            jp: '先週 友達と 相撲を 見ました。',
            vi: 'Tuần trước tôi đã xem đấu vật Sumo với bạn (mốc thời gian cụ thể dùng Vました).',
          },
        ],
        exercises: [
          makeChoices(
            'Điền đúng với trạng từ phủ định tuyệt đối: 「歌舞伎を（　）見たことが ありません。」',
            ['一度も', '一度', 'たまに', 'もう'],
            '一度も',
            '一度も + Vたことがありません nghĩa là "chưa từng một lần nào".',
          ),
          makeChoices(
            'Chọn câu ĐÚNG cho "Tháng trước tôi đã trọ tại khách sạn ở Nara":',
            [
              '先月 奈良の ホテルに 泊まりました。',
              '先月 奈良の ホテルに 泊まったことが あります。',
              '先月 奈良の ホテルに 泊まることが あります。',
              '先月 奈良の ホテルに 泊まりたり します。',
            ],
            '先月 奈良の ホテルに 泊まりました。',
            'Khi nhắc đến một sự kiện tại mốc thời gian cụ thể gần đây (先月, 昨日), dùng quá khứ đơn Vました.',
          ),
        ],
      },
    ],
  },

  // B20: Bổ sung mẫu 6: ～けど (Nối vế mềm mại trong hội thoại thân mật)
  20: {
    add: [
      {
        pattern: '～けど (Nối vế mềm mại trong hội thoại thân mật)',
        meaningVi: '～ nhưng mà... (Thể thông thường của ～が)',
        structure: '[Mệnh đề 1 Thể thông thường] + けど、[Mệnh đề 2] (Hoặc bỏ lửng ở cuối câu)',
        explanation:
          'Trong hội thoại hằng ngày với bạn bè hoặc gia đình, liên từ が được thay bằng ～けど (hoặc けれど). Ngoài nối hai vế tương phản, ～けど còn đứng làm lời dẫn mềm mại khi mở chuyện hoặc xin nhờ vả (ví dụ: ちょっと 用事が あるんだけど…).',
        examples: [
          {
            jp: 'あの レストラン、安くて おいしいけど、いつも 込んでいるよ。',
            vi: 'Nhà hàng kia vừa rẻ vừa ngon đấy, nhưng lúc nào cũng đông khách.',
          },
          {
            jp: '今 ラーメン 食べに 行くけど、きみも いっしょに 行かない？',
            vi: 'Giờ tớ đi ăn ramen đây, cậu đi cùng không?',
          },
        ],
        exercises: [
          makeChoices(
            'Chuyển câu lịch sự "行きたいですが、お金が ありません。" sang thể thông thường thân mật:',
            [
              '行きたいけど、お金が ない。',
              '行きたいが、お金が ないです。',
              '行くけど、お金が ないました。',
              '行きたいでしたけど、お金がない。',
            ],
            '行きたいけど、お金が ない。',
            'Trong thể thông thường, ～ですが chuyển thành ～けど, ありません thành ない.',
          ),
          makeChoices(
            'Khi muốn nối vế mở đầu thân mật mời bạn đi chơi cùng:',
            ['土曜日 空いてるけど、海へ 行かない？', '土曜日 空いてるのに、海へ 行かない？', '土曜日 空いてれば、海へ 行かない？', '土曜日 空いてるから、海へ 行かない。'],
            '土曜日 空いてるけど、海へ 行かない？',
            '～けど tạo nhịp câu mở lời rất tự nhiên trong tiếng Nhật giao tiếp.',
          ),
        ],
      },
    ],
  },

  // B21: Bổ sung mẫu 6: [N] でも [Vませんか] (Đề xuất nhẹ nhàng)
  21: {
    add: [
      {
        pattern: '[N] でも [Vませんか] (Gợi ý nhẹ nhàng)',
        meaningVi: 'Làm gì đó như là N chẳng hạn nhé? / Uống chút gì đó không?',
        structure: '[Danh từ gợi ý tiêu biểu] + でも + [Vませんか / Vましょう / どうですか]',
        explanation:
          'Trợ từ でも đứng sau một danh từ trong câu mời mọc mang nghĩa đưa ra một ví dụ đại diện, giúp lời rủ rê cực kỳ thoải mái, không gây áp lực ("Đi uống tách cà phê hay gì đó không?", không nhất thiết phải đúng món cà phê). Đây là mẫu giao tiếp rất tự nhiên trong Bài 21 Minna.',
        examples: [
          {
            jp: '疲れましたね。ちょっと コーヒーでも 飲みませんか。',
            vi: 'Mệt rồi nhỉ. Đi uống chút cà phê hay gì đó không?',
          },
          {
            jp: '週末、映画でも 見に 行きましょう。',
            vi: 'Cuối tuần đi xem phim hay làm gì đó thư giãn nhé.',
          },
        ],
        exercises: [
          makeChoices(
            'Điền trợ từ gợi ý nhẹ nhàng khi rủ đồng nghiệp giải lao: 「お茶（　）飲みませんか。」',
            ['でも', 'を', 'しか', 'まで'],
            'でも',
            'N + でも + Vませんか gợi ý một lựa chọn ví dụ nhẹ nhàng (không ép buộc).',
          ),
          makeChoices(
            'Dịch sắc thái đúng nhất của "日曜日に テニスでも しませんか。":',
            [
              'Chủ nhật đánh tennis hay chơi gì đó cùng mình không?',
              'Chủ nhật chỉ được chơi duy nhất môn tennis thôi nhé.',
              'Dù là Chủ nhật cũng phải chơi tennis.',
              'Chủ nhật không thể chơi tennis được.',
            ],
            'Chủ nhật đánh tennis hay chơi gì đó cùng mình không?',
            'でも trong câu đề nghị rủ rê đóng vai trò nêu ví dụ nhẹ nhàng.',
          ),
        ],
      },
    ],
  },

  // B22: Bổ sung mẫu 5/6: Vị trí đứng của cụm [Mệnh đề bổ nghĩa + N] làm Chủ ngữ / Tân ngữ
  22: {
    add: [
      {
        pattern: 'Vị trí đứng của cụm [Mệnh đề bổ nghĩa + N] làm Chủ ngữ (は/が) & Tân ngữ (を)',
        meaningVi: 'Đặt cả cụm danh từ được bổ nghĩa làm chủ ngữ, tân ngữ hoặc đích đến trong câu lớn',
        structure: '[Mệnh đề Thể thông thường + Danh từ] + は / が / を / に + [Vị ngữ câu lớn]',
        explanation:
          'Sau khi tạo được cụm danh từ (ví dụ: 昨日 買った 本: quyển sách tôi đã mua hôm qua), cả cụm dài đó đóng vai trò y hệt MỘT DANH TỪ ĐƠN trong câu lớn. Bạn có thể gắn は (làm chủ đề), が (tân ngữ của ほしい/好き/あります), を (tân ngữ hành động), hay に (nơi chốn).',
        examples: [
          {
            jp: '私が 昨日 買った 本は とても 面白かった です。',
            vi: 'Quyển sách mà tôi đã mua hôm qua rất hay (cả cụm làm chủ ngữ với は).',
          },
          {
            jp: '駅の 近くに ある 喫茶店で 友達と 会いました。',
            vi: 'Tôi đã gặp bạn ở quán cà phê nằm gần nhà ga (cả cụm đi với で).',
          },
        ],
        exercises: [
          makeChoices(
            'Chọn trợ từ gắn vào sau cụm danh từ: 「母が 作った 料理（　）大好き です。」',
            ['が', 'を', 'に', 'で'],
            'が',
            'Đằng sau là 大好きです nên toàn bộ cụm [母が作った料理] đóng vai trò đi với が.',
          ),
          makeChoices(
            'Hoàn thành câu: 「明日 パーティーで 着る 服（　）買いに 行きます。」',
            ['を', 'が', 'は', 'から'],
            'を',
            'Cụm [明日パーティーで着る服] là tân ngữ trực tiếp của hành động mua (買います).',
          ),
        ],
      },
    ],
  },

  // B23: Bổ sung mẫu 2: [A-い / A-な / N] + とき (Cách nối とき với Tính từ & Danh từ)
  23: {
    add: [
      {
        pattern: '[A-い / A-な / N] + とき (Cách nối とき với Tính từ và Danh từ)',
        meaningVi: 'Khi còn nhỏ / Khi rảnh rỗi / Khi còn là sinh viên...',
        structure: 'A-い + とき  |  A-な + な + とき  |  Danh từ + の + とき',
        explanation:
          'とき bản thân là một danh từ chỉ "thời điểm / lúc". Do đó khi gắn trước とき:\n• Tính từ đuôi い giữ nguyên い (忙しい とき: khi bận).\n• Tính từ đuôi な gắn thêm な (暇な とき: khi rảnh rỗi).\n• Danh từ phải gắn thêm の (学生の とき / 病気の とき: hồi còn là sinh viên / khi bị ốm).',
        examples: [
          {
            jp: '暇な とき、よく 映画を 見ます。',
            vi: 'Lúc rảnh rỗi tôi hay xem phim.',
          },
          {
            jp: '高校生の とき、毎日 サッカーを していました。',
            vi: 'Hồi còn là học sinh cấp 3 ngày nào tôi cũng chơi bóng đá.',
          },
        ],
        exercises: [
          makeChoices(
            'Điền hình thức đúng trước とき: 「（　）とき、よく 日本へ 旅行しました。」',
            ['大学生の', '大学生な', '大学生だ', '大学生で'],
            '大学生の',
            'Danh từ đứng trước とき bắt buộc phải thêm trợ từ の (大学生のとき).',
          ),
          makeChoices(
            'Chọn câu ĐÚNG cho "Khi cô đơn tôi gọi điện cho gia đình":',
            [
              '寂しい とき、家族に 電話します。',
              '寂しいな とき、家族に 電話します。',
              '寂しいの とき、家族に 電話します。',
              '寂しいだ とき、家族に 電話します。',
            ],
            '寂しい とき、家族に 電話します。',
            '寂しい là tính từ đuôi い nên giữ nguyên い trước とき.',
          ),
        ],
      },
    ],
  },

  // B24: Tách rạch ròi Vて あげます / Vて もらいます / Vて くれます -> 6 mẫu
  24: {
    replace: [
      {
        targetPatternIncludes: 'Vて あげます / Vて もらいます / Vて くれます',
        items: [
          {
            pattern: 'Vて あげます (Làm giúp điều gì cho người khác)',
            meaningVi: 'Tôi (hoặc người thân mình) làm giúp việc gì đó cho ai',
            structure: '[Người cho] は + [Người nhận] に + Vて あげます',
            explanation:
              'Đặt người làm hành động giúp đỡ là chủ ngữ với は, và người được thụ hưởng đi với trợ từ に. Nếu người nhận là vật hoặc người thân hàng dưới, sắc thái rất tự nhiên; tránh nói thẳng ～てあげます với người lớn tuổi hoặc sếp.',
            examples: [
              {
                jp: 'わたしは おばあさんの 荷物を 持ってあげました。',
                vi: 'Tôi đã xách giúp hành lý cho bà.',
              },
              {
                jp: '友達に 日本の 映画を 紹介してあげます。',
                vi: 'Tôi giới thiệu phim Nhật cho bạn tôi.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn mẫu đúng cho "Tôi sửa máy tính giúp em trai": 「わたしは 弟に パソコンを（　）。」',
                ['直してあげました', '直してもらいました', '直してくれました', '直してあげますか'],
                '直してあげました',
                'Chủ ngữ là Tôi (người làm giúp cho em) nên dùng Vて あげます.',
              ),
              makeChoices(
                'Trong câu "私は 山田さんに お金を 貸してあげました", ai là người có tiền cho mượn?',
                ['Tôi (私)', 'Anh Yamada', 'Cả hai người', 'Không xác định'],
                'Tôi (私)',
                'Với Vて あげます, chủ ngữ gắn は là người ban hành động giúp đỡ.',
              ),
            ],
          },
          {
            pattern: 'Vて もらいます (Nhờ / Được người khác làm giúp)',
            meaningVi: 'Tôi được (hoặc nhờ) ai đó làm giúp việc gì cho mình',
            structure: '[Người nhận: Tôi] は + [Người thực hiện] に + Vて もらいます',
            explanation:
              'Lấy người NHẬN sự giúp đỡ (thường là わたし) làm chủ đề với は, còn người thực sự ra tay làm giúp đi với trợ từ に (hoặc から). Dùng phổ biến khi kể lại việc mình nhờ ai đó sửa bài, chụp hộ ảnh, dẫn đi chơi và thấy biết ơn.',
            examples: [
              {
                jp: 'わたしは 先生に 作文を 直してもらいました。',
                vi: 'Tôi đã được thầy giáo sửa bài văn cho.',
              },
              {
                jp: '駅員さんに 地図を 書いてもらいました。',
                vi: 'Tôi đã nhờ chú nhân viên nhà ga vẽ bản đồ cho.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền trợ từ đúng: 「友達（　）駅まで 送ってもらいました。」',
                ['に', 'が', 'を', 'へ'],
                'に',
                'Trong câu dùng ～てもらいます, người làm giúp cho mình đi với trợ từ に.',
              ),
              makeChoices(
                'Khi muốn kể "Tôi được tiền bối hướng dẫn sử dụng máy" (Tôi là chủ ngữ):',
                [
                  'わたしは 先輩に 使い方を 教えてもらいました。',
                  'わたしは 先輩に 使い方を 教えてあげました。',
                  'わたしは 先輩に 使い方を 教えてくれました。',
                  '先輩に 私が 教えてもらいました。',
                ],
                'わたしは 先輩に 使い方を 教えてもらいました。',
                'Tôi nhận hành động giúp từ người khác -> dùng Vて もらいます.',
              ),
            ],
          },
          {
            pattern: 'Vて くれます (Ai đó tự nguyện làm giúp cho mình)',
            meaningVi: 'Ai đó (chủ động, thiện chí) làm giúp việc gì cho tôi / gia đình tôi',
            structure: '[Người thực hiện: Bạn / Thầy / Gia đình] が / は + (わたしに) + Vて くれます',
            explanation:
              'Khác với もらいます (nhấn vào việc mình nhận/nhờ), Vて くれます lấy NGƯỜI LÀM GIÚP làm chủ ngữ (は hoặc が) và nhấn mạnh tấm lòng thiện chí của đối phương hướng về mình hoặc người trong gia đình mình. Người nhận luôn ngầm hiểu là わたし nên わたしに thường được lược bỏ.',
            examples: [
              {
                jp: '姉が 誕生日においしい ケーキを 作ってくれました。',
                vi: 'Chị gái đã làm cho tôi chiếc bánh kem ngon nhân dịp sinh nhật.',
              },
              {
                jp: '山田さんは わたしに 京都を 案内してくれました。',
                vi: 'Anh Yamada đã nhiệt tình dẫn tôi đi tham quan Kyoto.',
              },
            ],
            exercises: [
              makeChoices(
                'Điền kết thúc câu đúng: 「友達が 引っ越しを 手伝って（　）。」',
                ['くれました', 'あげました', 'もらいました', 'さしあげました'],
                'くれました',
                'Chủ ngữ là 友達が (bạn đứng ra làm) hướng về phía mình -> dùng Vて くれます.',
              ),
              makeChoices(
                'Chọn trợ từ chỉ chủ ngữ thực hiện trong câu với くれました: 「母（　）お弁当を 作ってくれました。」',
                ['が', 'に', 'から', 'を'],
                'が',
                'Người làm hành động giúp trong mẫu Vて くれます đóng vai chủ ngữ với が/は.',
              ),
            ],
          },
        ],
      },
      {
        targetPatternIncludes: 'Tổng hợp vai trò trợ từ に và が trong cho nhận',
        items: [],
      },
      {
        targetPatternIncludes: '誰に Vて もらいましたか',
        items: [
          {
            pattern: 'Tổng hợp trợ từ に / が & Hỏi 誰に Vてもらいましたか / 誰が Vてくれましたか',
            meaningVi: 'Xác định đúng chủ ngữ và người đối ứng bằng câu hỏi ai đã làm cho / nhận từ ai',
            structure: '誰に Vて もらいましたか  vs  誰が Vて くれましたか',
            explanation:
              'Quy tắc vàng không bao giờ nhầm khi đặt câu hỏi cho nhận:\n• Với もらいます: Tôi nhận từ ai → 誰に Vてもらいましたか (Trả lời: [Người] に もらいました).\n• Với くれます: Ai đã làm cho tôi → 誰が Vてくれましたか (Trả lời: [Người] が くれました — bởi chữ 誰 đứng làm chủ ngữ trước が!).',
            examples: [
              {
                jp: 'その セーターは 誰に 買ってもらいましたか。— 母に 買ってもらいました。',
                vi: 'Chiếc áo len đó bạn được ai mua cho thế? — Tôi được mẹ mua cho.',
              },
              {
                jp: '誰が 日本語の 作文を 直してくれましたか。— 田中先生が 直してくれました。',
                vi: 'Ai đã sửa bài văn tiếng Nhật cho bạn thế? — Thầy Tanaka đã sửa cho tôi.',
              },
            ],
            exercises: [
              makeChoices(
                'Chọn trợ từ đúng sau 誰 khi hỏi với ～てくれましたか: 「誰（　）コーヒーを いれてくれましたか。」',
                ['が', 'に', 'は', 'を'],
                'が',
                'Từ để hỏi làm chủ ngữ trong câu hỏi (Ai làm?) luôn đi với が, KHÔNG dùng は hay に với くれます.',
              ),
              makeChoices(
                'Chọn trợ từ đúng sau 誰 khi hỏi với ～てもらいましたか: 「その 自転車は 誰（　）直してもらいましたか。」',
                ['に', 'が', 'を', 'へ'],
                'に',
                'Trong câu dùng もらいました, người thực hiện hộ mình đi với trợ từ に.',
              ),
            ],
          },
        ],
      },
    ],
  },

  // B25: Tách Vても & Aくても / Aな・Nでも -> 6 mẫu
  25: {
    replace: [
      {
        targetPatternIncludes: 'Vても / Aくても / Aな・Nでも',
        items: [
          {
            pattern: 'Vても (Nhượng bộ Động từ: Dù làm ~ cũng...)',
            meaningVi: 'Dù làm / Không làm V đi chăng nữa thì kết quả vẫn...',
            structure: '[Động từ thể て] + も、[Mệnh đề kết quả trái ngược]  (Phủ định: Vなくても)',
            explanation:
              'Dùng để nối vế điều kiện nhượng bộ trái với dự đoán thông thường ("Dù trời mưa vẫn đi / Dù bấm nút máy vẫn không chạy"). Nếu động từ chia phủ định trước も, lấy thể ない bỏ い thành なくても (ví dụ: 行かなくても: dù không đi).',
            examples: [
              {
                jp: '雨が 降っても、試合は 行います。',
                vi: 'Dù trời có mưa thì trận đấu vẫn diễn ra.',
              },
              {
                jp: '薬を 飲んでも、熱が 下がりません。',
                vi: 'Dù đã uống thuốc nhưng cơn sốt vẫn không hạ.',
              },
            ],
            exercises: [
              makeChoices(
                'Hoàn thành câu "Dù suy nghĩ kỹ cũng không hiểu": 「よく（　）も、わかりません。」',
                ['考えて', '考えた', '考える', '考えない'],
                '考えて',
                'Mẫu nhượng bộ nối từ Thể て + も.',
              ),
              makeChoices(
                'Dạng nhượng bộ phủ định của わかる ("Dù không hiểu hết nghĩa cũng cứ đọc"): 「意味が（　）も、読みます。」',
                ['わからなくて', 'わからないて', 'わかって', 'わかるなくて'],
                'わからなくて',
                'Thể ない bỏ い thêm くて thành わからなくても.',
              ),
            ],
          },
          {
            pattern: 'Aくても / Aな・Nでも (Nhượng bộ Tính từ & Danh từ)',
            meaningVi: 'Dù đắt / Dù tiện lợi / Dù là ngày nghỉ đi nữa thì vẫn...',
            structure: 'A-い(bỏ い) + くても  |  A-な / Danh từ + でも  (Chú ý: いい → よくても)',
            explanation:
              'Cách chia nhượng bộ theo 3 loại từ:\n• Tính từ い: bỏ い gắn くても (高くても: dù đắt; 忙しくても: dù bận).\n• Tính từ な và Danh từ: bỏ だ gắn でも (便利でも: dù tiện; 日曜日でも: dù là Chủ nhật).\n• Kết hợp mạnh với phó từ いくら đứng đầu vế để nhấn mạnh "dù ... đến mức nào đi nữa".',
            examples: [
              {
                jp: 'いくら 高くても、ほしいですから 買います。',
                vi: 'Dù có đắt đến mấy đi nữa, vì muốn nên tôi vẫn mua.',
              },
              {
                jp: '日曜日でも、テストが あるから 勉強します。',
                vi: 'Dù là Chủ nhật nhưng vì có kỳ thi nên tôi vẫn học.',
              },
            ],
            exercises: [
              makeChoices(
                'Chia đúng "Dù tiện lợi nhưng": 「いくら（　）、高いと 買いません。」',
                ['便利でも', '便利くても', '便利なでも', '便利ても'],
                '便利でも',
                'Tính từ đuôi な dùng cấu trúc Aな + でも (bỏ な/だ thêm でも).',
              ),
              makeChoices(
                'Chia đúng "Dù khó nhưng rất thú vị": 「日本語は（　）、楽しい です。」',
                ['難しくても', '難しいでも', '難しくて', '難しかっても'],
                '難しくても',
                'Tính từ đuôi い bỏ い thêm くても để diễn đạt nghĩa nhượng bộ "Dù...".',
              ),
            ],
          },
        ],
      },
    ],
  },
};

